import React, { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "./StoreOrdersPanel.css";

type Lang = "pt"|"en"|"fr"|"es";
type Props = { storeId?: string; isAdmin?: boolean; language?:Lang };
type OrderItem = { id:string; order_id:string; product_name_snapshot:string; catalog_group_snapshot:string; addons_snapshot:{name:string;price_cve:number}[]; unit_price_snapshot:number; quantity:number; line_total:number };
type Order = { id:string; store_id:string; order_code:string; customer_name:string; customer_phone:string; island:string; municipality:string; locality:string; fulfillment_method:"dine_in"|"pickup"|"delivery"; delivery_method:"store_delivery"|"external_transport"|"contact_store"; total_cve:number; payment_status:"awaiting_payment"|"confirmed"|"rejected"; order_status:"awaiting_store_review"|"accepted"|"preparing"|"ready"|"completed"|"cancelled"; payment_bank_name_snapshot?:string|null; payment_account_holder_snapshot?:string|null; payment_nib_snapshot?:string|null; payment_iban_snapshot?:string|null; created_at:string; items?:OrderItem[] };
type Event = { id:string; order_id:string; actor_id:string|null; event_type:"payment_status"|"order_status"; from_status:string; to_status:string; note:string; created_at:string };

const money=(v:number)=>new Intl.NumberFormat("pt-CV",{maximumFractionDigits:0}).format(Number(v)||0)+" CVE";
const date=(v:string,lang:Lang)=>new Intl.DateTimeFormat(({pt:"pt-CV",en:"en-GB",fr:"fr-FR",es:"es-ES"})[lang],{dateStyle:"medium",timeStyle:"short"}).format(new Date(v));
const copy={
 pt:{merchant:"Encomendas recebidas",admin:"Todas as encomendas",intro:"Consulte os pedidos, confirme pagamentos e atualize o andamento.",refresh:"↻ Atualizar",loading:"A carregar encomendas…",empty:"Ainda não existem encomendas.",emptyHint:"Quando um cliente concluir um pedido, ele aparecerá aqui.",payment:{awaiting_payment:"Pagamento por confirmar",confirmed:"Pagamento confirmado",rejected:"Pagamento rejeitado"},order:{awaiting_store_review:"A aguardar análise",accepted:"Aceite pela loja",preparing:"Em preparação",ready:"Pronta para entrega / levantamento",completed:"Concluída",cancelled:"Cancelada"},dine:"Consumo no estabelecimento",pickup:"Levantamento",delivery:"Entrega",storeDelivery:"Transporte da loja",external:"Transporte externo",arrange:"A combinar com a loja",confirm:"Confirmar pagamento",reject:"Rejeitar pagamento",accept:"Aceitar encomenda",start:"Iniciar preparação",readyAction:"Marcar como pronta",complete:"Concluir encomenda",cancel:"Cancelar encomenda",contact:"Contactar cliente ↗",hide:"Ocultar histórico",history:"Ver histórico",historyTitle:"Registo de alterações",noHistory:"Sem alterações registadas até ao momento.",paymentEvent:"Pagamento",orderEvent:"Encomenda",footnote:"O estado do pagamento só muda por ação manual autorizada da loja ou da administração. O WhatsApp serve apenas para contacto e não confirma pagamentos.",loadError:"Não foi possível carregar as encomendas. Confirme se a estrutura da Loja Conecta já foi instalada.",detailError:"As encomendas foram encontradas, mas não foi possível carregar todos os detalhes."},
 en:{merchant:"Incoming orders",admin:"All orders",intro:"Review orders, confirm payments and update their progress.",refresh:"↻ Refresh",loading:"Loading orders…",empty:"There are no orders yet.",emptyHint:"Orders will appear here when a customer completes a request.",payment:{awaiting_payment:"Payment to verify",confirmed:"Payment confirmed",rejected:"Payment rejected"},order:{awaiting_store_review:"Awaiting store review",accepted:"Accepted by store",preparing:"Preparing",ready:"Ready for pickup / delivery",completed:"Completed",cancelled:"Cancelled"},dine:"Dine in",pickup:"Pickup",delivery:"Delivery",storeDelivery:"Store delivery",external:"External transport",arrange:"To arrange with store",confirm:"Confirm payment",reject:"Reject payment",accept:"Accept order",start:"Start preparation",readyAction:"Mark as ready",complete:"Complete order",cancel:"Cancel order",contact:"Contact customer ↗",hide:"Hide history",history:"View history",historyTitle:"Change history",noHistory:"No changes recorded yet.",paymentEvent:"Payment",orderEvent:"Order",footnote:"Payment status changes only through an authorized manual action by the store or platform administration. WhatsApp is for contact only and never confirms payment.",loadError:"Could not load orders. Check whether the Loja Conecta database structure has been installed.",detailError:"Orders were found, but their details could not all be loaded."},
 fr:{merchant:"Commandes reçues",admin:"Toutes les commandes",intro:"Consultez les commandes, confirmez les paiements et mettez à jour leur progression.",refresh:"↻ Actualiser",loading:"Chargement des commandes…",empty:"Aucune commande pour le moment.",emptyHint:"Les commandes apparaîtront ici lorsqu’un client en créera une.",payment:{awaiting_payment:"Paiement à vérifier",confirmed:"Paiement confirmé",rejected:"Paiement refusé"},order:{awaiting_store_review:"En attente de validation",accepted:"Acceptée par la boutique",preparing:"En préparation",ready:"Prête pour retrait / livraison",completed:"Terminée",cancelled:"Annulée"},dine:"Sur place",pickup:"À emporter",delivery:"Livraison",storeDelivery:"Livraison de la boutique",external:"Transport externe",arrange:"À convenir avec la boutique",confirm:"Confirmer le paiement",reject:"Refuser le paiement",accept:"Accepter la commande",start:"Démarrer la préparation",readyAction:"Marquer comme prête",complete:"Terminer la commande",cancel:"Annuler la commande",contact:"Contacter le client ↗",hide:"Masquer l’historique",history:"Voir l’historique",historyTitle:"Historique des modifications",noHistory:"Aucune modification enregistrée.",paymentEvent:"Paiement",orderEvent:"Commande",footnote:"Le paiement n’est confirmé que manuellement par la boutique ou l’administration. WhatsApp sert uniquement au contact et ne confirme jamais un paiement.",loadError:"Impossible de charger les commandes. Vérifiez si la base de données Loja Conecta est installée.",detailError:"Les commandes sont disponibles, mais certains détails n’ont pas pu être chargés."},
 es:{merchant:"Pedidos recibidos",admin:"Todos los pedidos",intro:"Consulta los pedidos, confirma pagos y actualiza su progreso.",refresh:"↻ Actualizar",loading:"Cargando pedidos…",empty:"Todavía no hay pedidos.",emptyHint:"Los pedidos aparecerán aquí cuando un cliente complete uno.",payment:{awaiting_payment:"Pago por verificar",confirmed:"Pago confirmado",rejected:"Pago rechazado"},order:{awaiting_store_review:"Pendiente de revisión",accepted:"Aceptado por la tienda",preparing:"En preparación",ready:"Listo para recoger / entregar",completed:"Completado",cancelled:"Cancelado"},dine:"Consumir en el local",pickup:"Recogida",delivery:"Entrega",storeDelivery:"Entrega de la tienda",external:"Transporte externo",arrange:"A coordinar con la tienda",confirm:"Confirmar pago",reject:"Rechazar pago",accept:"Aceptar pedido",start:"Iniciar preparación",readyAction:"Marcar como listo",complete:"Completar pedido",cancel:"Cancelar pedido",contact:"Contactar cliente ↗",hide:"Ocultar historial",history:"Ver historial",historyTitle:"Registro de cambios",noHistory:"Todavía no hay cambios registrados.",paymentEvent:"Pago",orderEvent:"Pedido",footnote:"El pago solo se confirma mediante una acción manual autorizada de la tienda o administración. WhatsApp solo sirve para contactar y nunca confirma el pago.",loadError:"No se pudieron cargar los pedidos. Comprueba si la base de datos de Loja Conecta está instalada.",detailError:"Se encontraron pedidos, pero no se pudieron cargar todos los detalles."}
} as const;
const nextOrder:Partial<Record<Order["order_status"],{value:Order["order_status"];label:string}>>={
 accepted:{value:"preparing",label:"Iniciar preparação"},
 preparing:{value:"ready",label:"Marcar como pronta"},
 ready:{value:"completed",label:"Concluir encomenda"}
};

export default function StoreOrdersPanel({storeId,isAdmin=false,language="pt"}:Props){
 const t=copy[language];
 const [orders,setOrders]=useState<Order[]>([]);
 const [events,setEvents]=useState<Event[]>([]);
 const [loading,setLoading]=useState(true);
 const [busy,setBusy]=useState("");
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const [expanded,setExpanded]=useState<string>("");
 const refresh=useCallback(async()=>{
  setLoading(true);setError("");
  let q=supabase.from("conecta_store_orders").select("id,store_id,order_code,customer_name,customer_phone,island,municipality,locality,fulfillment_method,delivery_method,total_cve,payment_status,order_status,payment_bank_name_snapshot,payment_account_holder_snapshot,payment_nib_snapshot,payment_iban_snapshot,created_at").order("created_at",{ascending:false}).limit(100);
  if(storeId)q=q.eq("store_id",storeId);
  const r=await q;
  if(r.error){setError(t.loadError);setOrders([]);setEvents([]);setLoading(false);return;}
  const rows=(r.data||[]) as Order[];setOrders(rows);
  if(rows.length){
   const ids=rows.map(x=>x.id);
   const [items,history]=await Promise.all([
    supabase.from("conecta_store_order_items").select("id,order_id,product_name_snapshot,addons_snapshot,unit_price_snapshot,quantity,line_total").in("order_id",ids),
    supabase.from("conecta_store_order_events").select("id,order_id,actor_id,event_type,from_status,to_status,note,created_at").in("order_id",ids).order("created_at",{ascending:false})
   ]);
   if(items.error||history.error){setError(t.detailError);}
   const grouped=new Map<string,OrderItem[]>();
   (items.data||[]).forEach((item:any)=>grouped.set(item.order_id,[...(grouped.get(item.order_id)||[]),item as OrderItem]));
   setOrders(rows.map(o=>({...o,items:grouped.get(o.id)||[]})));
   setEvents((history.data||[]) as Event[]);
  }else{setEvents([]);}
  setLoading(false);
 },[storeId]);
 useEffect(()=>{void refresh();},[refresh]);
 async function update(order:Order,changes:{payment_status?:Order["payment_status"];order_status?:Order["order_status"]},message:string){
  if(busy)return;setBusy(order.id);setError("");setNotice("");
  const r=await supabase.rpc("update_conecta_store_order",{p_order_code:order.order_code,p_payment_status:changes.payment_status??null,p_order_status:changes.order_status??null,p_note:""});
  if(r.error){setError(r.error.message||"Não foi possível atualizar a encomenda.");}
  else{setNotice(message);await refresh();}
  setBusy("");
 }
 function contact(order:Order){
  const digits=order.customer_phone.replace(/\D/g,"");
  const phone=digits.startsWith("238")?digits:digits.length>=7&&digits.length<=9?"238"+digits:digits;
  const msg="Olá "+order.customer_name+", sobre a sua encomenda "+order.order_code+" na Loja Conecta.";
  window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer");
 }
 const visibleEvents=(id:string)=>events.filter(e=>e.order_id===id);
 const statusLabel=(type:Event["event_type"],value:string)=>type==="payment_status"?((t.payment as Record<string,string>)[value]||value):((t.order as Record<string,string>)[value]||value);
 return <section className="store-orders-panel" aria-labelledby="store-orders-title">
  <div className="store-orders-heading"><div><span className="store-directory-overline">GESTÃO COMERCIAL</span><h3 id="store-orders-title">{isAdmin?t.admin:t.merchant}</h3><p>{t.intro}</p></div><button type="button" className="store-orders-refresh" onClick={()=>void refresh()} disabled={loading}>{t.refresh}</button></div>
  {notice&&<p className="store-orders-notice" role="status">{notice}</p>}
  {error&&<p className="store-orders-error" role="alert">{error}</p>}
  {loading?<p className="store-orders-empty">{t.loading}</p>:orders.length===0?<div className="store-orders-empty"><strong>{t.empty}</strong><span>{t.emptyHint}</span></div>:<div className="store-orders-list">
   {orders.map(order=><article className="store-order-card" key={order.id}>
    <div className="store-order-top"><div><strong>{order.order_code}</strong><small>{date(order.created_at,language)}{isAdmin?" · Loja "+order.store_id.slice(0,8):""}</small></div><strong className="store-order-total">{money(Number(order.total_cve))}</strong></div>
    <div className="store-order-badges"><span className={"store-order-payment is-"+order.payment_status}>{t.payment[order.payment_status]}</span><span className={"store-order-state is-"+order.order_status}>{t.order[order.order_status]}</span></div>\n    {(order.payment_bank_name_snapshot||order.payment_nib_snapshot||order.payment_iban_snapshot)&&<div className="store-order-payment-account"><strong>Dados bancários apresentados ao comprador</strong>{order.payment_bank_name_snapshot&&<span>{order.payment_bank_name_snapshot}</span>}{order.payment_account_holder_snapshot&&<span>Titular: {order.payment_account_holder_snapshot}</span>}{order.payment_nib_snapshot&&<span>NIB: {order.payment_nib_snapshot}</span>}{order.payment_iban_snapshot&&<span>IBAN: {order.payment_iban_snapshot}</span>}</div>}
    <div className="store-order-customer"><strong>{order.customer_name}</strong><span>{order.customer_phone}</span><span>{[order.municipality,order.island,order.locality].filter(Boolean).join(" · ")}</span><span>{order.fulfillment_method==="dine_in"?t.dine:order.fulfillment_method==="pickup"?t.pickup:t.delivery}{order.fulfillment_method==="delivery"?" · "+(order.delivery_method==="store_delivery"?t.storeDelivery:order.delivery_method==="external_transport"?t.external:t.arrange):""}</span></div>
    <div className="store-order-items">{(order.items||[]).map(item=><div key={item.id}><span><b>{item.quantity}×</b> {item.product_name_snapshot}{item.addons_snapshot?.length? " · Extras: "+item.addons_snapshot.map(a=>a.name+" (+"+money(Number(a.price_cve))+")").join(", "):""}</span><strong>{money(Number(item.line_total))}</strong></div>)}</div>
    <div className="store-order-actions">
     {order.payment_status==="awaiting_payment"&&!["completed","cancelled"].includes(order.order_status)&&<><button type="button" className="store-order-confirm" disabled={busy===order.id} onClick={()=>void update(order,{payment_status:"confirmed"},t.payment.confirmed)}>{t.confirm}</button><button type="button" className="store-order-reject" disabled={busy===order.id} onClick={()=>void update(order,{payment_status:"rejected"},t.payment.rejected+" — "+t.order.cancelled)}>{t.reject}</button></>}
     {order.payment_status==="confirmed"&&order.order_status==="awaiting_store_review"&&<button type="button" className="store-order-confirm" disabled={busy===order.id} onClick={()=>void update(order,{order_status:"accepted"},t.order.accepted)}>{t.accept}</button>}
     {nextOrder[order.order_status]&&order.payment_status==="confirmed"&&<button type="button" className="store-order-confirm" disabled={busy===order.id} onClick={()=>void update(order,{order_status:nextOrder[order.order_status]!.value},t.order[nextOrder[order.order_status]!.value]+".")}>{order.order_status==="accepted"?t.start:order.order_status==="preparing"?t.readyAction:t.complete}</button>}
     {!["completed","cancelled"].includes(order.order_status)&&<button type="button" className="store-order-reject" disabled={busy===order.id} onClick={()=>void update(order,{order_status:"cancelled"},t.order.cancelled)}>{t.cancel}</button>}
     <button type="button" className="store-order-contact" onClick={()=>contact(order)}>{t.contact}</button>
     <button type="button" className="store-order-history-toggle" onClick={()=>setExpanded(v=>v===order.id?"":order.id)}>{expanded===order.id?t.hide:t.history}</button>
    </div>
    {expanded===order.id&&<div className="store-order-history"><strong>{t.historyTitle}</strong>{visibleEvents(order.id).length?visibleEvents(order.id).map(event=><div key={event.id}><span>{event.event_type==="payment_status"?t.paymentEvent:t.orderEvent}: {statusLabel(event.event_type,event.from_status)} → {statusLabel(event.event_type,event.to_status)}</span><small>{date(event.created_at,language)}{event.note?" · "+event.note:""}</small></div>):<small>{t.noHistory}</small>}</div>}
   </article>)}
  </div>}
  <p className="store-orders-footnote">{t.footnote}</p>
 </section>;
}

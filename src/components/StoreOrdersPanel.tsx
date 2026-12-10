import React, { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "./StoreOrdersPanel.css";

type Props = { storeId?: string; isAdmin?: boolean };
type OrderItem = { id:string; order_id:string; product_name_snapshot:string; catalog_group_snapshot:string; selected_addons_snapshot:{name:string;price_cve:number}[]; unit_price_snapshot:number; quantity:number; line_total:number };
type Order = { id:string; store_id:string; order_code:string; customer_name:string; customer_phone:string; island:string; municipality:string; locality:string; fulfillment_method:"dine_in"|"pickup"|"delivery"; delivery_method:"store_delivery"|"external_transport"|"contact_store"; total_cve:number; payment_status:"awaiting_payment"|"confirmed"|"rejected"; order_status:"awaiting_store_review"|"accepted"|"preparing"|"ready"|"completed"|"cancelled"; created_at:string; items?:OrderItem[] };
type Event = { id:string; order_id:string; actor_id:string|null; event_type:"payment_status"|"order_status"; from_status:string; to_status:string; note:string; created_at:string };

const money=(v:number)=>new Intl.NumberFormat("pt-CV",{maximumFractionDigits:0}).format(Number(v)||0)+" CVE";
const date=(v:string)=>new Intl.DateTimeFormat("pt-CV",{dateStyle:"medium",timeStyle:"short"}).format(new Date(v));
const paymentLabel:Record<Order["payment_status"],string>={awaiting_payment:"Pagamento por confirmar",confirmed:"Pagamento confirmado",rejected:"Pagamento rejeitado"};
const orderLabel:Record<Order["order_status"],string>={awaiting_store_review:"A aguardar análise",accepted:"Aceite pela loja",preparing:"Em preparação",ready:"Pronta para entrega / levantamento",completed:"Concluída",cancelled:"Cancelada"};
const nextOrder:Partial<Record<Order["order_status"],{value:Order["order_status"];label:string}>>={
 accepted:{value:"preparing",label:"Iniciar preparação"},
 preparing:{value:"ready",label:"Marcar como pronta"},
 ready:{value:"completed",label:"Concluir encomenda"}
};

export default function StoreOrdersPanel({storeId,isAdmin=false}:Props){
 const [orders,setOrders]=useState<Order[]>([]);
 const [events,setEvents]=useState<Event[]>([]);
 const [loading,setLoading]=useState(true);
 const [busy,setBusy]=useState("");
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const [expanded,setExpanded]=useState<string>("");
 const refresh=useCallback(async()=>{
  setLoading(true);setError("");
  let q=supabase.from("conecta_store_orders").select("id,store_id,order_code,customer_name,customer_phone,island,municipality,locality,fulfillment_method,delivery_method,total_cve,payment_status,order_status,created_at").order("created_at",{ascending:false}).limit(100);
  if(storeId)q=q.eq("store_id",storeId);
  const r=await q;
  if(r.error){setError("Não foi possível carregar as encomendas. Confirme se a estrutura da Loja Conecta já foi instalada.");setOrders([]);setEvents([]);setLoading(false);return;}
  const rows=(r.data||[]) as Order[];setOrders(rows);
  if(rows.length){
   const ids=rows.map(x=>x.id);
   const [items,history]=await Promise.all([
    supabase.from("conecta_store_order_items").select("id,order_id,product_name_snapshot,catalog_group_snapshot,selected_addons_snapshot,unit_price_snapshot,quantity,line_total").in("order_id",ids),
    supabase.from("conecta_store_order_events").select("id,order_id,actor_id,event_type,from_status,to_status,note,created_at").in("order_id",ids).order("created_at",{ascending:false})
   ]);
   if(items.error||history.error){setError("As encomendas foram encontradas, mas não foi possível carregar todos os detalhes.");}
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
 return <section className="store-orders-panel" aria-labelledby="store-orders-title">
  <div className="store-orders-heading"><div><span className="store-directory-overline">GESTÃO COMERCIAL</span><h3 id="store-orders-title">{isAdmin?"Todas as encomendas":"Encomendas recebidas"}</h3><p>Consulte os pedidos, confirme pagamentos e atualize o andamento.</p></div><button type="button" className="store-orders-refresh" onClick={()=>void refresh()} disabled={loading}>↻ Atualizar</button></div>
  {notice&&<p className="store-orders-notice" role="status">{notice}</p>}
  {error&&<p className="store-orders-error" role="alert">{error}</p>}
  {loading?<p className="store-orders-empty">A carregar encomendas…</p>:orders.length===0?<div className="store-orders-empty"><strong>Ainda não existem encomendas.</strong><span>Quando um cliente concluir um pedido, ele aparecerá aqui.</span></div>:<div className="store-orders-list">
   {orders.map(order=><article className="store-order-card" key={order.id}>
    <div className="store-order-top"><div><strong>{order.order_code}</strong><small>{date(order.created_at)}{isAdmin?" · Loja "+order.store_id.slice(0,8):""}</small></div><strong className="store-order-total">{money(Number(order.total_cve))}</strong></div>
    <div className="store-order-badges"><span className={"store-order-payment is-"+order.payment_status}>{paymentLabel[order.payment_status]}</span><span className={"store-order-state is-"+order.order_status}>{orderLabel[order.order_status]}</span></div>
    <div className="store-order-customer"><strong>{order.customer_name}</strong><span>{order.customer_phone}</span><span>{[order.municipality,order.island,order.locality].filter(Boolean).join(" · ")}</span><span>{order.fulfillment_method==="dine_in"?"Consumo no estabelecimento":order.fulfillment_method==="pickup"?"Levantamento":"Entrega"}{order.fulfillment_method==="delivery"?" · "+(order.delivery_method==="store_delivery"?"Transporte da loja":order.delivery_method==="external_transport"?"Transporte externo":"A combinar com a loja"):""}</span></div>
    <div className="store-order-items">{(order.items||[]).map(item=><div key={item.id}><span><b>{item.quantity}×</b> {item.product_name_snapshot}{item.selected_addons_snapshot?.length? " · "+item.selected_addons_snapshot.map(a=>a.name).join(", "):""}</span><strong>{money(Number(item.line_total))}</strong></div>)}</div>
    <div className="store-order-actions">
     {order.payment_status==="awaiting_payment"&&!["completed","cancelled"].includes(order.order_status)&&<><button type="button" className="store-order-confirm" disabled={busy===order.id} onClick={()=>void update(order,{payment_status:"confirmed"},"Pagamento confirmado manualmente.")}>Confirmar pagamento</button><button type="button" className="store-order-reject" disabled={busy===order.id} onClick={()=>void update(order,{payment_status:"rejected"},"Pagamento rejeitado e encomenda cancelada.")}>Rejeitar pagamento</button></>}
     {order.payment_status==="confirmed"&&order.order_status==="awaiting_store_review"&&<button type="button" className="store-order-confirm" disabled={busy===order.id} onClick={()=>void update(order,{order_status:"accepted"},"Encomenda aceite.")}>Aceitar encomenda</button>}
     {nextOrder[order.order_status]&&order.payment_status==="confirmed"&&<button type="button" className="store-order-confirm" disabled={busy===order.id} onClick={()=>void update(order,{order_status:nextOrder[order.order_status]!.value},nextOrder[order.order_status]!.label+".")}>{nextOrder[order.order_status]!.label}</button>}
     {!["completed","cancelled"].includes(order.order_status)&&<button type="button" className="store-order-reject" disabled={busy===order.id} onClick={()=>void update(order,{order_status:"cancelled"},"Encomenda cancelada.")}>Cancelar encomenda</button>}
     <button type="button" className="store-order-contact" onClick={()=>contact(order)}>Contactar cliente ↗</button>
     <button type="button" className="store-order-history-toggle" onClick={()=>setExpanded(v=>v===order.id?"":order.id)}>{expanded===order.id?"Ocultar histórico":"Ver histórico"}</button>
    </div>
    {expanded===order.id&&<div className="store-order-history"><strong>Registo de alterações</strong>{visibleEvents(order.id).length?visibleEvents(order.id).map(event=><div key={event.id}><span>{event.event_type==="payment_status"?"Pagamento":"Encomenda"}: {event.from_status} → {event.to_status}</span><small>{date(event.created_at)}{event.note?" · "+event.note:""}</small></div>):<small>Sem alterações registadas até ao momento.</small>}</div>}
   </article>)}
  </div>}
  <p className="store-orders-footnote">O estado do pagamento só muda por ação manual autorizada da loja ou da administração. O WhatsApp serve apenas para contacto e não confirma pagamentos.</p>
 </section>;
}

import React,{useCallback,useEffect,useState} from "react";
import {supabase} from "../lib/supabase";
type ListingItem={id:string;title:string;paymentStatus:string;listingStatus:string;paymentMethod:string};
type PaymentRow={id:string;listing_id:string;user_id:string;bank:"BCA"|"BCN";amount_cve:number;transfer_reference:string;proof_path:string|null;payment_code:string|null;submitted_via:string;status:"pending"|"approved"|"rejected";admin_note:string|null;created_at:string;reviewed_at:string|null};
type PaymentLanguage = "pt" | "en" | "fr" | "es";
const translations: Record<string, Partial<Record<Exclude<PaymentLanguage,"pt">,string>>> = {
  "Transferência nacional e internacional": { en: "Domestic and international transfer", fr: "Virement national et international", es: "Transferencia nacional e internacional" },
  "Transferência bancária nacional": { en: "Domestic bank transfer", fr: "Virement bancaire national", es: "Transferencia bancaria nacional" },
  "Copiado ✓": { en: "Copied ✓", fr: "Copié ✓", es: "Copiado ✓" },
  "Copiar": { en: "Copy", fr: "Copier", es: "Copiar" },
  "CONTA PARA TRANSFERÊNCIA": { en: "BANK TRANSFER DETAILS", fr: "COORDONNÉES DE VIREMENT", es: "DATOS PARA TRANSFERENCIA" },
  "TITULAR DA CONTA": { en: "ACCOUNT HOLDER", fr: "TITULAIRE DU COMPTE", es: "TITULAR DE LA CUENTA" },
  "Confirme os dados antes de transferir. O código CVC abaixo deve ser indicado na descrição/referência da transferência.": { en: "Check the details before making the transfer. Enter the CVC code below in the transfer description/reference.", fr: "Vérifiez les coordonnées avant d’effectuer le virement. Indiquez le code CVC ci-dessous dans le libellé/la référence du virement.", es: "Confirma los datos antes de realizar la transferencia. Indica el código CVC en la descripción/referencia de la transferencia." },
  "Falha ao carregar pedidos: ": { en: "Could not load payment requests: ", fr: "Échec du chargement des demandes de paiement : ", es: "No se pudieron cargar las solicitudes de pago: " },
  "Não foi possível criar o pedido: ": { en: "Could not create the request: ", fr: "Impossible de créer la demande : ", es: "No se pudo crear la solicitud: " },
  "Pedido registado. Valor: ": { en: "Request registered. Amount: ", fr: "Demande enregistrée. Montant : ", es: "Solicitud registrada. Importe: " },
  "Código CVC: ": { en: "CVC code: ", fr: "Code CVC : ", es: "Código CVC: " },
  "Falha na validação: ": { en: "Review failed: ", fr: "Échec de la validation : ", es: "Error en la validación: " },
  "Pagamento confirmado; anúncio segue para moderação.": { en: "Payment confirmed; the listing will proceed to moderation.", fr: "Paiement confirmé ; l’annonce passe à la modération.", es: "Pago confirmado; el anuncio pasa a moderación." },
  "Pedido rejeitado.": { en: "Request rejected.", fr: "Demande rejetée.", es: "Solicitud rechazada." },
  "GESTÃO FINANCEIRA": { en: "FINANCIAL MANAGEMENT", fr: "GESTION FINANCIÈRE", es: "GESTIÓN FINANCIERA" },
  "PAGAMENTOS": { en: "PAYMENTS", fr: "PAIEMENTS", es: "PAGOS" },
  "Pedidos de pagamento": { en: "Payment requests", fr: "Demandes de paiement", es: "Solicitudes de pago" },
  "Pagamento por transferência": { en: "Bank transfer payment", fr: "Paiement par virement", es: "Pago por transferencia" },
  "Verifique a entrada real na conta bancária antes de confirmar.": { en: "Verify that the funds have actually arrived in the bank account before confirming.", fr: "Vérifiez que les fonds sont effectivement arrivés sur le compte bancaire avant de confirmer.", es: "Comprueba que el dinero haya llegado realmente a la cuenta bancaria antes de confirmar." },
  "Escolha o banco e utilize os dados oficiais apresentados após gerar a referência de pagamento.": { en: "Choose the bank and use the official details shown after generating the payment reference.", fr: "Choisissez la banque et utilisez les coordonnées officielles affichées après la création de la référence de paiement.", es: "Elige el banco y utiliza los datos oficiales que aparecen después de generar la referencia de pago." },
  "Selecionar este banco": { en: "Select this bank", fr: "Choisir cette banque", es: "Seleccionar este banco" },
  "✓ Banco selecionado": { en: "✓ Bank selected", fr: "✓ Banque sélectionnée", es: "✓ Banco seleccionado" },
  "A gerar…": { en: "Generating…", fr: "Génération…", es: "Generando…" },
  "Gerar código CVC e continuar": { en: "Generate CVC code and continue", fr: "Générer le code CVC et continuer", es: "Generar código CVC y continuar" },
  "Não há anúncios elegíveis para iniciar pagamento.": { en: "There are no eligible listings to start a payment.", fr: "Aucune annonce éligible pour commencer un paiement.", es: "No hay anuncios aptos para iniciar un pago." },
  "Não existem pedidos registados.": { en: "No requests have been registered.", fr: "Aucune demande n’a été enregistrée.", es: "No hay solicitudes registradas." },
  "Confirmado": { en: "Confirmed", fr: "Confirmé", es: "Confirmado" },
  "Rejeitado": { en: "Rejected", fr: "Rejeté", es: "Rechazado" },
  "Pendente": { en: "Pending", fr: "En attente", es: "Pendiente" },
  "CÓDIGO CVC / REFERÊNCIA": { en: "CVC CODE / REFERENCE", fr: "CODE CVC / RÉFÉRENCE", es: "CÓDIGO CVC / REFERENCIA" },
  "Copiar código": { en: "Copy code", fr: "Copier le code", es: "Copiar código" },
  "Referência:": { en: "Reference:", fr: "Référence :", es: "Referencia:" },
  "Nota:": { en: "Note:", fr: "Note :", es: "Nota:" },
  "Confirmar crédito": { en: "Confirm payment", fr: "Confirmer le paiement", es: "Confirmar pago" },
  "Rejeitar pedido": { en: "Reject request", fr: "Rejeter la demande", es: "Rechazar solicitud" },
  "Anúncio": { en: "Listing", fr: "Annonce", es: "Anuncio" },
  "Site": { en: "Website", fr: "Site", es: "Sitio" },
  "Hoje": { en: "Today", fr: "Aujourd’hui", es: "Hoy" },
  "WhatsApp": { en: "WhatsApp", fr: "WhatsApp", es: "WhatsApp" },
  "N.º DE CONTA": { en: "ACCOUNT NUMBER", fr: "N° DE COMPTE", es: "N.º DE CUENTA" }
};
type Props={language?:PaymentLanguage;userId:string|null;listings:ListingItem[];canAdmin:boolean;onPaymentReviewed?:(listingId:string,decision:"approved"|"rejected")=>void};
type Bank="BCA"|"BCN";
const bankDetails:Record<Bank,{name:string;short:string;accent:string;soft:string;holder:string;iban?:string;nib:string;account?:string;tagline:string}>={
 BCA:{name:"Banco Comercial do Atlântico",short:"BCA",accent:"#2563EB",soft:"#DBEAFE",holder:"José Nivaldo G. Oliveira",iban:"CV64 0003 0000 7050 3384 1017 6",nib:"000300007050338410176",tagline:"Transferência nacional e internacional"},
 BCN:{name:"Banco Cabo-verdiano de Negócios",short:"BCN",accent:"#DC2626",soft:"#FEE2E2",holder:"José Nivaldo G. Oliveira",account:"119418310001",nib:"000400000119418310146",tagline:"Transferência bancária nacional"}
};
const card:React.CSSProperties={display:"grid",gap:".7rem",padding:"1rem",borderRadius:16,border:"1px solid rgba(96,165,250,.28)",background:"rgba(15,27,46,.92)"};
const field:React.CSSProperties={padding:".75rem .85rem",borderRadius:10,border:"1px solid rgba(148,163,184,.35)",background:"#0B1424",color:"#F8FAFC",width:"100%"};
const action:React.CSSProperties={border:0,borderRadius:10,padding:".72rem 1rem",background:"linear-gradient(135deg,#2563EB,#1D4ED8)",color:"#fff",fontWeight:800,cursor:"pointer"};
const bankCard=(selected:boolean,color:string):React.CSSProperties=>({display:"grid",gap:".45rem",textAlign:"left",padding:"1rem",borderRadius:15,border:selected?"2px solid "+color:"1px solid rgba(148,163,184,.28)",background:selected?"linear-gradient(145deg,rgba(30,58,95,.95),rgba(11,20,36,.98))":"rgba(11,20,36,.72)",color:"#F8FAFC",cursor:"pointer",boxShadow:selected?"0 0 0 3px "+color+"22":"none",minWidth:0});
function CopyValue({label,value,language="pt"}: {label:string;value:string;language?:PaymentLanguage}){const [copied,setCopied]=useState(false);const t=(v:string)=>language==="pt"?v:translations[v]?.[language]??v;return <div style={{display:"grid",gap:".35rem",minWidth:0}}><span style={{fontSize:".72rem",fontWeight:800,color:"#94A3B8",letterSpacing:".06em"}}>{t(label)}</span><div style={{display:"flex",alignItems:"center",gap:".45rem",minWidth:0}}><code style={{fontSize:".82rem",color:"#F8FAFC",overflowWrap:"anywhere",flex:1}}>{value}</code><button type="button" onClick={()=>{void navigator.clipboard?.writeText(value);setCopied(true);window.setTimeout(()=>setCopied(false),1600)}} style={{border:"1px solid rgba(148,163,184,.3)",borderRadius:8,padding:".42rem .6rem",background:"#1E293B",color:"#E2E8F0",fontSize:".72rem",fontWeight:750,cursor:"pointer",whiteSpace:"nowrap"}}>{copied?t("Copiado ✓"):t("Copiar")}</button></div></div>}
function BankMark({bank}: {bank:Bank}){const d=bankDetails[bank];return <div style={{display:"flex",alignItems:"center",gap:".7rem"}}><div aria-hidden="true" style={{width:54,height:42,borderRadius:9,display:"grid",placeItems:"center",background:bank==="BCA"?"linear-gradient(135deg,#0B2450,#173D78)":"linear-gradient(135deg,#991B1B,#EF4444)",color:"#fff",fontWeight:950,fontSize:"1rem",letterSpacing:".04em",boxShadow:"inset 0 0 0 1px #FFFFFF30"}}>{bank==="BCA"?"BCA":"BCN"}</div><div style={{display:"grid",gap:".1rem"}}><strong style={{fontSize:".95rem",letterSpacing:".02em"}}>{d.short}</strong><span style={{fontSize:".7rem",color:"#AFC0D5",lineHeight:1.25}}>{d.name}</span></div></div>}
function BankDetails({bank,language="pt"}: {bank:Bank;language?:PaymentLanguage}){const d=bankDetails[bank];const t=(v:string)=>language==="pt"?v:translations[v]?.[language]??v;return <div style={{display:"grid",gap:".8rem",padding:"1rem",borderRadius:13,border:"1px solid "+d.accent+"55",background:"linear-gradient(145deg,#14243A,#0B1424)"}}><div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:".6rem",flexWrap:"wrap"}}><BankMark bank={bank}/><span style={{fontSize:".68rem",fontWeight:850,color:d.soft,background:d.accent+"33",padding:".35rem .55rem",borderRadius:99}}>{t("CONTA PARA TRANSFERÊNCIA")}</span></div><div style={{display:"grid",gap:".2rem"}}><span style={{fontSize:".7rem",color:"#94A3B8",fontWeight:800}}>{t("TITULAR DA CONTA")}</span><strong style={{color:"#F8FAFC"}}>{d.holder}</strong></div>{d.iban&&<CopyValue label="IBAN" value={d.iban} language={language}/>}<CopyValue label="NIB" value={d.nib} language={language}/>{d.account&&<CopyValue label="N.º DE CONTA" value={d.account} language={language}/>}<p style={{margin:0,color:"#AFC0D5",fontSize:".73rem",lineHeight:1.45}}>{t("Confirme os dados antes de transferir. O código CVC abaixo deve ser indicado na descrição/referência da transferência.")}</p></div>}
export default function ListingPaymentsPanel({userId,listings,canAdmin,onPaymentReviewed,language="pt"}:Props){
 const activeLanguage:PaymentLanguage=canAdmin?"pt":language;
 const t=(v:string)=>activeLanguage==="pt"?v:translations[v]?.[activeLanguage]??v;
 const [rows,setRows]=useState<PaymentRow[]>([]),[titles,setTitles]=useState<Record<string,string>>({}),[banks,setBanks]=useState<Record<string,Bank>>({}),[busy,setBusy]=useState<string|null>(null),[feedback,setFeedback]=useState("");
 const load=useCallback(async()=>{if(!userId&&!canAdmin){setRows([]);return;}let q=supabase.from("listing_payment_submissions").select("*").order("created_at",{ascending:false});if(!canAdmin&&userId)q=q.eq("user_id",userId);const {data,error}=await q;if(error){setFeedback(t("Falha ao carregar pedidos: ")+error.message);return;}const p=(data??[]) as PaymentRow[];setRows(p);const ids=[...new Set(p.map(x=>x.listing_id))];if(ids.length){const {data:l}=await supabase.from("listings").select("id,title").in("id",ids);setTitles(Object.fromEntries((l??[]).map(x=>[String(x.id),String(x.title)])));}},[userId,canAdmin,activeLanguage]);
 useEffect(()=>{void load()},[load]);
 const pendingListings=listings.filter(x=>x.listingStatus==="pending"&&x.paymentStatus==="pending"&&x.paymentMethod==="bank_transfer"&&!rows.some(r=>r.listing_id===x.id&&r.status==="pending"));
 async function requestCode(l:ListingItem){if(!userId||busy)return;setBusy(l.id);setFeedback("");const bank=banks[l.id]??"BCA";const {data,error}=await supabase.rpc("submit_listing_payment_code",{p_listing_id:l.id,p_bank:bank,p_channel:"site"});if(error)setFeedback(t("Não foi possível criar o pedido: ")+error.message);else{const code=(data as any)?.payment_code??(data as any)?.transfer_reference;setFeedback(t("Pedido registado. Valor: ")+Number((data as any)?.amount_cve??1500).toLocaleString("pt-PT")+" CVE. "+(code?t("Código CVC: ")+code:""));await load();}setBusy(null);}
 async function review(row:PaymentRow,decision:"approved"|"rejected"){if(!canAdmin||busy)return;setBusy(row.id);setFeedback("");const {error}=await supabase.rpc("review_listing_payment",{p_payment_id:row.id,p_decision:decision,p_admin_note:null});if(error)setFeedback(t("Falha na validação: ")+error.message);else{setFeedback(decision==="approved"?t("Pagamento confirmado; anúncio segue para moderação."):t("Pedido rejeitado."));onPaymentReviewed?.(row.listing_id,decision);}await load();setBusy(null);}
 if(!userId&&!canAdmin)return null;
 return <section style={{...card,marginBottom:"1rem"}}>
  <div><span style={{color:"#60A5FA",fontSize:".72rem",fontWeight:850,letterSpacing:".1em"}}>{t(canAdmin?"GESTÃO FINANCEIRA":"PAGAMENTOS")}</span><h2 style={{margin:".25rem 0",color:"#F8FAFC",fontSize:"1.25rem"}}>{t(canAdmin?"Pedidos de pagamento":"Pagamento por transferência")}</h2><p style={{margin:0,color:"#B5C3D8",fontSize:".84rem",lineHeight:1.55}}>{t(canAdmin?"Verifique a entrada real na conta bancária antes de confirmar.":"Escolha o banco e utilize os dados oficiais apresentados após gerar a referência de pagamento.")}</p></div>
  {feedback&&<div role="status" style={{color:"#93C5FD",fontSize:".84rem",padding:".7rem .8rem",borderRadius:9,background:"#1E3A5F66"}}>{feedback}</div>}
  {!canAdmin&&pendingListings.map(l=>{const selected=banks[l.id]??"BCA";return <div key={l.id} style={{...card,background:"#0B1424",borderColor:"rgba(148,163,184,.22)"}}>
   <strong style={{color:"#F8FAFC",fontSize:"1rem"}}>{l.title}</strong>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:".7rem"}}>
    {(["BCA","BCN"] as Bank[]).map(bank=><button key={bank} type="button" aria-pressed={selected===bank} onClick={()=>setBanks(v=>({...v,[l.id]:bank}))} style={bankCard(selected===bank,bankDetails[bank].accent)}><BankMark bank={bank}/><span style={{fontSize:".72rem",color:"#CBD5E1"}}>{t(bankDetails[bank].tagline)}</span><span style={{fontSize:".7rem",fontWeight:850,color:selected===bank?"#BFDBFE":"#94A3B8"}}>{selected===bank?t("✓ Banco selecionado"):t("Selecionar este banco")}</span></button>)}
   </div>
   <button disabled={busy===l.id} onClick={()=>void requestCode(l)} style={action}>{busy===l.id?t("A gerar…"):t("Gerar código CVC e continuar")}</button>
  </div>})}
  {!canAdmin&&pendingListings.length===0&&<p style={{color:"#94A3B8",fontSize:".84rem",margin:0}}>{t("Não há anúncios elegíveis para iniciar pagamento.")}</p>}
  {rows.length===0?<p style={{color:"#94A3B8",fontSize:".84rem",margin:0}}>{t("Não existem pedidos registados.")}</p>:rows.map(row=><div key={row.id} style={{...card,background:"#0B1424",borderColor:"rgba(148,163,184,.22)"}}>
   <div style={{display:"flex",justifyContent:"space-between",gap:".6rem",flexWrap:"wrap"}}><strong style={{color:"#F8FAFC"}}>{titles[row.listing_id]??t("Anúncio")} · {row.amount_cve.toLocaleString("pt-PT")} CVE</strong><strong style={{color:row.status==="approved"?"#34D399":row.status==="rejected"?"#F87171":"#FBBF24"}}>{row.status==="approved"?t("Confirmado"):row.status==="rejected"?t("Rejeitado"):t("Pendente")}</strong></div>
   <div style={{display:"flex",alignItems:"center",gap:".65rem",flexWrap:"wrap",color:"#B5C3D8",fontSize:".82rem"}}><BankMark bank={row.bank}/><span>{new Date(row.created_at).toLocaleString(activeLanguage==="en"?"en-GB":activeLanguage==="fr"?"fr-FR":activeLanguage==="es"?"es-ES":"pt-PT")}</span><span>· {row.submitted_via==="whatsapp"?"WhatsApp":t("Site")}</span></div>
   {row.payment_code&&<div style={{display:"flex",alignItems:"center",gap:".6rem",flexWrap:"wrap"}}><div style={{display:"grid",gap:".2rem",flex:1}}><span style={{fontSize:".7rem",color:"#94A3B8",fontWeight:800}}>{t("CÓDIGO CVC / REFERÊNCIA")}</span><strong style={{fontSize:"1.35rem",letterSpacing:".1em",color:"#FDE68A"}}>{row.payment_code}</strong></div><button type="button" style={{...action,background:"#334155"}} onClick={()=>void navigator.clipboard?.writeText(row.payment_code??"")}>{t("Copiar código")}</button></div>}
   {row.status==="pending"&&!canAdmin&&<BankDetails bank={row.bank} language={activeLanguage}/>}
   <div style={{color:"#CBD5E1",fontSize:".82rem"}}>{t("Referência:")} {row.transfer_reference||row.payment_code||"—"}</div>{row.admin_note&&<p style={{margin:0,color:"#CBD5E1",fontSize:".82rem"}}>{t("Nota:")} {row.admin_note}</p>}
   {canAdmin&&row.status==="pending"&&<div style={{display:"flex",gap:".5rem",flexWrap:"wrap"}}><button disabled={busy===row.id} onClick={()=>void review(row,"approved")} style={{...action,background:"#047857"}}>{t("Confirmar crédito")}</button><button disabled={busy===row.id} onClick={()=>void review(row,"rejected")} style={{...action,background:"#991B1B"}}>{t("Rejeitar pedido")}</button></div>}
  </div>)}
 </section>;
}
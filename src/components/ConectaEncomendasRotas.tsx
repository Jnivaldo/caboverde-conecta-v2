import React, { useState } from "react";

const islands = ["Todas as ilhas", "Santiago", "São Vicente", "Sal", "Boa Vista", "Santo Antão", "São Nicolau", "Fogo", "Maio", "Brava"];
const routes = [
  {from:"Praia", island:"Santiago",to:"Tarrafal",dest:"Santiago",date:"Hoje",time:"15:30",kind:"Carro",space:"Bagagem e pequenas encomendas",price:"Sob consulta",emoji:"🚗"},
  {from:"Mindelo",island:"São Vicente",to:"Porto Novo",dest:"Santo Antão",date:"Amanhã",time:"09:00",kind:"Ferry / ligação",space:"Encomendas e volumes",price:"Sob consulta",emoji:"🚢"},
  {from:"Espargos",island:"Sal",to:"Santa Maria",dest:"Sal",date:"Sexta-feira",time:"11:00",kind:"Carrinha",space:"Volumes médios",price:"Sob consulta",emoji:"🚐"},
  {from:"São Filipe",island:"Fogo",to:"Praia",dest:"Santiago",date:"Sábado",time:"08:00",kind:"Transporte",space:"Encomendas",price:"Sob consulta",emoji:"📦"},
];
export default function ConectaEncomendasRotas(){
 const [origin,setOrigin]=useState("Todas as ilhas");const [destination,setDestination]=useState("Todas as ilhas");const [term,setTerm]=useState("");
 const filtered=routes.filter(r=>(origin==="Todas as ilhas"||r.island===origin)&&(destination==="Todas as ilhas"||r.dest===destination)&&(!term||[r.from,r.to,r.kind,r.space].join(" ").toLowerCase().includes(term.toLowerCase())));
 return <main style={{minHeight:"100vh",background:"#071426",color:"#eaf2ff",fontFamily:"inherit",padding:"clamp(16px,4vw,40px)"}}>
 <div style={{maxWidth:1120,margin:"auto"}}>
 <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}><a href="/" style={{color:"#a7c9ff",textDecoration:"none"}}>← CaboVerde Conecta</a><span style={{background:"#183453",border:"1px solid #31577c",padding:"7px 12px",borderRadius:30,fontSize:13}}>🔒 Pré-visualização privada</span></div>
 <section style={{padding:"44px 0 28px"}}><div style={{color:"#60a5fa",fontWeight:800,letterSpacing:2,fontSize:12}}>CONEXÕES ENTRE ILHAS</div><h1 style={{fontSize:"clamp(32px,5vw,52px)",lineHeight:1.08,margin:"12px 0",color:"#fff"}}>Conecta Encomendas<br/> &amp; Rotas</h1><p style={{maxWidth:680,color:"#b7c8df",fontSize:18,lineHeight:1.65}}>Descubra transportes e rotas disponíveis para enviar encomendas ou encontrar espaço de transporte entre municípios e ilhas de Cabo Verde.</p>
 <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:22}}>{["🧭 Rotas locais e interilhas","📦 Envio de encomendas","🤝 Contacto direto"].map(x=><span key={x} style={{padding:"10px 14px",borderRadius:12,border:"1px solid #29435e",background:"#10243a"}}>{x}</span>)}</div></section>
 <section style={{background:"#10243a",border:"1px solid #29435e",borderRadius:20,padding:20,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:12}}>
 <label style={{fontSize:13,color:"#c7d8eb"}}>Origem<select value={origin} onChange={e=>setOrigin(e.target.value)} style={selectStyle}>{islands.map(i=><option key={i}>{i}</option>)}</select></label>
 <label style={{fontSize:13,color:"#c7d8eb"}}>Destino<select value={destination} onChange={e=>setDestination(e.target.value)} style={selectStyle}>{islands.map(i=><option key={i}>{i}</option>)}</select></label>
 <label style={{fontSize:13,color:"#c7d8eb"}}>Pesquisar rota<input value={term} onChange={e=>setTerm(e.target.value)} placeholder="Município, tipo, destino…" style={selectStyle}/></label>
 </section>
 <section style={{marginTop:32}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"end",gap:10,flexWrap:"wrap"}}><h2 style={{fontSize:26,margin:0}}>Rotas disponíveis</h2><span style={{color:"#91a9c4"}}>{filtered.length} rotas de demonstração visual</span></div>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:16,marginTop:18}}>{filtered.map((r,i)=><article key={i} style={{background:"#10243a",border:"1px solid #29435e",borderRadius:18,padding:20}}>
 <div style={{fontSize:28}}>{r.emoji}</div><div style={{display:"flex",alignItems:"center",gap:10,margin:"18px 0"}}><div><strong style={{fontSize:20}}>{r.from}</strong><small style={{display:"block",color:"#91a9c4"}}>{r.island}</small></div><span style={{color:"#60a5fa",fontSize:20}}>→</span><div><strong style={{fontSize:20}}>{r.to}</strong><small style={{display:"block",color:"#91a9c4"}}>{r.dest}</small></div></div>
 <div style={{borderTop:"1px solid #29435e",paddingTop:14,color:"#c7d8eb",lineHeight:1.8}}>📅 {r.date} · {r.time}<br/>🚚 {r.kind}<br/>📦 {r.space}</div><div style={{marginTop:16,fontWeight:750,color:"#9ec5ff"}}>{r.price}</div><button type="button" onClick={()=>alert("Esta é uma pré-visualização de design. Os contactos e pedidos serão ativados após a fase de testes.")} style={{width:"100%",marginTop:14,padding:12,borderRadius:12,border:0,background:"#2875e3",color:"white",fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>Ver detalhes</button></article>)}</div>
 {filtered.length===0&&<p style={{color:"#b7c8df",padding:30}}>Nenhuma rota encontrada com estes filtros.</p>}</section>
 <section style={{marginTop:32,padding:24,borderRadius:18,background:"linear-gradient(135deg,#163655,#10243a)",border:"1px solid #31577c"}}><h2 style={{marginTop:0}}>Tem espaço para transportar?</h2><p style={{color:"#c7d8eb",lineHeight:1.6}}>Partilhe a sua rota e indique que tipo de encomendas pode transportar. O registo de rotas será ativado numa fase seguinte, depois dos testes.</p><button onClick={()=>alert("Registo de rotas ainda desativado nesta pré-visualização.")} style={{padding:"12px 18px",borderRadius:12,border:"1px solid #5b8cbd",background:"#214d78",color:"#fff",fontWeight:800,fontFamily:"inherit"}}>Publicar uma rota (em breve)</button></section>
 <footer style={{marginTop:36,color:"#819ab6",fontSize:13}}>Página em desenvolvimento privado · Sem dados reais, pagamentos ou envios registados.</footer></div></main>;
}
const selectStyle:React.CSSProperties={display:"block",width:"100%",marginTop:8,boxSizing:"border-box",padding:"12px",borderRadius:12,background:"#08192b",border:"1px solid #385571",color:"#f1f7ff",fontSize:15,fontFamily:"inherit"};

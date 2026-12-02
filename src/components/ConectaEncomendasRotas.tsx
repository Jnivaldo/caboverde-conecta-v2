import React, { useMemo, useState } from "react";

type TravelOffer = {
  id: number; mode: "Avião" | "Barco" | "Carro" | "Mota"; origin: string; destination: string;
  date: string; time: string; name: string; phone: string; notes: string;
};
const fieldStyle: React.CSSProperties = { display: "block", width: "100%", marginTop: 7, boxSizing: "border-box", padding: "12px 13px", borderRadius: 10, background: "#08192b", border: "1px solid #385571", color: "#f1f7ff", fontSize: 15, fontFamily: "inherit" };
const labelStyle: React.CSSProperties = { display: "block", color: "#d4e1f0", fontSize: 13, fontWeight: 650 };
export default function ConectaEncomendasRotas() {
  const [offers, setOffers] = useState<TravelOffer[]>([]);
  const [mode, setMode] = useState<"Avião" | "Barco" | "Carro" | "Mota">("Avião");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [filterMode, setFilterMode] = useState("Todos");
  const [filterOrigin, setFilterOrigin] = useState("");
  const [filterDestination, setFilterDestination] = useState("");
  const [notice, setNotice] = useState("");
  const filtered = useMemo(() => offers.filter(o =>
    (filterMode === "Todos" || o.mode === filterMode) &&
    (o.origin.toLowerCase().includes(filterOrigin.toLowerCase())) &&
    (o.destination.toLowerCase().includes(filterDestination.toLowerCase()))
  ), [offers, filterMode, filterOrigin, filterDestination]);

  function publish(e: React.FormEvent) {
    e.preventDefault();
    if (!origin || !destination || origin === destination || !date || !time || !name.trim() || !phone.trim()) {
      setNotice("Preencha todos os campos obrigatórios e escolha localidades diferentes.");
      return;
    }
    setOffers(current => [{ id: Date.now(), mode, origin, destination, date, time, name: name.trim(), phone: phone.trim(), notes: notes.trim() }, ...current]);
    setNotice("Oferta adicionada apenas a esta pré-visualização. Ainda não foi publicada no site nem guardada numa conta.");
    setOrigin(""); setDestination(""); setDate(""); setTime(""); setName(""); setPhone(""); setNotes("");
  }
  function phoneDigits(value: string) { return value.replace(/[^0-9]/g, ""); }

  return <main style={{ minHeight: "100vh", background: "#071426", color: "#eaf2ff", fontFamily: "inherit", padding: "clamp(16px,4vw,40px)" }}>
    <div style={{ maxWidth: 1120, margin: "auto" }}>
      <a href="/" style={{ color: "#a7c9ff", textDecoration: "none" }}>← CaboVerde Conecta</a>
      <section style={{ padding: "42px 0 26px" }}>
        <div style={{ color: "#60a5fa", fontWeight: 800, letterSpacing: 2, fontSize: 12 }}>LIGAÇÃO ENTRE VIAJANTES E INTERESSADOS</div>
        <h1 style={{ fontSize: "clamp(32px,5vw,50px)", lineHeight: 1.08, margin: "12px 0", color: "#fff" }}>Encomendas &amp; Rotas</h1>
        <p style={{ maxWidth: 720, color: "#c1d0e2", fontSize: 18, lineHeight: 1.65 }}>Vai viajar de avião, barco, carro ou mota? Partilhe o seu percurso e indique se tem disponibilidade para levar uma encomenda, dentro das regras aplicáveis. Quem estiver interessado poderá contactar diretamente consigo.</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
          {["✈️ Avião", "🚢 Barco", "🚗 Carro", "🏍️ Mota", "🤝 Contacto direto"].map(x => <span key={x} style={{ padding: "9px 13px", borderRadius: 10, border: "1px solid #29435e", background: "#10243a" }}>{x}</span>)}
        </div>
      </section>

      <section style={{ background: "#10243a", border: "1px solid #31506d", borderRadius: 18, padding: "20px clamp(15px,3vw,26px)", marginBottom: 28 }}>
        <h2 style={{ margin: "0 0 8px", fontSize: 23 }}>Como funciona</h2>
        <p style={{ color: "#c1d0e2", lineHeight: 1.65, margin: 0 }}>O viajante publica a data, hora, percurso e contacto. A pessoa interessada contacta-o diretamente. Os dois combinam entre si as condições, o preço, a entrega e o pagamento.</p>
        <p style={{ color: "#fbbf24", lineHeight: 1.6, margin: "12px 0 0", fontWeight: 650 }}>O CaboVerde Conecta limita-se a divulgar as ofertas e facilitar o contacto. Não recebe nem transporta encomendas, não gere pagamentos e não acompanha acordos ou entregas. As pessoas devem confirmar que o meio de transporte e o operador aceitam a mercadoria.</p>
      </section>

      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: 22, alignItems: "start" }}>
        <form onSubmit={publish} style={{ background: "#10243a", border: "1px solid #31506d", borderRadius: 18, padding: 22 }}>
          <h2 style={{ margin: "0 0 5px", fontSize: 23 }}>Publicar uma viagem</h2>
          <p style={{ color: "#9fb4cb", margin: "0 0 18px", fontSize: 14 }}>Indique os seus dados para que possam entrar em contacto consigo.</p>
          <label style={labelStyle}>Meio de transporte<select value={mode} onChange={e => setMode(e.target.value as "Avião" | "Barco" | "Carro" | "Mota")} style={fieldStyle}><option>Avião</option><option>Barco</option><option>Carro</option><option>Mota</option></select></label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 13 }}>
            <label style={labelStyle}>Origem (localidade / ilha)<input required maxLength={100} value={origin} onChange={e => setOrigin(e.target.value)} placeholder="Ex.: Praia, Santiago" style={fieldStyle} /></label>
            <label style={labelStyle}>Destino (localidade / ilha)<input required maxLength={100} value={destination} onChange={e => setDestination(e.target.value)} placeholder="Ex.: Tarrafal, Santiago" style={fieldStyle} /></label>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 13 }}>
            <label style={labelStyle}>Data da viagem<input required type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={e => setDate(e.target.value)} style={fieldStyle} /></label>
            <label style={labelStyle}>Hora prevista<input required type="time" value={time} onChange={e => setTime(e.target.value)} style={fieldStyle} /></label>
          </div>
          <label style={{ ...labelStyle, marginTop: 13 }}>Nome<input required maxLength={80} value={name} onChange={e => setName(e.target.value)} placeholder="Como gostaria de ser identificado" style={fieldStyle} /></label>
          <label style={{ ...labelStyle, marginTop: 13 }}>Telefone / WhatsApp<input required type="tel" maxLength={24} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+238 ..." style={fieldStyle} /></label>
          <label style={{ ...labelStyle, marginTop: 13 }}>Disponibilidade ou observações (opcional)<textarea maxLength={400} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Ex.: Tenho espaço para uma pequena encomenda. Condições a combinar diretamente." rows={3} style={{ ...fieldStyle, resize: "vertical" }} /></label>
          <button type="submit" style={{ width: "100%", marginTop: 18, padding: 13, borderRadius: 11, border: 0, background: "#2875e3", color: "white", fontWeight: 800, cursor: "pointer", fontSize: 15, fontFamily: "inherit" }}>Adicionar oferta de viagem</button>
          {notice && <p role="status" style={{ color: "#bfdbfe", fontSize: 13, lineHeight: 1.5, marginBottom: 0 }}>{notice}</p>}
          <p style={{ color: "#91a9c4", fontSize: 12, lineHeight: 1.5, marginBottom: 0 }}>Ao publicar no serviço definitivo, o seu nome e contacto serão apresentados aos visitantes. Publique apenas dados que aceita partilhar.</p>
        </form>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 10, flexWrap: "wrap" }}>
            <div><h2 style={{ fontSize: 23, margin: "0 0 5px" }}>Viagens disponíveis</h2><p style={{ color: "#9fb4cb", fontSize: 13, margin: 0 }}>Contacte diretamente a pessoa que publicou.</p></div>
            <span style={{ color: "#91a9c4", fontSize: 13 }}>{filtered.length} ofertas nesta sessão</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 10, margin: "15px 0" }}>
            <select aria-label="Filtrar transporte" value={filterMode} onChange={e => setFilterMode(e.target.value)} style={fieldStyle}><option>Todos</option><option>Avião</option><option>Barco</option><option>Carro</option><option>Mota</option></select>
            <input aria-label="Filtrar origem" value={filterOrigin} onChange={e => setFilterOrigin(e.target.value)} placeholder="Filtrar origem" style={fieldStyle} />
            <input aria-label="Filtrar destino" value={filterDestination} onChange={e => setFilterDestination(e.target.value)} placeholder="Filtrar destino" style={{ ...fieldStyle, gridColumn: "1 / -1" }} />
          </div>
          {filtered.length === 0 ? <div style={{ background: "#10243a", border: "1px dashed #45617d", borderRadius: 16, padding: 24, textAlign: "center" }}><div style={{ fontSize: 32 }}>🧭</div><h3 style={{ margin: "10px 0 6px" }}>Ainda não há viagens publicadas</h3><p style={{ color: "#9fb4cb", margin: 0, lineHeight: 1.5, fontSize: 14 }}>Quando alguém publicar uma viagem, a oferta aparecerá aqui. Não mostramos viagens fictícias.</p></div> :
            <div style={{ display: "grid", gap: 13 }}>{filtered.map(o => <article key={o.id} style={{ background: "#10243a", border: "1px solid #31506d", borderRadius: 16, padding: 18 }}>
              <div style={{ color: "#93c5fd", fontWeight: 750, fontSize: 13 }}>{o.mode === "Avião" ? "✈️ VIAGEM DE AVIÃO" : o.mode === "Barco" ? "🚢 VIAGEM DE BARCO" : o.mode === "Carro" ? "🚗 VIAGEM DE CARRO" : "🏍️ VIAGEM DE MOTA"}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "12px 0" }}><strong style={{ fontSize: 19 }}>{o.origin}</strong><span style={{ color: "#60a5fa" }}>→</span><strong style={{ fontSize: 19 }}>{o.destination}</strong></div>
              <div style={{ color: "#c1d0e2", fontSize: 14, lineHeight: 1.8 }}>📅 {o.date} · {o.time}<br />👤 {o.name}{o.notes && <><br />💬 {o.notes}</>}</div>
              <div style={{ display: "flex", gap: 9, marginTop: 15, flexWrap: "wrap" }}>
                <a href={`https://wa.me/${phoneDigits(o.phone)}`} target="_blank" rel="noreferrer" style={{ flex: 1, minWidth: 125, textAlign: "center", padding: 11, borderRadius: 10, background: "#16865b", color: "#fff", textDecoration: "none", fontWeight: 750, fontSize: 14 }}>WhatsApp</a>
                <a href={`tel:${o.phone}`} style={{ flex: 1, minWidth: 100, textAlign: "center", padding: 11, borderRadius: 10, background: "#214d78", color: "#fff", textDecoration: "none", fontWeight: 750, fontSize: 14 }}>Ligar</a>
              </div>
            </article>)}</div>}
        </div>
      </section>
      <footer style={{ marginTop: 32, paddingTop: 18, borderTop: "1px solid #29435e", color: "#91a9c4", fontSize: 12, lineHeight: 1.6 }}>
        CaboVerde Conecta é apenas uma plataforma de divulgação e contacto. Os utilizadores devem confirmar as regras de bagagem e transporte junto da companhia aérea, marítima ou do operador responsável, conforme o meio de transporte. Para viagens de carro ou mota, o percurso pode ser local ou inter-ilhas, conforme a ligação disponível. Qualquer acordo é feito diretamente entre as pessoas envolvidas.
        <div style={{ marginTop: 8, color: "#6f89a6" }}>Pré-visualização privada · As ofertas criadas aqui existem apenas durante esta sessão e não são guardadas.</div>
      </footer>
    </div>
  </main>;
}

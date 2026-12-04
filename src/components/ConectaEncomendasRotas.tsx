import React, { useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { useLanguage } from "../lib/i18n";

type TravelMode = "Avião" | "Barco" | "Carro" | "Mota";
type TravelStatus = "open" | "received" | "closed" | "expired";
type TravelOffer = {
  id: string; owner_id: string; mode: TravelMode; origin: string; destination: string;
  travel_date: string; travel_time: string; arrival_date: string; arrival_time: string; display_name: string; phone: string;
  notes: string; status: TravelStatus; created_at: string;
};
const caboVerdeLocations = [
  "Porto Novo — Santo Antão", "Ribeira Grande — Santo Antão", "Ponta do Sol — Santo Antão", "Ribeira das Patas — Santo Antão", "Paul — Santo Antão", "Vila das Pombas — Santo Antão", "Janela — Santo Antão", "Ribeira da Cruz — Santo Antão",
  "Mindelo — São Vicente", "São Pedro — São Vicente", "Calhau — São Vicente", "Salamansa — São Vicente",
  "Ribeira Brava — São Nicolau", "Tarrafal de São Nicolau — São Nicolau", "Preguiça — São Nicolau",
  "Espargos — Sal", "Santa Maria — Sal", "Palmeira — Sal", "Pedra de Lume — Sal", "Murdeira — Sal",
  "Sal Rei — Boa Vista", "Rabil — Boa Vista", "Povoação Velha — Boa Vista", "João Galego — Boa Vista", "Fundo das Figueiras — Boa Vista",
  "Vila do Maio — Maio", "Calheta — Maio", "Morro — Maio", "Barreiro — Maio",
  "Praia — Santiago", "Cidade Velha — Santiago", "Ribeira Grande de Santiago — Santiago", "São Domingos — Santiago", "São Lourenço dos Órgãos — Santiago", "São Salvador do Mundo — Santiago", "Santa Catarina — Santiago", "Assomada — Santiago", "Tarrafal — Santiago", "Calheta de São Miguel — Santiago", "Pedra Badejo — Santiago", "Santa Cruz — Santiago", "Picos — Santiago", "Rui Vaz — Santiago", "São Francisco — Santiago",
  "São Filipe — Fogo", "Mosteiros — Fogo", "Igreja — Fogo", "Cova Figueira — Fogo", "Ponta Verde — Fogo",
  "Nova Sintra — Brava", "Furna — Brava", "Nossa Senhora do Monte — Brava", "Cachaço — Brava"
];

const travelModes: { name: TravelMode; image: string; description: string }[] = [
  { name: "Avião", image: "https://media.aeroxplorer.com/large/e8W5qXS20tQQ2675WAAo.jpg", description: "Viagens aéreas" },
  { name: "Barco", image: "https://static.expressodasilhas.cv/media/2026/02/1772100456846.normal.jpeg", description: "Ligações marítimas" },
  { name: "Carro", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85", description: "Percursos por estrada" },
  { name: "Mota", image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85", description: "Deslocações de mota" },
];
const panel: React.CSSProperties = { background: "#10182A", border: "1px solid rgba(181,195,216,.18)", borderRadius: 18, boxShadow: "0 12px 32px rgba(0,0,0,.16)" };
const field: React.CSSProperties = { display: "block", width: "100%", boxSizing: "border-box", marginTop: 7, padding: "12px 13px", borderRadius: 10, border: "1px solid rgba(181,195,216,.24)", background: "#151F33", color: "#F8FAFC", fontSize: 14, fontFamily: "inherit", outlineColor: "#60A5FA" };
const label: React.CSSProperties = { display: "block", color: "#E2E8F0", fontSize: 13, fontWeight: 650 };
const muted: React.CSSProperties = { color: "#B5C3D8" };

type Props = { user: User | null; isAdmin: boolean; onAuthClick: () => void };

export default function ConectaEncomendasRotas({ user, isAdmin, onAuthClick }: Props) {
  const { t } = useLanguage();
  const [offers, setOffers] = useState<TravelOffer[]>([]);
  const [mode, setMode] = useState<TravelMode>("Avião");
  const [origin, setOrigin] = useState(""); const [destination, setDestination] = useState("");
  const [date, setDate] = useState(""); const [time, setTime] = useState("");
  const [arrivalDate, setArrivalDate] = useState(""); const [arrivalTime, setArrivalTime] = useState("");
  const [name, setName] = useState(user?.user_metadata?.full_name || "");
  const [phone, setPhone] = useState(""); const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [filterMode, setFilterMode] = useState("Todos"); const [filterOrigin, setFilterOrigin] = useState(""); const [filterDestination, setFilterDestination] = useState("");
  const [notice, setNotice] = useState(""); const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loadOffers() {
    setLoading(true);
    const { data, error } = await supabase.from("travel_offers").select("id,owner_id,mode,origin,destination,travel_date,travel_time,arrival_date,arrival_time,display_name,phone,notes,status,created_at").in("status", ["open", "received"]).order("arrival_date", { ascending: true }).order("arrival_time", { ascending: true });
    if (error) setNotice("Não foi possível carregar as viagens neste momento. Tente novamente.");
    else setOffers((data ?? []) as TravelOffer[]);
    setLoading(false);
  }

  useEffect(() => { void loadOffers(); }, []);
  useEffect(() => { if (user?.user_metadata?.full_name && !name) setName(user.user_metadata.full_name); }, [user]);

  const filtered = useMemo(() => offers.filter(o =>
    (filterMode === "Todos" || o.mode === filterMode) &&
    o.origin.toLowerCase().includes(filterOrigin.toLowerCase()) &&
    o.destination.toLowerCase().includes(filterDestination.toLowerCase())
  ), [offers, filterMode, filterOrigin, filterDestination]);

  async function publish(e: React.FormEvent) {
    e.preventDefault();
    // Recheck the persisted Supabase session in case the parent auth state is still catching up.
    const { data: { session } } = await supabase.auth.getSession();
    const currentUser = user ?? session?.user ?? null;
    if (!currentUser) { setNotice("A sua sessão não está ativa. Entre na sua conta para publicar uma viagem."); onAuthClick(); return; }
    if (!origin.trim() || !destination.trim() || origin.trim().toLowerCase() === destination.trim().toLowerCase() || !date || !time || !arrivalDate || !arrivalTime || !name.trim() || !phone.trim() || !consent) {
      setNotice("Preencha os campos obrigatórios, indique localidades diferentes e autorize a divulgação do contacto."); return;
    }
    if (arrivalDate < date || (arrivalDate === date && arrivalTime <= time)) { setNotice("A data e hora previstas de chegada devem ser posteriores à partida."); return; }
    setBusy(true); setNotice("");
    const { error } = await supabase.from("travel_offers").insert({
      owner_id: currentUser.id, mode, origin: origin.trim(), destination: destination.trim(),
      travel_date: date, travel_time: time, arrival_date: arrivalDate, arrival_time: arrivalTime, display_name: name.trim(), phone: phone.trim(),
      notes: notes.trim(), contact_consent: true, status: "open",
    });
    setBusy(false);
    if (error) { setNotice("Não foi possível publicar a viagem. Verifique a sessão e tente novamente."); return; }
    setNotice("Viagem publicada com sucesso.");
    setOrigin(""); setDestination(""); setDate(""); setTime(""); setArrivalDate(""); setArrivalTime(""); setPhone(""); setNotes(""); setConsent(false);
    await loadOffers();
  }


  async function closeOffer(offer: TravelOffer) {
    if (!user || offer.owner_id !== user.id || offer.status !== "open") return;
    if (!window.confirm("Pretende encerrar esta oferta de viagem?")) return;
    const { error } = await supabase.from("travel_offers").update({ status: "closed", updated_at: new Date().toISOString() }).eq("id", offer.id).eq("owner_id", user.id);
    if (error) setNotice("Não foi possível encerrar a oferta.");
    else { setNotice("Oferta encerrada."); await loadOffers(); }
  }

  async function deleteOffer(offer: TravelOffer) {
    if (!user || (!isAdmin && offer.owner_id !== user.id)) return;
    if (!window.confirm(isAdmin && offer.owner_id !== user.id ? "ATENÇÃO: eliminar definitivamente esta rota de outro utilizador? Esta ação não pode ser anulada." : "Eliminar definitivamente esta oferta?")) return;
    let query = supabase.from("travel_offers").delete().eq("id", offer.id);
    if (!isAdmin) query = query.eq("owner_id", user.id);
    const { error } = await query;
    if (error) setNotice("Não foi possível eliminar a oferta.");
    else { setNotice("Oferta eliminada."); await loadOffers(); }
  }

  const digits = (value: string) => value.replace(/[^0-9]/g, "");
  const whatsappNumber = (value: string) => { const normalized = digits(value); if (normalized.startsWith("00238")) return normalized.slice(2); return normalized.startsWith("238") ? normalized : normalized.length === 7 ? `238${normalized}` : normalized; };
  const modeImage = (value: TravelMode) => travelModes.find(item => item.name === value)?.image;

  return <main style={{ minHeight: "100vh", background: "#0B1220", color: "#F8FAFC", fontFamily: "system-ui, -apple-system, sans-serif", padding: "clamp(16px,4vw,42px)" }}>
    <div style={{ maxWidth: 1180, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <a href="/" style={{ color: "#93C5FD", textDecoration: "none", fontSize: 14, fontWeight: 650 }}>← Voltar à página principal</a>
        <button type="button" onClick={onAuthClick} style={{ padding: "10px 16px", borderRadius: 10, border: "1px solid rgba(96,165,250,.5)", background: "#1D4ED8", color: "#fff", fontWeight: 800, cursor: "pointer" }}>{user ? "Minha conta" : "Entrar na minha conta"}</button>
      </div>
      <header style={{ padding: "38px 0 28px" }}>
        <div style={{ color: "#60A5FA", fontSize: 12, fontWeight: 800, letterSpacing: "0.13em" }}>CONECTAR PERCURSOS E OPORTUNIDADES</div>
        <h1 style={{ margin: "12px 0 10px", color: "#F8FAFC", fontSize: "clamp(2rem,5vw,3.25rem)", lineHeight: 1.08, letterSpacing: "-.035em", fontWeight: 850 }}>Encomendas &amp; Rotas</h1>
        <p style={{ ...muted, maxWidth: 760, fontSize: "1.05rem", lineHeight: 1.75, margin: 0 }}>Vai viajar e tem disponibilidade para levar uma encomenda? Partilhe o seu percurso. Quem estiver interessado poderá contactar diretamente consigo para combinar os detalhes.</p>
      </header>

      <section aria-label="Meios de transporte" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,210px),1fr))", gap: 15, marginBottom: 26 }}>
        {travelModes.map(item => <button key={item.name} type="button" onClick={() => setMode(item.name)} aria-pressed={mode === item.name} style={{ ...panel, padding: 0, overflow: "hidden", textAlign: "left", cursor: "pointer", border: mode === item.name ? "2px solid #60A5FA" : "1px solid rgba(181,195,216,.18)", boxShadow: mode === item.name ? "0 0 0 3px rgba(96,165,250,.13)" : panel.boxShadow, color: "#F8FAFC", fontFamily: "inherit" }}>
          <div style={{ height: 126, overflow: "hidden", background: "#151F33" }}><img src={item.image} alt={item.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div>
          <div style={{ padding: "13px 15px 15px" }}><div style={{ fontSize: 16, fontWeight: 800 }}>{item.name}</div><div style={{ ...muted, fontSize: 12, marginTop: 4 }}>{item.description}</div></div>
        </button>)}
      </section>

      <section style={{ ...panel, padding: "20px clamp(16px,3vw,26px)", marginBottom: 26 }}>
        <h2 style={{ margin: "0 0 8px", fontSize: 21, fontWeight: 800, letterSpacing: "-.02em" }}>Como funciona</h2>
        <p style={{ ...muted, lineHeight: 1.7, margin: 0 }}>O viajante publica a data, hora, percurso e contacto. A pessoa interessada contacta-o diretamente. Os dois combinam entre si as condições, o preço, a entrega e o pagamento.</p>
        <p style={{ color: "#FCD34D", lineHeight: 1.65, margin: "11px 0 0", fontWeight: 650, fontSize: 13 }}>O CaboVerde Conecta limita-se a divulgar as ofertas e facilitar o contacto. Não recebe nem transporta encomendas, não gere pagamentos e não acompanha acordos ou entregas. Confirme sempre se o meio de transporte e o operador aceitam a mercadoria.</p>
      </section>

      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: 22, alignItems: "start" }}>
        <form onSubmit={publish} style={{ ...panel, padding: "22px clamp(16px,3vw,24px)" }}>
          <h2 style={{ margin: "0 0 5px", fontSize: 21, fontWeight: 800, letterSpacing: "-.02em" }}>{t("Publicar uma viagem")}</h2>
          <p style={{ ...muted, margin: "0 0 19px", fontSize: 13, lineHeight: 1.6 }}>{user ? "A oferta ficará associada à sua conta." : "Entre na sua conta para publicar uma viagem."}</p>
          <label style={label}>{t("Meio de transporte")}<select value={mode} onChange={e => setMode(e.target.value as TravelMode)} style={field}>{travelModes.map(item => <option key={item.name}>{item.name}</option>)}</select></label>
          <datalist id="cabo-verde-localidades">{caboVerdeLocations.map(location => <option key={location} value={location} />)}</datalist>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: 12, marginTop: 14 }}>
            <label style={label}>{t("Origem")}<input required list="cabo-verde-localidades" maxLength={100} value={origin} onChange={e => setOrigin(e.target.value)} placeholder={t("Pesquisar ou selecionar localidade")} style={field} /></label>
            <label style={label}>{t("Destino")}<input required list="cabo-verde-localidades" maxLength={100} value={destination} onChange={e => setDestination(e.target.value)} placeholder={t("Pesquisar ou selecionar localidade")} style={field} /></label>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: 12, marginTop: 14 }}>
            <label style={label}>{t("Data da partida")}<input required type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={e => setDate(e.target.value)} style={field} /></label>
            <label style={label}>{t("Hora da partida")}<input required type="time" value={time} onChange={e => setTime(e.target.value)} style={field} /></label>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: 12, marginTop: 14 }}>
            <label style={label}>{t("Data prevista de chegada")}<input required type="date" min={date || new Date().toISOString().slice(0,10)} value={arrivalDate} onChange={e => setArrivalDate(e.target.value)} style={field} /></label>
            <label style={label}>{t("Hora prevista de chegada")}<input required type="time" value={arrivalTime} onChange={e => setArrivalTime(e.target.value)} style={field} /></label>
          </div>
          <label style={{ ...label, marginTop: 14 }}>{t("Nome")}<input required maxLength={80} value={name} onChange={e => setName(e.target.value)} placeholder={t("Como gostaria de ser identificado")} style={field} /></label>
          <label style={{ ...label, marginTop: 14 }}>{t("Telefone / WhatsApp")}<input required type="tel" maxLength={24} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+238 ..." style={field} /></label>
          <label style={{ ...label, marginTop: 14 }}>{t("Disponibilidade ou observações (opcional)")}<textarea maxLength={400} value={notes} onChange={e => setNotes(e.target.value)} placeholder={t("Ex.: Tenho espaço para uma pequena encomenda. Condições a combinar diretamente.")} rows={3} style={{ ...field, resize: "vertical" }} /></label>
          <label style={{ display: "flex", alignItems: "flex-start", gap: 9, marginTop: 15, color: "#D7E6F4", fontSize: 12, lineHeight: 1.55 }}>
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ marginTop: 2 }} />
            {t("Autorizo que o meu nome e contacto sejam apresentados publicamente nesta oferta para permitir o contacto direto.")}
          </label>
          <button type="submit" disabled={busy} style={{ width: "100%", marginTop: 18, padding: "13px 16px", borderRadius: 10, border: 0, background: busy ? "#475569" : "linear-gradient(135deg,#2563EB,#1D4ED8)", color: "#fff", fontWeight: 800, cursor: busy ? "wait" : "pointer", fontSize: 14, fontFamily: "inherit", boxShadow: "0 8px 18px rgba(37,99,235,.22)" }}>{busy ? t("A guardar…") : t("Publicar viagem")}</button>
          {!user && <button type="button" onClick={onAuthClick} style={{ width: "100%", marginTop: 9, padding: 12, borderRadius: 10, border: "1px solid rgba(181,195,216,.25)", background: "#151F33", color: "#E2E8F0", fontWeight: 700, cursor: "pointer" }}>{t("Entrar na minha conta")}</button>}
          {notice && <p role="status" style={{ color: "#BFDBFE", fontSize: 13, lineHeight: 1.55, marginBottom: 0 }}>{notice}</p>}
          <p style={{ color: "#94A3B8", fontSize: 12, lineHeight: 1.55, marginBottom: 0 }}>{t("Só publique contactos que aceita partilhar. Não envie artigos proibidos ou perigosos e confirme os limites e regras do operador.")}</p>
        </form>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 10, flexWrap: "wrap" }}>
            <div><h2 style={{ fontSize: 21, fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 5px" }}>{t("Viagens disponíveis")}</h2><p style={{ ...muted, fontSize: 13, margin: 0 }}>{t("Contacte diretamente a pessoa que publicou.")}</p></div>
            <span style={{ color: "#94A3B8", fontSize: 12 }}>{filtered.length} ofertas</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 10, margin: "15px 0" }}>
            <select aria-label={t("Filtrar transporte")} value={filterMode} onChange={e => setFilterMode(e.target.value)} style={field}><option>{t("Todos")}</option>{travelModes.map(item => <option key={item.name}>{item.name}</option>)}</select>
            <input aria-label={t("Filtrar origem")} list="cabo-verde-localidades" value={filterOrigin} onChange={e => setFilterOrigin(e.target.value)} placeholder={t("Filtrar origem")} style={field} />
            <input aria-label={t("Filtrar destino")} list="cabo-verde-localidades" value={filterDestination} onChange={e => setFilterDestination(e.target.value)} placeholder={t("Filtrar destino")} style={{ ...field, gridColumn: "1 / -1" }} />
          </div>
          {loading ? <div style={{ ...panel, padding: 25, textAlign: "center", ...muted }}>{t("A carregar viagens…")}</div> : filtered.length === 0 ? <div style={{ ...panel, borderStyle: "dashed", padding: 25, textAlign: "center" }}><h3 style={{ margin: "0 0 7px", fontSize: 17 }}>{t("Ainda não há viagens publicadas")}</h3><p style={{ ...muted, margin: 0, lineHeight: 1.6, fontSize: 13 }}>{t("Quando alguém publicar uma viagem, a oferta aparecerá aqui. Não mostramos viagens fictícias.")}</p></div> :
            <div style={{ display: "grid", gap: 13 }}>{filtered.map(o => <article key={o.id} style={{ ...panel, overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 13, padding: 14, borderBottom: "1px solid rgba(181,195,216,.13)" }}>
                <img src={modeImage(o.mode)} alt="" style={{ width: 76, height: 58, objectFit: "cover", borderRadius: 9 }} />
                <div style={{ flex: 1 }}><div style={{ color: "#93C5FD", fontWeight: 800, fontSize: 12, letterSpacing: ".06em" }}>{t("VIAGEM DE")} {t(o.mode).toUpperCase()}</div><div style={{ color: "#BFDBFE", fontWeight: 750, fontSize: 12, marginTop: 5 }}>{t("ROTA PUBLICADA")}</div></div>
              </div>
              <div style={{ padding: 17 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", margin: "0 0 12px" }}><strong style={{ fontSize: 18 }}>{o.origin}</strong><span style={{ color: "#60A5FA" }}>→</span><strong style={{ fontSize: 18 }}>{o.destination}</strong></div>
                <div style={{ ...muted, fontSize: 13, lineHeight: 1.9 }}>{t("Partida:")} {o.travel_date} · {o.travel_time.slice(0,5)}<br />{t("Chegada prevista:")} {o.arrival_date} · {o.arrival_time.slice(0,5)}<br />{o.display_name}{o.notes && <><br />{o.notes}</>}</div>
                {<div style={{ display: "flex", gap: 9, marginTop: 15, flexWrap: "wrap" }}>
                  <a href={`https://wa.me/${whatsappNumber(o.phone)}?text=${encodeURIComponent(`Olá, vi a sua viagem de ${o.origin} para ${o.destination} no CaboVerde Conecta. Gostaria de combinar consigo os detalhes de uma encomenda. Ainda tem disponibilidade?`)}`} target="_blank" rel="noreferrer" style={{ flex: 1, minWidth: 125, textAlign: "center", padding: 11, borderRadius: 9, background: "#16865B", color: "#fff", textDecoration: "none", fontWeight: 750, fontSize: 13 }}>WhatsApp</a>
                  <a href={`tel:${o.phone}`} style={{ flex: 1, minWidth: 100, textAlign: "center", padding: 11, borderRadius: 9, background: "#243B5A", border: "1px solid rgba(181,195,216,.16)", color: "#fff", textDecoration: "none", fontWeight: 750, fontSize: 13 }}>{t("Ligar")}</a>
                </div>}
                {user && ((o.owner_id === user.id && o.status === "open") || isAdmin) && <div style={{ display: "flex", gap: 8, marginTop: 12 }}>{o.owner_id === user.id && o.status === "open" && <button type="button" onClick={() => void closeOffer(o)} style={{ flex: 1, padding: 9, borderRadius: 8, background: "#243B5A", border: "1px solid rgba(181,195,216,.2)", color: "#fff", cursor: "pointer" }}>{t("Encerrar oferta")}</button>}<button type="button" onClick={() => void deleteOffer(o)} style={{ padding: 9, borderRadius: 8, background: "#451A1A", border: "1px solid rgba(248,113,113,.25)", color: "#FECACA", cursor: "pointer" }}>{isAdmin && o.owner_id !== user.id ? "Eliminar rota (admin)" : "Eliminar"}</button></div>}
              </div>
            </article>)}</div>}
          {notice && <p role="status" style={{ color: "#BFDBFE", fontSize: 13, lineHeight: 1.55 }}>{notice}</p>}
        </div>
      </section>
      <footer style={{ marginTop: 32, paddingTop: 18, borderTop: "1px solid rgba(181,195,216,.16)", color: "#94A3B8", fontSize: 12, lineHeight: 1.7 }}>
        CaboVerde Conecta é apenas uma plataforma de divulgação e contacto. Os utilizadores devem confirmar as regras de bagagem e transporte junto da companhia aérea, marítima ou do operador responsável. Para viagens de carro ou mota, o percurso pode ser local ou inter-ilhas, conforme a ligação disponível. Qualquer acordo, incluindo a confirmação da entrega, é feito diretamente entre as pessoas envolvidas, fora da plataforma.
      </footer>
    </div>
  </main>;
}

import React, { useMemo, useRef, useState } from "react";
import FlightTrafficPanel from "./FlightTrafficPanel";
import ExchangeRatePanel from "./ExchangeRatePanel";
import EssentialServicesPanel from "./EssentialServicesPanel";

type Topic = "voos" | "navios" | "tempo" | "farmacias" | "saude" | "seguranca" | "musica" | "noticias" | "cambio";

const TOPICS: { id: Topic; label: string; icon: string; description: string }[] = [
  { id: "voos", label: "Voos", icon: "✈", description: "Acompanhe voos e consulte fontes de rastreamento." },
  { id: "navios", label: "Navios", icon: "船", description: "Consulte navios e movimentos marítimos." },
  { id: "tempo", label: "Tempo", icon: "☀", description: "Previsão meteorológica das ilhas." },
  { id: "farmacias", label: "Farmácias", icon: "✚", description: "Encontre farmácias e confirme os horários de serviço." },
  { id: "saude", label: "Saúde", icon: "＋", description: "Hospitais, centros de saúde e serviços de emergência." },
  { id: "seguranca", label: "Segurança", icon: "🚒", description: "Polícia, bombeiros e contactos úteis." },
  { id: "musica", label: "Música", icon: "♫", description: "Artistas, música e cultura cabo-verdiana." },
  { id: "noticias", label: "Notícias", icon: "▤", description: "Aceda às notícias publicadas pelos jornais." },
  { id: "cambio", label: "Câmbio", icon: "$", description: "Consulte a cotação de referência do dólar." },
];

const ISLANDS = [
  { name: "Santo Antão", town: "Porto Novo", lat: 17.08, lng: -25.17 },
  { name: "São Vicente", town: "Mindelo", lat: 16.86, lng: -24.98 },
  { name: "São Nicolau", town: "Ribeira Brava", lat: 16.62, lng: -24.30 },
  { name: "Sal", town: "Espargos", lat: 16.73, lng: -22.93 },
  { name: "Boa Vista", town: "Sal Rei", lat: 16.14, lng: -22.82 },
  { name: "Maio", town: "Porto Inglês", lat: 15.20, lng: -23.17 },
  { name: "Santiago", town: "Praia", lat: 15.08, lng: -23.62 },
  { name: "Fogo", town: "São Filipe", lat: 14.95, lng: -24.35 },
  { name: "Brava", town: "Nova Sintra", lat: 14.87, lng: -24.70 },
];

const SOURCES: Record<Topic, { title: string; note: string; links: { label: string; url: string; detail: string }[] }> = {
  voos: {
    title: "Rastreamento de voos",
    note: "As versões gratuitas são úteis para consulta individual. A incorporação automática de dados num portal comercial depende da licença do fornecedor.",
    links: [
      { label: "ADS-B.lol", url: "https://www.adsb.lol/", detail: "Mapa comunitário de aeronaves e dados abertos; confirmar condições de reutilização." },
      { label: "Flightradar24", url: "https://www.flightradar24.com/", detail: "Mapa de voos e aplicação móvel. A utilização gratuita é para consulta no site/app, não para recolha automática." },
      { label: "FlightAware", url: "https://www.flightaware.com/live/", detail: "Consulta de voos, horários e estado de viagens." },
    ],
  },
  navios: {
    title: "Rastreamento de navios",
    note: "A cobertura AIS depende de recetores costeiros e pode não mostrar navios em mar aberto. As páginas gratuitas servem para consulta; não autorizam automaticamente republicação dos dados.",
    links: [
      { label: "MarineTraffic", url: "https://www.marinetraffic.com/", detail: "Mapa de navios; plano gratuito com cobertura costeira e limites." },
      { label: "VesselFinder", url: "https://www.vesselfinder.com/", detail: "Mapa AIS e pesquisa de embarcações." },
      { label: "Open Waters AIS", url: "https://openwaters.io/ais/", detail: "Rede AIS aberta com acesso gratuito pessoal e condições próprias para uso comercial." },
    ],
  },
  tempo: {
    title: "Meteorologia das ilhas",
    note: "A página mostrará temperaturas mínimas e máximas e o estado do tempo assim que estiver ligada a uma fonte com licença adequada para uso comercial.",
    links: [
      { label: "Instituto Nacional de Meteorologia e Geofísica", url: "https://www.inmg.gov.cv/", detail: "Fonte meteorológica nacional." },
      { label: "Windy", url: "https://www.windy.com/", detail: "Mapas meteorológicos e vento para consulta." },
    ],
  },
  farmacias: {
    title: "Farmácias",
    note: "Os horários de abertura e os turnos devem ser confirmados com cada farmácia ou fonte oficial antes de serem apresentados como 'aberta agora'.",
    links: [{ label: "Farmácias perto da ilha escolhida", url: "https://www.google.com/maps/search/farm%C3%A1cias+Cabo+Verde/", detail: "Pesquisa de farmácias no Google Maps." }],
  },
  saude: {
    title: "Saúde e emergência",
    note: "Os locais serão organizados por ilha. Os contactos de emergência serão verificados antes da publicação.",
    links: [{ label: "Hospitais e centros de saúde", url: "https://www.google.com/maps/search/hospitais+Cabo+Verde/", detail: "Ver hospitais e centros de saúde no mapa." }],
  },
  seguranca: {
    title: "Polícia e bombeiros",
    note: "A localização de serviços será apresentada com morada e contacto confirmado. Em emergência, utilize os canais oficiais locais.",
    links: [
      { label: "Polícia", url: "https://www.google.com/maps/search/pol%C3%ADcia+Cabo+Verde/", detail: "Pesquisar esquadras e postos policiais." },
      { label: "Bombeiros", url: "https://www.google.com/maps/search/bombeiros+Cabo+Verde/", detail: "Pesquisar corporações de bombeiros." },
    ],
  },
  musica: {
    title: "Música e cultura cabo-verdiana",
    note: "Vamos destacar artistas, páginas oficiais, lançamentos, concertos e eventos por ilha, sempre com ligações para as fontes originais.",
    links: [
      { label: "YouTube", url: "https://www.youtube.com/results?search_query=m%C3%BAsica+cabo-verdiana", detail: "Descobrir música cabo-verdiana." },
      { label: "Spotify", url: "https://open.spotify.com/search/m%C3%BAsica%20cabo-verdiana", detail: "Ouvir artistas e playlists." },
    ],
  },
  noticias: {
    title: "Notícias de Cabo Verde",
    note: "Mostraremos títulos, resumos curtos e ligações para os jornais. O artigo completo continuará no site da publicação.",
    links: [
      { label: "Expresso das Ilhas", url: "https://expressodasilhas.cv/", detail: "Notícias nacionais e por tema." },
      { label: "A Nação", url: "https://www.anacao.cv/", detail: "Jornal cabo-verdiano." },
      { label: "Inforpress", url: "https://inforpress.cv/", detail: "Agência Cabo-verdiana de Notícias." },
    ],
  },
  cambio: {
    title: "Câmbio e conversão",
    note: "O valor será acompanhado pela fonte e pela hora da última atualização. O escudo cabo-verdiano mantém uma paridade fixa com o euro; o dólar varia face ao euro.",
    links: [
      { label: "XE — USD / CVE", url: "https://www.xe.com/currencyconverter/convert/?From=USD&To=CVE", detail: "Conversor de referência para dólar e escudo cabo-verdiano." },
      { label: "Banco de Cabo Verde", url: "https://www.bcv.cv/", detail: "Fonte institucional para informação cambial." },
    ],
  },
};

export default function InfoCaboVerdePage() {
  const [topic, setTopic] = useState<Topic>("voos");
  const [island, setIsland] = useState("Cabo Verde");
  const [zoom, setZoom] = useState(7);
  const [mapCenter, setMapCenter] = useState<{ lat: number; lng: number } | null>(null);
  const dragRef = useRef<{ pointerId: number; x: number; y: number; lat: number; lng: number } | null>(null);
  const mapContentRef = useRef<HTMLDivElement>(null);
  const active = useMemo(() => SOURCES[topic], [topic]);
  // Coordenadas evitam que o Google Maps abra o cartão de uma ficha de lugar no canto do mapa.
  const selectedIsland = ISLANDS.find(item => item.name === island);
  const baseLat = selectedIsland?.lat ?? 15.1;
  const baseLng = selectedIsland?.lng ?? -23.6;
  const mapLat = mapCenter?.lat ?? baseLat;
  const mapLng = mapCenter?.lng ?? baseLng;
  const mapUrl = "https://maps.google.com/maps?ll=" + mapLat + "," + mapLng + "&t=k&z=" + zoom + "&output=embed";
  const startMapDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest(".map-zoom, .aircraft-marker")) return;
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, lat: mapLat, lng: mapLng };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveMapDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !mapContentRef.current) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    mapContentRef.current.style.transform = "translate3d(" + dx + "px," + dy + "px,0)";
  };
  const endMapDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    const world = 256 * Math.pow(2, zoom);
    const lng = drag.lng - (dx / world) * 360;
    const mercator = Math.log(Math.tan(Math.PI / 4 + (drag.lat * Math.PI / 180) / 2)) + (dy / world) * 2 * Math.PI;
    const lat = (2 * Math.atan(Math.exp(mercator)) - Math.PI / 2) * 180 / Math.PI;
    dragRef.current = null;
    if (mapContentRef.current) mapContentRef.current.style.transform = "none";
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
      setMapCenter({ lat: Math.max(-85, Math.min(85, lat)), lng: Math.max(-180, Math.min(180, lng)) });
    }
  };

  return (
    <main className="info-page" style={{ maxWidth: "none", width: "100%", minHeight: "100vh", padding: "clamp(1rem,2.5vw,2rem)", background: "#07111F", color: "#F8FAFC" }}>
      <style>{`
        .info-page, .info-page button, .info-page select { font-family: system-ui, -apple-system, sans-serif; }
        .info-page * { box-sizing: border-box; }
        .info-page .info-chip { border:1px solid rgba(148,163,184,.22); background:#101D30; color:#DCE7F5; border-radius:12px; padding:.72rem .85rem; min-height:48px; cursor:pointer; display:flex; align-items:center; gap:.55rem; font-weight:700; white-space:nowrap; }
        .info-page .info-chip[aria-pressed="true"] { background:linear-gradient(135deg,#0D8060,#116B69); border-color:#49D6B1; color:white; box-shadow:0 5px 18px rgba(13,128,96,.22); }
        .info-page .island-chip { flex:0 0 auto; border:1px solid #344860; background:#13243A; color:#DCE7F5; border-radius:999px; padding:.52rem .82rem; font-size:.82rem; font-weight:750; cursor:pointer; transition:background .18s,border-color .18s; }
        .info-page .island-chip[aria-pressed="true"] { background:#123E3A; border-color:#43D6AC; color:#8FF0CE; }
        .info-page .island-chip:hover { border-color:#43D6AC; }
        .info-page .info-panel { background:#0D1A2B; border:1px solid rgba(148,163,184,.2); border-radius:18px; }
        .info-page .island-info-card { background:linear-gradient(145deg,#13263B,#0E1B2D); border:1px solid rgba(126,157,190,.22); border-radius:15px; padding:1rem; min-height:148px; display:flex; flex-direction:column; align-items:flex-start; gap:.55rem; }
        .info-page .island-info-card button { margin-top:auto; border:0; background:transparent; color:#5BE0B5; padding:.2rem 0; font-weight:800; cursor:pointer; }
        .info-page .status-pill { display:inline-flex; align-items:center; gap:.35rem; border:1px solid rgba(245,190,90,.3); background:rgba(245,190,90,.08); color:#F4CD83; border-radius:999px; padding:.28rem .55rem; font-size:.68rem; font-weight:800; letter-spacing:.03em; }
        .info-page .weather-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr)); gap:.65rem; }
        .info-page .weather-card { text-align:left; display:grid; gap:.55rem; padding:.9rem; border:1px solid rgba(120,158,190,.22); border-radius:14px; background:linear-gradient(145deg,#132840,#0D1B2C); color:#F1F6FC; cursor:pointer; min-height:145px; }
        .info-page .weather-card[aria-pressed="true"] { border-color:#43D6AC; background:linear-gradient(145deg,#123B3B,#10263A); box-shadow:inset 0 0 0 1px rgba(67,214,172,.15); }
        .info-page .weather-temp { display:flex; gap:.8rem; color:#B8C8D9; font-size:.78rem; }
        .info-page .weather-temp strong { color:#F1F6FC; font-size:1rem; }
        .info-page .traffic-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr)); gap:.75rem; }
        .info-page .traffic-card { display:flex; flex-direction:column; gap:.65rem; padding:1rem; border:1px solid rgba(120,158,190,.24); border-radius:15px; background:linear-gradient(145deg,#132840,#0D1B2C); min-height:190px; }
        .info-page .traffic-card a { margin-top:auto; display:inline-flex; align-items:center; gap:.4rem; color:#65E5BD; text-decoration:none; font-weight:800; }
        .info-page .traffic-state { display:inline-flex; align-items:center; width:max-content; border-radius:999px; padding:.28rem .55rem; background:rgba(245,190,90,.09); border:1px solid rgba(245,190,90,.28); color:#F4CD83; font-size:.68rem; font-weight:850; letter-spacing:.035em; }
        .info-page .info-link { display:flex; justify-content:space-between; gap:1rem; align-items:center; color:#E8F1FC; text-decoration:none; border:1px solid rgba(148,163,184,.16); border-radius:12px; padding:.85rem 1rem; background:rgba(255,255,255,.025); }
        .info-page .info-link:hover { border-color:#39C99B; background:rgba(56,214,160,.08); }
        .info-page .info-map { width:100%; height:clamp(420px,67vh,820px); border:0; border-radius:16px; background:#13243A; display:block; }
        .info-page .map-stage { position:relative; width:100%; height:clamp(420px,67vh,820px); overflow:hidden; border-radius:16px; }\n        .info-page .map-stage:active { cursor:grabbing !important; }\n        .info-page .map-content { position:absolute; inset:0; will-change:transform; }\n        .info-page .map-stage .info-map { pointer-events:none; }
        .info-page .map-zoom { position:absolute; z-index:2; top:14px; right:14px; display:grid; gap:6px; }
        .info-page .map-zoom button { width:44px; height:44px; border:1px solid rgba(15,23,42,.22); border-radius:10px; background:#fff; color:#0F172A; font-size:1.55rem; line-height:1; font-weight:700; box-shadow:0 2px 10px rgba(0,0,0,.24); cursor:pointer; }
        .info-page .map-zoom button:disabled { opacity:.45; cursor:not-allowed; }
        .info-page button:focus-visible,.info-page a:focus-visible,.info-page select:focus-visible { outline:3px solid #38D6A0; outline-offset:3px; }
        @media(max-width:700px) { .info-page { padding:.7rem !important; } .info-page .map-stage { height:68vh; min-height:470px; } .info-page .info-map { height:100%; min-height:0; border-radius:12px; } .info-page .info-links { grid-template-columns:1fr !important; } }
      `}</style>

      <div style={{ maxWidth: 1600, margin: "0 auto", display: "grid", gap: "1rem" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", padding: ".4rem .2rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: ".65rem", color: "#55E0B3", fontWeight: 900, letterSpacing: ".16em", fontSize: ".76rem" }}><span>●</span> CABOVERDE CONECTA <span style={{ color: "#64748B" }}>/</span> INFO</div>
            <h1 style={{ margin: ".35rem 0 .2rem", fontSize: "clamp(1.8rem,4vw,3rem)", lineHeight: 1.05, fontWeight: 900, letterSpacing: "-.04em" }}>INFO <span style={{ color: "#42D6A7" }}>CABO VERDE</span></h1>
            <p style={{ margin: 0, color: "#A9BBD0", fontSize: ".98rem" }}>O arquipélago num só lugar. Informação útil, todos os dias.</p>
          </div>
          <a href="/" style={{ color: "#CDE8E0", border: "1px solid rgba(56,214,160,.35)", background: "rgba(56,214,160,.08)", borderRadius: 12, padding: ".75rem 1rem", textDecoration: "none", fontWeight: 750 }}>← Voltar ao CaboVerde Conecta</a>
        </header>

        <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".8rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".8rem", flexWrap: "wrap" }}>
            <div><h2 style={{ margin: 0, fontSize: "1.12rem" }}>Escolha o que procura</h2><p style={{ margin: ".25rem 0 0", color: "#91A6BE", fontSize: ".84rem" }}>Selecione um tema para consultar as fontes disponíveis.</p></div>
            <span style={{ color: "#86EFAC", fontSize: ".75rem", fontWeight: 800, letterSpacing: ".08em" }}>9 TEMAS</span>
          </div>
          <div style={{ display: "flex", gap: ".55rem", overflowX: "auto", paddingBottom: ".2rem" }}>
            {TOPICS.map(item => <button key={item.id} className="info-chip" type="button" aria-pressed={topic === item.id} onClick={() => setTopic(item.id)}><span style={{ fontSize: "1.12rem" }}>{item.icon}</span>{item.label}</button>)}
          </div>
        </section>

                <ExchangeRatePanel />



        <section className="info-panel" style={{ padding: ".8rem", display: "grid", gap: ".7rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".8rem", flexWrap: "wrap", padding: ".2rem .2rem 0" }}>
            <div><h2 style={{ margin: 0, fontSize: "1.15rem" }}>Mapa de Cabo Verde</h2><p style={{ margin: ".25rem 0 0", color: "#91A6BE", fontSize: ".82rem" }}>Vista de satélite · escolha uma ilha para aproximar</p></div>
            <select value={island} onChange={e => { const next = e.target.value; setIsland(next); setMapCenter(null); setZoom(next === "Cabo Verde" ? 7 : 10); }} aria-label="Escolher ilha" style={{ background: "#14243A", color: "#F8FAFC", border: "1px solid #40536C", borderRadius: 10, padding: ".7rem .85rem", minWidth: 190 }}>
              <option value="Cabo Verde">Todo o arquipélago</option>{ISLANDS.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}
            </select>
          </div>
          <div style={{ display: "grid", gap: ".5rem" }}>
            <div style={{ color: "#91A6BE", fontSize: ".76rem", fontWeight: 750, letterSpacing: ".06em" }}>ATALHOS PARA AS ILHAS</div>
            <div style={{ display: "flex", gap: ".45rem", overflowX: "auto", padding: "0 0 .25rem" }} aria-label="Acesso rápido às ilhas">
              <button type="button" className="island-chip" aria-pressed={island === "Cabo Verde"} onClick={() => { setIsland("Cabo Verde"); setMapCenter(null); setZoom(7); }}>Todo o arquipélago</button>
              {ISLANDS.map(item => <button key={item.name} type="button" className="island-chip" aria-pressed={island === item.name} onClick={() => { setIsland(item.name); setMapCenter(null); setZoom(10); }}>{item.name}</button>)}
            </div>
          </div>
          <div className="map-stage" id="info-map-stage" onPointerDown={startMapDrag} onPointerMove={moveMapDrag} onPointerUp={endMapDrag} onPointerCancel={endMapDrag} style={{ cursor: "grab", touchAction: "none", userSelect: "none" }}>
            <div ref={mapContentRef} className="map-content">
              <iframe className="info-map" title="Mapa de satélite de Cabo Verde" src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen style={{ pointerEvents: "none" }} />
              <FlightTrafficPanel centerLat={mapLat} centerLng={mapLng} zoom={zoom} />
            </div>
            <div className="map-zoom" aria-label="Controlos de ampliação do mapa">
              <button type="button" onPointerDown={e => e.stopPropagation()} onClick={() => setZoom(current => Math.min(18, current + 1))} disabled={zoom >= 18} aria-label="Aumentar mapa" title="Aumentar mapa">+</button>
              <button type="button" onPointerDown={e => e.stopPropagation()} onClick={() => setZoom(current => Math.max(4, current - 1))} disabled={zoom <= 4} aria-label="Diminuir mapa" title="Diminuir mapa">−</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", color: "#8FA5BD", fontSize: ".76rem" }}><span>Mapa fornecido pelo Google Maps.</span><span>•</span><span>Arraste o mapa com o rato ou o dedo; o mapa e os aviões deslocam-se juntos. Use + e − para ampliar.</span></div>
        </section>

        <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".85rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".8rem", flexWrap: "wrap" }}>
            <div><div style={{ color: "#48D9AC", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>TEMPO NAS ILHAS</div><h2 style={{ margin: ".25rem 0", fontSize: "1.35rem" }}>Meteorologia de Cabo Verde</h2><p style={{ margin: 0, color: "#A9BBD0", fontSize: ".88rem", lineHeight: 1.5 }}>Escolha uma ilha para consultar a previsão e as temperaturas mínimas e máximas quando os dados oficiais estiverem ligados.</p></div>
            <span className="status-pill">● Fonte meteorológica por integrar</span>
          </div>
          <div className="weather-grid">
            {ISLANDS.map(item => <button key={item.name} type="button" className="weather-card" aria-pressed={island === item.name} onClick={() => { setIsland(item.name); setZoom(10); setTopic("tempo"); }}>
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem" }}><strong>{item.name}</strong><span style={{ fontSize: "1.4rem" }}>☀</span></span>
              <span style={{ color: "#93A9C1", fontSize: ".76rem" }}>{item.town}</span>
              <span className="weather-temp"><span>Mín. <strong>—°</strong></span><span>Máx. <strong>—°</strong></span></span>
              <span style={{ color: "#E9C77F", fontSize: ".7rem", fontWeight: 750 }}>A aguardar dados confirmados</span>
            </button>)}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: ".6rem" }}>
            <p style={{ margin: 0, color: "#8297AE", fontSize: ".74rem", lineHeight: 1.45 }}>Os traços indicam que ainda não há dados ligados. Não são previsões. Cada atualização futura mostrará a fonte e a hora de recolha.</p>
            <a href="https://www.inmg.gov.cv/" target="_blank" rel="noopener noreferrer" style={{ color: "#65E5BD", fontWeight: 800, textDecoration: "none" }}>Consultar INMG ↗</a>
          </div>
        </section>

        <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".9rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".8rem", flexWrap: "wrap" }}>
            <div>
              <div style={{ color: "#48D9AC", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>ATUALIDADE</div>
              <h2 style={{ margin: ".25rem 0", fontSize: "1.45rem" }}>Notícias</h2>
              <p style={{ margin: 0, color: "#A9BBD0", lineHeight: 1.5, fontSize: ".88rem" }}>Consulte as publicações de Cabo Verde. Pode escolher uma ilha para orientar a consulta nos jornais.</p>
            </div>
            <span className="status-pill">● Manchetes automáticas por integrar</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: ".7rem", flexWrap: "wrap" }}>
            <label htmlFor="news-island" style={{ color: "#DCE7F5", fontWeight: 750, fontSize: ".84rem" }}>Consultar por zona</label>
            <select id="news-island" value={island} onChange={e => setIsland(e.target.value)} style={{ background: "#14243A", color: "#F8FAFC", border: "1px solid #40536C", borderRadius: 10, padding: ".65rem .8rem", minWidth: 190 }}>
              <option value="Cabo Verde">Todo o país</option>{ISLANDS.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}
            </select>
            <span style={{ color: "#8297AE", fontSize: ".76rem" }}>{island === "Cabo Verde" ? "Visão nacional" : "Zona selecionada: " + island}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: ".7rem" }}>
            <article className="island-info-card">
              <strong style={{ color: "#F1F6FC", fontSize: "1rem" }}>Expresso das Ilhas</strong>
              <span style={{ color: "#A9BBD0", fontSize: ".82rem", lineHeight: 1.45 }}>Notícias, atualidade e análise. Consulte a publicação original e procure informação sobre {island === "Cabo Verde" ? "Cabo Verde" : island}.</span>
              <a href="https://expressodasilhas.cv/" target="_blank" rel="noopener noreferrer" style={{ marginTop: "auto", color: "#65E5BD", textDecoration: "none", fontWeight: 800 }}>Visitar publicação ↗</a>
            </article>
            <article className="island-info-card">
              <strong style={{ color: "#F1F6FC", fontSize: "1rem" }}>A Nação</strong>
              <span style={{ color: "#A9BBD0", fontSize: ".82rem", lineHeight: 1.45 }}>Jornal cabo-verdiano com cobertura nacional. Consulte as notícias e os artigos completos na fonte.</span>
              <a href="https://www.anacao.cv/" target="_blank" rel="noopener noreferrer" style={{ marginTop: "auto", color: "#65E5BD", textDecoration: "none", fontWeight: 800 }}>Visitar publicação ↗</a>
            </article>
            <article className="island-info-card">
              <strong style={{ color: "#F1F6FC", fontSize: "1rem" }}>Inforpress</strong>
              <span style={{ color: "#A9BBD0", fontSize: ".82rem", lineHeight: 1.45 }}>Agência Cabo-verdiana de Notícias. Consulte os despachos e atualizações publicados.</span>
              <a href="https://inforpress.cv/" target="_blank" rel="noopener noreferrer" style={{ marginTop: "auto", color: "#65E5BD", textDecoration: "none", fontWeight: 800 }}>Visitar publicação ↗</a>
            </article>
          </div>
          <p style={{ margin: 0, color: "#8297AE", fontSize: ".74rem", lineHeight: 1.45 }}>As manchetes e os resumos ainda não são importados automaticamente. Esta área não apresenta notícias inventadas; a integração será feita apenas com feeds, APIs ou autorização dos editores, mantendo o artigo completo no site de origem.</p>
        </section>

        <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".85rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".8rem", flexWrap: "wrap" }}>
            <div>
              <div style={{ color: "#48D9AC", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>CENTRO DE INFORMAÇÃO</div>
              <h2 style={{ margin: ".25rem 0", fontSize: "1.35rem" }}>{selectedIsland ? selectedIsland.name : "Cabo Verde"} <span style={{ color: "#8FA5BD", fontSize: ".92rem", fontWeight: 600 }}>{selectedIsland ? "· " + selectedIsland.town : "· Visão nacional"}</span></h2>
              <p style={{ margin: 0, color: "#A9BBD0", lineHeight: 1.5, fontSize: ".88rem" }}>Resumo dos serviços e atualizações disponíveis para esta zona.</p>
            </div>
            <span className="status-pill">● Ligações de dados em preparação</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: ".7rem" }}>
            <article className="island-info-card">
              <div style={{ color: "#8DE7CB", fontSize: "1.35rem" }}>☀</div>
              <strong style={{ color: "#F1F6FC" }}>Meteorologia</strong>
              <span style={{ color: "#A9BBD0", fontSize: ".82rem", lineHeight: 1.45 }}>Previsão e temperaturas mínimas e máximas, assim que a fonte autorizada estiver ligada.</span>
              <button type="button" onClick={() => setTopic("tempo")}>Consultar fontes meteorológicas →</button>
            </article>
            <article className="island-info-card">
              <div style={{ color: "#8DE7CB", fontSize: "1.35rem" }}>▤</div>
              <strong style={{ color: "#F1F6FC" }}>Notícias da ilha</strong>
              <span style={{ color: "#A9BBD0", fontSize: ".82rem", lineHeight: 1.45 }}>Manchetes e resumos com ligação direta às publicações originais.</span>
              <button type="button" onClick={() => setTopic("noticias")}>Ver fontes de notícias →</button>
            </article>
            <article className="island-info-card">
              <div style={{ color: "#8DE7CB", fontSize: "1.35rem" }}>✚</div>
              <strong style={{ color: "#F1F6FC" }}>Serviços essenciais</strong>
              <span style={{ color: "#A9BBD0", fontSize: ".82rem", lineHeight: 1.45 }}>Farmácias, saúde, polícia e bombeiros, com moradas e contactos a validar.</span>
              <button type="button" onClick={() => setTopic("saude")}>Consultar serviços →</button>
            </article>
          </div>
          <p style={{ margin: 0, color: "#8297AE", fontSize: ".74rem" }}>Não apresentamos temperaturas, horários ou contactos sem confirmação da respetiva fonte. A informação será identificada com a data e hora da atualização.</p>
        </section>

        <EssentialServicesPanel />

        <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".85rem" }}>
          <div><div style={{ color: "#48D9AC", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>CONSULTA POR TEMA</div><h2 style={{ margin: ".25rem 0", fontSize: "1.35rem" }}>{active.title}</h2><p style={{ margin: 0, color: "#A9BBD0", lineHeight: 1.55 }}>{active.note}</p></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: ".65rem" }} className="info-links">
            {active.links.map(link => <a key={link.label} className="info-link" href={link.url} target="_blank" rel="noopener noreferrer"><span><strong style={{ display: "block", fontSize: ".96rem" }}>{link.label}</strong><small style={{ display: "block", color: "#9EB0C5", marginTop: ".25rem", lineHeight: 1.4 }}>{link.detail}</small></span><span style={{ color: "#49D6B1", fontSize: "1.15rem" }}>↗</span></a>)}
          </div>
        </section>

        <footer style={{ display: "flex", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap", borderTop: "1px solid rgba(148,163,184,.16)", padding: "1rem .2rem", color: "#8297AE", fontSize: ".78rem" }}>
          <span>INFO CABO VERDE · Uma iniciativa CaboVerde Conecta</span>
          <span>Fontes externas identificadas · Dados sujeitos à disponibilidade e cobertura de cada fornecedor.</span>
        </footer>
      </div>
    </main>
  );
}

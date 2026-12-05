import React, { useEffect, useMemo, useState } from "react";

type Service = {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  latitude: number;
  longitude: number;
  address: string | null;
  phone: string | null;
  openingHours: string | null;
  website: string | null;
  sourceUpdated: string | null;
};
type ServiceResponse = {
  services?: Service[];
  count?: number;
  source?: string;
  license?: string;
  fetchedAt?: string;
  note?: string;
  error?: string;
};

const FILTERS = [
  { id: "all", label: "Todos" },
  { id: "pharmacy", label: "Farmácias" },
  { id: "hospital", label: "Hospitais" },
  { id: "clinic", label: "Centros de saúde" },
  { id: "police", label: "Polícia" },
  { id: "fire_station", label: "Bombeiros" },
];

export default function EssentialServicesPanel() {
  const [data, setData] = useState<ServiceResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let alive = true;
    fetch("/api/info/services", { headers: { Accept: "application/json" } })
      .then(async response => {
        const payload = await response.json() as ServiceResponse;
        if (!response.ok) throw new Error(payload.error || "Diretório temporariamente indisponível.");
        if (alive) setData(payload);
      })
      .catch(error => { if (alive) setData({ error: error instanceof Error ? error.message : "Não foi possível consultar o diretório.", services: [] }); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const services = useMemo(() => (data?.services || []).filter(item =>
    (filter === "all" || item.category === filter) &&
    (item.name + " " + item.categoryLabel + " " + (item.address || "") + " " + (item.phone || "")).toLocaleLowerCase("pt").includes(search.toLocaleLowerCase("pt"))
  ), [data, filter, search]);

  return (
    <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".85rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".8rem", flexWrap: "wrap" }}>
        <div>
          <div style={{ color: "#48D9AC", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>DIRETÓRIO DE SERVIÇOS</div>
          <h2 style={{ margin: ".25rem 0", fontSize: "1.35rem" }}>Saúde, farmácias e segurança</h2>
          <p style={{ margin: 0, color: "#A9BBD0", fontSize: ".86rem", lineHeight: 1.5 }}>Locais registados em Cabo Verde, consultados e apresentados dentro do portal.</p>
        </div>
        <span className="status-pill">{loading ? "● A consultar mapa" : data?.error ? "● Fonte indisponível" : (data?.count || 0) + " registos encontrados"}</span>
      </div>
      <input aria-label="Pesquisar serviço ou localidade" value={search} onChange={event => setSearch(event.target.value)} placeholder="Pesquisar por nome, serviço ou morada…" style={{ width: "100%", padding: ".8rem .9rem", borderRadius: 10, border: "1px solid #40536C", background: "#14243A", color: "#F8FAFC", font: "inherit" }} />
      <div style={{ display: "flex", gap: ".45rem", overflowX: "auto", paddingBottom: ".2rem" }}>
        {FILTERS.map(item => <button key={item.id} type="button" onClick={() => setFilter(item.id)} aria-pressed={filter === item.id} style={{ flex: "0 0 auto", border: filter === item.id ? "1px solid #43D6AC" : "1px solid #344860", background: filter === item.id ? "#123E3A" : "#13243A", color: filter === item.id ? "#8FF0CE" : "#DCE7F5", borderRadius: 999, padding: ".55rem .8rem", fontWeight: 750, cursor: "pointer" }}>{item.label}</button>)}
      </div>
      {data?.error && <p role="status" style={{ margin: 0, color: "#F4CD83" }}>{data.error}</p>}
      {!loading && !data?.error && services.length === 0 && <p style={{ margin: 0, padding: "1rem", border: "1px solid rgba(148,163,184,.16)", borderRadius: 12, color: "#C4D2E1" }}>Não foram encontrados registos para esta pesquisa. A base cartográfica pode estar incompleta; isto não significa que não existam serviços na localidade.</p>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: ".65rem" }}>
        {services.slice(0, 60).map(item => <article key={item.id} style={{ padding: ".9rem", borderRadius: 13, border: "1px solid rgba(120,158,190,.24)", background: "linear-gradient(145deg,#132840,#0D1B2C)", display: "grid", gap: ".42rem" }}>
          <span style={{ color: "#65E5BD", fontSize: ".7rem", fontWeight: 850, letterSpacing: ".04em" }}>{item.categoryLabel.toLocaleUpperCase("pt")}</span>
          <strong style={{ color: "#F1F6FC", fontSize: "1rem" }}>{item.name}</strong>
          {item.address && <span style={{ color: "#B7C8D9", fontSize: ".8rem" }}>⌖ {item.address}</span>}
          {item.phone && <div style={{ display: "grid", gap: ".35rem" }}><span style={{ color: "#D5E2EF", fontSize: ".82rem", fontWeight: 700 }}>Telefone: {item.phone}</span><a href={"tel:" + item.phone.replace(/[^+\d]/g, "")} style={{ display: "inline-flex", justifyContent: "center", alignItems: "center", width: "fit-content", padding: ".55rem .85rem", borderRadius: 9, background: "#0F766E", color: "#FFFFFF", fontSize: ".8rem", fontWeight: 800, textDecoration: "none" }}>Ligar agora</a></div>}
          {!item.phone && item.category === "fire_station" && <div style={{ display: "grid", gap: ".35rem" }}><span style={{ color: "#D5E2EF", fontSize: ".82rem", fontWeight: 700 }}>Emergência nacional: 131</span><a href="tel:131" style={{ display: "inline-flex", justifyContent: "center", alignItems: "center", width: "fit-content", padding: ".55rem .85rem", borderRadius: 9, background: "#B91C1C", color: "#FFFFFF", fontSize: ".8rem", fontWeight: 800, textDecoration: "none" }}>Ligar 131 — Bombeiros</a></div>}
          {item.category === "fire_station" && item.phone && <a href="tel:131" style={{ display: "inline-flex", justifyContent: "center", alignItems: "center", width: "fit-content", padding: ".5rem .8rem", borderRadius: 9, background: "#B91C1C", color: "#FFFFFF", fontSize: ".78rem", fontWeight: 800, textDecoration: "none" }}>Emergência nacional: 131</a>}
          {item.openingHours && <span style={{ color: "#B7C8D9", fontSize: ".78rem" }}>Horário registado: {item.openingHours}</span>}
          {item.website && <a href={item.website} target="_blank" rel="noreferrer" style={{ color: "#8EDCCB", fontSize: ".8rem", fontWeight: 700 }}>Website oficial / contacto online</a>}
        </article>)}
      </div>
      {services.length > 60 && <p style={{ margin: 0, color: "#A9BBD0", fontSize: ".78rem" }}>A mostrar 60 de {services.length} resultados. Refine a pesquisa para encontrar um local.</p>}
      <p style={{ margin: 0, borderTop: "1px solid rgba(148,163,184,.16)", paddingTop: ".7rem", color: "#8297AE", fontSize: ".72rem", lineHeight: 1.5 }}>Fonte: {data?.source || "OpenStreetMap"} · Licença {data?.license || "ODbL 1.0"} · Consulta: {data?.fetchedAt ? new Intl.DateTimeFormat("pt-PT", { dateStyle: "short", timeStyle: "short" }).format(new Date(data.fetchedAt)) : "—"}. {data?.note || "Os registos podem estar incompletos. Confirme contactos e horários antes de se deslocar."}</p>
    </section>
  );
}

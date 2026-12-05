import React, { useEffect, useState } from "react";

type Aircraft = {
  hex: string;
  callsign: string;
  registration: string;
  aircraftType: string;
  description: string;
  latitude: number;
  longitude: number;
  altitudeFeet: number | null;
  speedKnots: number | null;
  trackDegrees: number | null;
  secondsSincePosition: number | null;
};

type AircraftResponse = {
  aircraft?: Aircraft[];
  count?: number;
  source?: string;
  fetchedAt?: string;
  sourceTimestamp?: string | null;
  coverageNote?: string;
  error?: string;
};

function formatTime(value?: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("pt-PT", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date(value));
}

export default function FlightTrafficPanel() {
  const [data, setData] = useState<AircraftResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const response = await fetch("/api/info/aircraft", { headers: { Accept: "application/json" } });
        const payload = await response.json() as AircraftResponse;
        if (!response.ok) throw new Error(payload.error || "Fonte temporariamente indisponível.");
        if (alive) {
          setData(payload);
          setUpdatedAt(new Date().toISOString());
        }
      } catch (error) {
        if (alive) setData({ error: error instanceof Error ? error.message : "Não foi possível atualizar os dados.", aircraft: [] });
      } finally {
        if (alive) setLoading(false);
      }
    };
    void load();
    const timer = window.setInterval(() => void load(), 60000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);

  const aircraft = data?.aircraft ?? [];

  return (
    <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".85rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".8rem", flexWrap: "wrap" }}>
        <div>
          <div style={{ color: "#48D9AC", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>TRÁFEGO NO ATLÂNTICO</div>
          <h2 style={{ margin: ".25rem 0", fontSize: "1.35rem" }}>Voos sobre a região de Cabo Verde</h2>
          <p style={{ margin: 0, color: "#A9BBD0", fontSize: ".88rem", lineHeight: 1.5 }}>Dados de aeronaves recebidos diretamente nesta página, sem encaminhar o visitante para outro serviço.</p>
        </div>
        <span className="status-pill">{loading ? "● A obter dados" : data?.error ? "● Fonte indisponível" : "● Dados integrados"}</span>
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: ".55rem", flexWrap: "wrap" }}>
        <strong style={{ color: "#F8FAFC", fontSize: "2rem", lineHeight: 1 }}>{loading ? "…" : data?.error ? "—" : data?.count ?? 0}</strong>
        <span style={{ color: "#A9BBD0", fontSize: ".86rem" }}>aeronaves com posição recebida num raio de 250 milhas náuticas</span>
      </div>
      {data?.error && <p role="status" style={{ margin: 0, padding: ".8rem", borderRadius: 10, background: "rgba(245,158,11,.08)", color: "#F4CD83", fontSize: ".84rem" }}>{data.error}</p>}
      {!loading && !data?.error && aircraft.length === 0 && <p style={{ margin: 0, padding: "1rem", border: "1px solid rgba(148,163,184,.16)", borderRadius: 12, color: "#C4D2E1", fontSize: ".86rem" }}>Neste momento, a fonte não devolveu aeronaves com posição válida nesta área. Isto não significa que não existam voos: a cobertura de recetores sobre o Atlântico pode ser limitada.</p>}
      {aircraft.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: ".65rem" }}>
          {aircraft.slice(0, 12).map((plane, index) => (
            <article key={plane.hex || index} style={{ padding: ".85rem", borderRadius: 12, border: "1px solid rgba(120,158,190,.24)", background: "linear-gradient(145deg,#132840,#0D1B2C)", display: "grid", gap: ".4rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: ".5rem", alignItems: "center" }}>
                <strong style={{ color: "#F1F6FC", fontSize: "1rem" }}>{plane.callsign || plane.registration || plane.hex || "Aeronave sem identificação"}</strong>
                <span style={{ color: "#5BE0B5", fontSize: ".7rem", fontWeight: 800 }}>ADS-B</span>
              </div>
              <span style={{ color: "#A9BBD0", fontSize: ".78rem" }}>{[plane.description || plane.aircraftType, plane.registration].filter(Boolean).join(" · ") || "Tipo não identificado"}</span>
              <div style={{ display: "flex", gap: ".8rem", flexWrap: "wrap", color: "#DCE7F5", fontSize: ".76rem" }}>
                {plane.altitudeFeet !== null && <span>Altitude: {plane.altitudeFeet.toLocaleString("pt-PT")} ft</span>}
                {plane.speedKnots !== null && <span>Velocidade: {Math.round(plane.speedKnots)} kt</span>}
                {plane.trackDegrees !== null && <span>Rumo: {Math.round(plane.trackDegrees)}°</span>}
              </div>
              <span style={{ color: "#8297AE", fontSize: ".7rem" }}>Posição: {plane.latitude.toFixed(3)}, {plane.longitude.toFixed(3)}{plane.secondsSincePosition !== null ? " · há " + Math.round(plane.secondsSincePosition) + " s" : ""}</span>
            </article>
          ))}
        </div>
      )}
      <div style={{ borderTop: "1px solid rgba(148,163,184,.16)", paddingTop: ".7rem", display: "flex", justifyContent: "space-between", gap: ".5rem", flexWrap: "wrap", color: "#8297AE", fontSize: ".72rem" }}>
        <span>Fonte: ADS-B.lol · Licença ODbL 1.0 · atualização automática a cada minuto.</span>
        <span>Última consulta: {formatTime(updatedAt)} · Dados da fonte: {formatTime(data?.sourceTimestamp)}</span>
      </div>
      <p style={{ margin: 0, color: "#8297AE", fontSize: ".72rem", lineHeight: 1.45 }}>A lista apresenta apenas sinais recebidos na área consultada. Não confirma origem, destino, aterragem ou estado comercial do voo. A cobertura ADS-B no Atlântico é variável. Dados e atribuição: ADS-B.lol e respetivos contribuidores, ODbL 1.0.</p>
    </section>
  );
}

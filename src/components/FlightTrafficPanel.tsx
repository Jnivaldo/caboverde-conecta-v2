import React, { useEffect, useMemo, useState } from "react";

type Aircraft = {
  hex: string; callsign: string; registration: string; aircraftType: string; description: string;
  latitude: number; longitude: number; altitudeFeet: number | null; speedKnots: number | null;
  trackDegrees: number | null; secondsSincePosition: number | null;
};
type AircraftResponse = {
  aircraft?: Aircraft[]; count?: number; source?: string; fetchedAt?: string;
  sourceTimestamp?: string | null; coverageNote?: string; error?: string;
  flyItaly?: { configured?: boolean; status?: number | null; reportedCount?: number | null; rawCount?: number | null; normalizedCount?: number | null; diagnostic?: string | null; coverage?: { last24hAircraft?: number | null; current?: unknown; receiverCells?: number | null; radiusKm?: number; center?: string } | null; coverageDiagnostic?: string | null };
};
type Props = { centerLat: number; centerLng: number; zoom: number };

function mercatorY(lat: number) {
  const safe = Math.max(-85, Math.min(85, lat));
  const sin = Math.sin(safe * Math.PI / 180);
  return Math.log((1 + sin) / (1 - sin)) / 2;
}
function timeLabel(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat("pt-PT", { hour: "2-digit", minute: "2-digit" }).format(date);
}

export default function FlightTrafficPanel({ centerLat, centerLng, zoom }: Props) {
  const [data, setData] = useState<AircraftResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [size, setSize] = useState({ width: 1200, height: 600 });

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const response = await fetch("/api/info/aircraft", { headers: { Accept: "application/json" } });
        const payload = await response.json() as AircraftResponse;
        if (!response.ok) throw new Error(payload.error || "Fonte temporariamente indisponível.");
        if (alive) { setData(payload); setUpdatedAt(new Date().toISOString()); }
      } catch (error) {
        if (alive) setData({ error: error instanceof Error ? error.message : "Não foi possível atualizar os dados.", aircraft: [] });
      } finally { if (alive) setLoading(false); }
    };
    void load();
    const timer = window.setInterval(() => void load(), 600000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);

  useEffect(() => {
    const measure = () => {
      const el = document.getElementById("info-map-stage");
      if (el) setSize({ width: el.clientWidth || 1200, height: el.clientHeight || 600 });
    };
    measure();
    window.addEventListener("resize", measure);
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    const el = document.getElementById("info-map-stage");
    if (el && observer) observer.observe(el);
    return () => { window.removeEventListener("resize", measure); observer?.disconnect(); };
  }, []);

  const aircraft = data?.aircraft ?? [];
  const markers = useMemo(() => {
    const world = 256 * Math.pow(2, zoom);
    const centerX = (centerLng + 180) / 360 * world;
    const centerY = (1 - mercatorY(centerLat) / Math.PI) / 2 * world;
    return aircraft.map(plane => {
      const x = (plane.longitude + 180) / 360 * world;
      const y = (1 - mercatorY(plane.latitude) / Math.PI) / 2 * world;
      const left = 50 + (x - centerX) / size.width * 100;
      const top = 50 + (y - centerY) / size.height * 100;
      return { plane, left, top };
    }).filter(item => item.left >= 1 && item.left <= 99 && item.top >= 1 && item.top <= 99);
  }, [aircraft, centerLat, centerLng, zoom, size]);

  const sourceLabel = data?.source || "Fontes ADS-B";
  return (
    <div aria-label="Tráfego aéreo sobre o mapa de Cabo Verde" style={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 12, top: 12, display: "flex", alignItems: "center", gap: ".55rem", flexWrap: "wrap", maxWidth: "calc(100% - 80px)", padding: ".55rem .75rem", borderRadius: 12, background: "rgba(5,17,31,.9)", border: "1px solid rgba(87,220,180,.4)", color: "#F8FAFC", boxShadow: "0 3px 14px rgba(0,0,0,.28)" }}>
        <span style={{ color: "#59E6B7", fontSize: ".8rem" }}>●</span>
        <strong style={{ fontSize: ".78rem" }}>VOOS AO VIVO</strong>
        <span style={{ color: "#D4E1EE", fontSize: ".75rem" }}>{loading ? "A ligar…" : data?.error ? "Fonte indisponível" : markers.length > 0 ? markers.length + " aeronaves no enquadramento" : "Sem posições atuais"}</span>
      </div>
      {markers.map(({ plane, left, top }) => (
        <div key={plane.hex || plane.callsign + "-" + plane.latitude + "-" + plane.longitude} title={[plane.callsign || plane.registration || plane.hex, plane.description || plane.aircraftType, plane.altitudeFeet !== null ? plane.altitudeFeet.toLocaleString("pt-PT") + " ft" : ""].filter(Boolean).join(" · ")} style={{ position: "absolute", left: left + "%", top: top + "%", transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", gap: 5, pointerEvents: "auto", filter: "drop-shadow(0 2px 4px rgba(0,0,0,.85))" }}>
          <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: 999, color: "#06251D", background: "#66F0BE", border: "2px solid white", fontSize: "1.05rem", transform: "rotate(" + (plane.trackDegrees ?? 0) + "deg)" }}>✈</span>
          <span style={{ color: "white", background: "rgba(5,17,31,.92)", border: "1px solid rgba(102,240,190,.65)", borderRadius: 6, padding: "3px 6px", fontSize: ".68rem", fontWeight: 850, whiteSpace: "nowrap" }}>{plane.callsign || plane.registration || plane.hex}</span>
        </div>
      ))}
      {!loading && !data?.error && markers.length === 0 && (
        <div style={{ position: "absolute", left: 12, bottom: 12, maxWidth: 390, padding: ".55rem .7rem", borderRadius: 10, background: "rgba(5,17,31,.9)", border: "1px solid rgba(255,255,255,.18)", color: "#E3EDF7", fontSize: ".72rem", lineHeight: 1.4 }}>
          As fontes responderam, mas não forneceram posições atuais para este enquadramento. Isto não confirma ausência de voos. {data?.flyItaly?.status ? "FlyItalyADSB HTTP " + data.flyItaly.status + ". " : ""}{typeof data?.flyItaly?.coverage?.last24hAircraft === "number" ? "A cobertura registou " + data.flyItaly.coverage.last24hAircraft + " aeronaves nas últimas 24 horas. " : ""}{data?.flyItaly?.coverageDiagnostic ? "Diagnóstico de cobertura: " + data.flyItaly.coverageDiagnostic : ""}
        </div>
      )}
      <div style={{ position: "absolute", right: 12, bottom: 12, padding: ".4rem .6rem", borderRadius: 8, background: "rgba(5,17,31,.88)", color: "#DCE7F5", fontSize: ".67rem" }}>
        {sourceLabel} · atualização {timeLabel(updatedAt)} · consulta a cada 10 minutos
      </div>
    </div>
  );
}

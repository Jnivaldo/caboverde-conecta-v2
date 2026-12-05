import React, { useEffect, useState } from "react";

type Day = { date: string; min: number; max: number; symbol: string };
type IslandWeather = {
  name: string; town: string;
  current: { temperature: number | null; humidity: number | null; windSpeed: number | null; windDirection: number | null; cloudCover: number | null; symbol: string; precipitation: number | null; observedAt: string };
  days: Day[]; modelUpdatedAt: string | null;
  error?: string;
};
type WeatherResponse = { islands?: IslandWeather[]; fetchedAt?: string; source?: string; attribution?: string; error?: string };
type Props = { selectedIsland: string; onSelectIsland: (name: string) => void };
const ICONS: Record<string, string> = {
  clearsky_day: "☀️", clearsky_night: "🌙", fair_day: "🌤️", fair_night: "🌙", partlycloudy_day: "⛅",
  partlycloudy_night: "☁️", cloudy: "☁️", fog: "🌫️", lightrain: "🌦️", rain: "🌧️", heavyrain: "🌧️",
  lightrainshowers_day: "🌦️", rainshowers_day: "🌦️", heavyrainshowers_day: "🌧️",
  lightsleet: "🌨️", sleet: "🌨️", snow: "❄️", heavysnow: "❄️", thunderstorm: "⛈️",
};
function iconFor(symbol: string) {
  const key = symbol.replace(/_(polartwilight|day|night)$/i, "");
  return ICONS[symbol] || ICONS[key] || (symbol.includes("rain") ? "🌦️" : symbol.includes("cloud") ? "☁️" : "🌤️");
}
function labelFor(symbol: string) {
  if (symbol.includes("thunder")) return "Trovoada";
  if (symbol.includes("rain")) return "Chuva";
  if (symbol.includes("fog")) return "Neblina";
  if (symbol.includes("snow") || symbol.includes("sleet")) return "Neve / granizo";
  if (symbol.includes("cloud")) return "Nublado";
  if (symbol.includes("fair")) return "Pouco nublado";
  if (symbol.includes("clear")) return "Céu limpo";
  return "Condições variáveis";
}
function formatTime(value?: string) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("pt-PT", { timeZone: "Atlantic/Cape_Verde", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
}
function formatDay(value: string) {
  return new Intl.DateTimeFormat("pt-PT", { timeZone: "Atlantic/Cape_Verde", weekday: "short", day: "2-digit", month: "short" }).format(new Date(value));
}

export default function WeatherPanel({ selectedIsland, onSelectIsland }: Props) {
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const response = await fetch("/api/info/weather", { headers: { Accept: "application/json" } });
        const payload = await response.json() as WeatherResponse;
        if (!response.ok) throw new Error(payload.error || "Meteorologia temporariamente indisponível.");
        if (alive) { setData(payload); setError(""); setUpdatedAt(new Date().toISOString()); }
      } catch (err) {
        if (alive) setError(err instanceof Error ? err.message : "Não foi possível atualizar o tempo.");
      } finally { if (alive) setLoading(false); }
    };
    void load();
    const timer = window.setInterval(() => void load(), 10800000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);
  const selected = data?.islands?.find(item => item.name === selectedIsland) || data?.islands?.[0];
  return (
    <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".9rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".8rem", flexWrap: "wrap" }}>
        <div>
          <div style={{ color: "#48D9AC", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>TEMPO NAS ILHAS · PREVISÃO ATUALIZADA</div>
          <h2 style={{ margin: ".25rem 0", fontSize: "1.35rem" }}>Meteorologia de Cabo Verde</h2>
          <p style={{ margin: 0, color: "#A9BBD0", fontSize: ".86rem", lineHeight: 1.5 }}>Condições atuais e previsão para as nove ilhas habitadas.</p>
        </div>
        <span className="status-pill" style={{ borderColor: "rgba(67,214,172,.35)", color: "#8DE7CB", background: "rgba(67,214,172,.08)" }}>● {loading ? "A atualizar" : error ? "Fonte indisponível" : "Dados ligados"}</span>
      </div>
      {selected && !selected.error ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: ".8rem" }}>
          <div style={{ padding: "1rem", borderRadius: 16, border: "1px solid rgba(67,214,172,.28)", background: "linear-gradient(145deg,#123B3B,#10263A)", display: "grid", gap: ".5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".6rem" }}>
              <div><strong style={{ fontSize: "1.1rem" }}>{selected.name}</strong><div style={{ color: "#A9BBD0", fontSize: ".78rem" }}>{selected.town}</div></div>
              <span style={{ fontSize: "2.5rem" }}>{iconFor(selected.current.symbol)}</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: ".55rem" }}><strong style={{ fontSize: "2.8rem", lineHeight: 1 }}>{selected.current.temperature === null ? "—" : Math.round(selected.current.temperature) + "°"}</strong><span style={{ color: "#C6D6E5" }}>{labelFor(selected.current.symbol)}</span></div>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", color: "#C5D4E3", fontSize: ".78rem" }}>
              <span>Humidade <strong>{selected.current.humidity === null ? "—" : selected.current.humidity + "%"}</strong></span>
              <span>Vento <strong>{selected.current.windSpeed === null ? "—" : selected.current.windSpeed.toFixed(1) + " m/s"}</strong></span>
              <span>Chuva <strong>{selected.current.precipitation === null ? "—" : selected.current.precipitation.toFixed(1) + " mm"}</strong></span>
            </div>
            <span style={{ color: "#91B5AA", fontSize: ".7rem" }}>Leitura do modelo: {formatTime(selected.current.observedAt)}</span>
          </div>
          <div style={{ padding: "1rem", borderRadius: 16, border: "1px solid rgba(120,158,190,.22)", background: "#112238", display: "grid", gap: ".65rem" }}>
            <strong style={{ fontSize: ".9rem" }}>Previsão dos próximos dias</strong>
            {(selected.days || []).map(day => <div key={day.date} style={{ display: "flex", alignItems: "center", gap: ".65rem", borderBottom: "1px solid rgba(148,163,184,.13)", paddingBottom: ".55rem" }}>
              <span style={{ color: "#A9BBD0", width: 92, textTransform: "capitalize", fontSize: ".78rem" }}>{formatDay(day.date)}</span>
              <span style={{ fontSize: "1.15rem" }}>{iconFor(day.symbol)}</span>
              <span style={{ marginLeft: "auto", color: "#A9BBD0", fontSize: ".78rem" }}>Mín. <strong style={{ color: "#E8F1FC" }}>{day.min}°</strong></span>
              <span style={{ color: "#A9BBD0", fontSize: ".78rem" }}>Máx. <strong style={{ color: "#E8F1FC" }}>{day.max}°</strong></span>
            </div>)}
            {!selected.days?.length && <span style={{ color: "#A9BBD0", fontSize: ".8rem" }}>Previsão diária indisponível.</span>}
          </div>
        </div>
      ) : (
        <div style={{ padding: "1rem", borderRadius: 14, background: "#132840", color: "#DCE7F5" }}>{loading ? "A carregar as condições meteorológicas…" : error || selected?.error || "Ainda não existem dados meteorológicos para esta ilha."}</div>
      )}
      <div style={{ display: "flex", gap: ".5rem", overflowX: "auto", paddingBottom: ".2rem" }}>
        {(data?.islands || []).map(item => <button key={item.name} type="button" className="island-chip" aria-pressed={selectedIsland === item.name} onClick={() => onSelectIsland(item.name)}>{item.name}{item.current ? " · " + (item.current.temperature === null ? "—" : Math.round(item.current.temperature) + "°") : ""}</button>)}
      </div>
      {error && <p style={{ margin: 0, color: "#F4CD83", fontSize: ".78rem" }}>{error} — tente novamente mais tarde ou consulte o INMG.</p>}
      <div style={{ display: "flex", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap", color: "#8297AE", fontSize: ".72rem" }}>
        <span>{data?.attribution || "Dados meteorológicos fornecidos por MET Norway."} · Atualizado no site {formatTime(updatedAt || data?.fetchedAt)}</span>
        <span><a href="https://www.inmg.gov.cv/" target="_blank" rel="noopener noreferrer" style={{ color: "#65E5BD", textDecoration: "none", fontWeight: 800 }}>Consultar INMG ↗</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" style={{ color: "#65E5BD", textDecoration: "none" }}>Licença CC BY 4.0</a></span>
      </div>
    </section>
  );
}

import React, { useEffect, useState } from "react";

type ExchangeData = {
  pair?: string;
  cvePerUsd?: number;
  usdPerEur?: number;
  cvePerEur?: number;
  date?: string;
  source?: string;
  method?: string;
  fetchedAt?: string;
  refreshNote?: string;
  error?: string;
};

function formatNumber(value: number, digits = 2) {
  return new Intl.NumberFormat("pt-PT", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}

export default function ExchangeRatePanel() {
  const [data, setData] = useState<ExchangeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const response = await fetch("/api/info/exchange", { headers: { Accept: "application/json" } });
        const payload = await response.json() as ExchangeData;
        if (!response.ok) throw new Error(payload.error || "Fonte cambial indisponível.");
        if (alive) { setData(payload); setUpdatedAt(new Date().toISOString()); }
      } catch (error) {
        if (alive) setData({ error: error instanceof Error ? error.message : "Não foi possível atualizar o câmbio." });
      } finally {
        if (alive) setLoading(false);
      }
    };
    void load();
    const timer = window.setInterval(() => void load(), 30 * 60 * 1000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);

  return (
    <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".85rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".8rem", flexWrap: "wrap" }}>
        <div>
          <div style={{ color: "#48D9AC", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>CÂMBIO</div>
          <h2 style={{ margin: ".25rem 0", fontSize: "1.35rem" }}>Dólar em escudos cabo-verdianos</h2>
          <p style={{ margin: 0, color: "#A9BBD0", fontSize: ".85rem" }}>Taxa de referência indicativa, apresentada diretamente no CaboVerde Conecta.</p>
        </div>
        <span className="status-pill">{loading ? "● A consultar fonte" : data?.error ? "● Fonte indisponível" : "● Taxa recebida"}</span>
      </div>
      {data?.error ? (
        <p role="status" style={{ margin: 0, padding: ".8rem", borderRadius: 10, background: "rgba(245,158,11,.08)", color: "#F4CD83" }}>{data.error}</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: ".7rem" }}>
          <article style={{ padding: "1rem", borderRadius: 14, border: "1px solid rgba(67,214,172,.3)", background: "linear-gradient(145deg,#123B3B,#10263A)" }}>
            <div style={{ color: "#A9BBD0", fontSize: ".78rem", fontWeight: 750 }}>1 USD equivale aproximadamente a</div>
            <div style={{ color: "#F8FAFC", fontSize: "clamp(1.8rem,4vw,2.6rem)", fontWeight: 900, letterSpacing: "-.04em", marginTop: ".35rem" }}>{loading ? "…" : data?.cvePerUsd ? formatNumber(data.cvePerUsd) : "—"} <span style={{ color: "#65E5BD", fontSize: "1rem" }}>CVE</span></div>
          </article>
          <article style={{ padding: "1rem", borderRadius: 14, border: "1px solid rgba(120,158,190,.22)", background: "linear-gradient(145deg,#132840,#0D1B2C)" }}>
            <div style={{ color: "#A9BBD0", fontSize: ".78rem", fontWeight: 750 }}>Paridade fixa do euro</div>
            <div style={{ color: "#F8FAFC", fontSize: "1.65rem", fontWeight: 850, marginTop: ".35rem" }}>1 EUR = 110,265 CVE</div>
            <div style={{ color: "#8FA5BD", fontSize: ".72rem", marginTop: ".35rem" }}>Referência oficial do Banco de Cabo Verde</div>
          </article>
        </div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", gap: ".5rem", flexWrap: "wrap", color: "#8297AE", fontSize: ".72rem", borderTop: "1px solid rgba(148,163,184,.16)", paddingTop: ".7rem" }}>
        <span>Fonte: {data?.source || "Banco Central Europeu"} · Referência de {data?.date || "—"}</span>
        <span>Verificado: {updatedAt ? new Intl.DateTimeFormat("pt-PT", { hour: "2-digit", minute: "2-digit" }).format(new Date(updatedAt)) : "—"}</span>
      </div>
      <p style={{ margin: 0, color: "#8297AE", fontSize: ".72rem", lineHeight: 1.45 }}>{data?.method || "A taxa USD/CVE é calculada a partir da referência EUR/USD e da paridade fixa EUR/CVE."} {data?.refreshNote || "A taxa de referência não é atualizada de 30 em 30 minutos."} Não representa necessariamente a taxa de compra ou venda aplicada pelos bancos.</p>
    </section>
  );
}

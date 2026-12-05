import React, { useEffect, useState } from "react";

type NewsItem = { title: string; url: string; source: string; publishedAt: string };
type NewsResponse = { items?: NewsItem[]; count?: number; fetchedAt?: string; source?: string; error?: string; sources?: { name: string; url: string }[] };
function dateLabel(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Data não disponível";
  return new Intl.DateTimeFormat("pt-PT", { timeZone: "Atlantic/Cape_Verde", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(date);
}
export default function NewsPanel() {
  const [data, setData] = useState<NewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const response = await fetch("/api/info/news", { headers: { Accept: "application/json" } });
        const payload = await response.json() as NewsResponse;
        if (!response.ok) throw new Error(payload.error || "As notícias estão temporariamente indisponíveis.");
        if (alive) { setData(payload); setError(""); setUpdatedAt(new Date().toISOString()); }
      } catch (err) {
        if (alive) setError(err instanceof Error ? err.message : "Não foi possível atualizar as notícias.");
      } finally { if (alive) setLoading(false); }
    };
    void load();
    const timer = window.setInterval(() => void load(), 900000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);
  const items = data?.items || [];
  return (
    <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".9rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".8rem", flexWrap: "wrap" }}>
        <div>
          <div style={{ color: "#48D9AC", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>ATUALIDADE · CABO VERDE</div>
          <h2 style={{ margin: ".25rem 0", fontSize: "1.45rem" }}>Últimas notícias</h2>
          <p style={{ margin: 0, color: "#A9BBD0", lineHeight: 1.5, fontSize: ".86rem" }}>Manchetes recentes dos principais órgãos de comunicação do país. Abra a notícia para ler o artigo completo na publicação original.</p>
        </div>
        <span className="status-pill" style={{ borderColor: "rgba(67,214,172,.35)", color: "#8DE7CB", background: "rgba(67,214,172,.08)" }}>● {loading ? "A atualizar" : error ? "Feed indisponível" : items.length + " manchetes"}</span>
      </div>
      {items.length ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,290px),1fr))", gap: ".65rem" }}>
          {items.slice(0, 18).map((item, index) => <article key={item.url + index} style={{ display: "flex", flexDirection: "column", gap: ".6rem", padding: "1rem", minHeight: 150, border: "1px solid rgba(120,158,190,.22)", borderRadius: 14, background: "linear-gradient(145deg,#132840,#0D1B2C)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem", color: "#8DE7CB", fontSize: ".7rem", fontWeight: 850 }}>
              <span>{item.source}</span><span style={{ color: "#91A6BE", fontWeight: 600 }}>{dateLabel(item.publishedAt)}</span>
            </div>
            <strong style={{ color: "#F1F6FC", lineHeight: 1.4, fontSize: ".94rem" }}>{item.title}</strong>
            <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ marginTop: "auto", color: "#65E5BD", textDecoration: "none", fontWeight: 800, fontSize: ".8rem" }}>Ler notícia na fonte ↗</a>
          </article>)}
        </div>
      ) : (
        <div style={{ padding: "1rem", border: "1px solid rgba(120,158,190,.22)", borderRadius: 14, background: "#112238", display: "grid", gap: ".7rem" }}>
          <strong style={{ color: "#F1F6FC" }}>{loading ? "A recolher as últimas manchetes…" : "Não foi possível carregar o feed neste momento."}</strong>
          {error && <span style={{ color: "#F4CD83", fontSize: ".8rem" }}>{error}</span>}
          <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap" }}>
            {(data?.sources || [
              { name: "Inforpress", url: "https://inforpress.cv/pt" },
              { name: "Expresso das Ilhas", url: "https://expressodasilhas.cv/" },
              { name: "A Nação", url: "https://www.anacao.cv/" },
              { name: "Mindel Insite", url: "https://mindelinsite.cv/" },
            ]).map(source => <a key={source.name} href={source.url} target="_blank" rel="noopener noreferrer" style={{ color: "#65E5BD", fontWeight: 800, textDecoration: "none", fontSize: ".82rem" }}>{source.name} ↗</a>)}
          </div>
        </div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap", color: "#8297AE", fontSize: ".72rem" }}>
        <span>Feed agregado via Google News RSS · Última recolha {dateLabel(updatedAt || data?.fetchedAt || "")}</span>
        <a href="https://news.google.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#65E5BD", textDecoration: "none" }}>Sobre o feed ↗</a>
      </div>
      <p style={{ margin: 0, color: "#8297AE", fontSize: ".7rem", lineHeight: 1.45 }}>As manchetes e as datas são atribuídas às respetivas publicações. Os artigos e as fotografias permanecem nos sites originais; a disponibilidade do feed depende das fontes externas.</p>
    </section>
  );
}

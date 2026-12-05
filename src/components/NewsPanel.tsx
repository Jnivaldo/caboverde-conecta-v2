import React, { useEffect, useState } from "react";

type NewsItem = { title: string; url: string; source: string; publishedAt: string; description?: string };
type NewsResponse = { items?: NewsItem[]; count?: number; fetchedAt?: string; source?: string; error?: string; sources?: { name: string; url: string }[] };
function dateLabel(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Data não disponível";
  return new Intl.DateTimeFormat("pt-PT", { timeZone: "Atlantic/Cape_Verde", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(date);
}
export default function NewsPanel() {
  const [data, setData] = useState<NewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [selected, setSelected] = useState<NewsItem | null>(null);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const response = await fetch("/api/info/news", { headers: { Accept: "application/json" } });
        const payload = await response.json() as NewsResponse;
        if (!response.ok) throw new Error(typeof payload.error === "string" ? payload.error : "O serviço de notícias está temporariamente indisponível.");
        if (alive) { setData(payload); setError(""); setUpdatedAt(new Date().toISOString()); }
      } catch (err) {
        if (alive) setError(err instanceof Error && typeof err.message === "string" ? err.message : "Não foi possível atualizar as notícias. Tente novamente dentro de instantes.");
      } finally { if (alive) setLoading(false); }
    };
    void load();
    const timer = window.setInterval(() => void load(), 900000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const items = data?.items || [];
  return (
    <section className="info-panel" style={{ padding: "1rem", display: "grid", gap: ".9rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: ".8rem", flexWrap: "wrap" }}>
        <div>
          <div style={{ color: "#48D9AC", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>ATUALIDADE · CABO VERDE</div>
          <h2 style={{ margin: ".25rem 0", fontSize: "1.45rem" }}>Últimas notícias</h2>
          <p style={{ margin: 0, color: "#A9BBD0", lineHeight: 1.5, fontSize: ".86rem" }}>Leia o primeiro parágrafo e, para saber mais, continue no site oficial da publicação.</p>
        </div>
        <span className="status-pill" style={{ borderColor: "rgba(67,214,172,.35)", color: "#8DE7CB", background: "rgba(67,214,172,.08)" }}>● {loading ? "A atualizar" : error ? "Feed indisponível" : items.length + " manchetes"}</span>
      </div>
      {items.length ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,290px),1fr))", gap: ".65rem" }}>
          {items.slice(0, 18).map((item, index) => <button key={item.url + index} type="button" onClick={() => setSelected(item)} aria-label={"Abrir resumo: " + item.title} style={{ textAlign: "left", cursor: "pointer", display: "flex", flexDirection: "column", gap: ".65rem", padding: "1rem", minHeight: 170, border: "1px solid rgba(120,158,190,.28)", borderRadius: 14, background: "linear-gradient(145deg,#132840,#0D1B2C)", color: "inherit", font: "inherit", transition: "border-color .18s, transform .18s" }}>
            <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem", color: "#8DE7CB", fontSize: ".7rem", fontWeight: 850 }}>
              <span>{item.source}</span><span style={{ color: "#91A6BE", fontWeight: 600 }}>{dateLabel(item.publishedAt)}</span>
            </span>
            <strong style={{ color: "#F1F6FC", lineHeight: 1.45, fontSize: ".96rem" }}>{item.title}</strong>
            {item.description && <span style={{ color: "#A9BBD0", lineHeight: 1.5, fontSize: ".82rem", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{item.description}</span>}
            <span style={{ marginTop: "auto", color: "#65E5BD", fontWeight: 850, fontSize: ".8rem" }}>Ler mais no site oficial →</span>
          </button>)}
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
        <span>Manchetes e excertos das publicações · Última recolha {dateLabel(updatedAt || data?.fetchedAt || "")}</span>
        <a href="https://news.google.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#65E5BD", textDecoration: "none" }}>Sobre o feed ↗</a>
      </div>
      <p style={{ margin: 0, color: "#8297AE", fontSize: ".7rem", lineHeight: 1.45 }}>Mostramos apenas um parágrafo inicial, quando disponível. A notícia completa é lida no site oficial da publicação.</p>

      {selected && (
        <div role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelected(null); }} style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(2,9,18,.82)", backdropFilter: "blur(7px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
          <section role="dialog" aria-modal="true" aria-labelledby="news-dialog-title" style={{ width: "min(100%,760px)", maxHeight: "min(88vh,850px)", overflowY: "auto", border: "1px solid rgba(101,229,189,.28)", borderRadius: 20, background: "linear-gradient(155deg,#142B43,#091827)", boxShadow: "0 24px 80px rgba(0,0,0,.48)", padding: "clamp(1.1rem,3vw,2rem)", display: "grid", gap: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".8rem" }}>
              <span style={{ color: "#8DE7CB", fontSize: ".75rem", fontWeight: 850, letterSpacing: ".1em" }}>NOTÍCIA · {selected.source.toUpperCase()}</span>
              <button type="button" onClick={() => setSelected(null)} aria-label="Fechar notícia" style={{ flex: "0 0 auto", width: 40, height: 40, borderRadius: 12, border: "1px solid rgba(169,187,208,.3)", background: "rgba(255,255,255,.06)", color: "#F1F6FC", fontSize: "1.35rem", cursor: "pointer" }}>×</button>
            </div>
            <h3 id="news-dialog-title" style={{ color: "#F5F8FC", fontSize: "clamp(1.25rem,3vw,1.8rem)", lineHeight: 1.3, margin: 0 }}>{selected.title}</h3>
            <span style={{ color: "#91A6BE", fontSize: ".8rem" }}>{dateLabel(selected.publishedAt)} · {selected.source}</span>
            <div style={{ height: 1, background: "rgba(120,158,190,.22)" }} />
            <div style={{ color: "#D6E2EF", fontSize: "1rem", lineHeight: 1.8, whiteSpace: "pre-line" }}>
              {selected.description || "A publicação não disponibilizou um parágrafo inicial para esta notícia. Pode abrir o site oficial para consultar a reportagem completa."}
            </div>
            <div style={{ borderRadius: 12, padding: ".9rem 1rem", background: "rgba(101,229,189,.07)", border: "1px solid rgba(101,229,189,.18)", color: "#A9BBD0", fontSize: ".8rem", lineHeight: 1.55 }}>
              {selected.description ? "Este é apenas o parágrafo inicial. Para continuar a leitura, visite o site oficial da publicação." : "Não foi possível obter o parágrafo inicial. A reportagem completa está no site oficial."}
            </div>
            <div style={{ display: "flex", gap: ".7rem", flexWrap: "wrap", alignItems: "center" }}>
              <a href={selected.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: ".5rem", borderRadius: 12, padding: ".85rem 1.1rem", background: "#48D9AC", color: "#062319", fontWeight: 900, textDecoration: "none" }}>Ler notícia completa no site oficial ↗</a>
              <button type="button" onClick={() => setSelected(null)} style={{ borderRadius: 12, padding: ".85rem 1.1rem", border: "1px solid rgba(169,187,208,.3)", background: "rgba(255,255,255,.04)", color: "#D6E2EF", fontWeight: 750, cursor: "pointer" }}>Voltar às notícias</button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
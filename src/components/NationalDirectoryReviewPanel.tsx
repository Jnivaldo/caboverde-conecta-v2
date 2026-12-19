import React, { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type ReviewStatus = "pending" | "needs_source" | "needs_info" | "approved_for_editorial" | "rejected" | "duplicate";
type Dataset = "prospecting" | "research" | "property";
type ReviewRecord = {
  id: string;
  source_dataset: Dataset;
  source_record_id: string;
  name: string;
  category: string;
  island: string;
  municipality: string;
  location: string;
  phone: string;
  email: string;
  website: string;
  source_url: string;
  source_label: string;
  notes: string;
  review_status: ReviewStatus;
  review_note: string;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
};

const PAGE_SIZE = 20;
const STATUSES: Array<{ value: ReviewStatus | "all"; label: string }> = [
  { value: "all", label: "Todos os estados" },
  { value: "pending", label: "Por rever" },
  { value: "needs_source", label: "Sem fonte confirmada" },
  { value: "needs_info", label: "A aguardar confirmação" },
  { value: "approved_for_editorial", label: "Apto para validação editorial" },
  { value: "duplicate", label: "Possível duplicado" },
  { value: "rejected", label: "Rejeitado" },
];
const DATASETS: Array<{ value: Dataset | "all"; label: string }> = [
  { value: "all", label: "Todos os inventários" },
  { value: "prospecting", label: "Prospeção nacional" },
  { value: "research", label: "Pistas históricas" },
  { value: "property", label: "Candidatos imobiliários" },
];
const statusLabels: Record<ReviewStatus, string> = {
  pending: "Por rever",
  needs_source: "Sem fonte confirmada",
  needs_info: "A aguardar confirmação",
  approved_for_editorial: "Apto para validação editorial",
  rejected: "Rejeitado",
  duplicate: "Possível duplicado",
};
const statusColors: Record<ReviewStatus, string> = {
  pending: "#FBBF24",
  needs_source: "#FB923C",
  needs_info: "#60A5FA",
  approved_for_editorial: "#34D399",
  rejected: "#F87171",
  duplicate: "#C4B5FD",
};
const fieldStyle: React.CSSProperties = {
  width: "100%", minWidth: 0, boxSizing: "border-box", padding: ".7rem .8rem",
  borderRadius: 9, border: "1px solid rgba(148,163,184,.3)",
  background: "#0B1424", color: "#F8FAFC", fontSize: ".86rem",
};
const buttonStyle: React.CSSProperties = {
  border: "1px solid rgba(148,163,184,.28)", borderRadius: 9, padding: ".55rem .72rem",
  background: "#1E293B", color: "#F8FAFC", fontWeight: 750, fontSize: ".76rem", cursor: "pointer",
};
const cardStyle: React.CSSProperties = {
  display: "grid", gap: ".7rem", padding: "1rem", borderRadius: 13,
  border: "1px solid rgba(148,163,184,.25)", background: "#111D31",
};

export default function NationalDirectoryReviewPanel({ canAdmin, userId }: { canAdmin: boolean; userId: string | null }) {
  const [records, setRecords] = useState<ReviewRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState<ReviewStatus | "all">("pending");
  const [dataset, setDataset] = useState<Dataset | "all">("all");
  const [island, setIsland] = useState("");
  const [searchDraft, setSearchDraft] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const loadRecords = useCallback(async () => {
    if (!canAdmin || !userId) {
      setRecords([]);
      setTotal(0);
      return;
    }
    setLoading(true);
    setError("");
    const from = page * PAGE_SIZE;
    let request = supabase
      .from("national_directory_review_queue")
      .select("id,source_dataset,source_record_id,name,category,island,municipality,location,phone,email,website,source_url,source_label,notes,review_status,review_note,reviewed_by,reviewed_at,created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, from + PAGE_SIZE - 1);
    if (status !== "all") request = request.eq("review_status", status);
    if (dataset !== "all") request = request.eq("source_dataset", dataset);
    if (island.trim()) request = request.ilike("island", `%${island.trim()}%`);
    if (search.trim()) request = request.ilike("name", `%${search.trim()}%`);
    const { data, count, error: queryError } = await request;
    if (queryError) {
      setRecords([]);
      setTotal(0);
      setError(queryError.code === "42P01" || queryError.message.toLowerCase().includes("does not exist")
        ? "A migração da fila ainda não está aplicada neste ambiente. A área ficará disponível depois da revisão e aplicação da migração."
        : "Não foi possível carregar a fila. Confirme a sessão administrativa e as permissões RLS.");
    } else {
      setRecords((data ?? []) as ReviewRecord[]);
      setTotal(count ?? 0);
    }
    setLoading(false);
  }, [canAdmin, userId, page, status, dataset, island, search]);

  useEffect(() => { void loadRecords(); }, [loadRecords]);

  async function reviewRecord(record: ReviewRecord, nextStatus: ReviewStatus) {
    if (!canAdmin || !userId || busyId) return;
    setBusyId(record.id);
    setError("");
    setFeedback("");
    const reviewNote = (notes[record.id] ?? record.review_note ?? "").trim();
    const { data, error: updateError } = await supabase
      .from("national_directory_review_queue")
      .update({
        review_status: nextStatus,
        review_note: reviewNote,
        reviewed_by: userId,
        reviewed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", record.id)
      .select("id")
      .maybeSingle();
    if (updateError || !data) {
      setError("Não foi possível guardar a revisão. A operação foi bloqueada ou a sessão expirou.");
    } else {
      setFeedback(`"${record.name}" atualizado: ${statusLabels[nextStatus]}.`);
      await loadRecords();
    }
    setBusyId(null);
  }

  if (!canAdmin || !userId) {
    return <section style={cardStyle}><strong style={{ color: "#F8FAFC" }}>Revisão do diretório nacional</strong><p style={{ color: "#B5C3D8", margin: 0 }}>Área reservada a contas administrativas ativas.</p></section>;
  }

  return (
    <section aria-labelledby="national-review-title" style={{ ...cardStyle, margin: "1rem 0 1.4rem", borderColor: "rgba(56,214,160,.4)", background: "linear-gradient(145deg,#111D31,#0D1728)" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: ".8rem", flexWrap: "wrap" }}>
        <div>
          <span style={{ color: "#6EE7B7", fontSize: ".7rem", fontWeight: 850, letterSpacing: ".13em" }}>GOVERNAÇÃO DO CATÁLOGO</span>
          <h2 id="national-review-title" style={{ color: "#F8FAFC", fontSize: "1.25rem", margin: ".25rem 0", fontWeight: 850 }}>Revisão do diretório nacional</h2>
          <p style={{ color: "#B5C3D8", fontSize: ".82rem", lineHeight: 1.5, margin: 0, maxWidth: 760 }}>
            Fila privada para confirmar fontes, corrigir dados e identificar duplicados. “Apto para validação editorial” não publica nem promove uma ficha automaticamente.
          </p>
        </div>
        <div style={{ padding: ".5rem .75rem", border: "1px solid rgba(56,214,160,.35)", borderRadius: 10, background: "rgba(16,185,129,.08)" }}>
          <strong style={{ display: "block", color: "#6EE7B7", fontSize: "1.25rem", fontVariantNumeric: "tabular-nums" }}>{total.toLocaleString("pt-PT")}</strong>
          <span style={{ color: "#B5C3D8", fontSize: ".7rem" }}>resultados nesta fila</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,180px),1fr))", gap: ".55rem" }}>
        <label style={{ display: "grid", gap: ".3rem", color: "#CBD5E1", fontSize: ".74rem", fontWeight: 700 }}>
          Estado da revisão
          <select value={status} onChange={e => { setStatus(e.target.value as ReviewStatus | "all"); setPage(0); }} style={fieldStyle}>
            {STATUSES.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label style={{ display: "grid", gap: ".3rem", color: "#CBD5E1", fontSize: ".74rem", fontWeight: 700 }}>
          Origem
          <select value={dataset} onChange={e => { setDataset(e.target.value as Dataset | "all"); setPage(0); }} style={fieldStyle}>
            {DATASETS.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label style={{ display: "grid", gap: ".3rem", color: "#CBD5E1", fontSize: ".74rem", fontWeight: 700 }}>
          Ilha
          <input value={island} onChange={e => { setIsland(e.target.value); setPage(0); }} placeholder="Ex.: Santiago" style={fieldStyle} />
        </label>
        <label style={{ display: "grid", gap: ".3rem", color: "#CBD5E1", fontSize: ".74rem", fontWeight: 700 }}>
          Nome da entidade
          <div style={{ display: "flex", gap: ".35rem" }}>
            <input value={searchDraft} onChange={e => setSearchDraft(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { setSearch(searchDraft); setPage(0); } }} placeholder="Pesquisar nome…" style={fieldStyle} />
            <button type="button" onClick={() => { setSearch(searchDraft); setPage(0); }} style={buttonStyle}>Pesquisar</button>
          </div>
        </label>
      </div>

      {error && <div role="alert" style={{ border: "1px solid rgba(248,113,113,.45)", borderRadius: 9, padding: ".7rem .8rem", color: "#FECACA", background: "rgba(127,29,29,.2)", fontSize: ".82rem" }}>{error}</div>}
      {feedback && <div role="status" style={{ border: "1px solid rgba(52,211,153,.4)", borderRadius: 9, padding: ".7rem .8rem", color: "#A7F3D0", background: "rgba(6,95,70,.18)", fontSize: ".82rem" }}>{feedback}</div>}

      {loading ? <p style={{ color: "#CBD5E1", margin: ".3rem 0" }}>A carregar referências protegidas…</p> : records.length === 0 && !error ? (
        <div style={{ border: "1px dashed rgba(148,163,184,.35)", borderRadius: 10, padding: "1rem", color: "#CBD5E1", fontSize: ".85rem" }}>Não existem registos para estes filtros.</div>
      ) : (
        <div style={{ display: "grid", gap: ".65rem" }}>
          {records.map(record => (
            <article key={record.id} style={{ border: "1px solid rgba(148,163,184,.24)", borderRadius: 11, padding: ".85rem", background: "rgba(3,10,22,.38)", display: "grid", gap: ".55rem" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap" }}>
                <div style={{ minWidth: 0 }}>
                  <strong style={{ display: "block", color: "#F8FAFC", fontSize: ".96rem", lineHeight: 1.35 }}>{record.name}</strong>
                  <span style={{ color: "#94A3B8", fontSize: ".72rem" }}>{record.source_record_id} · {record.source_dataset === "prospecting" ? "Prospeção" : record.source_dataset === "research" ? "Pesquisa histórica" : "Imobiliário"}</span>
                </div>
                <span style={{ color: statusColors[record.review_status], border: "1px solid currentColor", borderRadius: 999, padding: ".25rem .5rem", fontSize: ".68rem", fontWeight: 800 }}>{statusLabels[record.review_status]}</span>
              </div>
              <p style={{ color: "#B5C3D8", fontSize: ".78rem", margin: 0, lineHeight: 1.45 }}>{[record.category, record.municipality, record.island, record.location].filter(Boolean).join(" · ") || "Localização por confirmar"}</p>
              {(record.phone || record.email) && <p style={{ color: "#DCE7F5", fontSize: ".78rem", margin: 0, overflowWrap: "anywhere" }}>{[record.phone, record.email].filter(Boolean).join(" · ")}</p>}
              {record.notes && <details style={{ color: "#CBD5E1", fontSize: ".76rem" }}><summary style={{ cursor: "pointer", fontWeight: 750 }}>Notas e contexto da pesquisa</summary><p style={{ whiteSpace: "pre-wrap", lineHeight: 1.5 }}>{record.notes}</p></details>}
              <div style={{ display: "flex", gap: ".65rem", flexWrap: "wrap", fontSize: ".76rem" }}>
                {record.source_url && <a href={record.source_url} target="_blank" rel="noopener noreferrer" style={{ color: "#7DD3FC", fontWeight: 750 }}>Abrir fonte original ↗</a>}
                {record.website && <a href={record.website} target="_blank" rel="noopener noreferrer" style={{ color: "#93C5FD", fontWeight: 750 }}>Website ↗</a>}
                {record.source_label && <span style={{ color: "#94A3B8" }}>{record.source_label}</span>}
              </div>
              <label style={{ display: "grid", gap: ".3rem", color: "#CBD5E1", fontSize: ".72rem", fontWeight: 750 }}>
                Nota interna da revisão
                <textarea rows={2} maxLength={2000} value={notes[record.id] ?? record.review_note ?? ""} onChange={e => setNotes(current => ({ ...current, [record.id]: e.target.value }))} placeholder="Ex.: telefone confirmado; empresa ativa; verificar possível duplicado…" style={{ ...fieldStyle, resize: "vertical", lineHeight: 1.45 }} />
              </label>
              <div style={{ display: "flex", gap: ".45rem", flexWrap: "wrap" }}>
                <button type="button" disabled={busyId === record.id || !!busyId} onClick={() => void reviewRecord(record, "approved_for_editorial")} style={{ ...buttonStyle, background: "#065F46", borderColor: "#059669" }}>Apto para validação editorial</button>
                <button type="button" disabled={busyId === record.id || !!busyId} onClick={() => void reviewRecord(record, "needs_info")} style={{ ...buttonStyle, background: "#1E3A8A", borderColor: "#2563EB" }}>Pedir confirmação</button>
                <button type="button" disabled={busyId === record.id || !!busyId} onClick={() => void reviewRecord(record, "needs_source")} style={{ ...buttonStyle, background: "#7C2D12", borderColor: "#EA580C" }}>Falta fonte</button>
                <button type="button" disabled={busyId === record.id || !!busyId} onClick={() => void reviewRecord(record, "duplicate")} style={{ ...buttonStyle, background: "#4C1D95", borderColor: "#7C3AED" }}>Marcar duplicado</button>
                <button type="button" disabled={busyId === record.id || !!busyId} onClick={() => void reviewRecord(record, "rejected")} style={{ ...buttonStyle, background: "#7F1D1D", borderColor: "#DC2626" }}>Rejeitar</button>
                {busyId === record.id && <span style={{ color: "#CBD5E1", fontSize: ".75rem", alignSelf: "center" }}>A guardar…</span>}
              </div>
            </article>
          ))}
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap", borderTop: "1px solid rgba(148,163,184,.18)", paddingTop: ".7rem" }}>
        <span style={{ color: "#94A3B8", fontSize: ".76rem" }}>Página {page + 1} de {Math.max(1, Math.ceil(total / PAGE_SIZE))} · {total.toLocaleString("pt-PT")} registos</span>
        <div style={{ display: "flex", gap: ".45rem" }}>
          <button type="button" disabled={page === 0 || loading} onClick={() => setPage(value => Math.max(0, value - 1))} style={{ ...buttonStyle, opacity: page === 0 || loading ? .45 : 1 }}>Anterior</button>
          <button type="button" disabled={(page + 1) * PAGE_SIZE >= total || loading} onClick={() => setPage(value => value + 1)} style={{ ...buttonStyle, opacity: (page + 1) * PAGE_SIZE >= total || loading ? .45 : 1 }}>Seguinte</button>
        </div>
      </div>
      <p style={{ color: "#94A3B8", fontSize: ".72rem", lineHeight: 1.5, margin: 0 }}>Todas as alterações ficam na fila privada. A aprovação nesta área não cria anúncios, não altera páginas públicas e não confirma que uma empresa esteja ativa.</p>
    </section>
  );
}

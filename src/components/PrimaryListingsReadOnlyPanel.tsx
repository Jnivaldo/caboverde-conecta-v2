import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

type Listing = {
  id: string;
  title: string;
  category: string;
  subcategory: string | null;
  island: string;
  municipality: string;
  price: string | null;
  image_url: string | null;
  listing_status: string;
  created_at: string;
  is_featured: boolean;
  is_verified: boolean;
};

const primaryUrl = import.meta.env.VITE_PRIMARY_READONLY_SUPABASE_URL as string | undefined;
const primaryKey = import.meta.env.VITE_PRIMARY_READONLY_SUPABASE_PUBLISHABLE_KEY as string | undefined;

// Dedicated client for the main project's public, published-listings view.
// Build marker: ensure Preview recompiles after the read-only connection variables were added.
// This client is intentionally used only for SELECT requests in this component.
const primaryReadOnly = primaryUrl && primaryKey
  ? createClient(primaryUrl, primaryKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } })
  : null;

export default function PrimaryListingsReadOnlyPanel({ canAdmin }: { canAdmin: boolean }) {
  const [rows, setRows] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      if (!canAdmin) { setLoading(false); return; }
      if (!primaryReadOnly) {
        setError("A ligação de consulta à base principal ainda não está configurada neste Preview.");
        setLoading(false);
        return;
      }
      setLoading(true);
      setError("");
      const { data, error: queryError } = await primaryReadOnly
        .from("public_listings")
        .select("id,title,category,subcategory,island,municipality,price,image_url,listing_status,created_at,is_featured,is_verified")
        .order("created_at", { ascending: false });
      if (!active) return;
      if (queryError) {
        console.error("Falha na consulta somente de leitura dos anúncios principais:", queryError.message);
        setError("Não foi possível consultar os anúncios publicados da base principal.");
        setRows([]);
      } else {
        setRows((data || []) as Listing[]);
      }
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [canAdmin]);

  if (!canAdmin) return null;

  const panel: React.CSSProperties = { margin: "1rem 0 1.4rem", padding: "1.15rem", border: "1px solid rgba(148,163,184,.35)", borderRadius: 14, background: "#10182A", color: "#F8FAFC" };
  const muted: React.CSSProperties = { color: "#CBD5E1", fontSize: ".9rem" };
  return <section style={panel} aria-labelledby="primary-readonly-listings-title">
    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <div>
        <span style={{ display: "block", color: "#38D6A0", fontSize: ".72rem", fontWeight: 800, letterSpacing: ".12em" }}>BASE PRINCIPAL · CONSULTA SEGURA</span>
        <h2 id="primary-readonly-listings-title" style={{ margin: ".35rem 0", fontSize: "1.2rem", color: "#F8FAFC" }}>Anúncios publicados</h2>
        <p style={{ ...muted, margin: 0 }}>Dados reais apresentados apenas para consulta. Este painel não permite alterações.</p>
      </div>
      <strong style={{ fontSize: "1.15rem", color: "#F8FAFC" }}>{rows.length} anúncios</strong>
    </div>
    {loading ? <p style={muted}>A consultar anúncios publicados…</p>
      : error ? <p role="alert" style={{ color: "#FCA5A5" }}>{error}</p>
      : rows.length === 0 ? <p style={muted}>Não existem anúncios publicados visíveis nesta consulta.</p>
      : <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
        {rows.map((item) => <article key={item.id} style={{ display: "grid", gridTemplateColumns: "76px minmax(0,1fr)", gap: 12, padding: 10, border: "1px solid rgba(148,163,184,.25)", borderRadius: 10, background: "#0B1220" }}>
          {item.image_url ? <img src={item.image_url} alt="" loading="lazy" style={{ width: 76, height: 76, objectFit: "cover", borderRadius: 8, background: "#1E293B" }} /> : <div aria-hidden="true" style={{ width: 76, height: 76, borderRadius: 8, background: "#1E293B" }} />}
          <div style={{ minWidth: 0 }}>
            <strong style={{ display: "block", color: "#F8FAFC", overflowWrap: "anywhere" }}>{item.title}</strong>
            <span style={{ display: "block", ...muted }}>{[item.category, item.subcategory, item.municipality, item.island].filter(Boolean).join(" · ")}</span>
            <span style={{ display: "block", color: "#E2E8F0", fontWeight: 700, marginTop: 4 }}>{item.price || "Preço sob consulta"}</span>
            <span style={{ display: "block", color: "#94A3B8", fontSize: ".75rem", marginTop: 3 }}>Publicado · {new Intl.DateTimeFormat("pt-CV", { dateStyle: "medium" }).format(new Date(item.created_at))}</span>
          </div>
        </article>)}
      </div>}
    <p style={{ ...muted, fontSize: ".78rem", marginBottom: 0, marginTop: 14 }}>Ações de aprovação, pagamento, edição e eliminação permanecem indisponíveis nesta ligação.</p>
  </section>;
}

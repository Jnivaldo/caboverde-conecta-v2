import React, { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Counts = { total: number; free: number; awaitingPayment: number; paid: number };

const card: React.CSSProperties = {
  border: "1px solid rgba(96,165,250,.3)",
  borderRadius: 14,
  padding: "1rem",
  background: "linear-gradient(145deg,#111D31,#10182A)",
  display: "grid",
  gap: ".45rem",
};
const muted: React.CSSProperties = { color: "#AFC0D6", fontSize: ".78rem", lineHeight: 1.5 };

export default function MonetizationPanel({ canAdmin }: { canAdmin: boolean }) {
  const [counts, setCounts] = useState<Counts>({ total: 0, free: 0, awaitingPayment: 0, paid: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!canAdmin) return;
    setLoading(true);
    setError("");
    const [totalResult, freeResult, pendingResult, paidResult] = await Promise.all([
      supabase.from("listings").select("id", { count: "exact", head: true }),
      supabase.from("listings").select("id", { count: "exact", head: true }).eq("payment_status", "confirmed").in("payment_method", ["free_launch", "other"]),
      supabase.from("listings").select("id", { count: "exact", head: true }).eq("payment_status", "pending"),
      supabase.from("listings").select("id", { count: "exact", head: true }).eq("payment_status", "confirmed").eq("payment_method", "bank_transfer"),
    ]);
    const failure = totalResult.error || freeResult.error || pendingResult.error || paidResult.error;
    if (failure) {
      setError("Não foi possível atualizar todos os indicadores: " + failure.message);
    } else {
      setCounts({
        total: totalResult.count ?? 0,
        free: freeResult.count ?? 0,
        awaitingPayment: pendingResult.count ?? 0,
        paid: paidResult.count ?? 0,
      });
    }
    setLoading(false);
  }, [canAdmin]);

  useEffect(() => { void load(); }, [load]);

  if (!canAdmin) return null;

  return (
    <section style={{ ...card, borderColor: "rgba(56,214,160,.38)", marginBottom: "1rem" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: ".8rem", flexWrap: "wrap" }}>
        <div>
          <span style={{ color: "#38D6A0", fontSize: ".7rem", fontWeight: 900, letterSpacing: ".13em" }}>RECEITAS E MODELO COMERCIAL</span>
          <h2 style={{ margin: ".25rem 0", color: "#F8FAFC", fontSize: "1.3rem" }}>Monetização do marketplace</h2>
          <p style={{ ...muted, margin: 0 }}>Acompanhe a publicação Normal gratuita e os pedidos de Destaque Premium.</p>
        </div>
        <button type="button" onClick={() => void load()} disabled={loading} style={{ border: "1px solid rgba(96,165,250,.4)", borderRadius: 9, padding: ".55rem .75rem", background: "#1D3557", color: "#DBEAFE", fontWeight: 800, cursor: loading ? "wait" : "pointer" }}>
          {loading ? "A atualizar…" : "Atualizar indicadores"}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: ".65rem" }}>
        {[
          { label: "Anúncios registados", value: counts.total, color: "#93C5FD" },
          { label: "Anúncios Normais gratuitos", value: counts.free, color: "#6EE7B7" },
          { label: "Pagamentos pendentes", value: counts.awaitingPayment, color: "#FCD34D" },
          { label: "Pagamentos confirmados", value: counts.paid, color: "#C4B5FD" },
        ].map((item) => (
          <div key={item.label} style={{ border: "1px solid " + item.color, borderRadius: 11, padding: ".8rem", background: "rgba(7,15,29,.65)" }}>
            <div style={{ color: "#AFC0D6", fontSize: ".72rem", fontWeight: 750 }}>{item.label}</div>
            <strong style={{ display: "block", marginTop: ".25rem", color: item.color, fontSize: "1.45rem", lineHeight: 1.2, fontVariantNumeric: "tabular-nums" }}>{item.value}</strong>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: ".65rem" }}>
        <div style={{ border: "1px solid rgba(56,214,160,.3)", borderRadius: 10, padding: ".8rem", background: "rgba(22,101,52,.12)" }}>
          <strong style={{ color: "#86EFAC", fontSize: ".86rem" }}>Publicação Normal</strong>
          <p style={{ ...muted, margin: ".3rem 0 0" }}>Todos os anúncios Normais podem ser publicados gratuitamente, sem limite de vagas. A opção Premium é independente e só é cobrada quando o anunciante a solicita.</p>
        </div>
        <div style={{ border: "1px solid rgba(96,165,250,.3)", borderRadius: 10, padding: ".8rem", background: "rgba(29,78,216,.1)" }}>
          <strong style={{ color: "#93C5FD", fontSize: ".86rem" }}>Tabela de preços</strong>
          <p style={{ margin: ".3rem 0 0", color: "#86EFAC", fontSize: "1rem", fontWeight: 900 }}>Anúncio Normal: gratuito</p>
          <p style={{ margin: ".2rem 0 0", color: "#FDE68A", fontSize: "1rem", fontWeight: 900 }}>Destaque Premium: 1.500 CVE / 30 dias</p>
          <p style={{ ...muted, margin: ".2rem 0 0" }}>O Destaque Premium é opcional. Só é solicitado depois da publicação do anúncio Normal e fica ativo após a confirmação do pagamento.</p>
        </div>
      </div>

      <div style={{ border: "1px solid rgba(250,204,21,.35)", borderRadius: 10, padding: ".8rem", background: "rgba(120,85,10,.12)" }}>
        <strong style={{ color: "#FDE68A", fontSize: ".82rem" }}>Validação manual de pagamentos</strong>
        <p style={{ ...muted, margin: ".25rem 0 0" }}>O código CVC serve apenas como referência da transferência, nunca como comprovativo. Confirme o crédito diretamente no banco antes de aprovar qualquer pedido. {counts.awaitingPayment} anúncio(s) com pagamento pendente.</p>
      </div>

      {error && <div role="alert" style={{ color: "#FCA5A5", fontSize: ".8rem" }}>{error}</div>}
      {loading && <p style={{ ...muted, margin: 0 }}>A carregar os indicadores financeiros…</p>}
    </section>
  );
}

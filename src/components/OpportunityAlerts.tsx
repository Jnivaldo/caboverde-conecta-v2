import React, { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type AlertRow = {
  id: string;
  name: string;
  category: string | null;
  subcategory: string | null;
  island: string | null;
  municipality: string | null;
  min_price_cve: number | null;
  max_price_cve: number | null;
  is_active: boolean;
  created_at: string;
  last_match_at: string | null;
};

type Props = { userId: string };

const categories = [
  "Imóveis", "Viaturas", "Produtos", "Hospedagem", "Profissionais", "Empresas",
  "Serviços", "Turismo e Experiências", "Agricultura e Pecuária",
  "Máquinas e Equipamentos", "Desporto e Lazer", "Oportunidades",
];
const islands = ["Santiago", "São Vicente", "Sal", "Boa Vista", "Santo Antão", "São Nicolau", "Fogo", "Maio", "Brava"];
const municipalities: Record<string, string[]> = {
  Santiago: ["Praia", "Ribeira Grande de Santiago", "São Domingos", "São Lourenço dos Órgãos", "São Salvador do Mundo", "Santa Catarina", "Santa Cruz", "São Miguel", "Tarrafal"],
  "São Vicente": ["São Vicente"],
  Sal: ["Sal"],
  "Boa Vista": ["Boa Vista"],
  "Santo Antão": ["Ribeira Grande", "Paul", "Porto Novo"],
  "São Nicolau": ["Ribeira Brava", "Tarrafal de São Nicolau"],
  Fogo: ["São Filipe", "Santa Catarina do Fogo", "Mosteiros"],
  Maio: ["Maio"],
  Brava: ["Brava"],
};
const fieldStyle: React.CSSProperties = {
  width: "100%", minWidth: 0, minHeight: 43, boxSizing: "border-box",
  border: "1px solid rgba(148,163,184,.35)", borderRadius: 9,
  padding: ".62rem .72rem", background: "#0E1B30", color: "#F8FAFC",
  font: "inherit", fontSize: ".86rem",
};
const labelStyle: React.CSSProperties = {
  display: "grid", gap: ".35rem", color: "#D7E2F1", fontSize: ".78rem", fontWeight: 700,
};

export default function OpportunityAlerts({ userId }: Props) {
  const [rows, setRows] = useState<AlertRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [island, setIsland] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [feedback, setFeedback] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("saved_search_alerts")
      .select("id,name,category,subcategory,island,municipality,min_price_cve,max_price_cve,is_active,created_at,last_match_at")
      .eq("user_id", userId).order("created_at", { ascending: false });
    if (error) {
      console.error("Falha ao carregar alertas:", error.message);
      setFeedback("Não foi possível carregar os alertas. Verifique se a atualização da base de testes já foi aplicada.");
    } else {
      setRows((data ?? []) as AlertRow[]);
      setFeedback("");
    }
    setLoading(false);
  }, [userId]);

  useEffect(() => { void load(); }, [load]);

  async function saveAlert(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const min = minPrice.trim() ? Number(minPrice) : null;
    const max = maxPrice.trim() ? Number(maxPrice) : null;
    if ((min !== null && (!Number.isFinite(min) || min < 0)) || (max !== null && (!Number.isFinite(max) || max < 0))) {
      setFeedback("Introduza valores de preço válidos em CVE.");
      return;
    }
    if (min !== null && max !== null && min > max) {
      setFeedback("O preço mínimo não pode ser superior ao preço máximo.");
      return;
    }
    const cleanName = name.trim() || [category, subcategory, island, municipality].filter(Boolean).join(" · ") || "Pesquisa geral";
    setSaving(true);
    setFeedback("");
    const { error } = await supabase.from("saved_search_alerts").insert({
      user_id: userId,
      name: cleanName,
      category: category || null,
      subcategory: subcategory.trim() || null,
      island: island || null,
      municipality: municipality || null,
      min_price_cve: min,
      max_price_cve: max,
    });
    if (error) {
      console.error("Falha ao guardar alerta:", error.message);
      setFeedback("Não foi possível guardar a pesquisa. Tente novamente.");
    } else {
      setName(""); setCategory(""); setSubcategory(""); setIsland(""); setMunicipality(""); setMinPrice(""); setMaxPrice("");
      setFeedback("Pesquisa guardada. Avisaremos quando surgir um anúncio correspondente.");
      await load();
    }
    setSaving(false);
  }

  async function toggleAlert(row: AlertRow) {
    const { error } = await supabase.from("saved_search_alerts")
      .update({ is_active: !row.is_active, updated_at: new Date().toISOString() })
      .eq("id", row.id).eq("user_id", userId);
    if (error) setFeedback("Não foi possível atualizar este alerta.");
    else await load();
  }

  async function deleteAlert(row: AlertRow) {
    if (!window.confirm("Eliminar esta pesquisa guardada?")) return;
    const { error } = await supabase.from("saved_search_alerts")
      .delete().eq("id", row.id).eq("user_id", userId);
    if (error) setFeedback("Não foi possível eliminar este alerta.");
    else { setFeedback("Pesquisa eliminada."); await load(); }
  }

  const money = (value: number | null) => value === null ? "" : new Intl.NumberFormat("pt-PT").format(value) + " CVE";
  const summary = (row: AlertRow) => [
    row.category, row.subcategory, row.island, row.municipality,
    row.min_price_cve !== null || row.max_price_cve !== null
      ? (row.min_price_cve !== null ? "desde " + money(row.min_price_cve) : "até " + money(row.max_price_cve)) +
        (row.min_price_cve !== null && row.max_price_cve !== null ? " · até " + money(row.max_price_cve) : "")
      : null,
  ].filter(Boolean).join(" · ") || "Todas as categorias e localizações";

  return (
    <section style={{ marginTop: "1.2rem", padding: "1rem", borderRadius: 14, border: "1px solid rgba(96,165,250,.35)", background: "linear-gradient(145deg, rgba(20,42,70,.78), rgba(13,23,41,.92))" }}>
      <div style={{ display: "flex", alignItems: "center", gap: ".7rem", marginBottom: ".35rem" }}>
        <span aria-hidden="true" style={{ display: "grid", placeItems: "center", width: 38, height: 38, borderRadius: 11, background: "rgba(56,214,160,.13)", color: "#38D6A0", fontSize: "1.25rem" }}>⌕</span>
        <div>
          <h2 style={{ margin: 0, color: "#F8FAFC", fontSize: "1.15rem" }}>Alertas de Oportunidades</h2>
          <p style={{ margin: ".15rem 0 0", color: "#AFC0D6", fontSize: ".78rem" }}>Avise-me quando surgir um anúncio que corresponda à minha pesquisa.</p>
        </div>
      </div>

      <form onSubmit={saveAlert} style={{ display: "grid", gap: ".75rem", marginTop: "1rem" }}>
        <label style={labelStyle}>Nome da pesquisa
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Terreno até 2 milhões em Santiago" maxLength={90} style={fieldStyle} />
        </label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: ".7rem" }}>
          <label style={labelStyle}>Categoria
            <select value={category} onChange={(e) => setCategory(e.target.value)} style={fieldStyle}>
              <option value="">Todas as categorias</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label style={labelStyle}>Tipo de anúncio / palavra-chave
            <input value={subcategory} onChange={(e) => setSubcategory(e.target.value)} placeholder="Ex.: Terrenos, Apartamento T2" style={fieldStyle} />
          </label>
          <label style={labelStyle}>Ilha
            <select value={island} onChange={(e) => { setIsland(e.target.value); setMunicipality(""); }} style={fieldStyle}>
              <option value="">Todas as ilhas</option>
              {islands.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label style={labelStyle}>Concelho
            <select value={municipality} onChange={(e) => setMunicipality(e.target.value)} disabled={!island} style={{ ...fieldStyle, opacity: island ? 1 : .6 }}>
              <option value="">{island ? "Todos os concelhos" : "Escolha primeiro a ilha"}</option>
              {(municipalities[island] ?? []).map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: ".7rem" }}>
          <label style={labelStyle}>Preço mínimo (CVE)
            <input type="number" min="0" step="1" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Sem mínimo" style={fieldStyle} />
          </label>
          <label style={labelStyle}>Preço máximo (CVE)
            <input type="number" min="0" step="1" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Sem máximo" style={fieldStyle} />
          </label>
        </div>
        <button type="submit" disabled={saving} style={{ minHeight: 46, border: 0, borderRadius: 10, background: "#38D6A0", color: "#08251E", fontWeight: 850, cursor: saving ? "wait" : "pointer", opacity: saving ? .7 : 1 }}>
          {saving ? "A guardar pesquisa…" : "Guardar pesquisa e ativar alerta"}
        </button>
      </form>

      {feedback && <p role="status" style={{ margin: ".75rem 0 0", color: feedback.startsWith("Pesquisa guardada") || feedback.startsWith("Pesquisa eliminada") ? "#86EFAC" : "#FCA5A5", fontSize: ".8rem" }}>{feedback}</p>}

      <div style={{ marginTop: "1.1rem", paddingTop: ".85rem", borderTop: "1px solid rgba(181,195,216,.16)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".6rem", marginBottom: ".6rem" }}>
          <strong style={{ color: "#EAF2FF", fontSize: ".9rem" }}>As minhas pesquisas guardadas</strong>
          <span style={{ color: "#9FB0C8", fontSize: ".72rem" }}>{rows.length} alerta(s)</span>
        </div>
        {loading ? <p style={{ color: "#AFC0D6", fontSize: ".8rem" }}>A carregar pesquisas…</p> : rows.length === 0 ? (
          <p style={{ color: "#AFC0D6", fontSize: ".8rem", margin: 0 }}>Ainda não guardou nenhuma pesquisa. Crie o primeiro alerta acima.</p>
        ) : (
          <div style={{ display: "grid", gap: ".55rem" }}>
            {rows.map((row) => (
              <article key={row.id} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", gap: ".65rem", alignItems: "center", padding: ".75rem", border: "1px solid rgba(148,163,184,.2)", borderRadius: 10, background: "rgba(8,17,31,.5)" }}>
                <div style={{ minWidth: 0 }}>
                  <strong style={{ display: "block", color: "#F8FAFC", fontSize: ".84rem", overflowWrap: "anywhere" }}>{row.name}</strong>
                  <span style={{ display: "block", marginTop: ".22rem", color: "#AFC0D6", fontSize: ".74rem", lineHeight: 1.45 }}>{summary(row)}</span>
                  {row.last_match_at && <span style={{ display: "block", marginTop: ".2rem", color: "#86EFAC", fontSize: ".68rem" }}>Última correspondência: {new Date(row.last_match_at).toLocaleString("pt-PT")}</span>}
                </div>
                <div style={{ display: "grid", gap: ".35rem" }}>
                  <button type="button" onClick={() => void toggleAlert(row)} style={{ border: "1px solid " + (row.is_active ? "rgba(52,211,153,.4)" : "rgba(148,163,184,.35)"), borderRadius: 8, padding: ".35rem .5rem", background: row.is_active ? "rgba(6,95,70,.22)" : "rgba(51,65,85,.3)", color: row.is_active ? "#86EFAC" : "#CBD5E1", fontSize: ".7rem", fontWeight: 750, cursor: "pointer" }}>{row.is_active ? "Ativo" : "Pausado"}</button>
                  <button type="button" onClick={() => void deleteAlert(row)} style={{ border: "1px solid rgba(248,113,113,.3)", borderRadius: 8, padding: ".35rem .5rem", background: "rgba(127,29,29,.18)", color: "#FCA5A5", fontSize: ".7rem", fontWeight: 750, cursor: "pointer" }}>Eliminar</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      <p style={{ margin: ".85rem 0 0", color: "#8296B2", fontSize: ".69rem", lineHeight: 1.45 }}>Os avisos aparecem no Centro de Notificações quando um anúncio passa à condição Publicado e corresponde aos critérios guardados. Anúncios ainda pendentes de aprovação não geram alertas.</p>
    </section>
  );
}

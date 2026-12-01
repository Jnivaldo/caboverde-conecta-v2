import React, { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type SavedAlert = {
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

const islands = ["Santiago", "São Vicente", "Sal", "Boa Vista", "Santo Antão", "São Nicolau", "Fogo", "Maio", "Brava"];
const categories = ["Imóveis", "Viaturas", "Produtos", "Hospedagem", "Profissionais", "Empresas", "Serviços", "Turismo e Experiências", "Agricultura e Pecuária", "Máquinas e Equipamentos", "Desporto e Lazer", "Oportunidades"];
const field: React.CSSProperties = { width: "100%", minWidth: 0, boxSizing: "border-box", border: "1px solid rgba(148,163,184,.3)", borderRadius: 10, padding: ".72rem .78rem", background: "#0B1425", color: "#F8FAFC", fontSize: ".88rem", outlineColor: "#60A5FA" };
const label: React.CSSProperties = { display: "grid", gap: ".38rem", color: "#DCE7F5", fontSize: ".78rem", fontWeight: 750 };
const card: React.CSSProperties = { border: "1px solid rgba(96,165,250,.22)", borderRadius: 12, background: "rgba(11,20,37,.72)", padding: ".9rem" };
const money = (value: number | null) => value == null ? "Sem limite" : value.toLocaleString("pt-PT") + " CVE";

export default function SavedSearchAlerts({ userId }: Props) {
  const [alerts, setAlerts] = useState<SavedAlert[]>([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [keyword, setKeyword] = useState("");
  const [island, setIsland] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const loadAlerts = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("saved_search_alerts")
      .select("id,name,category,subcategory,island,municipality,min_price_cve,max_price_cve,is_active,created_at,last_match_at")
      .eq("user_id", userId).order("created_at", { ascending: false });
    if (error) {
      console.error("Falha ao carregar pesquisas guardadas:", error.message);
      setNotice("Não foi possível carregar os alertas. Tente novamente.");
    } else {
      setAlerts((data ?? []) as SavedAlert[]);
      setNotice("");
    }
    setLoading(false);
  }, [userId]);

  useEffect(() => { void loadAlerts(); }, [loadAlerts]);

  async function saveAlert(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const cleanName = name.trim();
    const min = minPrice.trim() ? Number(minPrice.replace(/\s/g, "").replace(/\./g, "")) : null;
    const max = maxPrice.trim() ? Number(maxPrice.replace(/\s/g, "").replace(/\./g, "")) : null;
    if (cleanName.length < 3) { setNotice("Dê um nome à pesquisa (pelo menos 3 caracteres)."); return; }
    if (min !== null && (!Number.isSafeInteger(min) || min < 0)) { setNotice("O preço mínimo deve ser um valor válido em CVE."); return; }
    if (max !== null && (!Number.isSafeInteger(max) || max < 0)) { setNotice("O preço máximo deve ser um valor válido em CVE."); return; }
    if (min !== null && max !== null && min > max) { setNotice("O preço mínimo não pode ser superior ao máximo."); return; }

    setSaving(true); setNotice("");
    const { error } = await supabase.from("saved_search_alerts").insert({
      user_id: userId,
      name: cleanName,
      category: category || null,
      subcategory: keyword.trim() || null,
      island: island || null,
      municipality: municipality.trim() || null,
      min_price_cve: min,
      max_price_cve: max,
    });
    if (error) {
      console.error("Falha ao guardar alerta:", error.message);
      setNotice("Não foi possível guardar a pesquisa. Verifique a ligação e tente novamente.");
    } else {
      setName(""); setCategory(""); setKeyword(""); setIsland(""); setMunicipality(""); setMinPrice(""); setMaxPrice("");
      setNotice("Pesquisa guardada. Avisaremos quando surgir um anúncio correspondente.");
      await loadAlerts();
    }
    setSaving(false);
  }

  async function toggleAlert(alert: SavedAlert) {
    if (busyId) return;
    setBusyId(alert.id); setNotice("");
    const { error } = await supabase.from("saved_search_alerts")
      .update({ is_active: !alert.is_active }).eq("id", alert.id).eq("user_id", userId);
    if (error) {
      console.error("Falha ao atualizar alerta:", error.message);
      setNotice("Não foi possível atualizar este alerta.");
    } else {
      setAlerts((current) => current.map((item) => item.id === alert.id ? { ...item, is_active: !item.is_active } : item));
    }
    setBusyId(null);
  }

  async function deleteAlert(alert: SavedAlert) {
    if (busyId) return;
    if (!window.confirm("Eliminar a pesquisa guardada «" + alert.name + "»?")) return;
    setBusyId(alert.id); setNotice("");
    const { error } = await supabase.from("saved_search_alerts")
      .delete().eq("id", alert.id).eq("user_id", userId);
    if (error) {
      console.error("Falha ao eliminar alerta:", error.message);
      setNotice("Não foi possível eliminar esta pesquisa.");
    } else {
      setAlerts((current) => current.filter((item) => item.id !== alert.id));
      setNotice("Pesquisa eliminada.");
    }
    setBusyId(null);
  }

  return (
    <section aria-labelledby="saved-alerts-title" style={{ ...card, margin: "0 0 1rem", display: "grid", gap: ".9rem" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap" }}>
        <div>
          <span style={{ color: "#38D6A0", fontSize: ".7rem", fontWeight: 850, letterSpacing: ".12em" }}>ALERTAS PERSONALIZADOS</span>
          <h2 id="saved-alerts-title" style={{ margin: ".2rem 0 .25rem", color: "#F8FAFC", fontSize: "1.18rem" }}>Não perca novas oportunidades</h2>
          <p style={{ margin: 0, color: "#B5C3D8", fontSize: ".82rem", lineHeight: 1.5 }}>Guarde o que procura. Quando um novo anúncio publicado corresponder aos critérios, receberá um aviso na sua conta.</p>
        </div>
        <span style={{ border: "1px solid rgba(56,214,160,.35)", borderRadius: 999, padding: ".35rem .62rem", color: "#8EF0C8", fontSize: ".72rem", fontWeight: 800 }}>{alerts.length} guardada(s)</span>
      </div>

      <form onSubmit={saveAlert} style={{ display: "grid", gap: ".7rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: ".65rem" }}>
          <label style={label}>Nome desta pesquisa
            <input required maxLength={70} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Apartamento T2 no Tarrafal" style={field} />
          </label>
          <label style={label}>Categoria
            <select value={category} onChange={(e) => setCategory(e.target.value)} style={field}>
              <option value="">Todas as categorias</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label style={label}>Palavra-chave / tipo
            <input maxLength={80} value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Ex.: T2, eletricista, Toyota…" style={field} />
          </label>
          <label style={label}>Ilha
            <select value={island} onChange={(e) => setIsland(e.target.value)} style={field}>
              <option value="">Todas as ilhas</option>
              {islands.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label style={label}>Concelho / localidade
            <input maxLength={80} value={municipality} onChange={(e) => setMunicipality(e.target.value)} placeholder="Ex.: Tarrafal" style={field} />
          </label>
          <label style={label}>Preço mínimo (CVE)
            <input inputMode="numeric" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Sem mínimo" style={field} />
          </label>
          <label style={label}>Preço máximo (CVE)
            <input inputMode="numeric" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Sem máximo" style={field} />
          </label>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button type="submit" disabled={saving} style={{ border: 0, borderRadius: 9, padding: ".72rem 1rem", background: "#38D6A0", color: "#06251C", fontWeight: 850, cursor: saving ? "wait" : "pointer", opacity: saving ? .7 : 1 }}>{saving ? "A guardar…" : "＋ Guardar pesquisa e ativar alerta"}</button>
        </div>
      </form>

      {notice && <div role="status" aria-live="polite" style={{ color: notice.includes("Não foi possível") ? "#FCA5A5" : "#8EF0C8", fontSize: ".8rem" }}>{notice}</div>}

      <div style={{ display: "grid", gap: ".55rem" }}>
        <strong style={{ color: "#EAF2FF", fontSize: ".88rem" }}>As minhas pesquisas guardadas</strong>
        {loading ? <span style={{ color: "#9FB0C8", fontSize: ".82rem" }}>A carregar pesquisas…</span> :
          alerts.length === 0 ? <div style={{ border: "1px dashed rgba(148,163,184,.28)", borderRadius: 10, padding: ".85rem", color: "#AFC0D6", fontSize: ".82rem" }}>Ainda não guardou nenhuma pesquisa. Crie a primeira acima.</div> :
          alerts.map((alert) => (
            <article key={alert.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap", border: "1px solid rgba(148,163,184,.2)", borderRadius: 10, padding: ".72rem", background: "rgba(20,32,52,.58)" }}>
              <div style={{ minWidth: 0, flex: "1 1 220px", display: "grid", gap: ".2rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: ".5rem", flexWrap: "wrap" }}>
                  <strong style={{ color: "#F8FAFC", fontSize: ".86rem" }}>{alert.name}</strong>
                  <span style={{ borderRadius: 99, padding: ".18rem .48rem", background: alert.is_active ? "rgba(56,214,160,.12)" : "rgba(148,163,184,.12)", color: alert.is_active ? "#8EF0C8" : "#CBD5E1", fontSize: ".66rem", fontWeight: 800 }}>{alert.is_active ? "Ativo" : "Pausado"}</span>
                </div>
                <span style={{ color: "#AFC0D6", fontSize: ".74rem", lineHeight: 1.45 }}>
                  {[alert.category, alert.subcategory, alert.municipality, alert.island, alert.min_price_cve != null || alert.max_price_cve != null ? money(alert.min_price_cve) + " – " + money(alert.max_price_cve) : null].filter(Boolean).join(" · ") || "Sem filtros específicos"}
                </span>
                {alert.last_match_at && <span style={{ color: "#8296B2", fontSize: ".68rem" }}>Última correspondência: {new Date(alert.last_match_at).toLocaleDateString("pt-PT")}</span>}
              </div>
              <div style={{ display: "flex", gap: ".4rem", flexWrap: "wrap" }}>
                <button type="button" disabled={busyId === alert.id} onClick={() => void toggleAlert(alert)} style={{ border: "1px solid rgba(96,165,250,.35)", borderRadius: 8, background: "rgba(37,99,235,.12)", color: "#BFDBFE", padding: ".48rem .62rem", fontSize: ".72rem", fontWeight: 800, cursor: "pointer" }}>{alert.is_active ? "Pausar" : "Ativar"}</button>
                <button type="button" disabled={busyId === alert.id} onClick={() => void deleteAlert(alert)} style={{ border: "1px solid rgba(248,113,113,.3)", borderRadius: 8, background: "rgba(127,29,29,.15)", color: "#FCA5A5", padding: ".48rem .62rem", fontSize: ".72rem", fontWeight: 800, cursor: "pointer" }}>Eliminar</button>
              </div>
            </article>
          ))
        }
      </div>
    </section>
  );
}

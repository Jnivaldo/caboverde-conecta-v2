import React, { useMemo, useState } from "react";
import {
  nationalDirectoryMaster,
  nationalDirectorySourceCounts,
  type NationalDirectoryEntry,
} from "../data/national-directory-master";
import { nationalDirectoryResearchLeads } from "../data/national-directory-research-leads";

type Props = {
  language?: "pt" | "en" | "fr" | "es";
  canAdmin?: boolean;
};

const CORE_CATEGORIES = [
  {
    kind: "accommodation",
    title: "Alojamentos",
    subtitle: "Hotéis, pensões, residenciais, pousadas e alojamento local.",
    icon: "⌂",
    count: nationalDirectorySourceCounts.accommodation,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=82", 
  },
  {
    kind: "restaurant",
    title: "Restaurantes",
    subtitle: "Restaurantes e espaços de restauração em Cabo Verde.",
    icon: "♨",
    count: nationalDirectorySourceCounts.restaurants,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=82", 
  },
  {
    kind: "transport",
    title: "Transportes",
    subtitle: "Táxis, transfers, transporte de passageiros e serviços especializados.",
    icon: "↗",
    count: nationalDirectorySourceCounts.transport,
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=82", 
  },
  {
    kind: "construction",
    title: "Construção",
    subtitle: "Empreiteiros, empresas, materiais, fornecedores e equipamentos.",
    icon: "⌂",
    count: nationalDirectorySourceCounts.construction,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=82", 
  },
  {
    kind: "property",
    title: "Imóveis",
    subtitle: "Moradias, apartamentos, terrenos, edifícios e oportunidades imobiliárias.",
    icon: "▦",
    count: nationalDirectorySourceCounts.propertyResearch,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82", 
  },
] as const;

const statusLabel = (entry: NationalDirectoryEntry) => {
  if (entry.verificationStatus === "confirmed_directly") return "Confirmado diretamente";
  if (entry.verificationStatus === "source_published") return "Fonte pública · confirmar atualidade";
  return "Por confirmar";
};

// Public directory references require a source or direct confirmation.
// Property candidates remain private until their individual editorial review.
const isPublicDirectoryEntry = (entry: NationalDirectoryEntry) =>
  entry.suggestedPublicVisibility ||
  entry.verificationStatus === "confirmed_directly" ||
  (["accommodation", "restaurant", "construction"].includes(entry.kind) &&
    entry.verificationStatus === "source_published" &&
    Boolean(entry.sourceUrl));

const normalizeSearchText = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-PT");

export default function NationalDirectoryCore({ language = "pt", canAdmin = false }: Props) {
  const [selectedKind, setSelectedKind] = useState<string>("accommodation");
  const [search, setSearch] = useState("");
  const [island, setIsland] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);

  const selectedCategory = CORE_CATEGORIES.find((item) => item.kind === selectedKind) ?? CORE_CATEGORIES[0];
  const entries = useMemo(() => {
    const normalized = normalizeSearchText(search.trim());
    return nationalDirectoryMaster
      .filter((entry) => entry.kind === selectedKind)
      .filter((entry) => canAdmin || isPublicDirectoryEntry(entry))
      .filter((entry) => !island || entry.island === island)
      .filter((entry) => !normalized || normalizeSearchText([entry.name, entry.category, entry.island, entry.municipality, entry.location, entry.description].join(" ")).includes(normalized))
      .sort((a, b) => a.name.localeCompare(b.name, "pt"));
  }, [selectedKind, search, island, canAdmin]);

  const allForKind = nationalDirectoryMaster.filter((entry) => entry.kind === selectedKind);
  const hiddenCount = allForKind.filter((entry) => !isPublicDirectoryEntry(entry)).length;
  const islands = Array.from(new Set(allForKind.map((entry) => entry.island).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt"));

  return (
    <section aria-labelledby="national-directory-title" style={{ margin: "0 auto 1.6rem", padding: "clamp(1rem, 2.5vw, 1.45rem)", borderRadius: 18, border: "1px solid rgba(148,163,184,.2)", background: "linear-gradient(145deg,#111D31 0%,#0D1728 100%)", boxShadow: "0 16px 36px rgba(0,0,0,.18)" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: ".8rem", flexWrap: "wrap", marginBottom: "1rem" }}>
        <div>
          <div style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: ".35rem" }}>Diretório nacional</div>
          <h2 id="national-directory-title" style={{ color: "#F8FAFC", fontSize: "clamp(1.35rem,3vw,1.9rem)", lineHeight: 1.15, margin: 0, fontWeight: 850, letterSpacing: "-.035em" }}>Categorias em destaque</h2>
          <p style={{ color: "#B5C3D8", fontSize: ".88rem", lineHeight: 1.5, margin: ".45rem 0 0" }}>Encontre rapidamente o que procura. Escolha uma das cinco áreas principais do diretório nacional.</p>
        </div>
        <span style={{ color: "#CBD5E1", fontSize: ".78rem", fontWeight: 700, border: "1px solid rgba(148,163,184,.25)", background: "rgba(255,255,255,.04)", padding: ".45rem .7rem", borderRadius: 999 }}>5 categorias centrais</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: ".7rem" }}>
        {CORE_CATEGORIES.map((item) => {
          const active = selectedKind === item.kind;
          return (
            <button key={item.kind} type="button" aria-label={item.title + ". " + item.subtitle} aria-pressed={active} onClick={() => { setSelectedKind(item.kind); setSearch(""); setIsland(""); setVisibleCount(12); }} style={{ position: "relative", isolation: "isolate", overflow: "hidden", textAlign: "left", minHeight: 198, display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-end", gap: ".48rem", padding: "1rem", borderRadius: 15, border: active ? "2px solid #38D6A0" : "1px solid rgba(226,232,240,.28)", backgroundImage: "linear-gradient(180deg,rgba(5,14,27,.08) 0%,rgba(5,14,27,.62) 100%),url(" + item.image + ")", backgroundPosition: "center", backgroundSize: "cover", color: "#F8FAFC", cursor: "pointer", boxShadow: active ? "0 0 0 2px rgba(56,214,160,.16),0 12px 28px rgba(0,0,0,.24)" : "0 8px 20px rgba(0,0,0,.18)", transition: "border-color .18s ease,box-shadow .18s ease,transform .18s ease" }}>
              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 34, height: 34, borderRadius: 10, background: "rgba(5,14,27,.68)", border: "1px solid rgba(255,255,255,.24)", color: "#6EE7B7", fontSize: "1.25rem", fontWeight: 850, backdropFilter: "blur(6px)" }}>{item.icon}</span>
              <span style={{ display: "block", fontSize: "1.08rem", fontWeight: 900, letterSpacing: "-.02em", textShadow: "0 2px 10px rgba(0,0,0,.65)" }}>{item.title}</span>
              <span style={{ display: "block", color: "#F1F5F9", fontSize: ".78rem", lineHeight: 1.42, maxWidth: 280, textShadow: "0 1px 7px rgba(0,0,0,.72)" }}>{item.subtitle}</span>
              <span style={{ color: "#A7F3D0", fontSize: ".74rem", fontWeight: 850, textShadow: "0 1px 7px rgba(0,0,0,.72)" }}>{nationalDirectoryMaster.filter((entry) => entry.kind === item.kind && isPublicDirectoryEntry(entry)).length > 0 ? nationalDirectoryMaster.filter((entry) => entry.kind === item.kind && isPublicDirectoryEntry(entry)).length + " fichas consultáveis" : item.count + " referências em revisão"}</span>
            </button>
          );
        })}
      </div>

      <div style={{ borderTop: "1px solid rgba(148,163,184,.17)", marginTop: "1.1rem", paddingTop: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap", marginBottom: ".75rem" }}>
          <div>
            <h3 style={{ color: "#F8FAFC", fontSize: "1.12rem", margin: 0, fontWeight: 800 }}>{selectedCategory.title}</h3>
            <p style={{ color: "#94A3B8", fontSize: ".78rem", margin: ".2rem 0 0" }}>{canAdmin ? "Catálogo completo de pesquisa para revisão editorial" : "Diretório de referências com fontes públicas identificadas"}</p>
          </div>
          <span style={{ color: "#DCE7F5", fontSize: ".78rem", fontWeight: 750 }}>{entries.length} {canAdmin ? "registos na lista" : "fichas consultáveis"}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(150px,.45fr)", gap: ".6rem", marginBottom: ".85rem" }}>
          <input aria-label="Pesquisar no diretório" value={search} onChange={(event) => { setSearch(event.target.value); setVisibleCount(12); }} placeholder={`Pesquisar em ${selectedCategory.title.toLocaleLowerCase("pt-PT")}...`} style={{ width: "100%", minWidth: 0, border: "1px solid rgba(148,163,184,.28)", borderRadius: 10, background: "#0B1424", color: "#F8FAFC", padding: ".72rem .8rem", outlineColor: "#38D6A0" }} />
          <select aria-label="Filtrar por ilha" value={island} onChange={(event) => { setIsland(event.target.value); setVisibleCount(12); }} style={{ width: "100%", minWidth: 0, border: "1px solid rgba(148,163,184,.28)", borderRadius: 10, background: "#0B1424", color: "#F8FAFC", padding: ".72rem .65rem" }}>
            <option value="">Todas as ilhas</option>
            {islands.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>

        {entries.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: ".65rem" }}>
            {entries.slice(0, visibleCount).map((entry) => (
              <article key={entry.sourceRecordId} style={{ border: "1px solid rgba(148,163,184,.2)", borderRadius: 12, padding: ".85rem", background: "rgba(5,12,24,.5)" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: ".5rem" }}>
                  <h4 style={{ color: "#F8FAFC", fontSize: ".94rem", lineHeight: 1.35, margin: 0, fontWeight: 800 }}>{entry.name}</h4>
                  <span style={{ flex: "0 0 auto", color: entry.verificationStatus === "confirmed_directly" ? "#6EE7B7" : entry.verificationStatus === "source_published" ? "#FCD34D" : "#FDA4AF", fontSize: ".64rem", fontWeight: 800, border: "1px solid currentColor", borderRadius: 999, padding: ".22rem .4rem" }}>{statusLabel(entry)}</span>
                </div>
                <p style={{ color: "#94A3B8", fontSize: ".76rem", margin: ".35rem 0", lineHeight: 1.45 }}>{[entry.category, entry.municipality, entry.island].filter(Boolean).join(" · ")}</p>
                {entry.description && <p style={{ color: "#CBD5E1", fontSize: ".78rem", lineHeight: 1.5, margin: ".35rem 0" }}>{entry.description}</p>}
                {entry.phone && <p style={{ color: "#DCE7F5", fontSize: ".76rem", margin: ".4rem 0" }}>Contacto publicado: {entry.phone}</p>}
                <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginTop: ".55rem" }}>
                  {entry.website && <a href={entry.website} target="_blank" rel="noopener noreferrer" style={{ color: "#7DD3FC", fontSize: ".75rem", fontWeight: 750 }}>Website</a>}
                  {entry.sourceUrl && <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#93C5FD", fontSize: ".75rem", fontWeight: 750 }}>Fonte da referência</a>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div style={{ border: "1px dashed rgba(148,163,184,.28)", borderRadius: 12, padding: "1rem", background: "rgba(255,255,255,.025)" }}>
            <strong style={{ display: "block", color: "#F8FAFC", fontSize: ".9rem" }}>{canAdmin ? "Não há registos que correspondam aos filtros." : "Esta categoria está em preparação editorial."}</strong>
            <p style={{ color: "#B5C3D8", fontSize: ".8rem", lineHeight: 1.55, margin: ".35rem 0 0" }}>{canAdmin ? "Experimente outra pesquisa ou ilha." : `${hiddenCount} referências já foram pesquisadas. Estamos a confirmar a informação antes de as disponibilizar publicamente.`}</p>
          </div>
        )}

        {entries.length > visibleCount && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: ".75rem", flexWrap: "wrap", marginTop: ".9rem" }}>
            <button type="button" onClick={() => setVisibleCount((current) => Math.min(current + 12, entries.length))} style={{ border: "1px solid rgba(56,214,160,.55)", borderRadius: 10, background: "rgba(56,214,160,.12)", color: "#A7F3D0", padding: ".7rem 1.05rem", fontWeight: 800, cursor: "pointer" }}>Mostrar mais 12</button>
            <span style={{ color: "#94A3B8", fontSize: ".75rem" }}>A mostrar {Math.min(visibleCount, entries.length)} de {entries.length} fichas</span>
          </div>
        )}
        {!canAdmin && entries.some((entry) => entry.verificationStatus === "source_published") && (
          <p style={{ color: "#94A3B8", fontSize: ".72rem", lineHeight: 1.5, margin: ".75rem 0 0" }}>As fichas identificadas como “Fonte pública” foram recolhidas em fontes abertas. Confirme diretamente a atividade, os contactos e a disponibilidade antes de se deslocar ou contratar.</p>
        )}
        {canAdmin && <p style={{ color: "#94A3B8", fontSize: ".72rem", lineHeight: 1.5, margin: ".8rem 0 0" }}>Pistas adicionais de pesquisa ainda sem fonte confirmada: {nationalDirectoryResearchLeads.length}. Não são apresentadas como empresas confirmadas nem entram nos resultados públicos.</p>}
      </div>
    </section>
  );
}

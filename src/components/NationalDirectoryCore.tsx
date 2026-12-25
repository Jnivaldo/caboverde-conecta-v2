import React, { useMemo, useState } from "react";
import {
  nationalDirectoryMaster,
  nationalDirectorySourceCounts,
  type NationalDirectoryEntry,
} from "../data/national-directory-master";

type Props = {
  language?: "pt" | "en" | "fr" | "es";
  canAdmin?: boolean;
};

const CORE_CATEGORIES = [
  {
    kind: "accommodation",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
    title: "Alojamentos",
    subtitle: "Hotéis, pensões, residenciais, pousadas e alojamento local.",
    icon: "⌂",
    count: nationalDirectorySourceCounts.accommodation,
  },
  {
    kind: "restaurant",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
    title: "Restaurantes",
    subtitle: "Restaurantes e espaços de restauração em Cabo Verde.",
    icon: "♨",
    count: nationalDirectorySourceCounts.restaurants,
  },
  {
    kind: "transport",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=85",
    title: "Transportes",
    subtitle: "Táxis, transfers, transporte de passageiros e serviços especializados.",
    icon: "↗",
    count: nationalDirectorySourceCounts.transport,
  },
  {
    kind: "construction",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=85",
    title: "Construção",
    subtitle: "Empreiteiros, empresas, materiais, fornecedores e equipamentos.",
    icon: "⌂",
    count: nationalDirectorySourceCounts.construction,
  },
  {
    kind: "property",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
    title: "Imóveis",
    subtitle: "Moradias, apartamentos, terrenos, edifícios e oportunidades imobiliárias.",
    icon: "▦",
    count: nationalDirectorySourceCounts.propertyResearch,
  },
] as const;

// Metadata only: keep the internal research-lead records out of the public client bundle.
const RESEARCH_LEAD_COUNT = 104;

const statusLabel = (entry: NationalDirectoryEntry) => {
  if (entry.verificationStatus === "confirmed_directly") return "Confirmado diretamente";
  if (entry.verificationStatus === "source_published") return "Fonte pública · confirmar atualidade";
  return "Por confirmar";
};

export default function NationalDirectoryCore({ language = "pt", canAdmin = false }: Props) {
  const [selectedKind, setSelectedKind] = useState<string>("accommodation");
  const [search, setSearch] = useState("");
  const [island, setIsland] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);

  const isPublicCatalogueEntry = (entry: NationalDirectoryEntry) =>
    entry.verificationStatus === "confirmed_directly" ||
    (entry.verificationStatus === "source_published" && (entry.kind !== "transport" || entry.suggestedPublicVisibility));

  const selectedCategory = CORE_CATEGORIES.find((item) => item.kind === selectedKind) ?? CORE_CATEGORIES[0];
  const entries = useMemo(() => {
    const normalized = search.trim().toLocaleLowerCase("pt-PT");
    return nationalDirectoryMaster
      .filter((entry) => entry.kind === selectedKind)
      .filter(isPublicCatalogueEntry)
      .filter((entry) => !island || entry.island === island)
      .filter((entry) => !municipality || entry.municipality === municipality)
      .filter((entry) => !normalized || [entry.name, entry.category, entry.island, entry.municipality, entry.location, entry.description].join(" ").toLocaleLowerCase("pt-PT").includes(normalized))
      .sort((a, b) => a.name.localeCompare(b.name, "pt"));
  }, [selectedKind, search, island, municipality, canAdmin]);

  const allForKind = nationalDirectoryMaster.filter((entry) => entry.kind === selectedKind);
  const hiddenCount = allForKind.length - allForKind.filter(isPublicCatalogueEntry).length;
  const islands: string[] = Array.from(
    new Set<string>(
      allForKind
        .map((entry): string => entry.island)
        .filter((value): value is string => value.length > 0),
    ),
  ).sort((a, b) => a.localeCompare(b, "pt"));

  const municipalities: string[] = Array.from(
    new Set<string>(allForKind.filter((entry) => !island || entry.island === island).map((entry) => entry.municipality).filter((value) => value.length > 0)),
  ).sort((a, b) => a.localeCompare(b, "pt"));

  return (
    <section id="national-directory" aria-labelledby="national-directory-title" style={{ margin: "0 auto 1.6rem", padding: "clamp(1rem, 2.5vw, 1.45rem)", borderRadius: 18, border: "1px solid rgba(148,163,184,.2)", background: "linear-gradient(145deg,#111D31 0%,#0D1728 100%)", boxShadow: "0 16px 36px rgba(0,0,0,.18)" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: ".8rem", flexWrap: "wrap", marginBottom: "1rem" }}>
        <div>
          <div style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: ".35rem" }}>Diretório nacional</div>
          <h2 id="national-directory-title" style={{ color: "#F8FAFC", fontSize: "clamp(1.35rem,3vw,1.9rem)", lineHeight: 1.15, margin: 0, fontWeight: 850, letterSpacing: "-.035em" }}>Explore as cinco áreas principais</h2>
          <p style={{ color: "#B5C3D8", fontSize: ".88rem", lineHeight: 1.5, margin: ".45rem 0 0" }}>Uma estrutura nacional para encontrar alojamentos, restaurantes, transportes, construção e imóveis por ilha.</p>
        </div>
        <span style={{ color: "#CBD5E1", fontSize: ".78rem", fontWeight: 700, border: "1px solid rgba(148,163,184,.25)", background: "rgba(255,255,255,.04)", padding: ".45rem .7rem", borderRadius: 999 }}>5 categorias centrais</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: ".7rem" }}>
        {CORE_CATEGORIES.map((item) => {
          const active = selectedKind === item.kind;
          return (
            <button key={item.kind} type="button" aria-pressed={active} onClick={() => { setSelectedKind(item.kind); setSearch(""); setIsland(""); setMunicipality(""); setVisibleCount(12); }} style={{ position: "relative", isolation: "isolate", overflow: "hidden", textAlign: "left", minHeight: 178, display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "space-between", gap: ".55rem", padding: "1rem", borderRadius: 14, border: active ? "2px solid #38D6A0" : "1px solid rgba(226,232,240,.28)", backgroundColor: "#142238", backgroundImage: `linear-gradient(180deg,rgba(5,12,24,.12) 0%,rgba(5,12,24,.28) 35%,rgba(5,12,24,.82) 100%),url("${item.image}")`, backgroundSize: "cover", backgroundPosition: "center", color: "#FFFFFF", cursor: "pointer", boxShadow: active ? "0 0 0 1px rgba(56,214,160,.2),0 10px 26px rgba(0,0,0,.24)" : "0 8px 20px rgba(0,0,0,.18)", transition: "border-color .18s ease,box-shadow .18s ease,transform .18s ease" }}>
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: 11, background: "rgba(7,16,30,.62)", border: "1px solid rgba(255,255,255,.28)", backdropFilter: "blur(5px)", color: "#FFFFFF", fontSize: "1.45rem", fontWeight: 800 }}>{item.icon}</span>
              <span style={{ display: "block", fontSize: "1.04rem", fontWeight: 900, letterSpacing: "-.015em", color: "#FFFFFF", textShadow: "0 2px 8px rgba(0,0,0,.8)" }}>{item.title}</span>
              <span style={{ display: "block", color: "#F1F5F9", fontSize: ".76rem", lineHeight: 1.42, fontWeight: 650, textShadow: "0 1px 7px rgba(0,0,0,.95)" }}>{item.subtitle}</span>
              <span style={{ color: "#FFFFFF", fontSize: ".73rem", fontWeight: 850, padding: ".3rem .52rem", borderRadius: 999, background: "rgba(5,14,27,.72)", border: "1px solid rgba(255,255,255,.22)" }}>{item.count} referências pesquisadas</span>
            </button>
          );
        })}
      </div>

      <div style={{ borderTop: "1px solid rgba(148,163,184,.17)", marginTop: "1.1rem", paddingTop: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap", marginBottom: ".75rem" }}>
          <div>
            <h3 style={{ color: "#F8FAFC", fontSize: "1.12rem", margin: 0, fontWeight: 800 }}>{selectedCategory.title}</h3>
            <p style={{ color: "#94A3B8", fontSize: ".78rem", margin: ".2rem 0 0" }}>"Referências públicas aprovadas para consulta"</p>
          </div>
          <span style={{ color: "#DCE7F5", fontSize: ".78rem", fontWeight: 750 }}>{entries.length} {canAdmin ? "registos na lista" : "fichas disponíveis"}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: ".6rem", marginBottom: ".85rem" }}>
          <input aria-label="Pesquisar no diretório" value={search} onChange={(event) => { setSearch(event.target.value); setVisibleCount(12); }} placeholder={`Pesquisar em ${selectedCategory.title.toLocaleLowerCase("pt-PT")}...`} style={{ width: "100%", minWidth: 0, border: "1px solid rgba(148,163,184,.28)", borderRadius: 10, background: "#0B1424", color: "#F8FAFC", padding: ".72rem .8rem", outlineColor: "#38D6A0" }} />
          <select aria-label="Filtrar por ilha" value={island} onChange={(event) => { setIsland(event.target.value); setMunicipality(""); setVisibleCount(12); }} style={{ width: "100%", minWidth: 0, border: "1px solid rgba(148,163,184,.28)", borderRadius: 10, background: "#0B1424", color: "#F8FAFC", padding: ".72rem .65rem" }}>
            <option value="">Todas as ilhas</option>
            {islands.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select aria-label="Filtrar por concelho" value={municipality} onChange={(event) => { setMunicipality(event.target.value); setVisibleCount(12); }} style={{ width: "100%", minWidth: 0, border: "1px solid rgba(148,163,184,.28)", borderRadius: 10, background: "#0B1424", color: "#F8FAFC", padding: ".72rem .65rem" }}>
            <option value="">Todos os concelhos</option>
            {municipalities.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>

        {entries.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: ".65rem" }}>
            {entries.slice(0, visibleCount).map((entry, index) => (
              <article key={entry.sourceRecordId} style={{ border: "2px solid #94A3B8", borderRadius: 16, padding: ".78rem", background: "linear-gradient(155deg,#17263D 0%,#0F1B2E 100%)", boxShadow: "0 9px 24px rgba(0,0,0,.3), inset 0 0 0 1px rgba(226,232,240,.16)" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: ".55rem" }}>
                  <h4 style={{ color: "#FF7777", fontSize: "clamp(1.22rem, 4.2vw, 1.48rem)", lineHeight: 1.2, margin: 0, fontWeight: 950, letterSpacing: "-.025em", overflowWrap: "anywhere" }}>{entry.name}</h4>
                  <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: ".45rem" }}>
                    <span style={{ color: "#F8FAFC", background: "rgba(148,163,184,.2)", border: "1px solid rgba(203,213,225,.48)", borderRadius: 999, padding: ".3rem .62rem", fontSize: ".78rem", fontWeight: 850 }}>{entry.category}</span>
                    <span style={{ color: entry.verificationStatus === "confirmed_directly" ? "#A7F3D0" : "#FDE68A", background: entry.verificationStatus === "confirmed_directly" ? "rgba(16,185,129,.15)" : "rgba(245,158,11,.15)", border: "1px solid currentColor", borderRadius: 999, padding: ".3rem .62rem", fontSize: ".72rem", fontWeight: 900 }}>{entry.verificationStatus === "confirmed_directly" ? "✓ Confirmado" : entry.verificationStatus === "source_published" ? "Fonte pública" : "Por confirmar"}</span>
                  </div>
                </div>
                <div style={{ marginTop: ".25rem", padding: ".3rem .5rem", borderRadius: 9, border: "1px solid rgba(125,211,252,.32)", background: "rgba(14,116,144,.14)" }}>
                  <div style={{ color: "#7DD3FC", fontSize: ".66rem", fontWeight: 900, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: ".05rem" }}>Localização</div>
                  <p style={{ color: "#F1F5F9", fontSize: ".98rem", fontWeight: 850, lineHeight: 1.18, margin: 0 }}>{[entry.municipality, entry.island].filter(Boolean).join(" · ") || entry.location || "Cabo Verde"}</p>{(entry.location || entry.municipality || entry.island) && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([entry.location, entry.municipality, entry.island, "Cabo Verde"].filter(Boolean).join(", "))}`} target="_blank" rel="noopener noreferrer" aria-label={`Ver ${entry.name} no Google Maps`} style={{ display: "inline-flex", alignItems: "center", gap: 4, marginTop: ".08rem", color: "#93C5FD", fontSize: ".72rem", fontWeight: 750, textDecoration: "none", opacity: .9 }}>⌖ Ver no Google Maps ↗</a>}
                </div>
                {entry.description && <p style={{ color: "#E2E8F0", fontSize: ".88rem", lineHeight: 1.55, margin: ".65rem 0" }}>{entry.description}</p>}
                {entry.phone && <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: ".35rem", margin: ".4rem 0", padding: ".42rem .6rem", borderRadius: 10, background: "rgba(16,185,129,.13)", border: "1px solid rgba(52,211,153,.45)" }}>
                  <span style={{ color: "#A7F3D0", fontSize: ".72rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: ".05em" }}>Contacto publicado</span>
                  <a href={`tel:${entry.phone.replace(/[^+\d]/g, "")}`} style={{ color: "#FFFFFF", fontSize: "1.08rem", fontWeight: 950, letterSpacing: ".015em", textDecoration: "none" }}>{entry.phone}</a>
                </div>}
                <div style={{ marginTop: ".8rem", padding: ".7rem", borderRadius: 10, border: "1px solid rgba(56,214,160,.28)", background: "linear-gradient(135deg,rgba(56,214,160,.09),rgba(96,165,250,.08))" }}>
                  <strong style={{ display: "block", color: "#E2E8F0", fontSize: ".78rem", lineHeight: 1.4 }}>É o proprietário ou responsável por este negócio?</strong>
                  <p style={{ color: "#B5C3D8", fontSize: ".73rem", lineHeight: 1.45, margin: ".25rem 0 .55rem" }}>Dê mais visibilidade à sua empresa: destaque Premium ou tenha um site profissional.</p>
                  {selectedKind === "accommodation" && (
                    <div style={{ margin: "0 0 .65rem", padding: ".75rem", borderRadius: 10, border: "1px solid rgba(250,204,21,.55)", background: "linear-gradient(135deg,rgba(250,204,21,.13),rgba(56,214,160,.08))" }}>
                      <div style={{ color: "#FDE68A", fontSize: ".67rem", fontWeight: 950, letterSpacing: ".075em", textTransform: "uppercase", marginBottom: ".25rem" }}>BREVEMENTE · PLATAFORMA PROFISSIONAL DE HOSPEDAGEM</div>
                      <strong style={{ display: "block", color: "#F8FAFC", fontSize: ".82rem", lineHeight: 1.4 }}>É proprietário ou responsável por este alojamento?</strong>
                      <p style={{ color: "#E2E8F0", fontSize: ".73rem", lineHeight: 1.5, margin: ".3rem 0 .55rem" }}>Faça parte da nova plataforma profissional de hospedagem em Cabo Verde. Divulgue o seu espaço e receba pedidos de reserva, com apenas <strong style={{ color: "#FDE047" }}>7% de comissão</strong>.</p>
                      <a href={`https://wa.me/2389823835?text=${encodeURIComponent("Olá! Sou responsável pelo alojamento " + entry.name + " (Diretório Nacional do CaboVerde Conecta). Tenho interesse em aderir à plataforma profissional de hospedagem com comissão de 7%.")}`} target="_blank" rel="noopener noreferrer" style={{ display: "block", textAlign: "center", textDecoration: "none", borderRadius: 8, padding: ".58rem .6rem", background: "linear-gradient(135deg,#D6A84B,#F3D58A)", color: "#172033", fontSize: ".73rem", fontWeight: 900 }}>Quero aderir à plataforma →</a>
                    </div>
                  )}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: ".45rem" }}>
                    <a href={`https://wa.me/2389823835?text=${encodeURIComponent("Olá! Sou responsável por " + entry.name + " (Diretório Nacional do CaboVerde Conecta) e quero saber como aderir ao anúncio Premium.")}`} target="_blank" rel="noopener noreferrer" style={{ flex: "1 1 125px", textAlign: "center", textDecoration: "none", borderRadius: 8, padding: ".55rem .6rem", background: "linear-gradient(135deg,#D6A84B,#F3D58A)", color: "#172033", fontSize: ".72rem", fontWeight: 850 }}>✦ Quero Premium</a>
                    <a href={`https://wa.me/2389823835?text=${encodeURIComponent("Olá! Sou responsável por " + entry.name + " (Diretório Nacional do CaboVerde Conecta) e quero informações para criar um site profissional.")}`} target="_blank" rel="noopener noreferrer" style={{ flex: "1 1 125px", textAlign: "center", textDecoration: "none", borderRadius: 8, padding: ".55rem .6rem", border: "1px solid rgba(125,211,252,.55)", background: "rgba(14,116,144,.16)", color: "#BAE6FD", fontSize: ".72rem", fontWeight: 800 }}>Criar o meu site</a>
                  </div>
                </div>
                <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginTop: ".55rem" }}>
                  {entry.website && <a href={entry.website} target="_blank" rel="noopener noreferrer" style={{ color: "#7DD3FC", fontSize: ".75rem", fontWeight: 750 }}>Website</a>}
                  {entry.sourceUrl && <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#93C5FD", fontSize: ".75rem", fontWeight: 750 }}>Fonte da referência</a>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div style={{ border: "1px dashed rgba(148,163,184,.28)", borderRadius: 12, padding: "1rem", background: "rgba(255,255,255,.025)" }}>
            <strong style={{ display: "block", color: "#F8FAFC", fontSize: ".9rem" }}>{selectedKind === "property" ? "Os candidatos imobiliários estão na fila privada de revisão." : canAdmin ? "Não há registos públicos que correspondam aos filtros." : "Esta categoria está em preparação editorial."}</strong>
            <p style={{ color: "#B5C3D8", fontSize: ".8rem", lineHeight: 1.55, margin: ".35rem 0 0" }}>{selectedKind === "property" ? `${nationalDirectorySourceCounts.propertyResearch} referências imobiliárias foram transferidas para revisão administrativa privada. Nenhuma será publicada sem confirmação e decisão editorial.` : canAdmin ? "Experimente outra pesquisa ou ilha." : `${hiddenCount} referências já foram pesquisadas. Estamos a confirmar a informação antes de as disponibilizar publicamente.`}</p>
          </div>
        )}

        {entries.length > visibleCount && <button type="button" onClick={() => setVisibleCount((current) => Math.min(current + 12, entries.length))} style={{ display: "block", width: "100%", marginTop: ".85rem", padding: ".75rem 1rem", borderRadius: 10, border: "1px solid rgba(56,214,160,.45)", background: "rgba(56,214,160,.09)", color: "#A7F3D0", fontWeight: 800, cursor: "pointer" }}>Mostrar mais 12 referências ({visibleCount} de {entries.length})</button>}
        {entries.length > 0 && <p style={{ color: "#94A3B8", fontSize: ".72rem", margin: ".55rem 0 0" }}>Catálogo nacional · {entries.length} referências nesta categoria. As fichas com fonte pública estão identificadas para confirmação de atualidade.</p>}
        {canAdmin && <p style={{ color: "#94A3B8", fontSize: ".72rem", lineHeight: 1.5, margin: ".8rem 0 0" }}>Pistas adicionais de pesquisa ainda sem fonte confirmada: {RESEARCH_LEAD_COUNT}. Não são apresentadas como empresas confirmadas nem entram nos resultados públicos.</p>}
      </div>
    </section>
  );
}

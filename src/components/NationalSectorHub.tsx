"use client";

import { useMemo, useState } from "react";
import { accommodationDirectory, restaurantDirectory, transportDirectory } from "../data/public-directory-data";
import { propertyResearchCandidates } from "../data/property-research-candidates";
import { constructionDirectory } from "../data/construction-directory";

type CoreCategory = "Alojamentos" | "Restaurantes" | "Transportes" | "Construção" | "Imóveis";
type DirectoryRecord = {
  id: string; name: string; category: string; island: string; municipality: string;
  location: string; phone: string; email: string; website: string; source: string;
  status: string; description: string;
};

const categories: { name: CoreCategory; icon: string; summary: string; detail: string; imageAlt: string }[] = [
  { name: "Alojamentos", icon: "⌂", summary: "Hotéis, pensões e apartamentos", detail: "Descubra onde ficar nas ilhas de Cabo Verde.", imageAlt: "Hotel e alojamento turístico" },
  { name: "Restaurantes", icon: "✦", summary: "Restaurantes, cafés e gastronomia", detail: "Encontre espaços de restauração e contactos.", imageAlt: "Interior de restaurante" },
  { name: "Transportes", icon: "↗", summary: "Táxis, transfers e mobilidade", detail: "Consulte serviços e referências de transporte.", imageAlt: "Viatura de transporte" },
  { name: "Construção", icon: "▦", summary: "Obras, materiais e profissionais", detail: "Encontre empresas, empreiteiros e especialistas.", imageAlt: "Trabalhos de construção civil" },
  { name: "Imóveis", icon: "⌂", summary: "Casas, apartamentos e terrenos", detail: "Explore oportunidades imobiliárias e contacte diretamente.", imageAlt: "Moradia residencial" },
];

const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt").trim();
const phoneDigits = (value: string) => value.replace(/[^0-9+]/g, "");

const directoryRecords: DirectoryRecord[] = [
  ...accommodationDirectory.map((item, index) => ({
    id: "stay-" + index, name: item.name, category: item.type, island: item.island,
    municipality: item.municipality, location: item.location, phone: item.phone || "",
    email: item.email || "", website: item.website || "", source: item.source,
    status: "Fonte pública identificada", description: "",
  })),
  ...restaurantDirectory.map((item, index) => ({
    id: "food-" + index, name: item.name, category: "Restaurante", island: item.island,
    municipality: item.municipality, location: item.location, phone: item.phone || "",
    email: item.email || "", website: item.website || "", source: item.source,
    status: "Fonte pública identificada", description: item.hours || "",
  })),
  ...transportDirectory.filter((item) => item.publicVisible).map((item) => ({
    id: item.id, name: item.name, category: item.category, island: item.island,
    municipality: item.municipality, location: item.municipality, phone: item.phone,
    email: "", website: "", source: item.source,
    status: item.validation === "Identificado documentalmente" ? "Identificado em fonte documental · atividade a confirmar" : "Por confirmar",
    description: item.service,
  })),
  ...constructionDirectory.map((item) => ({
    id: item.id, name: item.name, category: item.category, island: item.island,
    municipality: item.municipality, location: item.location, phone: item.phone,
    email: item.email || "", website: item.website || "", source: item.source,
    status: item.status, description: item.description,
  })),
];

const kindFor = (category: CoreCategory) => category === "Alojamentos" ? "stay" : category === "Restaurantes" ? "food" : category === "Transportes" ? "transport" : category === "Construção" ? "construction" : "other";

export default function NationalSectorHub({ onExplore }: { onExplore: (category: string) => void }) {
  const [activeCategory, setActiveCategory] = useState<CoreCategory | "">("");
  const [query, setQuery] = useState("");
  const [island, setIsland] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [showAll, setShowAll] = useState(false);

  const selectedKind = activeCategory ? kindFor(activeCategory) : "other";
  const filtered = useMemo(() => {
    if (!activeCategory || selectedKind === "other") return [];
    const term = normalize(query);
    return directoryRecords.filter((item) => {
      const matchesKind = selectedKind === "stay" ? item.id.startsWith("stay-")
        : selectedKind === "food" ? item.id.startsWith("food-")
        : selectedKind === "transport" ? item.id.startsWith("TR-")
        : selectedKind === "construction" ? item.id.startsWith("CON-") || item.id.startsWith("SUP-")
        : false;
      const matchesIsland = !island || item.island === island;
      const matchesMunicipality = !municipality || item.municipality === municipality;
      const haystack = normalize([item.name, item.category, item.island, item.municipality, item.location, item.description].join(" "));
      return matchesKind && matchesIsland && matchesMunicipality && (!term || haystack.includes(term));
    });
  }, [activeCategory, selectedKind, query, island, municipality]);

  const islands = useMemo(() => Array.from(new Set(filtered.map((item) => item.island))).sort((a,b) => a.localeCompare(b,"pt")), [filtered]);
  const municipalities = useMemo(() => Array.from(new Set(filtered.filter((item) => !island || item.island === island).map((item) => item.municipality))).sort((a,b) => a.localeCompare(b,"pt")), [filtered, island]);
  const counts: Record<CoreCategory, string> = {
    Alojamentos: `${accommodationDirectory.length.toLocaleString("pt-PT")} referências`,
    Restaurantes: `${restaurantDirectory.length.toLocaleString("pt-PT")} referências`,
    Transportes: `${transportDirectory.filter((item) => item.publicVisible).length.toLocaleString("pt-PT")} referências públicas`,
    Construção: `${constructionDirectory.length.toLocaleString("pt-PT")} registos de empresas e fornecedores`,
    Imóveis: `${propertyResearchCandidates.length.toLocaleString("pt-PT")} em revisão`,
  };

  const selectCategory = (name: CoreCategory) => {
    setQuery(""); setIsland(""); setMunicipality(""); setShowAll(false);
    setActiveCategory(name);
  };

  return (
    <section aria-label="As cinco áreas principais do CaboVerde Conecta" style={{ maxWidth: 1040, margin: "0 auto 1.8rem", display: "grid", gap: "1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 12, flexWrap: "wrap" }}>
        <div>
          <span style={{ color: "#38D6A0", fontSize: ".7rem", fontWeight: 850, letterSpacing: ".16em" }}>O ESSENCIAL DE CABO VERDE</span>
          <h2 style={{ margin: ".35rem 0 0", color: "#F8FAFC", fontSize: "clamp(1.35rem,3vw,1.9rem)", lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.035em" }}>Explore as cinco áreas principais</h2>
        </div>
        <span style={{ color: "#94A3B8", fontSize: ".78rem" }}>Pesquisa por ilha e concelho</span>
      </div>

      <div className="national-sector-grid">
        {categories.map((item) => (
          <button key={item.name} type="button" data-sector={item.name} onClick={() => selectCategory(item.name)} className={"national-sector-card" + (activeCategory === item.name ? " is-active" : "")}>
            <span className="national-sector-image" role="img" aria-label={item.imageAlt} />
            <span className="national-sector-icon" aria-hidden="true">{item.icon}</span>
            <span className="national-sector-copy"><strong>{item.name}</strong><small>{item.summary}</small></span>
            <span className="national-sector-count">{counts[item.name]}</span>
            <span className="national-sector-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      {activeCategory && (
        <div className="national-sector-directory">
          {(activeCategory === "Imóveis") ? (
            <div className="national-sector-research-note">
              <div className="national-sector-directory-head">
                <div><span className="national-sector-kicker">ESTRUTURA SETORIAL</span><h3>{activeCategory}</h3></div>
                <button type="button" onClick={() => setActiveCategory("")}>Fechar</button>
              </div>
              {activeCategory === "Imóveis" ? (
                <>
                  <strong>{propertyResearchCandidates.length} fichas de pesquisa preservadas para revisão interna.</strong>
                  <p>O registo preserva 73 entradas de investigação (fichas, candidatos e pistas de reconciliação) distribuídas por Santiago, Boa Vista, Fogo, Sal, São Vicente, Santo Antão, Maio e São Nicolau. Inclui as 20 fichas do registo mestre v2, 14 unidades recuperadas da ronda de Boa Vista, 37 candidatos históricos e 2 novas fichas de moradias em Tarrafal identificadas em dezembro de 2026. A referência de trabalho a 41 fichas não foi recuperada integralmente. Existem possíveis duplicados, anúncios agregados e referências sem URL original; a base global de 299 continua provisória e a lista-mãe que a originou ainda não foi localizada. Não somar estas entradas aos 299 nem publicar como anúncios até cruzar referências, empreendimento, localização, tipologia e área e confirmar disponibilidade.</p>
                  <button type="button" className="national-sector-more" onClick={() => { setActiveCategory(""); onExplore("Imóveis"); }}>Explorar imóveis já publicados no marketplace</button>
                </>
              ) : (
                <>
                  <strong>Estrutura de Construção preparada; diretório de empresas ainda por validar.</strong>
                  <p>As subcategorias incluem construção civil, empreiteiros, obras e remodelações, materiais, arquitetura, engenharia, pedreiros, eletricistas, canalizadores, carpintaria, serralharia e aluguer de equipamentos. Não apresentamos empresas nem fornecedores sem uma pesquisa específica e fontes confirmadas.</p>
                  <button type="button" className="national-sector-more" onClick={() => { setActiveCategory(""); onExplore("Construção"); }}>Explorar anúncios de construção já publicados</button>
                </>
              )}
            </div>
          ) : (
          <>
          <div className="national-sector-directory-head">
            <div><span className="national-sector-kicker">DIRETÓRIO PESQUISADO</span><h3>{activeCategory}</h3><p>{categories.find((item) => item.name === activeCategory)?.detail}</p></div>
            <button type="button" onClick={() => { setActiveCategory(""); setQuery(""); setIsland(""); setMunicipality(""); }}>Fechar</button>
          </div>
          <div className="national-sector-filters">
            <input aria-label="Pesquisar diretório" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar nome, serviço ou localidade…" />
            <select aria-label="Filtrar por ilha" value={island} onChange={(event) => { setIsland(event.target.value); setMunicipality(""); }}><option value="">Todas as ilhas</option>{islands.map((value) => <option key={value}>{value}</option>)}</select>
            <select aria-label="Filtrar por concelho" value={municipality} onChange={(event) => setMunicipality(event.target.value)}><option value="">Todos os concelhos</option>{municipalities.map((value) => <option key={value}>{value}</option>)}</select>
          </div>
          <div className="national-sector-result-count">{filtered.length.toLocaleString("pt-PT")} referências encontradas · contactos e fontes conforme disponibilidade</div>
          <div className="national-sector-results">
            {(showAll ? filtered : filtered.slice(0, 9)).map((item) => (
              <article key={item.id} className="national-sector-result">
                <div className="national-sector-result-top"><span>{item.category}</span><small>{item.island}</small></div>
                <strong>{item.name}</strong>
                <p>{item.municipality}{item.location && item.location !== item.municipality ? " · " + item.location : ""}</p>
                {item.description && <p>{item.description}</p>}
                {item.status.includes("confirmar") || item.status === "Por confirmar" ? <small className="national-sector-status">{item.status}</small> : null}
                <div className="national-sector-links">
                  {item.phone && <a href={"tel:" + phoneDigits(item.phone)}>Ligar</a>}
                  {item.phone && <a href={"https://wa.me/" + phoneDigits(item.phone).replace(/\D/g,"")} target="_blank" rel="noreferrer">WhatsApp</a>}
                  {item.email && <a href={"mailto:" + item.email}>Email</a>}
                  {item.website && <a href={item.website} target="_blank" rel="noreferrer">Website</a>}
                  {item.source && <a href={item.source} target="_blank" rel="noreferrer">Fonte</a>}
                </div>
              </article>
            ))}
            {filtered.length === 0 && <div className="national-sector-empty">Não foram encontrados resultados com estes filtros.</div>}
          </div>
          {filtered.length > 9 && <button type="button" className="national-sector-more" onClick={() => setShowAll((value) => !value)}>{showAll ? "Mostrar menos" : "Ver todas as " + filtered.length + " referências"}</button>}
          <p className="national-sector-note">Os registos refletem fontes públicas consultadas. A presença no diretório não representa verificação comercial nem garantia de disponibilidade; confirme os dados diretamente com cada entidade.</p>
          </>
          )}
        </div>
      )}
    </section>
  );
}

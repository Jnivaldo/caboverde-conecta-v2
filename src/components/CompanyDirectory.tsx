import React, { useMemo, useState } from "react";
import { agencyProspectingDirectory } from "../data/agency-prospecting-directory";
import { accommodationDirectory, restaurantDirectory, transportDirectory } from "../data/public-directory-data";
import { constructionDirectory } from "../data/construction-directory";
import { furnitureDirectory } from "../data/furniture-directory";
import "./CompanyDirectory.css";

const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt").trim();

type DirectoryEntry = {
  id: string;
  name: string;
  category: string;
  islands: string[];
  municipality: string;
  location: string;
  phone?: string;
  email?: string;
  website?: string;
  source: string;
  sourceLabel: string;
  description: string;
  status?: string;
  licenceValidUntil?: string;
  licenceRegistrySnapshot?: string;
};

type CompanyDirectoryProps = { onPublish?: () => void };

const directoryEntries: DirectoryEntry[] = [
  ...agencyProspectingDirectory.map((item): DirectoryEntry => ({
    id: item.id, name: item.name, category: item.role, islands: item.knownIslands,
    municipality: "", location: "", website: item.website || undefined,
    source: item.sourceUrl, sourceLabel: item.licenceRegistrySnapshot ? "Registo IGOTCI consultado em fevereiro de 2026" : "Fonte pública · data de consulta não registada",
    description: item.publicFootprint, licenceValidUntil: item.licenceValidUntil,
    licenceRegistrySnapshot: item.licenceRegistrySnapshot,
  })),
  ...accommodationDirectory.map((item, index): DirectoryEntry => ({
    id: "stay-" + index, name: item.name, category: "Alojamento · " + item.type,
    islands: [item.island], municipality: item.municipality, location: item.location,
    phone: item.phone, email: item.email, website: item.website, source: item.source,
    sourceLabel: "Fonte pública de alojamento · data de consulta não registada",
    description: "Referência pública de alojamento em " + item.municipality + ", " + item.island + ".",
  })),
  ...restaurantDirectory.map((item, index): DirectoryEntry => ({
    id: "food-" + index, name: item.name, category: "Restauração",
    islands: [item.island], municipality: item.municipality, location: item.location,
    phone: item.phone, email: item.email, website: item.website, source: item.source,
    sourceLabel: "Fonte pública de restauração · data de consulta não registada",
    description: "Referência pública de restauração em " + item.municipality + ", " + item.island + ".",
  })),
  ...transportDirectory.filter((item) => item.publicVisible).map((item): DirectoryEntry => ({
    id: item.id, name: item.name, category: "Transportes · " + item.category,
    islands: [item.island], municipality: item.municipality, location: item.municipality,
    phone: item.phone || undefined, source: item.source,
    sourceLabel: item.sourceType + " · data de consulta não registada", description: [item.service, item.note].filter(Boolean).join(" · "),
    status: item.validation,
  })),
  ...furnitureDirectory.map((item): DirectoryEntry => ({
    id: item.id, name: item.name, category: "Mobiliário · " + item.category,
    islands: item.islands || [item.island], municipality: item.municipality, location: item.location,
    phone: item.phone, email: item.email, website: item.website, source: item.source,
    sourceLabel: item.sourceLabel, description: item.description,
  })),
  ...constructionDirectory.map((item): DirectoryEntry => ({
    id: item.id, name: item.name, category: item.category, islands: [item.island],
    municipality: item.municipality, location: item.location, phone: item.phone,
    email: item.email, website: item.website, source: item.source,
    sourceLabel: item.source.toLowerCase().includes("igotci") ? "Registo IGOTCI consultado em fevereiro de 2026" : "Fonte pública · data de consulta não registada",
    description: item.description, status: item.status,
  })),
];

const uniqueDirectoryEntries = Array.from(
  new Map(directoryEntries.map((item) => [
    normalize(item.name) + "|" + normalize(item.islands.join(",")) + "|" + normalize(item.municipality),
    item,
  ])).values()
);

export default function CompanyDirectory({ onPublish }: CompanyDirectoryProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [island, setIsland] = useState("Todas");
  const [municipality, setMunicipality] = useState("Todos");
  const [source, setSource] = useState("Todas");
  const [furnitureGroup, setFurnitureGroup] = useState("Fora");
  const furnitureOnly = furnitureGroup !== "Fora";
  const getFurnitureGroup = (item: DirectoryEntry) => {
    const text = normalize(item.category + " " + item.description);
    if (text.includes("escritorio")) return "Escritório";
    if (/(carpint|marcen|fabrico|oficina|trabalhos por medida)/.test(text)) return "Carpintarias & móveis por medida";
    if (/(decor|estof|textil|têxt|cama, mesa)/.test(text)) return "Decoração & têxteis";
    return "Lojas de mobiliário & lar";
  };
  const furnitureGroups = ["Lojas de mobiliário & lar", "Carpintarias & móveis por medida", "Decoração & têxteis", "Escritório"];

  const categories = useMemo(
    () => Array.from(new Set(uniqueDirectoryEntries.map((item) => item.category))).sort((a, b) => a.localeCompare(b, "pt")),
    []
  );
  const islands = useMemo(
    () => Array.from(new Set(uniqueDirectoryEntries.flatMap((item) => item.islands))).sort((a, b) => a.localeCompare(b, "pt")),
    []
  );

  const filtered = useMemo(() => {
    const term = normalize(query);
    return uniqueDirectoryEntries.filter((item) => {
      const isFurniture = item.category.startsWith("Mobiliário · ");
      const matchesCategory = (category === "Todas" || item.category === category) &&
        (!furnitureOnly || (isFurniture && (furnitureGroup === "Todas" || getFurnitureGroup(item) === furnitureGroup)));
      const matchesIsland = island === "Todas" || item.islands.includes(island);
      const matchesMunicipality = municipality === "Todos" || item.municipality === municipality;
      const isIgotci = item.source.toLowerCase().includes("igotci") || item.sourceLabel.toLowerCase().includes("igotci");
      const matchesSource = source === "Todas" || (source === "IGOTCI" ? isIgotci : !isIgotci);
      const haystack = normalize([item.name, item.category, item.islands.join(" "), item.municipality, item.location, item.description].join(" "));
      return matchesCategory && matchesIsland && matchesMunicipality && matchesSource && (!term || haystack.includes(term));
    }).sort((a, b) => a.name.localeCompare(b.name, "pt"));
  }, [query, category, island, municipality, source, furnitureGroup]);

  const municipalities = useMemo(
    () => Array.from(new Set(filtered.filter((item) => island === "Todas" || item.islands.includes(island)).map((item) => item.municipality).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt")),
    [filtered, island]
  );

  const requestLink = (companyName: string, request: "gestão" | "correção" | "remoção") => {
    const subject = encodeURIComponent("CaboVerde Conecta — pedido de " + request + " de ficha pública");
    const body = encodeURIComponent(
      "Olá,\n\nPretendo solicitar " + request + " da ficha pública de: " + companyName + ".\n\nNome e função na empresa:\nContacto profissional:\nInformação a corrigir / motivo do pedido:\n\nObrigado."
    );
    return "mailto:jnivaldoliveira@gmail.com?subject=" + subject + "&body=" + body;
  };

  return (
    <main className="company-directory-page">
      <section className="company-directory-hero">
        <span className="company-directory-eyebrow">DIRETÓRIO NACIONAL · CABO VERDE</span>
        <h1>Empresas &amp; Serviços</h1>
        <p>Descubra empresas, imobiliárias, alojamentos, restaurantes, transportes, construção, mobiliário e decoração através de referências disponíveis publicamente. Compare opções por atividade e localização.</p>
        <div className="company-directory-stats">
          <div><strong>{uniqueDirectoryEntries.length.toLocaleString("pt-PT")}</strong><span>referências públicas reunidas</span></div>
          <div><strong>{islands.length}</strong><span>ilhas com referências</span></div>
          <div><strong>Grátis</strong><span>consulta do diretório</span></div>
        </div>
      </section>

      <section className="company-directory-premium">
        <div>
          <span className="company-directory-premium-label">PRESENÇA EMPRESARIAL</span>
          <h2>A sua empresa pode gerir gratuitamente a sua ficha.</h2>
          <p>Se representa uma entidade apresentada, pode pedir a gestão da página, corrigir dados ou acrescentar informação e contactos empresariais. A ficha básica é pública e gratuita, sem obrigação de adesão.</p>
        </div>
        <span className="company-directory-premium-mark">GESTÃO GRATUITA</span>
      </section>

      <section className="company-directory-controls" aria-label="Pesquisar diretório nacional">
        <div className="company-directory-sector-filters" aria-label="Secções de mobiliário">
          <button type="button" className={"company-directory-sector-filter" + (furnitureOnly ? " is-active" : "")} aria-pressed={furnitureOnly} onClick={() => { setFurnitureGroup(furnitureOnly ? "Fora" : "Todas"); setCategory("Todas"); setMunicipality("Todos"); }}>{furnitureOnly ? "Todas as secções de mobiliário" : "Explorar Mobiliário & Lar"}</button>
          {furnitureOnly && furnitureGroups.map((group) => (
            <button key={group} type="button" className={"company-directory-sector-filter" + (furnitureGroup === group ? " is-active" : "")} aria-pressed={furnitureGroup === group} onClick={() => { setFurnitureGroup(group); setCategory("Todas"); setMunicipality("Todos"); }}>{group}</button>
          ))}
        </div>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar nome, atividade ou localidade…" aria-label="Pesquisar nome, atividade ou localidade" />
        <select value={category} onChange={(event) => { setCategory(event.target.value); setFurnitureGroup("Fora"); setMunicipality("Todos"); }} aria-label="Filtrar por atividade">
          <option value="Todas">Todas as atividades</option>
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={island} onChange={(event) => { setIsland(event.target.value); setMunicipality("Todos"); }} aria-label="Filtrar por ilha">
          <option value="Todas">Todas as ilhas</option>
          {islands.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={municipality} onChange={(event) => setMunicipality(event.target.value)} aria-label="Filtrar por concelho">
          <option value="Todos">Todos os concelhos</option>
          {municipalities.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={source} onChange={(event) => setSource(event.target.value)} aria-label="Filtrar por fonte">
          <option value="Todas">Todas as fontes</option>
          <option value="IGOTCI">Registos IGOTCI consultados</option>
          <option value="Outras">Outras referências públicas</option>
        </select>
      </section>

      <div className="company-directory-result-count">{filtered.length.toLocaleString("pt-PT")} referências encontradas</div>
      <section className="company-directory-grid">
        {filtered.map((item) => (
          <article className="company-directory-card" key={item.id}>
            <div className="company-directory-card-top">
              <span className="company-directory-role">{item.category}</span>
              <span className="company-directory-info">Ficha pública · não gerida pela entidade</span>
            </div>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <div className="company-directory-islands">
              {item.islands.map((value) => <span key={value}>{value}</span>)}
              {item.municipality && <span>{item.municipality}</span>}
            </div>
            {item.status && <p className="company-directory-status">{item.status}</p>}
            {item.licenceRegistrySnapshot && (
              <p className="company-directory-licence">
                Referência no registo IGOTCI consultado em fevereiro de 2026
                {item.licenceValidUntil ? <> · validade indicada nessa consulta: <strong>{item.licenceValidUntil}</strong></> : ""}.
                Esta referência histórica não confirma o estado atual da licença.
              </p>
            )}
            <small className="company-directory-source-note">Origem: {item.sourceLabel}</small>
            <div className="company-directory-card-footer">
              {item.phone && <a href={"tel:" + item.phone.replace(/[^+\d]/g, "")}>Telefone ↗</a>}
              {item.email && <a href={"mailto:" + item.email}>Email ↗</a>}
              {item.website && <a href={item.website} target="_blank" rel="noopener noreferrer">Website ↗</a>}
              {item.source ? <a href={item.source} target="_blank" rel="noopener noreferrer">Fonte ↗</a> : <span>{item.sourceLabel}</span>}
            </div>
            <div className="company-directory-request-links">
              <a href={requestLink(item.name, "gestão")}>Gerir esta ficha</a>
              <a href={requestLink(item.name, "correção")}>Corrigir informação</a>
              <a href={requestLink(item.name, "remoção")}>Pedir remoção</a>
            </div>
          </article>
        ))}
        {filtered.length === 0 && <div className="company-directory-empty">Não encontrámos resultados com estes filtros. Experimente outra pesquisa.</div>}
      </section>

      <footer className="company-directory-note">
        <strong>Informação pública e transparência</strong>
        <p>As fichas são criadas a partir das fontes indicadas e podem ser consultadas sem adesão da entidade. A inclusão não significa parceria, recomendação, patrocínio, atividade atual, licença válida ou disponibilidade de imóveis. Os dados podem ser corrigidos ou removidos mediante pedido. Não publicamos contactos pessoais privados nem copiamos fotografias ou materiais protegidos de terceiros. A ausência de uma ilha nesta pesquisa não significa ausência de empresas.</p>
        <p>Para gerir, corrigir ou pedir a remoção de uma ficha, utilize os respetivos links ou contacte jnivaldoliveira@gmail.com · WhatsApp +238 982 38 35.</p>
        {onPublish && <button type="button" className="company-directory-publish" onClick={onPublish}>Publicar anúncio na plataforma</button>}
      </footer>
    </main>
  );
}

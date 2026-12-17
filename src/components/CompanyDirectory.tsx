import React, { useMemo, useState } from "react";
import { agencyProspectingDirectory } from "../data/agency-prospecting-directory";
import "./CompanyDirectory.css";

const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt").trim();

export default function CompanyDirectory() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("Todas");
  const [island, setIsland] = useState("Todas");
  const [source, setSource] = useState("Todas");

  const islands = useMemo(
    () => Array.from(new Set(agencyProspectingDirectory.flatMap((company) => company.knownIslands))).sort((a, b) => a.localeCompare(b, "pt")),
    []
  );
  const roles = ["Todas", "Imobiliária", "Promotor imobiliário", "Construtora", "Portal/agregador"];

  const companies = useMemo(() => {
    const term = normalize(query);
    return agencyProspectingDirectory.filter((company) => {
      const matchesRole = role === "Todas" || company.role === role;
      const matchesIsland = island === "Todas" || company.knownIslands.includes(island);
      const matchesSource = source === "Todas" || (source === "IGOTCI" ? Boolean(company.licenceRegistrySnapshot) : !company.licenceRegistrySnapshot);
      const haystack = normalize([company.name, company.role, company.knownIslands.join(" "), company.publicFootprint].join(" "));
      return matchesRole && matchesIsland && matchesSource && (!term || haystack.includes(term));
    }).sort((a, b) => a.name.localeCompare(b.name, "pt"));
  }, [query, role, island, source]);

  return (
    <main className="company-directory-page">
      <section className="company-directory-hero">
        <span className="company-directory-eyebrow">REDE EMPRESARIAL DE CABO VERDE</span>
        <h1>Empresas &amp; Imobiliárias</h1>
        <p>Descubra agências, promotores imobiliários e empresas de construção com presença pública em Cabo Verde.</p>
        <div className="company-directory-stats">
          <div><strong>{agencyProspectingDirectory.length}</strong><span>referências empresariais</span></div>
          <div><strong>{islands.length}</strong><span>ilhas abrangidas na pesquisa</span></div>
          <div><strong>1</strong><span>rede nacional</span></div>
        </div>
      </section>

      <section className="company-directory-premium">
        <div>
          <span className="company-directory-premium-label">NOVA OPORTUNIDADE · EM PREPARAÇÃO</span>
          <h2>A sua empresa merece uma presença à altura.</h2>
          <p>Estamos a preparar páginas empresariais Premium com apresentação personalizada, projetos em destaque, galeria multimédia e contactos diretos para clientes.</p>
        </div>
        <span className="company-directory-premium-mark">PREMIUM</span>
      </section>

      <section className="company-directory-controls" aria-label="Pesquisar empresas">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar empresa, atividade ou ilha…" aria-label="Pesquisar empresa, atividade ou ilha" />
        <select value={role} onChange={(event) => setRole(event.target.value)} aria-label="Filtrar por atividade">
          {roles.map((item) => <option key={item} value={item}>{item === "Todas" ? "Todas as atividades" : item}</option>)}
        </select>
        <select value={island} onChange={(event) => setIsland(event.target.value)} aria-label="Filtrar por ilha">
          <option value="Todas">Todas as ilhas</option>
          {islands.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select value={source} onChange={(event) => setSource(event.target.value)} aria-label="Filtrar por origem da informação">
          <option value="Todas">Todas as fontes</option>
          <option value="IGOTCI">Registo oficial IGOTCI</option>
          <option value="Outras">Outras referências públicas</option>
        </select>
      </section>

      <div className="company-directory-result-count">{companies.length} referências encontradas</div>
      <section className="company-directory-grid">
        {companies.map((company) => (
          <article className="company-directory-card" key={company.id}>
            <div className="company-directory-card-top">
              <span className="company-directory-role">{company.role}</span>
              <span className="company-directory-info">{company.licenceRegistrySnapshot ? "Registo IGOTCI · fev. 2026" : "Referência pública"}</span>
            </div>
            <h2>{company.name}</h2>
            <p>{company.publicFootprint}</p>
            <div className="company-directory-islands">
              {company.knownIslands.map((item) => <span key={item}>{item}</span>)}
            </div>
            {company.licenceValidUntil && <p className="company-directory-licence">Validade indicada no registo consultado: <strong>{company.licenceValidUntil}</strong>. Confirmar estado atual junto da IGOTCI.</p>}
            <div className="company-directory-card-footer">
              {company.website ? <a href={company.website} target="_blank" rel="noopener noreferrer">Website da empresa ↗</a> : <span>Website não identificado</span>}
              <a href={company.sourceUrl} target="_blank" rel="noopener noreferrer">Referência pública ↗</a>
            </div>
            <small>Presença pública identificada. A atividade, os contactos, as licenças aplicáveis e a autorização de publicação carecem de confirmação.</small>
          </article>
        ))}
        {companies.length === 0 && <div className="company-directory-empty">Não encontrámos empresas com estes filtros. Experimente outra pesquisa.</div>}
      </section>

      <footer className="company-directory-note">
        <strong>Nota de transparência</strong>
        <p>Este diretório reúne referências públicas para descoberta e prospeção. A inclusão não significa parceria, recomendação ou confirmação de disponibilidade de imóveis. As referências IGOTCI reproduzem a situação da lista consultada em fevereiro de 2026; não substituem uma confirmação atual de validade, suspensão ou cancelamento. A ausência de uma ilha nesta pesquisa não significa ausência de empresas. Os perfis oficiais e as páginas Premium serão ativados após contacto, validação e autorização da empresa.</p>
      </footer>
    </main>
  );
}

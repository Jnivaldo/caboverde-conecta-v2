import React, { useMemo, useState } from "react";
import { agencyProspectingDirectory } from "../data/agency-prospecting-directory";
import "./CompanyDirectory.css";

const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt").trim();

type CompanyDirectoryProps = { onPublish?: () => void };

export default function CompanyDirectory({ onPublish }: CompanyDirectoryProps) {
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

  const requestLink = (companyName: string, request: "gestão" | "correção" | "remoção") => {
    const subject = encodeURIComponent("CaboVerde Conecta — pedido de " + request + " de ficha empresarial");
    const body = encodeURIComponent(
      "Olá,\n\nPretendo solicitar " + request + " da ficha pública da empresa: " + companyName + ".\n\nNome e função na empresa:\nContacto profissional:\nInformação a corrigir / motivo do pedido:\n\nObrigado."
    );
    return "mailto:jnivaldoliveira@gmail.com?subject=" + subject + "&body=" + body;
  };

  return (
    <main className="company-directory-page">
      <section className="company-directory-hero">
        <span className="company-directory-eyebrow">DIRETÓRIO NACIONAL · CABO VERDE</span>
        <h1>Empresas &amp; Imobiliárias</h1>
        <p>Encontre empresas, imobiliárias, promotores e construtoras com presença identificada em fontes públicas. Compare opções e contacte cada entidade através dos seus canais publicados.</p>
        <div className="company-directory-stats">
          <div><strong>{agencyProspectingDirectory.length}</strong><span>entidades e referências públicas</span></div>
          <div><strong>{islands.length}</strong><span>ilhas abrangidas na pesquisa</span></div>
          <div><strong>1</strong><span>diretório nacional</span></div>
        </div>
      </section>

      <section className="company-directory-premium">
        <div>
          <span className="company-directory-premium-label">PRESENÇA EMPRESARIAL</span>
          <h2>A sua empresa pode gerir gratuitamente a sua ficha.</h2>
          <p>Se representa uma das empresas apresentadas, pode pedir a gestão da página, corrigir dados ou acrescentar informação e contactos empresariais. A ficha básica de diretório não exige adesão nem pagamento.</p>
        </div>
        <span className="company-directory-premium-mark">GESTÃO GRATUITA</span>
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
          <option value="IGOTCI">Registo IGOTCI consultado</option>
          <option value="Outras">Outras referências públicas</option>
        </select>
      </section>

      <div className="company-directory-result-count">{companies.length} entidades e referências encontradas</div>
      <section className="company-directory-grid">
        {companies.map((company) => (
          <article className="company-directory-card" key={company.id}>
            <div className="company-directory-card-top">
              <span className="company-directory-role">{company.role}</span>
              <span className="company-directory-info">Ficha pública · não gerida pela empresa</span>
            </div>
            <h2>{company.name}</h2>
            <p>{company.publicFootprint}</p>
            <div className="company-directory-islands">
              {company.knownIslands.map((item) => <span key={item}>{item}</span>)}
            </div>
            {company.licenceRegistrySnapshot && (
              <p className="company-directory-licence">
                Referência no registo IGOTCI consultado em fevereiro de 2026
                {company.licenceValidUntil ? <> · validade indicada nessa consulta: <strong>{company.licenceValidUntil}</strong></> : ""}.
                Esta referência histórica não confirma o estado atual da licença.
              </p>
            )}
            <div className="company-directory-card-footer">
              {company.website ? <a href={company.website} target="_blank" rel="noopener noreferrer">Website público ↗</a> : <span>Website não identificado</span>}
              <a href={company.sourceUrl} target="_blank" rel="noopener noreferrer">Consultar fonte ↗</a>
            </div>
            <div className="company-directory-request-links">
              <a href={requestLink(company.name, "gestão")}>Representa esta empresa? Gerir ficha</a>
              <a href={requestLink(company.name, "correção")}>Corrigir informação</a>
              <a href={requestLink(company.name, "remoção")}>Pedir remoção</a>
            </div>
          </article>
        ))}
        {companies.length === 0 && <div className="company-directory-empty">Não encontrámos empresas com estes filtros. Experimente outra pesquisa.</div>}
      </section>

      <footer className="company-directory-note">
        <strong>Informação pública e transparência</strong>
        <p>As fichas são criadas a partir das fontes indicadas e podem ser consultadas sem adesão da empresa. A inclusão não significa parceria, recomendação, patrocínio, atividade atual, licença válida ou disponibilidade de imóveis. Os dados podem ser corrigidos ou removidos mediante pedido. Não publicamos contactos pessoais privados nem copiamos fotografias ou materiais protegidos de terceiros. A ausência de uma ilha nesta pesquisa não significa ausência de empresas.</p>
        <p>Para gerir, corrigir ou pedir a remoção de uma ficha, utilize os respetivos links ou contacte jnivaldoliveira@gmail.com · WhatsApp +238 982 38 35.</p>
        {onPublish && <button type="button" className="company-directory-publish" onClick={onPublish}>Publicar anúncio na plataforma</button>}
      </footer>
    </main>
  );
}

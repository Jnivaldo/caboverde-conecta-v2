import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import { getActiveVacancies } from "../lib/opportunity-feed.mjs";

type OpportunityListing = {
  category: string;
  subcategory: string;
  listingStatus: string;
};

type ProcurementOpportunity = { id: string; title: string; island: string | null; municipality: string | null; description: string | null; expires_at: string | null };
type PublicVacancy = { id: string; title: string; category: string; description: string; island: string; municipality: string; employment_type: string; salary_min: number | null; salary_max: number | null; expires_at: string | null; created_at: string };

type OpportunityShowcaseProps = {
  listings: OpportunityListing[];
  onSelectOpportunity: (subcategory: string) => void;
  onSelectProcurement: (requestId: string) => void;
  onSelectCareers: () => void;
  language?: "pt" | "en" | "fr" | "es";
};

const OPPORTUNITY_TYPES = [
  { label: "Emprego", subcategory: "Emprego", icon: "↗", description: "Vagas e oportunidades profissionais" },
  { label: "Ofertas de trabalho", subcategory: "Ofertas de trabalho", icon: "▤", description: "Empresas à procura de colaboradores" },
  { label: "Procura de emprego", subcategory: "Procura de emprego", icon: "⌕", description: "Pessoas disponíveis para trabalhar" },
  { label: "Trabalho temporário", subcategory: "Trabalho temporário", icon: "◷", description: "Serviços pontuais e contratos temporários" },
  { label: "Estágios", subcategory: "Estágios", icon: "✳", description: "Primeiras experiências profissionais" },
  { label: "Formação e bolsas", subcategory: "Formação e bolsas", icon: "◇", description: "Cursos, capacitação e bolsas" },
  { label: "Voluntariado", subcategory: "Voluntariado", icon: "♡", description: "Projetos e iniciativas para participar" },
];

export default function OpportunityShowcase({ listings, onSelectOpportunity, onSelectProcurement, onSelectCareers, language = "pt" }: OpportunityShowcaseProps) {
  const [procurementOpportunities, setProcurementOpportunities] = useState<ProcurementOpportunity[]>([]);
  const [publishedVacancies, setPublishedVacancies] = useState<PublicVacancy[]>([]);

  const translations: Record<string, Record<string, string>> = {
    en: {"Vagas de emprego recentes":"Recent job openings","Ver vagas e candidatar-se →":"View jobs and apply →","Ver vaga e candidatar-se":"View job and apply","Oportunidades em Cabo Verde":"Opportunities in Cabo Verde","Emprego & Oportunidades":"Jobs & Opportunities","Encontre trabalho, divulgue vagas, descubra estágios e invista no seu futuro.":"Find work, publish vacancies, discover internships and invest in your future.","Ver todas as oportunidades →":"View all opportunities →","Emprego":"Jobs","Vagas e oportunidades profissionais":"Job openings and career opportunities","Ofertas de trabalho":"Job offers","Empresas à procura de colaboradores":"Companies looking for staff","Procura de emprego":"Looking for work","Pessoas disponíveis para trabalhar":"People available for work","Trabalho temporário":"Temporary work","Serviços pontuais e contratos temporários":"Short-term services and temporary contracts","Estágios":"Internships","Primeiras experiências profissionais":"First professional experiences","Formação e bolsas":"Training and scholarships","Cursos, capacitação e bolsas":"Courses, training and scholarships","Voluntariado":"Volunteering","Projetos e iniciativas para participar":"Projects and initiatives to join","oportunidade publicada":"opportunity published","oportunidades publicadas":"opportunities published","anúncio publicado":"listing published","anúncios publicados":"listings published","oportunidade ativa":"active opportunity","oportunidades ativas":"active opportunities","Vagas e pedidos publicados em Procuro & Ofereço":"Jobs and requests published in Requests & Offers","ALERTA":"ALERT","Alerta: existem oportunidades ativas":"Alert: active opportunities are available","Cabo Verde":"Cabo Verde","Ver oportunidade e contacto":"View opportunity and contact"},
    fr: {"Vagas de emprego recentes":"Offres d’emploi récentes","Ver vagas e candidatar-se →":"Voir les offres et postuler →","Ver vaga e candidatar-se":"Voir l’offre et postuler","Oportunidades em Cabo Verde":"Opportunités au Cabo Verde","Emprego & Oportunidades":"Emploi & Opportunités","Encontre trabalho, divulgue vagas, descubra estágios e invista no seu futuro.":"Trouvez un emploi, publiez des offres, découvrez des stages et investissez dans votre avenir.","Ver todas as oportunidades →":"Voir toutes les opportunités →","Emprego":"Emploi","Vagas e oportunidades profissionais":"Offres d’emploi et opportunités professionnelles","Ofertas de trabalho":"Offres d’emploi","Empresas à procura de colaboradores":"Entreprises à la recherche de collaborateurs","Procura de emprego":"Recherche d’emploi","Pessoas disponíveis para trabalhar":"Personnes disponibles pour travailler","Trabalho temporário":"Travail temporaire","Serviços pontuais e contratos temporários":"Missions ponctuelles et contrats temporaires","Estágios":"Stages","Primeiras experiências profissionais":"Premières expériences professionnelles","Formação e bolsas":"Formation et bourses","Cursos, capacitação e bolsas":"Cours, formation et bourses","Voluntariado":"Bénévolat","Projetos e iniciativas para participar":"Projets et initiatives auxquels participer","oportunidade publicada":"opportunité publiée","oportunidades publicadas":"opportunités publiées","anúncio publicado":"annonce publiée","anúncios publicados":"annonces publiées","oportunidade ativa":"opportunité active","oportunidades ativas":"opportunités actives","Vagas e pedidos publicados em Procuro & Ofereço":"Offres et demandes publiées dans Demandes & Offres","ALERTA":"ALERTE","Alerta: existem oportunidades ativas":"Alerte : des opportunités sont disponibles","Cabo Verde":"Cabo Verde","Ver oportunidade e contacto":"Voir l’opportunité et le contact"},
    es: {"Vagas de emprego recentes":"Ofertas de empleo recientes","Ver vagas e candidatar-se →":"Ver ofertas y postularse →","Ver vaga e candidatar-se":"Ver oferta y postularse","Oportunidades em Cabo Verde":"Oportunidades en Cabo Verde","Emprego & Oportunidades":"Empleo y oportunidades","Encontre trabalho, divulgue vagas, descubra estágios e invista no seu futuro.":"Encuentra trabajo, publica vacantes, descubre prácticas e invierte en tu futuro.","Ver todas as oportunidades →":"Ver todas las oportunidades →","Emprego":"Empleo","Vagas e oportunidades profissionais":"Ofertas y oportunidades profesionales","Ofertas de trabalho":"Ofertas de trabajo","Empresas à procura de colaboradores":"Empresas que buscan empleados","Procura de emprego":"Busco empleo","Pessoas disponíveis para trabalhar":"Personas disponibles para trabajar","Trabalho temporário":"Trabajo temporal","Serviços pontuais e contratos temporários":"Servicios puntuales y contratos temporales","Estágios":"Prácticas","Primeiras experiências profissionais":"Primeras experiencias profesionales","Formação e bolsas":"Formación y becas","Cursos, capacitação e bolsas":"Cursos, capacitación y becas","Voluntariado":"Voluntariado","Projetos e iniciativas para participar":"Proyectos e iniciativas en los que participar","oportunidade publicada":"oportunidad publicada","oportunidades publicadas":"oportunidades publicadas","anúncio publicado":"anuncio publicado","anúncios publicados":"anuncios publicados","oportunidade ativa":"oportunidad activa","oportunidades ativas":"oportunidades activas","Vagas e pedidos publicados em Procuro & Ofereço":"Vacantes y solicitudes publicadas en Busco y Ofrezco","ALERTA":"ALERTA","Alerta: existem oportunidades ativas":"Alerta: hay oportunidades activas","Cabo Verde":"Cabo Verde","Ver oportunidade e contacto":"Ver oportunidad y contacto"}
  };
  const t = (value: string) => language === "pt" ? value : translations[language]?.[value] ?? value;


  useEffect(() => {
    let active = true;
    async function loadProcurementOpportunities() {
      const { data, error } = await supabase
        .from("public_procurement_requests")
        .select("id,title,island,municipality,description,expires_at")
        .eq("category", "Oportunidades")
        .eq("status", "active")
        .gt("expires_at", new Date().toISOString())
        .order("created_at", { ascending: false })
        .limit(6);
      if (!active) return;
      if (error) {
        console.error("Não foi possível carregar oportunidades de Procuro & Ofereço:", error.message);
        return;
      }
      setProcurementOpportunities((data ?? []) as ProcurementOpportunity[]);
    }
    void loadProcurementOpportunities();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    async function loadPublishedVacancies() {
      const { data, error } = await supabase
        .from("job_vacancies")
        .select("id,title,category,description,island,municipality,employment_type,salary_min,salary_max,expires_at,created_at")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(30);
      if (!active) return;
      if (error) {
        console.error("Não foi possível carregar as vagas publicadas:", error.message);
        return;
      }
      setPublishedVacancies(getActiveVacancies((data ?? []) as PublicVacancy[]));
    }
    void loadPublishedVacancies();
    return () => { active = false; };
  }, []);

  const normalizeOpportunityText = (value: string) =>
    value.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").trim().toLocaleLowerCase("pt-PT");

  const isOpportunityCategory = (value: string) => {
    const normalized = normalizeOpportunityText(value);
    return normalized.includes("oportun") || normalized === "emprego";
  };

  const published = useMemo(
    () => listings.filter((item) =>
      normalizeOpportunityText(item.listingStatus) === "published" && isOpportunityCategory(item.category)
    ),
    [listings]
  );

  const countFor = (subcategory: string) => {
    const listingCount = published.filter((item) => normalizeOpportunityText(item.subcategory) === normalizeOpportunityText(subcategory)).length;
    const vacancyCount = normalizeOpportunityText(subcategory) === normalizeOpportunityText("Emprego") ? publishedVacancies.length : 0;
    // Procuro & Ofereço stores active job requests separately from ordinary listings.
    // These two records have no subcategory column, so count them under job offers,
    // the category their titles/descriptions represent, without fabricating other types.
    const requestCount = normalizeOpportunityText(subcategory) === normalizeOpportunityText("Ofertas de trabalho")
      ? procurementOpportunities.length
      : 0;
    return listingCount + requestCount + vacancyCount;
  };

  return (
    <section className="opportunity-showcase" aria-labelledby="opportunity-showcase-title">
      <style>{`
        .opportunity-showcase {
          margin: 0 auto 1.5rem;
          padding: clamp(1rem, 2.8vw, 1.55rem);
          border: 1px solid rgba(56,214,160,.25);
          border-radius: 18px;
          background: linear-gradient(145deg,#10182A 0%,#14243A 58%,#102B35 100%);
          box-shadow: 0 16px 38px rgba(0,0,0,.2);
        }
        .opportunity-showcase-head {
          display:flex; justify-content:space-between; align-items:flex-end;
          flex-wrap:wrap; gap:.8rem; margin-bottom:1rem;
        }
        .opportunity-showcase-kicker {
          color:#6EE7B7; font-size:.7rem; font-weight:850;
          letter-spacing:.14em; text-transform:uppercase;
        }
        .opportunity-showcase-title {
          margin:.28rem 0 0; color:#FACC15;
          font-size:clamp(1.2rem,2.7vw,1.65rem);
          font-weight:850; letter-spacing:-.035em; line-height:1.15;
        }
        .opportunity-showcase-intro {
          margin:.4rem 0 0; color:#B5C3D8; font-size:.84rem; line-height:1.5;
        }
        .opportunity-showcase-all {
          min-height:40px; padding:.55rem .85rem; border-radius:10px;
          border:1px solid rgba(56,214,160,.4); background:rgba(16,185,129,.12);
          color:#A7F3D0; font-size:.78rem; font-weight:800; cursor:pointer;
        }
        .opportunity-showcase-grid {
          display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:.65rem;
        }
        .opportunity-showcase-card {
          display:flex; align-items:flex-start; gap:.7rem; min-width:0;
          min-height:104px; padding:.85rem; border:1px solid rgba(181,195,216,.18);
          border-radius:13px; background:rgba(7,11,24,.35); color:#F8FAFC;
          text-align:left; cursor:pointer; transition:border-color .18s ease,background .18s ease,transform .18s ease;
        }
        .opportunity-showcase-card:hover {
          border-color:rgba(56,214,160,.7); background:rgba(16,185,129,.09);
          transform:translateY(-2px);
        }
        .opportunity-showcase-icon {
          flex:0 0 34px; width:34px; height:34px; display:grid; place-items:center;
          border-radius:10px; background:rgba(56,214,160,.13); color:#6EE7B7;
          font-size:1.1rem; font-weight:850;
        }
        .opportunity-showcase-name { display:block; color:#F8FAFC; font-size:.88rem; font-weight:850; line-height:1.3; }
        .opportunity-showcase-description { display:block; margin-top:.28rem; color:#AFC0D6; font-size:.72rem; line-height:1.4; }
        .opportunity-showcase-count { display:block; margin-top:.55rem; color:#6EE7B7; font-size:.7rem; font-weight:800; }
        @media(max-width:760px) {
          .opportunity-showcase-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:.5rem; }
          .opportunity-showcase-card { min-height:100px; padding:.72rem; }
        }
        @media(max-width:390px) {
          .opportunity-showcase-grid { grid-template-columns:1fr 1fr; }
          .opportunity-showcase-description { font-size:.68rem; }
        }
      `}</style>

      <div className="opportunity-showcase-head">
        <div>
          <div className="opportunity-showcase-kicker">{t("Oportunidades em Cabo Verde")}</div>
          <h2 className="opportunity-showcase-title" id="opportunity-showcase-title">{t("Emprego & Oportunidades")}</h2>
          <p className="opportunity-showcase-intro">{t("Encontre trabalho, divulgue vagas, descubra estágios e invista no seu futuro.")}</p>
        </div>
        <button type="button" className="opportunity-showcase-all" onClick={() => onSelectOpportunity("")}>
          {t("Ver todas as oportunidades →")}
        </button>
      </div>

      <div className="opportunity-showcase-grid">
        {OPPORTUNITY_TYPES.map((item) => {
          const count = countFor(item.subcategory);
          return (
            <button
              key={item.subcategory}
              type="button"
              className="opportunity-showcase-card"
              onClick={() => {
                if (normalizeOpportunityText(item.subcategory) === normalizeOpportunityText("Ofertas de trabalho") && procurementOpportunities.length > 0) {
                  document.getElementById("opportunity-procurement-list")?.scrollIntoView({ behavior: "smooth", block: "center" });
                  return;
                }
                onSelectOpportunity(item.subcategory);
              }}
              aria-label={t(item.label) + ": " + count + " " + t(count === 1 ? "anúncio publicado" : "anúncios publicados")}
            >
              <span className="opportunity-showcase-icon" aria-hidden="true">{item.icon}</span>
              <span style={{ minWidth: 0 }}>
                <span className="opportunity-showcase-name">{t(item.label)}</span>
                <span className="opportunity-showcase-description">{t(item.description)}</span>
                <span className="opportunity-showcase-count">{count} {t(count === 1 ? "oportunidade publicada" : "oportunidades publicadas")}</span>
              </span>
            </button>
          );
        })}
      </div>

      {publishedVacancies.length > 0 && (
        <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid rgba(181,195,216,.18)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".7rem", flexWrap: "wrap", marginBottom: ".7rem" }}>
            <strong style={{ color: "#F8FAFC", fontSize: ".92rem" }}>{t("Vagas de emprego recentes")}</strong>
            <button type="button" className="opportunity-showcase-all" onClick={onSelectCareers}>{t("Ver vagas e candidatar-se →")}</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,245px),1fr))", gap: ".6rem" }}>
            {publishedVacancies.map((vacancy) => {
              const salary = vacancy.salary_min != null || vacancy.salary_max != null
                ? [vacancy.salary_min, vacancy.salary_max].filter((value) => value != null).map((value) => new Intl.NumberFormat("pt-CV", { maximumFractionDigits: 0 }).format(Number(value))).join(" – ") + " CVE"
                : "";
              return (
                <button
                  key={vacancy.id}
                  type="button"
                  onClick={onSelectCareers}
                  style={{ display: "grid", gap: ".32rem", minWidth: 0, padding: ".85rem", border: "1px solid rgba(181,195,216,.2)", borderRadius: 12, background: "rgba(7,11,24,.42)", color: "#F8FAFC", textAlign: "left", cursor: "pointer" }}
                  aria-label={t("Ver vaga e candidatar-se") + ": " + vacancy.title}
                >
                  <span style={{ color: "#FACC15", fontSize: ".68rem", fontWeight: 850, letterSpacing: ".08em", textTransform: "uppercase" }}>{vacancy.category || t("Emprego")}</span>
                  <strong style={{ fontSize: ".88rem", lineHeight: 1.35 }}>{vacancy.title}</strong>
                  <span style={{ color: "#AFC0D6", fontSize: ".74rem" }}>{[vacancy.municipality, vacancy.island].filter(Boolean).join(", ") || t("Cabo Verde")} · {vacancy.employment_type}</span>
                  {salary && <span style={{ color: "#6EE7B7", fontSize: ".73rem", fontWeight: 800 }}>{salary}</span>}
                  <span style={{ color: "#6EE7B7", fontSize: ".73rem", fontWeight: 800 }}>{t("Ver vaga e candidatar-se")} →</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {procurementOpportunities.length > 0 && (
        <div id="opportunity-procurement-list" style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid rgba(181,195,216,.18)" }}>
          <style>{`
            @property --opportunity-border-angle {
              syntax: "<angle>";
              inherits: false;
              initial-value: 0deg;
            }
            @keyframes opportunity-border-flow {
              to { --opportunity-border-angle: 360deg; }
            }
            .opportunity-request-card {
              --request-border-a: #27D7C5;
              --request-border-b: #3B82F6;
              display: grid; gap: .3rem; width: 100%; padding: .85rem .95rem;
              border: 2px solid transparent; border-radius: 12px;
              background:
                linear-gradient(#0B1729, #0B1729) padding-box,
                conic-gradient(from var(--opportunity-border-angle), var(--request-border-a), var(--request-border-b), var(--request-border-a)) border-box;
              color: #F8FAFC; text-align: left; cursor: pointer;
              animation: opportunity-border-flow 7s linear infinite;
              box-shadow: 0 4px 16px rgba(0,0,0,.14);
              transition: box-shadow .2s ease, transform .2s ease;
            }
            .opportunity-request-card:nth-child(2) {
              --request-border-a: #C084FC;
              --request-border-b: #EC4899;
              animation-delay: -2.3s;
            }
            .opportunity-request-card:nth-child(3) {
              --request-border-a: #FBBF24;
              --request-border-b: #F97316;
              animation-delay: -4.6s;
            }
            .opportunity-request-card:nth-child(4) {
              --request-border-a: #38BDF8;
              --request-border-b: #818CF8;
              animation-delay: -1.4s;
            }
            .opportunity-request-card:hover,
            .opportunity-request-card:focus-visible {
              box-shadow: 0 0 0 1px rgba(255,255,255,.08), 0 0 18px color-mix(in srgb, var(--request-border-a) 24%, transparent);
              transform: translateY(-1px);
              outline: none;
            }
            .opportunity-request-card:focus-visible {
              outline: 2px solid #F8FAFC;
              outline-offset: 3px;
            }
            @media (prefers-reduced-motion: reduce) {
              .opportunity-request-card { animation: none; }
            }
            @keyframes opportunity-alert-pulse {
              0%, 100% { opacity: 1; box-shadow: 0 0 0 1px rgba(245, 190, 35, .22), 0 0 9px 2px rgba(245, 190, 35, .34); filter: brightness(1.03); }
              50% { opacity: .97; box-shadow: 0 0 0 2px rgba(245, 190, 35, .16), 0 0 13px 3px rgba(245, 190, 35, .44); filter: brightness(1.1); }
            }
            .opportunity-alert-badge {
              display: inline-flex; align-items: center; gap: .35rem;
              padding: .28rem .58rem; border-radius: 999px;
              border: 1px solid #E8B936;
              background: linear-gradient(135deg,#F9E28A 0%,#F2C94C 55%,#E8B936 100%);
              color: #382A08; font-size: .68rem; font-weight: 900;
              letter-spacing: .1em; line-height: 1;
              animation: opportunity-alert-pulse 2.4s ease-in-out infinite;
            }
            .opportunity-alert-dot {
              width: 6px; height: 6px; border-radius: 50%;
              background: #805B12;
            }
            @media (prefers-reduced-motion: reduce) {
              .opportunity-alert-badge { animation: none; }
            }
          `}</style>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".6rem", flexWrap: "wrap", marginBottom: ".65rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: ".6rem", flexWrap: "wrap" }}>
              <strong style={{ color: "#F8FAFC", fontSize: ".9rem" }}>{t("Vagas e pedidos publicados em Procuro & Ofereço")}</strong>
              <span className="opportunity-alert-badge" role="status" aria-label={t("Alerta: existem oportunidades ativas")}>
                <span className="opportunity-alert-dot" aria-hidden="true" /> {t("ALERTA")}
              </span>
            </div>
            <span style={{ color: "#6EE7B7", fontSize: ".72rem", fontWeight: 800 }}>{procurementOpportunities.length} {t(procurementOpportunities.length === 1 ? "oportunidade ativa" : "oportunidades ativas")}</span>
          </div>
          <div style={{ display: "grid", gap: ".55rem" }}>
            {procurementOpportunities.map((request) => (
              <button key={request.id} type="button" className="opportunity-request-card" onClick={() => onSelectProcurement(request.id)}>
                <span style={{ fontWeight: 850, fontSize: ".86rem" }}>{request.title}</span>
                <span style={{ color: "#AFC0D6", fontSize: ".74rem" }}>{[request.municipality, request.island].filter(Boolean).join(", ") || t("Cabo Verde")} · {t("Ver oportunidade e contacto")}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

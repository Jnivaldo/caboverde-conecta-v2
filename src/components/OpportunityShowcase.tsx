import React, { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "../lib/supabase";

type OpportunityListing = {
  category: string;
  subcategory: string;
  listingStatus: string;
};

type ProcurementOpportunity = { id: string; title: string; island: string | null; municipality: string | null; description: string | null; expires_at: string | null };

type OpportunityShowcaseProps = {
  listings: OpportunityListing[];
  onSelectOpportunity: (subcategory: string) => void;
  onSelectProcurement: (requestId: string) => void;
  language?: "pt" | "en" | "fr" | "es";
};

const opportunityPhoto = (request: ProcurementOpportunity, index: number) => {
  const text = (request.title + " " + (request.description || "")).normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase();
  // Each active flyer gets its own image slot. Similar job titles use different
  // photographs, while the duplicated marquee copy reuses the same flyer image.
  const photoSets = [
    {
      match: /limpez|limpar|higien|faxin/,
      photos: [
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=1000&q=85"
      ]
    },
    {
      match: /camareir|hotel|hosped|quarto|recepcao/,
      photos: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=85"
      ]
    },
    {
      match: /cozin|chef|culin/,
      photos: [
        "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1556909190-eccf4a8bf3f0?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85&sat=-10"
      ]
    },
    {
      match: /atendimento|restaurante|empregad|mesa|garcom|garcon|sala/,
      photos: [
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=85"
      ]
    },
    {
      match: /motorist|taxi|transporte|condutor/,
      photos: [
        "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85"
      ]
    },
    {
      match: /constr|pedreir|electric|eletric|canaliz|pintor|mecan/,
      photos: [
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1503387762-592a5858b0d4?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=85&sat=-15",
        "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85"
      ]
    }
  ];
  const set = photoSets.find((candidate) => candidate.match.test(text));
  const generalPhotos = [
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85",
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85&sat=-15"
  ];
  const photos = set?.photos ?? generalPhotos;
  const fallbacks = generalPhotos;
  const slot = index % photos.length;
  return { src: photos[slot], fallback: fallbacks[index % fallbacks.length] };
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

export default function OpportunityShowcase({ listings, onSelectOpportunity, onSelectProcurement, language = "pt" }: OpportunityShowcaseProps) {
  const [procurementOpportunities, setProcurementOpportunities] = useState<ProcurementOpportunity[]>([]);
  const [pauseOpportunityRail, setPauseOpportunityRail] = useState(false);
  const procurementRailRef = useRef<HTMLDivElement | null>(null);

  const translations: Record<string, Record<string, string>> = {
    en: {"Oportunidades em Cabo Verde":"Opportunities in Cabo Verde","Emprego & Oportunidades":"Jobs & Opportunities","Encontre trabalho, divulgue vagas, descubra estágios e invista no seu futuro.":"Find work, publish vacancies, discover internships and invest in your future.","Ver todas as oportunidades →":"View all opportunities →","Emprego":"Jobs","Vagas e oportunidades profissionais":"Job openings and career opportunities","Ofertas de trabalho":"Job offers","Empresas à procura de colaboradores":"Companies looking for staff","Procura de emprego":"Looking for work","Pessoas disponíveis para trabalhar":"People available for work","Trabalho temporário":"Temporary work","Serviços pontuais e contratos temporários":"Short-term services and temporary contracts","Estágios":"Internships","Primeiras experiências profissionais":"First professional experiences","Formação e bolsas":"Training and scholarships","Cursos, capacitação e bolsas":"Courses, training and scholarships","Voluntariado":"Volunteering","Projetos e iniciativas para participar":"Projects and initiatives to join","oportunidade publicada":"opportunity published","oportunidades publicadas":"opportunities published","anúncio publicado":"listing published","anúncios publicados":"listings published","oportunidade ativa":"active opportunity","oportunidades ativas":"active opportunities","Vagas e pedidos publicados em Procuro & Ofereço":"Jobs and requests published in Requests & Offers","ALERTA":"ALERT","Alerta: existem oportunidades ativas":"Alert: active opportunities are available","Cabo Verde":"Cabo Verde","Ver oportunidade e contacto":"View opportunity and contact"},
    fr: {"Oportunidades em Cabo Verde":"Opportunités au Cabo Verde","Emprego & Oportunidades":"Emploi & Opportunités","Encontre trabalho, divulgue vagas, descubra estágios e invista no seu futuro.":"Trouvez un emploi, publiez des offres, découvrez des stages et investissez dans votre avenir.","Ver todas as oportunidades →":"Voir toutes les opportunités →","Emprego":"Emploi","Vagas e oportunidades profissionais":"Offres d’emploi et opportunités professionnelles","Ofertas de trabalho":"Offres d’emploi","Empresas à procura de colaboradores":"Entreprises à la recherche de collaborateurs","Procura de emprego":"Recherche d’emploi","Pessoas disponíveis para trabalhar":"Personnes disponibles pour travailler","Trabalho temporário":"Travail temporaire","Serviços pontuais e contratos temporários":"Missions ponctuelles et contrats temporaires","Estágios":"Stages","Primeiras experiências profissionais":"Premières expériences professionnelles","Formação e bolsas":"Formation et bourses","Cursos, capacitação e bolsas":"Cours, formation et bourses","Voluntariado":"Bénévolat","Projetos e iniciativas para participar":"Projets et initiatives auxquels participer","oportunidade publicada":"opportunité publiée","oportunidades publicadas":"opportunités publiées","anúncio publicado":"annonce publiée","anúncios publicados":"annonces publiées","oportunidade ativa":"opportunité active","oportunidades ativas":"opportunités actives","Vagas e pedidos publicados em Procuro & Ofereço":"Offres et demandes publiées dans Demandes & Offres","ALERTA":"ALERTE","Alerta: existem oportunidades ativas":"Alerte : des opportunités sont disponibles","Cabo Verde":"Cabo Verde","Ver oportunidade e contacto":"Voir l’opportunité et le contact"},
    es: {"Oportunidades em Cabo Verde":"Oportunidades en Cabo Verde","Emprego & Oportunidades":"Empleo y oportunidades","Encontre trabalho, divulgue vagas, descubra estágios e invista no seu futuro.":"Encuentra trabajo, publica vacantes, descubre prácticas e invierte en tu futuro.","Ver todas as oportunidades →":"Ver todas las oportunidades →","Emprego":"Empleo","Vagas e oportunidades profissionais":"Ofertas y oportunidades profesionales","Ofertas de trabalho":"Ofertas de trabajo","Empresas à procura de colaboradores":"Empresas que buscan empleados","Procura de emprego":"Busco empleo","Pessoas disponíveis para trabalhar":"Personas disponibles para trabajar","Trabalho temporário":"Trabajo temporal","Serviços pontuais e contratos temporários":"Servicios puntuales y contratos temporales","Estágios":"Prácticas","Primeiras experiências profissionais":"Primeras experiencias profesionales","Formação e bolsas":"Formación y becas","Cursos, capacitação e bolsas":"Cursos, capacitación y becas","Voluntariado":"Voluntariado","Projetos e iniciativas para participar":"Proyectos e iniciativas en los que participar","oportunidade publicada":"oportunidad publicada","oportunidades publicadas":"oportunidades publicadas","anúncio publicado":"anuncio publicado","anúncios publicados":"anuncios publicados","oportunidade ativa":"oportunidad activa","oportunidades ativas":"oportunidades activas","Vagas e pedidos publicados em Procuro & Ofereço":"Vacantes y solicitudes publicadas en Busco y Ofrezco","ALERTA":"ALERTA","Alerta: existem oportunidades ativas":"Alerta: hay oportunidades activas","Cabo Verde":"Cabo Verde","Ver oportunidade e contacto":"Ver oportunidad y contacto"}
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

  const normalizeOpportunityText = (value: string) =>
    value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLocaleLowerCase("pt-PT");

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
    // Procuro & Ofereço stores active job requests separately from ordinary listings.
    // These two records have no subcategory column, so count them under job offers,
    // the category their titles/descriptions represent, without fabricating other types.
    const requestCount = normalizeOpportunityText(subcategory) === normalizeOpportunityText("Ofertas de trabalho")
      ? procurementOpportunities.length
      : 0;
    return listingCount + requestCount;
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
            .opportunity-request-viewport { width:100%; overflow:hidden; padding:.25rem .12rem .8rem; }
            .opportunity-request-rail { display:flex; width:max-content; will-change:transform; animation:opportunity-marquee 42s linear infinite; }
            .opportunity-request-group { display:flex; align-items:stretch; flex:0 0 auto; gap:.85rem; padding-right:.85rem; }
            @keyframes opportunity-marquee { from { transform:translate3d(0,0,0); } to { transform:translate3d(-50%,0,0); } }
            .opportunity-request-photo-wrap { position:relative; display:block; width:calc(100% + 2rem); height:112px; margin:-1rem -1rem -.15rem; overflow:hidden; border-radius:15px 15px 0 0; }
            .opportunity-request-photo { display:block; width:100%; height:100%; object-fit:cover; object-position:center 42%; }
            .opportunity-request-photo-wrap:after { content:""; position:absolute; inset:0; background:linear-gradient(180deg,rgba(5,14,27,.02) 30%,rgba(11,23,41,.9) 100%); pointer-events:none; }
            .opportunity-request-card-content { display:flex; flex:1; flex-direction:column; justify-content:space-between; gap:.65rem; position:relative; z-index:1; }
            .opportunity-request-card {
              --request-border-a:#27D7C5; --request-border-b:#3B82F6;
              display:flex; flex:0 0 clamp(265px,31vw,340px); flex-direction:column;
              justify-content:flex-start; gap:.85rem; min-height:285px; padding:1rem; overflow:hidden;
              border:1px solid rgba(110,231,183,.34); border-radius:16px;
              background:radial-gradient(circle at 100% 0%,rgba(56,214,160,.15),transparent 48%),linear-gradient(145deg,#13263B 0%,#0B1729 68%,#101C30 100%);
              color:#F8FAFC; text-align:left; cursor:pointer;
              animation:opportunity-border-flow 7s linear infinite;
              box-shadow:0 9px 24px rgba(0,0,0,.2);
              transition:box-shadow .2s ease,transform .2s ease,border-color .2s ease;
            }
            .opportunity-request-card-top { display:flex; justify-content:space-between; align-items:center; gap:.5rem; }
            .opportunity-request-kicker { color:#6EE7B7; font-size:.65rem; font-weight:900; letter-spacing:.13em; text-transform:uppercase; }
            .opportunity-request-arrow { display:grid; place-items:center; width:29px; height:29px; border-radius:9px; background:rgba(110,231,183,.12); color:#A7F3D0; font-size:1rem; }
            .opportunity-request-title { display:block; color:#FFFFFF; font-size:1.02rem; font-weight:900; line-height:1.32; letter-spacing:-.015em; overflow-wrap:anywhere; }
            .opportunity-request-location { display:block; color:#B9C9DD; font-size:.78rem; line-height:1.4; }
            .opportunity-request-cta { display:flex; justify-content:space-between; align-items:center; gap:.5rem; padding-top:.7rem; border-top:1px solid rgba(181,195,216,.16); color:#8EF0C8; font-size:.75rem; font-weight:850; }
            .opportunity-request-cta span { font-size:1rem; }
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
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".6rem", flexWrap: "wrap", marginBottom: ".75rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: ".6rem", flexWrap: "wrap" }}>
              <strong style={{ color: "#F8FAFC", fontSize: ".9rem" }}>{t("Vagas e pedidos publicados em Procuro & Ofereço")}</strong>
              <span className="opportunity-alert-badge" role="status" aria-label={t("Alerta: existem oportunidades ativas")}>
                <span className="opportunity-alert-dot" aria-hidden="true" /> {t("ALERTA")}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: ".55rem" }}>
              <span style={{ color: "#6EE7B7", fontSize: ".72rem", fontWeight: 800 }}>{procurementOpportunities.length} {t(procurementOpportunities.length === 1 ? "oportunidade ativa" : "oportunidades ativas")}</span>
              {procurementOpportunities.length > 1 && (
                <div style={{ display: "flex", gap: ".3rem" }}>
                  <button type="button" aria-label="Deslizar oportunidades para a esquerda" onClick={() => procurementRailRef.current?.scrollBy({ left: -340, behavior: "smooth" })} style={{ width: 32, height: 32, borderRadius: 999, border: "1px solid rgba(181,195,216,.28)", background: "rgba(255,255,255,.06)", color: "#F8FAFC", cursor: "pointer", fontSize: "1.1rem" }}>‹</button>
                  <button type="button" aria-label="Deslizar oportunidades para a direita" onClick={() => procurementRailRef.current?.scrollBy({ left: 340, behavior: "smooth" })} style={{ width: 32, height: 32, borderRadius: 999, border: "1px solid rgba(181,195,216,.28)", background: "rgba(255,255,255,.06)", color: "#F8FAFC", cursor: "pointer", fontSize: "1.1rem" }}>›</button>
                </div>
              )}
            </div>
          </div>
          <div
            className="opportunity-request-viewport"
            onMouseEnter={() => setPauseOpportunityRail(true)}
            onMouseLeave={() => setPauseOpportunityRail(false)}
            onTouchStart={() => setPauseOpportunityRail(true)}
            onTouchEnd={() => setPauseOpportunityRail(false)}
            onFocusCapture={() => setPauseOpportunityRail(true)}
            onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPauseOpportunityRail(false); }}
          >
            <div className="opportunity-request-rail" style={{ animationPlayState: pauseOpportunityRail ? "paused" : "running" }} aria-label={t("Vagas e pedidos publicados em Procuro & Ofereço")}>
              {[0, 1].map((groupIndex) => (
                <div className="opportunity-request-group" key={groupIndex} aria-hidden={groupIndex === 1 || undefined}>
                  {procurementOpportunities.map((request) => {
                    const photo = opportunityPhoto(request, procurementOpportunities.findIndex((item) => item.id === request.id));
                    return (
                      <button key={request.id + (groupIndex ? "-loop" : "-main")} type="button" className="opportunity-request-card" onClick={() => onSelectProcurement(request.id)} tabIndex={groupIndex ? -1 : 0}>
                        <span className="opportunity-request-photo-wrap">
                          <img className="opportunity-request-photo" src={photo.src} alt="" loading={groupIndex ? "lazy" : "eager"} onError={(event) => { const image = event.currentTarget; if (image.src !== photo.fallback) image.src = photo.fallback; else image.style.opacity = "0"; }} />
                        </span>
                        <span className="opportunity-request-card-content">
                          <span className="opportunity-request-card-top">
                            <span className="opportunity-request-kicker">{t("OPORTUNIDADE")}</span>
                            <span className="opportunity-request-arrow" aria-hidden="true">↗</span>
                          </span>
                          <span className="opportunity-request-title">{request.title}</span>
                          <span className="opportunity-request-location">{[request.municipality, request.island].filter(Boolean).join(", ") || t("Cabo Verde")}</span>
                          <span className="opportunity-request-cta"><span>{t("Ver oportunidade e contacto")}</span><span aria-hidden="true">→</span></span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

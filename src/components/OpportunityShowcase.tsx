import React, { useMemo } from "react";

type OpportunityListing = {
  category: string;
  subcategory: string;
  listingStatus: string;
};

type OpportunityShowcaseProps = {
  listings: OpportunityListing[];
  onSelectOpportunity: (subcategory: string) => void;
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

export default function OpportunityShowcase({ listings, onSelectOpportunity }: OpportunityShowcaseProps) {
  const published = useMemo(
    () => listings.filter((item) => item.listingStatus === "published" && item.category === "Oportunidades"),
    [listings]
  );

  const countFor = (subcategory: string) =>
    published.filter((item) => item.subcategory === subcategory).length;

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
          margin:.28rem 0 0; color:#F8FAFC;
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
          <div className="opportunity-showcase-kicker">Oportunidades em Cabo Verde</div>
          <h2 className="opportunity-showcase-title" id="opportunity-showcase-title">Emprego &amp; Oportunidades</h2>
          <p className="opportunity-showcase-intro">Encontre trabalho, divulgue vagas, descubra estágios e invista no seu futuro.</p>
        </div>
        <button type="button" className="opportunity-showcase-all" onClick={() => onSelectOpportunity("")}>
          Ver todas as oportunidades →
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
              onClick={() => onSelectOpportunity(item.subcategory)}
              aria-label={item.label + ": " + count + (count === 1 ? " anúncio publicado" : " anúncios publicados")}
            >
              <span className="opportunity-showcase-icon" aria-hidden="true">{item.icon}</span>
              <span style={{ minWidth: 0 }}>
                <span className="opportunity-showcase-name">{item.label}</span>
                <span className="opportunity-showcase-description">{item.description}</span>
                <span className="opportunity-showcase-count">{count} {count === 1 ? "oportunidade publicada" : "oportunidades publicadas"}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

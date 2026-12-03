import React, { useMemo, useState } from "react";

type ShowcaseListing = {
  island: string;
  municipality: string;
  listingStatus: string;
};

type IslandShowcaseProps = {
  locations: Record<string, string[]>;
  listings: ShowcaseListing[];
  activeIsland: string;
  activeMunicipality: string;
  onSelectIsland: (island: string) => void;
  onSelectMunicipality: (municipality: string) => void;
};

const islandPhotos = {
  Santiago: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Tarrafal_Beach_CV.jpg?width=1400",
    alt: "Baía e praia do Tarrafal, na ilha de Santiago",
    credit: "Iwoelbern · Domínio público",
    source: "https://commons.wikimedia.org/wiki/File:Tarrafal_Beach_CV.jpg",
  },
  Sal: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Sal_SantaMaria.jpg?width=1000",
    alt: "Vista aérea da baía de Santa Maria, ilha do Sal",
    credit: "Martikkk · CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Sal_SantaMaria.jpg",
  },
  "São Vicente": {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Mindelo_%28S_Vicente%2C_Cabo_Verde%29.JPG?width=1000",
    alt: "Baía e cidade do Mindelo, ilha de São Vicente",
    credit: "Manuel de Sousa · CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Mindelo_(S_Vicente,_Cabo_Verde).JPG",
  },
};

const guideCopy: Record<string, { subtitle: string; intro: string; highlights: string[]; tips: string[] }> = {
  Santiago: {
    subtitle: "História viva, montanhas verdes e praias de águas tranquilas",
    intro: "A maior ilha de Cabo Verde reúne a capital, mercados cheios de vida, vales agrícolas e lugares fundamentais para compreender a história do arquipélago.",
    highlights: ["Cidade Velha — Património Mundial da UNESCO", "Praia do Tarrafal — baía de areia clara e mar azul", "Parque Natural da Serra da Malagueta — montanhas e trilhos", "Praia e o Plateau — história, cultura e vida urbana", "Assomada — mercado e ligação ao interior da ilha"],
    tips: ["Leve calçado confortável para caminhar em calçada e trilhos", "Proteja-se do sol e leve água nas deslocações pelo interior", "Reserve tempo para provar a cachupa e produtos locais", "Combine transporte com antecedência para visitar várias zonas no mesmo dia"],
  },
  Sal: {
    subtitle: "Praias extensas, mar turquesa e desportos náuticos",
    intro: "O Sal é conhecido pela paisagem costeira, pela vila de Santa Maria e pelas condições para atividades no mar.",
    highlights: ["Santa Maria e o seu pontão", "Salinas de Pedra de Lume", "Baía da Murdeira", "Praias e zonas de kitesurf"],
    tips: ["Use proteção solar e respeite as indicações sobre correntes", "Confirme transporte e condições do mar antes das atividades", "Reserve tempo para conhecer Espargos e a vida local"],
  },
  "São Vicente": {
    subtitle: "Música, cultura, baía e a energia do Mindelo",
    intro: "São Vicente oferece uma experiência urbana e cultural muito própria, com música, gastronomia, vida noturna e paisagens costeiras.",
    highlights: ["Mindelo e a Baía do Porto Grande", "Mercado Municipal e centro histórico", "Praia da Laginha", "Baía das Gatas e Monte Verde"],
    tips: ["Consulte a agenda cultural e musical durante a sua visita", "Explore o centro a pé e escolha transporte local para os miradouros", "Se seguir para Santo Antão, confirme os horários do ferry"],
  },
};

export default function IslandShowcase({
  locations,
  listings,
  activeIsland,
  activeMunicipality,
  onSelectIsland,
  onSelectMunicipality,
}: IslandShowcaseProps) {
  const [guideIsland, setGuideIsland] = useState("Santiago");
  const published = useMemo(
    () => listings.filter((listing) => listing.listingStatus === "published"),
    [listings]
  );
  const islandCounts = (island: string) => published.filter((listing) => listing.island === island).length;
  const municipalityCounts = (island: string, municipality: string) =>
    published.filter((listing) => listing.island === island && listing.municipality === municipality).length;
  const islands = Object.keys(locations);
  const guide = guideCopy[guideIsland];
  const photo = islandPhotos[guideIsland as keyof typeof islandPhotos] ?? null;

  const showListings = (island: string) => {
    onSelectIsland(island);
    document.getElementById("public-listings-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="island-showcase" aria-labelledby="island-showcase-title">
      <style>{`
        .island-showcase{margin:0 auto 1.5rem;padding:clamp(1rem,2.8vw,1.6rem);border:1px solid rgba(96,165,250,.24);border-radius:20px;background:linear-gradient(145deg,#10182A 0%,#14233B 58%,#102A35 100%);box-shadow:0 16px 38px rgba(0,0,0,.2)}
        .discover-kicker{color:#6EE7B7;font-size:.7rem;font-weight:850;letter-spacing:.15em;text-transform:uppercase}
        .discover-title{margin:.3rem 0 0;color:#F8FAFC;font-size:clamp(1.35rem,3vw,2rem);font-weight:900;letter-spacing:-.04em;line-height:1.12}
        .discover-intro{margin:.55rem 0 1.15rem;color:#B5C3D8;font-size:.92rem;line-height:1.6;max-width:760px}
        .discover-hero{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(280px,.92fr);gap:1rem;align-items:stretch}
        .discover-photo{position:relative;min-height:300px;overflow:hidden;border-radius:16px;background:#0B1220}
        .discover-photo img{width:100%;height:100%;min-height:300px;object-fit:cover;display:block}
        .discover-photo:after{content:"";position:absolute;inset:35% 0 0;background:linear-gradient(transparent,rgba(3,8,18,.75));pointer-events:none}
        .discover-photo-label{position:absolute;z-index:1;left:1rem;bottom:1rem;color:#fff;font-size:.76rem;font-weight:700;text-shadow:0 2px 8px #000}
        .discover-copy{display:flex;flex-direction:column;justify-content:center;padding:clamp(.4rem,2vw,1.2rem)}
        .discover-copy h3{margin:.35rem 0 .6rem;color:#F8FAFC;font-size:clamp(1.25rem,2.5vw,1.75rem);line-height:1.15}
        .discover-copy p{margin:0;color:#C3D0E2;line-height:1.65;font-size:.9rem}
        .discover-cta{display:inline-flex;align-items:center;justify-content:center;align-self:flex-start;margin-top:1rem;min-height:44px;padding:.7rem 1rem;border:1px solid rgba(110,231,183,.55);border-radius:10px;background:linear-gradient(135deg,#0F766E,#0D9488);color:#fff;font-weight:800;text-decoration:none;cursor:pointer}
        .discover-islands{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem;margin-top:1.1rem}
        .discover-island{display:flex;align-items:center;justify-content:space-between;gap:.6rem;min-width:0;padding:.72rem .8rem;border:1px solid rgba(181,195,216,.18);border-radius:12px;background:rgba(7,11,24,.42);color:#F8FAFC;text-align:left;cursor:pointer}
        .discover-island[aria-pressed=true]{border-color:#38D6A0;background:rgba(16,185,129,.13);box-shadow:inset 0 0 0 1px rgba(56,214,160,.12)}
        .discover-island strong{display:block;font-size:.86rem}
        .discover-island small{display:block;margin-top:.2rem;color:#AFC0D6;font-size:.7rem}
        .discover-island b{color:#6EE7B7}
        .discover-guide{margin-top:1.1rem;padding:clamp(.9rem,2.5vw,1.25rem);border:1px solid rgba(96,165,250,.2);border-radius:16px;background:rgba(7,11,24,.34)}
        .discover-guide h3{margin:0 0 .35rem;color:#F8FAFC;font-size:1.1rem}
        .discover-guide p{margin:.3rem 0 .8rem;color:#B5C3D8;font-size:.86rem;line-height:1.6}
        .discover-guide-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
        .discover-guide h4{margin:.3rem 0 .55rem;color:#A7F3D0;font-size:.8rem;text-transform:uppercase;letter-spacing:.06em}
        .discover-guide ul{margin:0;padding-left:1.1rem;color:#D7E6F4;font-size:.82rem;line-height:1.7}
        .discover-photo-credit{display:block;margin-top:.45rem;color:#8294AC;font-size:.66rem}
        .discover-photo-credit a{color:#9CC7F5}
        .discover-note{margin:.85rem 0 0;color:#8FA2BD;font-size:.72rem;line-height:1.5}
        .island-showcase-places{margin-top:.9rem;padding:1rem;border:1px solid rgba(56,214,160,.25);border-radius:13px;background:rgba(7,11,24,.28)}
        .island-showcase-places-title{margin:0 0 .7rem;color:#E2E8F0;font-size:.82rem;font-weight:800}
        .island-showcase-place-list{display:flex;flex-wrap:wrap;gap:.45rem}
        .island-showcase-place{display:inline-flex;align-items:center;gap:.42rem;min-height:35px;padding:.42rem .7rem;border:1px solid rgba(181,195,216,.22);border-radius:999px;background:#17243A;color:#EAF2FC;font-size:.77rem;font-weight:700;cursor:pointer}
        .island-showcase-place[aria-pressed=true]{border-color:#38D6A0;background:rgba(16,185,129,.16);color:#A7F3D0}
        .island-showcase-place-count{color:#94A3B8;font-size:.69rem;font-weight:700}
        @media(max-width:760px){.discover-hero{grid-template-columns:1fr}.discover-photo,.discover-photo img{min-height:230px;max-height:280px}.discover-islands{grid-template-columns:repeat(2,minmax(0,1fr))}.discover-guide-grid{grid-template-columns:1fr}.discover-island{padding:.68rem}}
        @media(max-width:390px){.discover-island strong{font-size:.79rem}.discover-island small{font-size:.66rem}}
        @media(prefers-reduced-motion:reduce){.discover-island{transition:none}}
      `}</style>

      <div className="discover-kicker">Descubra Cabo Verde · Guia de viagem</div>
      <h2 className="discover-title" id="island-showcase-title">Nove ilhas. Mil maneiras de viver Cabo Verde.</h2>
      <p className="discover-intro">Descubra lugares, histórias, praias, sabores e experiências. Depois encontre hospedagem, restaurantes, transportes e serviços anunciados na ilha que escolheu.</p>

      <div className="discover-hero">
        <div className="discover-photo">
          {photo ? <img src={photo.src} alt={photo.alt} loading="lazy" /> : <div style={{minHeight:300,height:"100%",display:"grid",placeItems:"center",background:"linear-gradient(135deg,#172B46,#0B1220)",color:"#A7F3D0",fontSize:"1rem",fontWeight:800}}>Guia de {guideIsland} em preparação</div>}
          <span className="discover-photo-label">{guideIsland} · Cabo Verde</span>
        </div>
        <div className="discover-copy">
          <span className="discover-kicker">Ilha em destaque</span>
          <h3>{guideIsland}</h3>
          <strong style={{color:"#A7F3D0",fontSize:".9rem",lineHeight:1.45}}>{guide?.subtitle ?? "Descubra a identidade desta ilha"}</strong>
          <p style={{marginTop:".65rem"}}>{guide?.intro ?? "Estamos a preparar um guia com os lugares mais interessantes, experiências locais e dicas práticas para visitar esta ilha."}</p>
          <button type="button" className="discover-cta" onClick={() => showListings(guideIsland)}>Ver anúncios em {guideIsland} <span aria-hidden="true"> →</span></button>
          {photo && <span className="discover-photo-credit">Fotografia: {photo.credit} · <a href={photo.source} target="_blank" rel="noreferrer">ver fonte e licença</a></span>}
        </div>
      </div>

      <div className="discover-islands" aria-label="Escolher ilha para descobrir">
        {islands.map((island) => (
          <button key={island} type="button" className="discover-island" aria-pressed={guideIsland === island} onClick={() => setGuideIsland(island)}>
            <span><strong>{island}</strong><small>{islandCounts(island)} anúncios publicados</small></span><b aria-hidden="true">›</b>
          </button>
        ))}
      </div>

      {guide ? (
        <div className="discover-guide">
          <h3>O que descobrir em {guideIsland}</h3>
          <p>{guide.intro}</p>
          <div className="discover-guide-grid">
            <div><h4>Lugares a conhecer</h4><ul>{guide.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h4>Dicas para aproveitar melhor</h4><ul>{guide.tips.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
          <p className="discover-note">A informação é um guia inicial. Confirme horários, acessos, condições do mar e disponibilidade dos serviços antes de viajar.</p>
        </div>
      ) : (
        <div className="discover-guide">
          <h3>O guia de {guideIsland} está a ser preparado</h3>
          <p>Estamos a reunir informação local, lugares de interesse, rotas e dicas práticas para apresentar esta ilha com o mesmo cuidado. Entretanto, pode explorar os anúncios publicados e contactar diretamente os anunciantes.</p>
          <button type="button" className="discover-cta" onClick={() => showListings(guideIsland)}>Explorar anúncios em {guideIsland} <span aria-hidden="true"> →</span></button>
        </div>
      )}

      {activeIsland && locations[activeIsland] && (
        <div className="island-showcase-places">
          <h3 className="island-showcase-places-title">Filtrar anúncios por concelho em {activeIsland}</h3>
          <div className="island-showcase-place-list">
            {locations[activeIsland].map((municipality) => (
              <button key={municipality} type="button" className="island-showcase-place" aria-pressed={activeMunicipality === municipality} onClick={() => onSelectMunicipality(municipality)}>
                {municipality}<span className="island-showcase-place-count">{municipalityCounts(activeIsland, municipality)}</span>
              </button>
            ))}
          </div>
          <p className="discover-note">Os números refletem apenas anúncios publicados. A plataforma não faz reservas nem pagamentos de viagens: o contacto e os acordos são feitos diretamente com o anunciante.</p>
        </div>
      )}
    </section>
  );
}

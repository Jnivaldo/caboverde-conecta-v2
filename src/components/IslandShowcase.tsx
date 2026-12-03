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

type IslandSlide = {
  title: string;
  category: string;
  image?: string;
  alt?: string;
  credit?: string;
  source?: string;
  story: string;
  fact: string;
};

type IslandGuide = {
  subtitle: string;
  intro: string;
  slides: IslandSlide[];
};

const santiagoSlides: IslandSlide[] = [
  {
    title: "Cidade Velha — onde a história ganhou raízes",
    category: "História e património",
    image: new URL("../../cidade velha.png", import.meta.url).href,
    alt: "Fotografia da Cidade Velha, na ilha de Santiago",
    story: "Antiga Ribeira Grande, Cidade Velha guarda lugares marcantes da história do Atlântico. O Pelourinho, a Rua Banana, as ruínas da Sé e a Fortaleza Real ajudam a conhecer este património e a memória das comunidades que o construíram.",
    fact: "Cidade Velha é Património Mundial da UNESCO desde 2009.",
  },
  {
    title: "Plateau — o coração da capital",
    category: "Cidade e vida local",
    image: new URL("../../Plateau.png", import.meta.url).href,
    alt: "Fotografia do Plateau, na cidade da Praia",
    story: "No centro da Praia, o Plateau reúne praças, edifícios históricos, mercados, comércio e espaços culturais. É um lugar para sentir o ritmo da capital e descobrir a vida quotidiana de Santiago.",
    fact: "A Praça Alexandre Albuquerque é um dos pontos de encontro mais conhecidos do centro histórico.",
  },
  {
    title: "Tarrafal — mar tranquilo e baía de areia clara",
    category: "Praias e natureza",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tarrafal_Beach_CV.jpg?width=1400",
    alt: "Praia de areia clara e mar azul na baía do Tarrafal, em Santiago",
    credit: "Ingo Wölbern · Domínio público",
    source: "https://commons.wikimedia.org/wiki/File:Tarrafal_Beach_CV.jpg",
    story: "No norte de Santiago, a baía do Tarrafal combina areia clara, palmeiras e águas geralmente convidativas. A vila mantém uma forte ligação ao mar e à pesca, com um ambiente acolhedor entre a praia e a vida local.",
    fact: "A praia está numa baía abrigada, rodeada por uma paisagem montanhosa característica do norte da ilha.",
  },
  {
    title: "Serra da Malagueta — montanhas e trilhos de Santiago",
    category: "Natureza e caminhadas",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Serra_Malagueta_CV.jpg?width=1400",
    alt: "Paisagem montanhosa da Serra da Malagueta, no norte da ilha de Santiago",
    credit: "Ingo Wölbern · Domínio público",
    source: "https://commons.wikimedia.org/wiki/File:Serra_Malagueta_CV.jpg",
    story: "No interior norte da ilha, a Serra da Malagueta revela encostas, vales e trilhos com vistas amplas. A paisagem montanhosa mostra uma face diferente de Santiago e convida a conhecer a natureza e as comunidades do interior.",
    fact: "O Parque Natural da Serra da Malagueta protege uma área montanhosa importante para a biodiversidade de Santiago.",
  },
  {
    title: "Cachupa — sabores que contam histórias",
    category: "Gastronomia e cultura",
    image: new URL("../../Cachupa.png", import.meta.url).href,
    alt: "Prato de cachupa cabo-verdiana",
    story: "Preparada com milho e feijão, a cachupa tem muitas versões familiares e regionais. É mais do que um prato: é partilha, criatividade e uma parte importante da identidade cabo-verdiana.",
    fact: "A cachupa pode ser rica, simples ou refogada, com ingredientes que variam de casa para casa.",
  },
];

const islandGuides: Record<string, IslandGuide> = {
  Santiago: {
    subtitle: "História viva, montanhas verdes e praias de águas tranquilas",
    intro: "Descubra a Cidade Velha, o Plateau, a Serra da Malagueta, os mercados de Assomada e a baía do Tarrafal.",
    slides: santiagoSlides,
  },
  Sal: {
    subtitle: "Praias extensas, mar turquesa e salinas históricas",
    intro: "Uma ilha de paisagens costeiras, desportos náuticos e comunidades ligadas ao mar.",
    slides: [{
      title: "Santa Maria — a vida junto ao mar",
      category: "Praias e vida local",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sal_SantaMaria.jpg?width=1400",
      alt: "Vista da baía de Santa Maria, na ilha do Sal",
      credit: "Martikkk · CC BY-SA 3.0",
      source: "https://commons.wikimedia.org/wiki/File:Sal_SantaMaria.jpg",
      story: "Santa Maria combina uma extensa praia, o pontão dos pescadores, restaurantes e uma vida local que se cruza com visitantes de todo o mundo.",
      fact: "Pedra de Lume, Murdeira e Buracona mostram outras faces da paisagem do Sal.",
    }],
  },
  "São Vicente": {
    subtitle: "Música, cultura, baía e a energia do Mindelo",
    intro: "Explore a vida cultural do Mindelo, a música, o carnaval, as praias e os miradouros da ilha.",
    slides: [{
      title: "Mindelo — música e cultura à beira-mar",
      category: "Cultura e património",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mindelo_%28S_Vicente%2C_Cabo_Verde%29.JPG?width=1400",
      alt: "Vista da cidade do Mindelo e da sua baía",
      credit: "Manuel de Sousa · CC BY-SA 3.0",
      source: "https://commons.wikimedia.org/wiki/File:Mindelo_(S_Vicente,_Cabo_Verde).JPG",
      story: "Mindelo é conhecido pela música, pelo carnaval, pelos cafés e pela vida artística. A baía do Porto Grande e o centro histórico fazem parte da identidade da cidade.",
      fact: "A partir de Mindelo parte a ligação marítima para Porto Novo, em Santo Antão.",
    }],
  },
  "Santo Antão": {
    subtitle: "Vales profundos, montanhas e trilhos inesquecíveis",
    intro: "Uma ilha de paisagens dramáticas, agricultura em socalcos e comunidades acolhedoras.",
    slides: [{ title: "Paul e os vales verdes", category: "Natureza e caminhadas", story: "Os vales de Santo Antão revelam encostas, ribeiras, pequenas localidades e uma forte tradição agrícola. É uma ilha muito procurada por quem gosta de caminhadas e contacto com a natureza.", fact: "Ponta do Sol, Ribeira Grande, Paul e Porto Novo oferecem experiências muito diferentes." }],
  },
  "São Nicolau": {
    subtitle: "Tranquilidade, montanhas e tradições",
    intro: "Descubra a paisagem montanhosa, a cultura local e as pequenas comunidades desta ilha.",
    slides: [{ title: "Monte Gordo e a paisagem de São Nicolau", category: "Natureza e património", story: "São Nicolau combina montanhas, vales, pequenas povoações e uma vida cultural ligada às tradições do arquipélago.", fact: "Ribeira Brava e Tarrafal de São Nicolau são dois dos principais centros da ilha." }],
  },
  "Boa Vista": {
    subtitle: "Dunas, praias extensas e horizontes abertos",
    intro: "Uma ilha de praias amplas, paisagens desérticas e comunidades com forte ligação ao mar.",
    slides: [{ title: "Deserto de Viana e praias sem fim", category: "Natureza e paisagem", story: "A Boa Vista distingue-se pelas dunas, praias extensas e águas transparentes. Sal Rei é o centro urbano e ponto de partida para explorar a ilha.", fact: "O naufrágio do Cabo Santa Maria tornou-se um dos lugares mais conhecidos da costa." }],
  },
  Maio: {
    subtitle: "Praias serenas, natureza e ritmo tranquilo",
    intro: "Uma ilha para descobrir com calma, entre salinas, praias e pequenas comunidades.",
    slides: [{ title: "Vila do Maio e as praias tranquilas", category: "Praias e vida local", story: "Maio oferece praias de areia clara, salinas, zonas naturais e uma atmosfera tranquila, ideal para conhecer a vida local sem pressa.", fact: "Porto Inglês é a principal vila e porta de entrada para a ilha." }],
  },
  Fogo: {
    subtitle: "Vulcão, vinho, pedra e identidade",
    intro: "Uma ilha marcada pelo vulcão, pelas paisagens de lava e pela cultura da região de Chã das Caldeiras.",
    slides: [{ title: "Pico do Fogo e Chã das Caldeiras", category: "Natureza e cultura", story: "O vulcão domina a paisagem e a identidade da ilha. Em Chã das Caldeiras, a vida adapta-se ao solo vulcânico e dá origem a produtos e tradições singulares.", fact: "São Filipe conserva um centro histórico conhecido pelos sobrados e pela arquitetura tradicional." }],
  },
  Brava: {
    subtitle: "Jardins, montanhas e poesia",
    intro: "A ilha mais pequena habitada do arquipélago oferece paisagens verdes, flores e um ambiente intimista.",
    slides: [{ title: "Nova Sintra — a ilha-jardim", category: "Cultura e paisagem", story: "Brava é conhecida pelas paisagens verdes, flores, pequenas localidades e uma forte tradição cultural. Nova Sintra é um ponto de partida para descobrir a ilha.", fact: "Fajã d'Água é um dos lugares costeiros mais emblemáticos da Brava." }],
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
  const initialIsland = locations.Santiago ? "Santiago" : Object.keys(locations)[0] ?? "Santiago";
  const [guideIsland, setGuideIsland] = useState(initialIsland);
  const [slideIndex, setSlideIndex] = useState(0);
  const published = useMemo(
    () => listings.filter((listing) => listing.listingStatus === "published"),
    [listings]
  );
  const islands = Object.keys(islandGuides);
  const guide = islandGuides[guideIsland] ?? islandGuides.Santiago;
  const slides = guide.slides;
  const currentSlide = slides[Math.min(slideIndex, slides.length - 1)];
  const islandCounts = (island: string) => published.filter((listing) => listing.island === island).length;
  const municipalityCounts = (island: string, municipality: string) =>
    published.filter((listing) => listing.island === island && listing.municipality === municipality).length;

  const selectIsland = (island: string) => {
    setGuideIsland(island);
    setSlideIndex(0);
  };
  const moveSlide = (direction: number) => {
    setSlideIndex((current) => (current + direction + slides.length) % slides.length);
  };
  const showListings = (island: string) => {
    onSelectIsland(island);
    document.getElementById("public-listings-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="island-showcase" aria-labelledby="island-showcase-title">
      <style>{`
        .island-showcase{margin:0 auto 1.5rem;padding:clamp(.85rem,2vw,1.2rem);border:1px solid rgba(96,165,250,.24);border-radius:18px;background:linear-gradient(145deg,#10182A 0%,#14233B 58%,#102A35 100%);box-shadow:0 14px 32px rgba(0,0,0,.18)}
        .island-kicker{color:#6EE7B7;font-size:.68rem;font-weight:850;letter-spacing:.14em;text-transform:uppercase}
        .island-title{margin:.25rem 0 0;color:#F8FAFC;font-size:clamp(1.25rem,2.5vw,1.8rem);font-weight:900;letter-spacing:-.035em;line-height:1.12}
        .island-intro{margin:.4rem 0 .85rem;color:#B5C3D8;font-size:.84rem;line-height:1.5}
        .island-tabs{display:flex;gap:.45rem;overflow-x:auto;padding:.15rem .05rem .55rem;scrollbar-width:thin}
        .island-tab{flex:0 0 auto;min-height:38px;padding:.5rem .8rem;border:1px solid rgba(181,195,216,.2);border-radius:999px;background:rgba(7,11,24,.45);color:#EAF2FC;font-size:.77rem;font-weight:750;cursor:pointer;white-space:nowrap}
        .island-tab[aria-pressed=true]{border-color:#6EE7B7;background:rgba(16,185,129,.16);color:#A7F3D0}
        .island-card{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:1rem;align-items:stretch;margin-top:.3rem;padding:.65rem;border:1px solid rgba(181,195,216,.14);border-radius:15px;background:rgba(4,10,22,.36)}
        .island-image{position:relative;min-height:260px;overflow:hidden;border-radius:11px;background:linear-gradient(135deg,#18314b,#0c1728);display:grid;place-items:center}
        .island-image img{display:block;width:100%;height:100%;min-height:260px;max-height:340px;object-fit:cover}
        .island-image-placeholder{padding:1.2rem;color:#A7F3D0;text-align:center;font-weight:750;font-size:.88rem}
        .island-image-caption{position:absolute;left:.75rem;right:.75rem;bottom:.7rem;padding:.55rem .7rem;border-radius:9px;background:rgba(3,8,18,.72);color:#fff;font-size:.72rem;font-weight:750;backdrop-filter:blur(6px)}
        .island-story{display:flex;flex-direction:column;justify-content:center;padding:.4rem .55rem}
        .island-story-category{color:#6EE7B7;font-size:.67rem;font-weight:850;letter-spacing:.1em;text-transform:uppercase}
        .island-story h3{margin:.35rem 0 .55rem;color:#F8FAFC;font-size:clamp(1.08rem,2vw,1.45rem);line-height:1.18}
        .island-story p{margin:0;color:#C3D0E2;font-size:.83rem;line-height:1.58}
        .island-fact{margin-top:.7rem;padding:.6rem .7rem;border-left:3px solid #34D399;border-radius:0 8px 8px 0;background:rgba(16,185,129,.08);color:#DCE8F5;font-size:.75rem;line-height:1.45}
        .island-controls{display:flex;align-items:center;justify-content:space-between;gap:.6rem;margin-top:.65rem}
        .island-counter{color:#AFC0D6;font-size:.72rem;font-weight:750;font-variant-numeric:tabular-nums}
        .island-arrows{display:flex;gap:.4rem}
        .island-arrow{width:38px;height:38px;border:1px solid rgba(167,243,208,.32);border-radius:10px;background:#14243A;color:#F8FAFC;font-size:1.1rem;cursor:pointer}
        .island-arrow:hover{border-color:#6EE7B7;background:#1C3B4A}
        .island-credit{display:block;margin-top:.45rem;color:#91A4BD;font-size:.64rem}
        .island-credit a{color:#9CC7F5}
        .island-footer{display:flex;align-items:center;justify-content:space-between;gap:.8rem;margin-top:.75rem}
        .island-listings-cta{min-height:39px;padding:.55rem .85rem;border:1px solid rgba(110,231,183,.48);border-radius:9px;background:linear-gradient(135deg,#0F766E,#0D9488);color:#fff;font-size:.76rem;font-weight:800;cursor:pointer}
        .island-count{color:#AFC0D6;font-size:.7rem}
        .island-municipalities{display:flex;align-items:center;gap:.4rem;flex-wrap:wrap;margin-top:.6rem}
        .island-municipalities-label{color:#91A4BD;font-size:.68rem;font-weight:700}
        .island-municipality{padding:.32rem .58rem;border:1px solid rgba(181,195,216,.18);border-radius:999px;background:#17243A;color:#DCE8F5;font-size:.68rem;cursor:pointer}
        .island-municipality[aria-pressed=true]{border-color:#6EE7B7;color:#A7F3D0}
        @media(max-width:700px){.island-card{grid-template-columns:1fr;gap:.55rem;padding:.45rem}.island-image,.island-image img{min-height:190px;max-height:220px}.island-story{padding:.5rem .35rem}.island-story h3{font-size:1.15rem}.island-footer{align-items:flex-start;flex-direction:column}.island-listings-cta{width:100%}}
        @media(prefers-reduced-motion:reduce){.island-tab,.island-arrow{transition:none}}
      `}</style>

      <div className="island-kicker">Descubra Cabo Verde · Guia por ilhas</div>
      <h2 className="island-title" id="island-showcase-title">Nove ilhas. Mil maneiras de viver Cabo Verde.</h2>
      <p className="island-intro">Escolha uma ilha e percorra, em fotografias, os seus lugares, cultura, sabores e experiências.</p>

      <nav className="island-tabs" aria-label="Escolher ilha">
        {islands.map((island) => (
          <button key={island} type="button" className="island-tab" aria-pressed={guideIsland === island} onClick={() => selectIsland(island)}>
            {island} · {islandCounts(island)}
          </button>
        ))}
      </nav>

      <div className="island-card">
        <div>
          <div className="island-image">
            {currentSlide.image
              ? <img src={currentSlide.image} alt={currentSlide.alt ?? currentSlide.title} loading="lazy" />
              : <div className="island-image-placeholder">Estamos a preparar a fotografia de {guideIsland}.<br />A história e os lugares desta ilha já podem ser explorados.</div>}
            <span className="island-image-caption">{guideIsland} · {currentSlide.category}</span>
          </div>
          {currentSlide.credit && currentSlide.source && <span className="island-credit">Fotografia: {currentSlide.credit} · <a href={currentSlide.source} target="_blank" rel="noreferrer">fonte e licença</a></span>}
          <div className="island-controls">
            <span className="island-counter">{slideIndex + 1} / {slides.length} · {slides.length === 1 ? "Destaque da ilha" : "Percorra as fotografias"}</span>
            {slides.length > 1 && <div className="island-arrows">
              <button type="button" className="island-arrow" aria-label="Fotografia anterior" onClick={() => moveSlide(-1)}>‹</button>
              <button type="button" className="island-arrow" aria-label="Fotografia seguinte" onClick={() => moveSlide(1)}>›</button>
            </div>}
          </div>
        </div>

        <div className="island-story">
          <span className="island-story-category">{currentSlide.category}</span>
          <h3>{currentSlide.title}</h3>
          <p>{currentSlide.story}</p>
          <div className="island-fact"><strong>Sabia que?</strong> {currentSlide.fact}</div>
          <div className="island-footer">
            <button type="button" className="island-listings-cta" onClick={() => showListings(guideIsland)}>Ver anúncios em {guideIsland} →</button>
            <span className="island-count">{islandCounts(guideIsland)} anúncios publicados</span>
          </div>
          {activeIsland === guideIsland && locations[guideIsland]?.length > 0 && (
            <div className="island-municipalities">
              <span className="island-municipalities-label">Concelhos:</span>
              {locations[guideIsland].map((municipality) => (
                <button key={municipality} type="button" className="island-municipality" aria-pressed={activeMunicipality === municipality} onClick={() => onSelectMunicipality(municipality)}>
                  {municipality} ({municipalityCounts(guideIsland, municipality)})
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

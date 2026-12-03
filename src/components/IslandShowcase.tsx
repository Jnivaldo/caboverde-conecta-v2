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


const santiagoStories = [
  {
    title: "Cidade Velha: onde a história ganhou raízes",
    category: "História e património",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cidade_Velha_Ilha_de_Santiago%2C_Cabo_Verde.jpg?width=1400",
    alt: "Vista panorâmica da Cidade Velha, na ilha de Santiago",
    credit: "TxetxeCV · CC0",
    source: "https://commons.wikimedia.org/wiki/File:Cidade_Velha_Ilha_de_Santiago,_Cabo_Verde.jpg",
    story: "Fundada no século XV como Ribeira Grande, a Cidade Velha foi um dos primeiros núcleos urbanos europeus nos trópicos e um ponto central das rotas atlânticas. Hoje, as suas ruas, o Pelourinho e as ruínas da antiga Sé guardam memórias importantes — e também exigem que conheçamos a história com respeito e sentido crítico.",
    fact: "A Cidade Velha foi inscrita na Lista do Património Mundial da UNESCO em 2009.",
    tip: "Caminhe devagar pelo centro histórico, visite o Pelourinho e, se possível, suba ao Forte Real de São Filipe. Leve água e calçado confortável."
  },
  {
    title: "Plateau: o coração da capital",
    category: "Cidade e vida local",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Praia-Plateau.jpg?width=1400",
    alt: "Vista do bairro do Plateau, na cidade da Praia",
    credit: "Ji-Elle · CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Praia-Plateau.jpg",
    story: "No centro da cidade da Praia, o Plateau reúne edifícios históricos, praças, comércio, mercados e instituições. É um lugar para sentir o ritmo da capital, observar a arquitetura e descobrir a vida quotidiana de Santiago.",
    fact: "A cidade da Praia tornou-se capital da colónia em 1770, sucedendo à antiga Ribeira Grande.",
    tip: "Explore a pé a Praça Alexandre Albuquerque, as ruas comerciais e o mercado. Para fotografar, prefira as horas de luz suave da manhã ou do fim da tarde."
  },
  {
    title: "Tarrafal: mar tranquilo e paisagem inesquecível",
    category: "Praias e natureza",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tarrafal_Beach_CV.jpg?width=1400",
    alt: "Praia de areia clara e mar azul na baía do Tarrafal",
    credit: "Iwoelbern · Domínio público",
    source: "https://commons.wikimedia.org/wiki/File:Tarrafal_Beach_CV.jpg",
    story: "No norte de Santiago, a baía do Tarrafal combina areia clara, palmeiras e águas geralmente convidativas. A vila mantém uma ligação forte ao mar e à pesca, oferecendo um ambiente diferente do movimento da capital.",
    fact: "A praia fica numa baía abrigada, rodeada por uma paisagem montanhosa característica do norte da ilha.",
    tip: "Respeite as indicações locais sobre as condições do mar, proteja-se do sol e reserve tempo para conhecer a vila e a sua gastronomia."
  },
  {
    title: "Serra da Malagueta: Santiago vista das alturas",
    category: "Montanhas e caminhadas",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Serra_Malagueta_CV.jpg?width=1400",
    alt: "Paisagem montanhosa da Serra da Malagueta, em Santiago",
    credit: "Ver autoria e licença na Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/File:Serra_Malagueta_CV.jpg",
    story: "No interior norte da ilha, a Serra da Malagueta revela encostas, vales e trilhos com vistas amplas. A paisagem muda com as estações e mostra uma face mais verde e montanhosa de Santiago.",
    fact: "A área protegida conserva habitats e espécies importantes para a biodiversidade da ilha.",
    tip: "Antes de fazer um trilho, confirme o percurso e as condições com guias ou autoridades locais. Leve água, proteção solar e calçado adequado."
  },
  {
    title: "Cachupa: sabores que contam histórias",
    category: "Gastronomia",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cachupa.jpg?width=1200",
    alt: "Prato tradicional de cachupa cabo-verdiana",
    credit: "Adriao · CC BY 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Cachupa.jpg",
    story: "A cachupa é um dos pratos mais emblemáticos de Cabo Verde. Feita a partir de milho e feijão, pode incluir diferentes ingredientes conforme a casa, a região e a ocasião. Em Santiago, a mesa é também lugar de convívio, partilha e identidade.",
    fact: "Há diferentes versões de cachupa, incluindo a cachupa rica e a cachupa refogada, aproveitando o que ficou da refeição anterior.",
    tip: "Experimente a comida em restaurantes e casas locais, pergunte pelos ingredientes e descubra também os doces, queijos e produtos agrícolas da ilha."
  },
  {
    title: "Batuque e morna: cultura que se sente",
    category: "Música e tradições",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/JRD_-_Cidade_Velha%2C_Ilha_de_S._Thiago%2C_Cabo_Verde_%E2%80%93_Um_grupo_de_ind%C3%ADgenas_%28depois_d%27um_batuque%29.jpg?width=1200",
    alt: "Registo histórico de um grupo de pessoas após um batuque em Santiago",
    credit: "Imagem histórica · Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/Category:History_of_Santiago_(Cape_Verde)",
    story: "Santiago é uma das grandes referências do batuque, expressão musical e cultural marcada pelo canto, pela percussão e pelo movimento coletivo. A música cabo-verdiana também atravessa a ilha em festas, encontros e novas interpretações que mantêm vivas as tradições.",
    fact: "O batuque é uma expressão cultural especialmente associada à ilha de Santiago e transmitida entre gerações.",
    tip: "Se a sua visita coincidir com uma festa ou encontro cultural, procure participar com respeito e valorize os artistas e grupos locais."
  }
];

export default function IslandShowcase({
  locations,
  listings,
  activeIsland,
  activeMunicipality,
  onSelectIsland,
  onSelectMunicipality,
}: IslandShowcaseProps) {
  const [guideIsland, setGuideIsland] = useState("Santiago");
  const [storyIndex, setStoryIndex] = useState(0);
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
  const currentStory = santiagoStories[storyIndex];
  const moveStory = (direction: number) => setStoryIndex((current) => (current + direction + santiagoStories.length) % santiagoStories.length);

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
        .discover-feature{display:grid;grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr);gap:1rem;align-items:stretch;max-width:900px;margin:.75rem auto 0;padding:.85rem;border:1px solid rgba(96,165,250,.2);border-radius:15px;background:rgba(7,11,24,.34)}\n        .discover-feature-image{position:relative;min-height:250px;overflow:hidden;border-radius:11px;background:#0B1220}\n        .discover-feature-image img{display:block;width:100%;height:100%;min-height:250px;object-fit:cover}\n        .discover-feature-copy{display:flex;flex-direction:column;justify-content:center;min-width:0;padding:.25rem}\n        .discover-feature-label{color:#6EE7B7;font-size:.68rem;font-weight:850;letter-spacing:.1em;text-transform:uppercase}\n        .discover-feature-label span{color:#8294AC;padding:0 .2rem}\n        .discover-feature-copy h3{margin:.35rem 0 .5rem;color:#F8FAFC;font-size:clamp(1.1rem,2.2vw,1.5rem);line-height:1.18}\n        .discover-feature-subtitle{color:#A7F3D0;font-size:.82rem;line-height:1.4}\n        .discover-feature-copy p{margin:.55rem 0 0;color:#C3D0E2;font-size:.82rem;line-height:1.55}\n        .discover-feature-fact,.discover-feature-tip{margin-top:.55rem;padding:.55rem .65rem;border-radius:9px;background:rgba(15,23,42,.62);color:#DCE8F5;font-size:.72rem;line-height:1.45}\n        .discover-feature-fact strong,.discover-feature-tip strong{display:block;margin-bottom:.15rem;color:#A7F3D0;font-size:.63rem;letter-spacing:.05em;text-transform:uppercase}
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
        .island-showcase-places{margin-top:.9rem;padding:.5rem 0;border:0;border-radius:0;background:transparent}
        .island-showcase-places-title{margin:0 0 .7rem;color:#E2E8F0;font-size:.82rem;font-weight:800}
        .island-showcase-place-list{display:flex;flex-wrap:wrap;gap:.45rem}
        .island-showcase-place{display:inline-flex;align-items:center;gap:.42rem;min-height:35px;padding:.42rem .7rem;border:1px solid rgba(181,195,216,.22);border-radius:999px;background:#17243A;color:#EAF2FC;font-size:.77rem;font-weight:700;cursor:pointer}
        .island-showcase-place[aria-pressed=true]{border-color:#38D6A0;background:rgba(16,185,129,.16);color:#A7F3D0}
        .island-showcase-place-count{color:#94A3B8;font-size:.69rem;font-weight:700}
        .santiago-story{margin-top:1rem;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;outline:0!important}
        .santiago-story-head{display:flex;align-items:center;justify-content:space-between;gap:.7rem;margin-bottom:.8rem}
        .santiago-story-head h3{margin:0;color:#F8FAFC;font-size:1.05rem}
        .santiago-story-count{color:#A7F3D0;font-size:.76rem;font-weight:800;white-space:nowrap;font-variant-numeric:tabular-nums}
        .santiago-story-progress{height:4px;overflow:hidden;margin:.65rem 0 1rem;border-radius:99px;background:rgba(148,163,184,.18)}
        .santiago-story-progress span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#14B8A6,#A7F3D0);transition:width .25s ease}
        .santiago-story-panel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:1.1rem;align-items:stretch}
        .santiago-story-image{position:relative;min-height:310px;overflow:hidden;border-radius:13px;background:#0B1220}
        .santiago-story-image img{display:block;width:100%;height:100%;min-height:310px;object-fit:cover}
        .santiago-story-credit{display:block;margin-top:.45rem;color:#8294AC;font-size:.65rem;line-height:1.45}
        .santiago-story-credit a{color:#9CC7F5}
        .santiago-story-copy{display:flex;flex-direction:column;justify-content:center;padding:.25rem}
        .santiago-story-category{color:#6EE7B7;font-size:.68rem;font-weight:850;letter-spacing:.12em;text-transform:uppercase}
        .santiago-story-copy h4{margin:.4rem 0 .65rem;color:#F8FAFC;font-size:clamp(1.2rem,2.3vw,1.65rem);line-height:1.18}
        .santiago-story-copy p{margin:0;color:#C3D0E2;font-size:.88rem;line-height:1.7}
        .santiago-story-fact,.santiago-story-tip{margin-top:.8rem;padding:.7rem .8rem;border-radius:10px;background:rgba(15,23,42,.62);color:#DCE8F5;font-size:.78rem;line-height:1.55}
        .santiago-story-fact strong,.santiago-story-tip strong{display:block;margin-bottom:.2rem;color:#A7F3D0;font-size:.68rem;letter-spacing:.06em;text-transform:uppercase}
        .santiago-story-controls{display:flex;align-items:center;justify-content:space-between;gap:.7rem;margin-top:1rem}
        .santiago-story-arrows{display:flex;gap:.5rem}
        .santiago-story-arrow{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border:1px solid rgba(167,243,208,.35);border-radius:12px;background:#14243A;color:#F8FAFC;font-size:1.25rem;cursor:pointer}
        .santiago-story-arrow:hover{background:#1C3B4A;border-color:#6EE7B7}
        .santiago-story-dots{display:flex;align-items:center;justify-content:center;gap:.42rem;flex-wrap:wrap}
        .santiago-story-dot{width:9px;height:9px;padding:0;border:0;border-radius:99px;background:#52647B;cursor:pointer}
        .santiago-story-dot[aria-current=true]{width:23px;background:#6EE7B7}
        .santiago-story-final{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-top:1rem;padding:1rem;border:1px solid rgba(56,214,160,.28);border-radius:13px;background:rgba(16,185,129,.09)}
        .santiago-story-final p{margin:0;color:#DCE8F5;font-size:.83rem;line-height:1.5}
        .santiago-story-final .discover-cta{margin:0;white-space:nowrap}
        @media(max-width:760px){.discover-feature{grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr);gap:.65rem;padding:.6rem;margin-top:.55rem}.discover-feature-image,.discover-feature-image img{min-height:150px;max-height:180px}.discover-feature-copy h3{font-size:.98rem;margin:.2rem 0 .35rem}.discover-feature-subtitle{font-size:.7rem}.discover-feature-copy p{font-size:.7rem;line-height:1.4;margin-top:.35rem}.discover-feature-fact,.discover-feature-tip{font-size:.65rem;padding:.42rem .48rem;margin-top:.4rem}.discover-feature-copy .discover-cta{margin-top:.5rem;min-height:36px;padding:.45rem .6rem;font-size:.68rem;align-self:flex-start}.santiago-story-panel{grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);gap:.7rem;align-items:start}.santiago-story-image,.santiago-story-image img{min-height:145px;max-height:165px}.santiago-story-copy{padding:0}.santiago-story-copy h4{font-size:1rem;margin:.25rem 0 .4rem}.santiago-story-copy p{font-size:.76rem;line-height:1.45}.santiago-story-fact,.santiago-story-tip{margin-top:.45rem;padding:.5rem;font-size:.7rem;line-height:1.4}.santiago-story-head{margin-bottom:.35rem}.santiago-story-progress{margin:.4rem 0 .65rem}.santiago-story-final{align-items:stretch;flex-direction:column}.santiago-story-final .discover-cta{align-self:stretch}.discover-islands{display:flex;overflow-x:auto;gap:.4rem;margin-top:.65rem;padding-bottom:.25rem;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}.discover-island{flex:0 0 auto;padding:.48rem .65rem;justify-content:center;text-align:center;min-height:38px;scroll-snap-align:start}.discover-island small,.discover-island b{display:none}.discover-island strong{font-size:.74rem}.discover-guide-grid{grid-template-columns:1fr}.discover-intro{font-size:.76rem;line-height:1.4;margin:.35rem 0 .65rem}.discover-kicker{font-size:.62rem}.discover-title{font-size:1.25rem}.discover-photo-credit{font-size:.58rem}.discover-details-toggle{width:100%;margin-top:.6rem;min-height:39px}.santiago-story,.discover-guide{margin-top:.65rem}.discover-feature .discover-photo-credit{font-size:.54rem}.discover-feature .discover-photo-label{left:.55rem;bottom:.5rem;font-size:.65rem}.santiago-story-credit{font-size:.58rem}.santiago-story-controls{margin-top:.65rem}.santiago-story-arrow{width:38px;height:38px}.santiago-story-dots{gap:.32rem}}
        @media(max-width:390px){.discover-island strong{font-size:.79rem}.discover-island small{font-size:.66rem}}
        @media(prefers-reduced-motion:reduce){.discover-island{transition:none}}
      `}</style>

      <div className="discover-kicker">Descubra Cabo Verde · Guia de viagem</div>
      <h2 className="discover-title" id="island-showcase-title">Nove ilhas. Mil maneiras de viver Cabo Verde.</h2>
      <p className="discover-intro">Descubra lugares, histórias, praias, sabores e experiências. Depois encontre hospedagem, restaurantes, transportes e serviços anunciados na ilha que escolheu.</p>

      <div className="discover-feature">
        <div className="discover-feature-image">
          <img src={guideIsland === "Santiago" ? currentStory.image : (photo?.src ?? "")} alt={guideIsland === "Santiago" ? currentStory.alt : (photo?.alt ?? `Paisagem da ilha de ${guideIsland}`)} loading="lazy" />
          <span className="discover-photo-label">{guideIsland} · Cabo Verde</span>
        </div>
        <div className="discover-feature-copy">
          <div className="discover-feature-label">Ilha em destaque <span>·</span> {guideIsland === "Santiago" ? currentStory.category : "Guia da ilha"}</div>
          <h3>{guideIsland === "Santiago" ? currentStory.title : guideIsland}</h3>
          <strong className="discover-feature-subtitle">{guide?.subtitle ?? "Descubra a identidade desta ilha"}</strong>
          <p>{guideIsland === "Santiago" ? currentStory.story : (guide?.intro ?? "Estamos a preparar um guia com os lugares mais interessantes, experiências locais e dicas práticas para visitar esta ilha.")}</p>
          {guideIsland === "Santiago" && <>
            <div className="discover-feature-fact"><strong>Sabia que…</strong>{currentStory.fact}</div>
            <div className="discover-feature-tip"><strong>Dica para o visitante</strong>{currentStory.tip}</div>
          </>}
          <button type="button" className="discover-cta" onClick={() => showListings(guideIsland)}>Ver anúncios em {guideIsland} <span aria-hidden="true"> →</span></button>
          <span className="discover-photo-credit">Fotografia: {guideIsland === "Santiago" ? currentStory.credit : (photo?.credit ?? "Imagem ilustrativa")} · {guideIsland === "Santiago" ? <a href={currentStory.source} target="_blank" rel="noreferrer">fonte e licença</a> : (photo && <a href={photo.source} target="_blank" rel="noreferrer">ver fonte e licença</a>)}</span>
        </div>
      </div>
      {guideIsland === "Santiago" && (
        <div className="santiago-story-controls" aria-label="Navegar pelas histórias de Santiago">
          <span className="santiago-story-count">{storyIndex + 1} de {santiagoStories.length} histórias</span>
          <div className="santiago-story-arrows">
            <button type="button" className="santiago-story-arrow" aria-label="História anterior" onClick={() => moveStory(-1)}>‹</button>
            <button type="button" className="santiago-story-arrow" aria-label="História seguinte" onClick={() => moveStory(1)}>›</button>
          </div>
          <div className="santiago-story-dots" aria-label="Escolher história">
            {santiagoStories.map((story, index) => <button key={story.title} type="button" className="santiago-story-dot" aria-label={`Ver história ${index + 1}: ${story.title}`} aria-current={storyIndex === index} onClick={() => setStoryIndex(index)} />)}
          </div>
        </div>
      )}
      <div className="discover-islands" aria-label="Escolher ilha para descobrir">
        {islands.map((island) => (
          <button key={island} type="button" className="discover-island" aria-pressed={guideIsland === island} onClick={() => { setGuideIsland(island); setStoryIndex(0); }}>
            <span><strong>{island}</strong><small>{islandCounts(island)} anúncios publicados</small></span><b aria-hidden="true">›</b>
          </button>
        ))}
      </div>

      {guideIsland === "Santiago" && (
        <div className="santiago-story" aria-label="Histórias ilustradas da ilha de Santiago">
          <div className="santiago-story-head">
            <h3>Uma viagem por Santiago, história a história</h3>
            <span className="santiago-story-count">{storyIndex + 1} de {santiagoStories.length}</span>
          </div>
          <div className="santiago-story-progress" aria-hidden="true">
            <span style={{ width: `${((storyIndex + 1) / santiagoStories.length) * 100}%` }} />
          </div>
          <div className="santiago-story-panel" aria-live="polite">
            <div>
              <div className="santiago-story-image">
                <img src={currentStory.image} alt={currentStory.alt} loading="lazy" />
              </div>
              <span className="santiago-story-credit">
                Fotografia: {currentStory.credit} · <a href={currentStory.source} target="_blank" rel="noreferrer">fonte e licença</a>
              </span>
            </div>
            <div className="santiago-story-copy">
              <span className="santiago-story-category">{currentStory.category}</span>
              <h4>{currentStory.title}</h4>
              <p>{currentStory.story}</p>
              <div className="santiago-story-fact"><strong>Sabia que…</strong>{currentStory.fact}</div>
              <div className="santiago-story-tip"><strong>Dica para o visitante</strong>{currentStory.tip}</div>
            </div>
          </div>
          <div className="santiago-story-controls">
            <div className="santiago-story-arrows">
              <button type="button" className="santiago-story-arrow" aria-label="História anterior" onClick={() => moveStory(-1)}>‹</button>
              <button type="button" className="santiago-story-arrow" aria-label="História seguinte" onClick={() => moveStory(1)}>›</button>
            </div>
            <div className="santiago-story-dots" aria-label="Escolher história">
              {santiagoStories.map((story, index) => (
                <button
                  key={story.title}
                  type="button"
                  className="santiago-story-dot"
                  aria-label={`Ver história ${index + 1}: ${story.title}`}
                  aria-current={storyIndex === index}
                  onClick={() => setStoryIndex(index)}
                />
              ))}
            </div>
          </div>
          {storyIndex === santiagoStories.length - 1 && (
            <div className="santiago-story-final">
              <p><strong>Agora que já conhece Santiago…</strong><br />Descubra hospedagem, restaurantes, viaturas e serviços anunciados na ilha. O contacto é feito diretamente com cada anunciante.</p>
              <button type="button" className="discover-cta" onClick={() => showListings("Santiago")}>Explorar anúncios em Santiago <span aria-hidden="true"> →</span></button>
            </div>
          )}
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

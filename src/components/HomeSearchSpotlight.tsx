import React from "react";

type HomeSearchSpotlightProps = {
  query: string;
  setQuery: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  subcategory: string;
  setSubcategory: (value: string) => void;
  subcategories: string[];
  island: string;
  setIsland: (value: string) => void;
  categories: string[];
  islands: string[];
  language?: "pt" | "en" | "fr" | "es";
  onSearch?: () => void;
};

const CATEGORY_ICONS: Record<string, string> = {
  "Imóveis": "⌂",
  "Viaturas": "🚗",
  "Hospedagem": "🛏",
  "Profissionais": "🧰",
  "Empresas": "🏢",
  "Serviços": "⚙",
  "Produtos": "🛍",
  "Agricultura e Pecuária": "🌱",
  "Turismo e Experiências": "🧭",
  "Máquinas e Equipamentos": "🛠",
  "Desporto e Lazer": "⚽",
  "Oportunidades": "💼",
};

export default function HomeSearchSpotlight({
  query,
  setQuery,
  category,
  setCategory,
  subcategory,
  setSubcategory,
  subcategories,
  island,
  setIsland,
  categories,
  islands,
  language = "pt",
  onSearch,
}: HomeSearchSpotlightProps) {
  const translations: Record<string, Record<string, string>> = {
    en: {
      "Pesquisa principal de anúncios": "Browse the marketplace",
      "Encontre no mercado de Cabo Verde": "Explore Cabo Verde's marketplace",
      "O que procura hoje?": "What are you looking for today?",
      "Escolha uma categoria para começar.": "Choose a category to get started.",
      "Todas as categorias": "All categories",
      "Todas as ilhas": "All islands",
      "Pesquisar anúncios por palavra-chave": "Search listings by keyword",
      "Ex.: apartamento na Praia, eletricista, Toyota...": "E.g. apartment in Praia, electrician, Toyota...",
      "Ver resultados": "View results",
      "Todas as subcategorias": "All subcategories",
      "Escolha uma subcategoria": "Choose a subcategory",
      "Mais procurados:": "Popular:",
    },
    fr: {
      "Pesquisa principal de anúncios": "Explorer le marché",
      "Encontre no mercado de Cabo Verde": "Explorez le marché du Cabo Verde",
      "O que procura hoje?": "Que recherchez-vous aujourd'hui ?",
      "Escolha uma categoria para começar.": "Choisissez une catégorie pour commencer.",
      "Todas as categorias": "Toutes les catégories",
      "Todas as ilhas": "Toutes les îles",
      "Pesquisar anúncios por palavra-chave": "Rechercher par mot-clé",
      "Ex.: apartamento na Praia, eletricista, Toyota...": "Ex. : appartement à Praia, électricien, Toyota...",
      "Ver resultados": "Voir les résultats",
      "Todas as subcategorias": "Toutes les sous-catégories",
      "Escolha uma subcategoria": "Choisissez une sous-catégorie",
      "Mais procurados:": "Populaires :",
    },
    es: {
      "Pesquisa principal de anúncios": "Explorar el mercado",
      "Encontre no mercado de Cabo Verde": "Explora el mercado de Cabo Verde",
      "O que procura hoje?": "¿Qué buscas hoy?",
      "Escolha uma categoria para começar.": "Elige una categoría para comenzar.",
      "Todas as categorias": "Todas las categorías",
      "Todas as ilhas": "Todas las islas",
      "Pesquisar anúncios por palavra-chave": "Buscar anuncios por palabra clave",
      "Ex.: apartamento na Praia, eletricista, Toyota...": "Ej.: apartamento en Praia, electricista, Toyota...",
      "Ver resultados": "Ver resultados",
      "Todas as subcategorias": "Todas las subcategorías",
      "Escolha uma subcategoria": "Elige una subcategoría",
      "Mais procurados:": "Más buscados:",
    },
  };
  const t = (value: string) => language === "pt" ? value : translations[language]?.[value] ?? value;

  function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    onSearch?.();
  }

  return (
    <section className="home-search-spotlight" aria-label={t("Pesquisa principal de anúncios")}>
      <style>{`
        .home-search-spotlight { margin:0 auto 1.65rem; padding:clamp(1.1rem,3.2vw,2rem); border:1px solid rgba(96,165,250,.34); border-radius:22px; background:linear-gradient(135deg,#111D34 0%,#142944 58%,#102D35 100%); box-shadow:0 22px 52px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.06); }
        .home-search-kicker { display:flex; align-items:center; gap:.55rem; margin-bottom:.5rem; color:#75E8C0; font-size:.72rem; font-weight:850; letter-spacing:.15em; text-transform:uppercase; }
        .home-search-title { margin:0; color:#F8FAFC; font-size:clamp(1.4rem,3vw,2rem); line-height:1.16; letter-spacing:-.035em; font-weight:850; }
        .home-search-subtitle { margin:.45rem 0 1.15rem; color:#C2D1E4; font-size:.92rem; line-height:1.5; }
        .home-category-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:.65rem; }
        .home-category-card { display:flex; align-items:center; gap:.72rem; min-width:0; min-height:76px; padding:.8rem .9rem; border:1px solid rgba(191,219,254,.2); border-radius:14px; background:rgba(7,15,30,.48); color:#F8FAFC; text-align:left; cursor:pointer; transition:border-color .16s ease,background .16s ease,transform .16s ease; }
        .home-category-card:hover { border-color:rgba(110,231,183,.65); background:rgba(16,185,129,.1); transform:translateY(-1px); }
        .home-category-card[aria-pressed="true"] { border-color:#6EE7B7; background:rgba(16,185,129,.17); box-shadow:inset 0 0 0 1px rgba(110,231,183,.15); }
        .home-category-icon { display:grid; place-items:center; flex:0 0 40px; width:40px; height:40px; border-radius:11px; background:rgba(148,163,184,.13); font-size:1.35rem; }
        .home-category-name { min-width:0; font-size:.88rem; line-height:1.25; font-weight:800; overflow-wrap:anywhere; }
        .home-subcategory-panel { margin-top:.9rem; padding:1rem; border:1px solid rgba(110,231,183,.28); border-radius:15px; background:rgba(5,15,28,.4); }
        .home-subcategory-title { margin:0 0 .7rem; color:#DCE8F7; font-size:.82rem; font-weight:800; }
        .home-subcategory-list { display:flex; flex-wrap:wrap; gap:.48rem; }
        .home-subcategory-chip { padding:.48rem .72rem; border:1px solid rgba(191,219,254,.23); border-radius:999px; background:#17263D; color:#EAF2FC; font:650 .78rem system-ui,-apple-system,sans-serif; cursor:pointer; }
        .home-subcategory-chip:hover,.home-subcategory-chip[aria-pressed="true"] { border-color:#6EE7B7; background:rgba(16,185,129,.18); color:#A7F3D0; }
        .home-search-secondary { display:grid; grid-template-columns:minmax(0,1fr) 190px auto; gap:.55rem; margin-top:1rem; padding:.55rem; border:1px solid rgba(255,255,255,.16); border-radius:14px; background:rgba(248,250,252,.07); }
        .home-search-input,.home-search-select { width:100%; min-width:0; min-height:48px; box-sizing:border-box; border:1px solid rgba(191,219,254,.2); border-radius:9px; background:#F8FAFC; color:#102039; font:600 .9rem system-ui,-apple-system,sans-serif; padding:0 .85rem; }
        .home-search-input::placeholder { color:#718096; opacity:1; }
        .home-search-submit { min-height:48px; padding:0 1.1rem; border:0; border-radius:10px; background:#2563EB; color:#fff; font:800 .88rem system-ui,-apple-system,sans-serif; cursor:pointer; white-space:nowrap; }
        @media(max-width:760px) { .home-category-grid { grid-template-columns:repeat(3,minmax(0,1fr)); gap:.48rem; } .home-category-card { flex-direction:column; justify-content:center; gap:.45rem; min-height:88px; padding:.65rem .35rem; text-align:center; } .home-category-icon { flex-basis:36px; width:36px; height:36px; font-size:1.2rem; } .home-category-name { font-size:.75rem; } .home-search-secondary { grid-template-columns:1fr 1fr; } .home-search-input { grid-column:1 / -1; } .home-search-submit { grid-column:1 / -1; } }
        @media(max-width:380px) { .home-category-grid { gap:.38rem; } .home-category-card { min-height:82px; } .home-category-name { font-size:.7rem; } .home-search-secondary { grid-template-columns:1fr; } .home-search-input,.home-search-submit { grid-column:auto; } }
      `}</style>
      <div className="home-search-kicker"><span aria-hidden="true" style={{width:8,height:8,borderRadius:99,background:"#38D6A0",boxShadow:"0 0 12px rgba(56,214,160,.65)"}} />{t("Encontre no mercado de Cabo Verde")}</div>
      <h2 className="home-search-title">{t("O que procura hoje?")}</h2>
      <p className="home-search-subtitle">{t("Escolha uma categoria para começar.")}</p>

      <div className="home-category-grid" role="group" aria-label={t("Categorias do Marketplace")}>
        {categories.map((item) => (
          <button key={item} type="button" className="home-category-card" aria-pressed={category === item} onClick={() => { setCategory(category === item ? "" : item); setSubcategory(""); }}>
            <span className="home-category-icon" aria-hidden="true">{CATEGORY_ICONS[item] ?? "▦"}</span>
            <span className="home-category-name">{item}</span>
          </button>
        ))}
      </div>

      {category && subcategories.length > 0 && (
        <div className="home-subcategory-panel">
          <p className="home-subcategory-title">{t("Escolha uma subcategoria")} · {category}</p>
          <div className="home-subcategory-list">
            {subcategories.map((item) => (
              <button key={item} type="button" className="home-subcategory-chip" aria-pressed={subcategory === item} onClick={() => { setSubcategory(item); onSearch?.(); }}>
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      <form className="home-search-secondary" onSubmit={submitSearch}>
        <input className="home-search-input" type="search" aria-label={t("Pesquisar anúncios por palavra-chave")} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("Ex.: apartamento na Praia, eletricista, Toyota...")} />
        <select className="home-search-select" aria-label={t("Todas as ilhas")} value={island} onChange={(event) => setIsland(event.target.value)}>
          <option value="">{t("Todas as ilhas")}</option>
          {islands.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <button className="home-search-submit" type="submit">⌕ &nbsp; {t("Ver resultados")}</button>
      </form>
    </section>
  );
}

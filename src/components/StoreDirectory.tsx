import React, { useMemo, useState } from "react";
import "./StoreDirectory.css";
import StoreOwnerPortal from "./StoreOwnerPortal";

type StoreDirectoryProps = { language?: "pt" | "en" | "fr" | "es" };

// Temporary editorial imagery. These can later be replaced by approved store/product photos from the catalogue.
const categoryImages = [
  { src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=90", alt: "Modern technology and electronics workspace" },
  { src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=90", alt: "Fresh colourful food and groceries" },
  { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=90", alt: "Elegant contemporary home interior and furniture" },
  { src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=90", alt: "Fashion and clothing shopping" },
  { src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=90", alt: "Construction work and building materials" },
  { src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=90", alt: "Elegant beauty products and makeup collection" },
  { src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=90", alt: "Modern car and automotive products" },
  { src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=90", alt: "Sport and active leisure" },
  { src: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1000&q=90", alt: "Agriculture and cultivated crops" },
  { src: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1000&q=90", alt: "Retail shop and shopping products" }
] as const;

const copy = {
  pt: {
    eyebrow: "NOVA ÁREA COMERCIAL", titleA: "LOJA", titleB: "CONECTA",
    intro: "Um centro comercial digital para descobrir empresas e produtos de Cabo Verde.",
    search: "Pesquisar categorias de lojas...", categories: "EXPLORAR POR CATEGORIA",
    heading: "Encontre o que procura", subheading: "Escolha uma categoria para descobrir as lojas disponíveis.",
    all: "Todas as categorias", businesses: "EMPRESAS PARTICIPANTES", allStores: "Lojas em Cabo Verde",
    waiting: "Estamos a preparar as primeiras lojas.",
    explanation: "Em breve poderá descobrir empresas de várias categorias, consultar os seus produtos e fazer encomendas diretamente a cada loja.",
    empty: "Ainda não existem lojas publicadas. As empresas aparecerão aqui depois de aderirem e serem aprovadas.",
    back: "Limpar filtros", allPlaces: "VÁRIAS EMPRESAS", categoriesNote: "DIFERENTES CATEGORIAS", country: "NUM SÓ LUGAR",
    noResults: "Não encontrámos essa categoria.", clear: "Limpar pesquisa",
    categoriesList: [
      ["Eletrónica", "Telefones, computadores e acessórios", "▣"],
      ["Alimentação", "Mercearias, supermercados e produtos alimentares", "◈"],
      ["Casa e mobiliário", "Móveis, decoração e eletrodomésticos", "⌂"],
      ["Moda", "Roupa, calçado e acessórios", "◇"],
      ["Construção e ferragens", "Materiais, ferramentas e equipamentos", "⚒"],
      ["Beleza e cuidados", "Cosméticos e cuidados pessoais", "✳"],
      ["Automóveis e peças", "Peças, acessórios e equipamentos auto", "▰"],
      ["Desporto e lazer", "Equipamentos, jogos e atividades", "◎"],
      ["Agricultura", "Produtos e equipamentos agrícolas", "♧"],
      ["Outras lojas", "Descubra outras empresas e produtos", "＋"]
    ]
  },
  en: {
    eyebrow: "NEW SHOPPING AREA", titleA: "SHOP", titleB: "CONECTA",
    intro: "A digital shopping centre to discover businesses and products across Cabo Verde.",
    search: "Search shop categories...", categories: "EXPLORE BY CATEGORY",
    heading: "Find what you need", subheading: "Choose a category to discover available shops.",
    all: "All categories", businesses: "PARTICIPATING BUSINESSES", allStores: "Shops in Cabo Verde",
    waiting: "We are preparing the first shops.",
    explanation: "Soon you will be able to discover businesses, browse their products and order directly from each shop.",
    empty: "There are no published shops yet. Businesses will appear here after joining and being approved.",
    back: "Clear filters", allPlaces: "MANY BUSINESSES", categoriesNote: "DIFFERENT CATEGORIES", country: "IN ONE PLACE",
    noResults: "No matching category found.", clear: "Clear search",
    categoriesList: [
      ["Electronics", "Phones, computers and accessories", "▣"],
      ["Food & groceries", "Groceries, supermarkets and food products", "◈"],
      ["Home & furniture", "Furniture, decor and appliances", "⌂"],
      ["Fashion", "Clothing, footwear and accessories", "◇"],
      ["Construction & hardware", "Materials, tools and equipment", "⚒"],
      ["Beauty & care", "Cosmetics and personal care", "✳"],
      ["Cars & parts", "Parts, accessories and car equipment", "▰"],
      ["Sports & leisure", "Equipment, games and activities", "◎"],
      ["Agriculture", "Agricultural products and equipment", "♧"],
      ["Other shops", "Discover other businesses and products", "＋"]
    ]
  },
  fr: {
    eyebrow: "NOUVEL ESPACE COMMERCIAL", titleA: "BOUTIQUE", titleB: "CONECTA",
    intro: "Un centre commercial numérique pour découvrir les entreprises et les produits du Cap-Vert.",
    search: "Rechercher des catégories...", categories: "EXPLORER PAR CATÉGORIE",
    heading: "Trouvez ce que vous cherchez", subheading: "Choisissez une catégorie pour découvrir les boutiques disponibles.",
    all: "Toutes les catégories", businesses: "ENTREPRISES PARTICIPANTES", allStores: "Boutiques au Cap-Vert",
    waiting: "Nous préparons les premières boutiques.",
    explanation: "Bientôt, vous pourrez découvrir des entreprises, consulter leurs produits et commander directement auprès de chaque boutique.",
    empty: "Aucune boutique publiée pour le moment. Les entreprises apparaîtront ici après leur inscription et approbation.",
    back: "Effacer les filtres", allPlaces: "PLUSIEURS ENTREPRISES", categoriesNote: "DIFFÉRENTES CATÉGORIES", country: "AU MÊME ENDROIT",
    noResults: "Aucune catégorie trouvée.", clear: "Effacer la recherche",
    categoriesList: [
      ["Électronique", "Téléphones, ordinateurs et accessoires", "▣"],
      ["Alimentation", "Épiceries, supermarchés et produits alimentaires", "◈"],
      ["Maison et mobilier", "Meubles, décoration et électroménager", "⌂"],
      ["Mode", "Vêtements, chaussures et accessoires", "◇"],
      ["Construction et quincaillerie", "Matériaux, outils et équipements", "⚒"],
      ["Beauté et soins", "Cosmétiques et soins personnels", "✳"],
      ["Automobiles et pièces", "Pièces, accessoires et équipements auto", "▰"],
      ["Sport et loisirs", "Équipements, jeux et activités", "◎"],
      ["Agriculture", "Produits et équipements agricoles", "♧"],
      ["Autres boutiques", "Découvrez d'autres entreprises et produits", "＋"]
    ]
  },
  es: {
    eyebrow: "NUEVA ÁREA COMERCIAL", titleA: "TIENDA", titleB: "CONECTA",
    intro: "Un centro comercial digital para descubrir empresas y productos de Cabo Verde.",
    search: "Buscar categorías de tiendas...", categories: "EXPLORAR POR CATEGORÍA",
    heading: "Encuentra lo que buscas", subheading: "Elige una categoría para descubrir las tiendas disponibles.",
    all: "Todas las categorías", businesses: "EMPRESAS PARTICIPANTES", allStores: "Tiendas en Cabo Verde",
    waiting: "Estamos preparando las primeras tiendas.",
    explanation: "Pronto podrás descubrir empresas, consultar sus productos y realizar pedidos directamente a cada tienda.",
    empty: "Todavía no hay tiendas publicadas. Las empresas aparecerán aquí después de registrarse y ser aprobadas.",
    back: "Limpiar filtros", allPlaces: "VARIAS EMPRESAS", categoriesNote: "DIFERENTES CATEGORÍAS", country: "EN UN SOLO LUGAR",
    noResults: "No encontramos esa categoría.", clear: "Limpiar búsqueda",
    categoriesList: [
      ["Electrónica", "Teléfonos, ordenadores y accesorios", "▣"],
      ["Alimentación", "Tiendas, supermercados y productos alimenticios", "◈"],
      ["Hogar y muebles", "Muebles, decoración y electrodomésticos", "⌂"],
      ["Moda", "Ropa, calzado y accesorios", "◇"],
      ["Construcción y ferretería", "Materiales, herramientas y equipos", "⚒"],
      ["Belleza y cuidado", "Cosméticos y cuidado personal", "✳"],
      ["Automóviles y piezas", "Piezas, accesorios y equipos para coches", "▰"],
      ["Deporte y ocio", "Equipos, juegos y actividades", "◎"],
      ["Agricultura", "Productos y equipos agrícolas", "♧"],
      ["Otras tiendas", "Descubre otras empresas y productos", "＋"]
    ]
  }
} as const;

export default function StoreDirectory({ language = "pt" }: StoreDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const text = copy[language];
  const categories = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(language);
    return text.categoriesList.filter(([name, description]) =>
      (!selectedCategory || name === selectedCategory) &&
      (!normalized || (name + " " + description).toLocaleLowerCase(language).includes(normalized))
    );
  }, [language, query, selectedCategory, text.categoriesList]);

  return (
    <section className="store-directory" aria-labelledby="store-directory-title">
      <div className="store-directory-hero">
        <div className="store-directory-hero-inner">
          <span className="store-directory-eyebrow"><i />{text.eyebrow}</span>
          <h1 id="store-directory-title">{text.titleA} <span>{text.titleB}</span></h1>
          <p>{text.intro}</p>
          <label className="store-directory-search">
            <span aria-hidden="true">⌕</span>
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={text.search} aria-label={text.search} />
            {query && <button type="button" onClick={() => setQuery("")} aria-label={text.clear}>×</button>}
          </label>
          <div className="store-directory-proof"><span>{text.allPlaces}</span><i /> <span>{text.categoriesNote}</span><i /> <span>{text.country}</span></div>
        </div>
      </div>

      <StoreOwnerPortal />

      <div className="store-directory-content">
        <div className="store-directory-heading">
          <div>
            <span className="store-directory-overline">{text.categories}</span>
            <h2>{text.heading}</h2>
            <p>{text.subheading}</p>
          </div>
          {selectedCategory && <button type="button" className="store-directory-clear" onClick={() => setSelectedCategory("")}>{text.all}</button>}
        </div>

        <div className="store-directory-grid">
          {categories.map(([name]) => {
            const imageIndex = text.categoriesList.findIndex(category => category[0] === name);
            return (
            <button type="button" key={name} className={"store-directory-category" + (selectedCategory === name ? " selected" : "")}
              onClick={() => setSelectedCategory(current => current === name ? "" : name)} aria-pressed={selectedCategory === name}>
              <img className="store-directory-category-image" src={categoryImages[imageIndex].src} alt={categoryImages[imageIndex].alt} loading="lazy" decoding="async" />
              <span className="store-directory-category-caption">
                <strong>{name}</strong>
                <span className="store-directory-arrow" aria-hidden="true">↗</span>
              </span>
            </button>
          );
          })}
        </div>
        {categories.length === 0 && <div className="store-directory-no-results"><strong>{text.noResults}</strong><button type="button" onClick={() => { setQuery(""); setSelectedCategory(""); }}>{text.clear}</button></div>}

        <section className="store-directory-list" aria-live="polite">
          <div className="store-directory-heading">
            <div>
              <span className="store-directory-overline">{text.businesses}</span>
              <h2>{selectedCategory || text.allStores}</h2>
            </div>
          </div>
          <div className="store-directory-empty">
            <span aria-hidden="true">▤</span>
            <h3>{text.waiting}</h3>
            <p>{text.explanation}</p>
            <small>{text.empty}</small>
            <button type="button" onClick={() => { setSelectedCategory(""); setQuery(""); }}>{text.back}</button>
          </div>
        </section>
      </div>
    </section>
  );
}

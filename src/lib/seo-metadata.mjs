const COPY = {
  pt: {
    home: ["CaboVerde Conecta | Diretório e oportunidades em Cabo Verde", "Encontre alojamentos, restaurantes, transportes, construção, imóveis, empresas, profissionais e empregos em Cabo Verde. Pesquise por ilha e concelho."],
    properties: ["Imóveis em Cabo Verde | CaboVerde Conecta", "Explore casas, apartamentos, terrenos e oportunidades imobiliárias em Cabo Verde. Consulte anúncios e contacte diretamente os anunciantes."],
    vehicles: ["Viaturas em Cabo Verde | CaboVerde Conecta", "Descubra carros, motas e outras viaturas anunciadas em Cabo Verde. Compare opções e contacte diretamente os anunciantes."],
    products: ["Produtos e lojas em Cabo Verde | CaboVerde Conecta", "Descubra produtos, lojas e oportunidades de compra em Cabo Verde. Encontre o que procura e contacte os vendedores."],
    services: ["Profissionais e serviços em Cabo Verde | CaboVerde Conecta", "Encontre profissionais, empresas e serviços em Cabo Verde. Explore especialidades e contacte diretamente os prestadores."],
    opportunities: ["Oportunidades em Cabo Verde | CaboVerde Conecta", "Explore oportunidades, ofertas e anúncios em Cabo Verde. Pesquise por categoria e localização."],
    professional: ["Diretório de profissionais | CaboVerde Conecta", "Encontre profissionais e empresas em Cabo Verde, consulte os seus serviços e entre em contacto."],
    careers: ["Emprego e oportunidades profissionais | CaboVerde Conecta", "Descubra oportunidades de emprego e carreira em Cabo Verde."],
    stores: ["Lojas e produtos | CaboVerde Conecta", "Explore lojas e produtos de negócios em Cabo Verde."]
  },
  en: {
    home: ["CaboVerde Conecta | Directory and opportunities", "Find accommodation, restaurants, transport, construction, property, businesses, professionals and jobs across Cabo Verde."],
    properties: ["Properties in Cabo Verde | CaboVerde Conecta", "Explore houses, apartments, land and property listings in Cabo Verde. Contact advertisers directly."],
    vehicles: ["Vehicles in Cabo Verde | CaboVerde Conecta", "Discover cars, motorcycles and other vehicles listed in Cabo Verde. Contact advertisers directly."],
    products: ["Products and shops in Cabo Verde | CaboVerde Conecta", "Discover products, shops and local buying opportunities across Cabo Verde."],
    services: ["Professionals and services in Cabo Verde | CaboVerde Conecta", "Find professionals, businesses and services across Cabo Verde."],
    opportunities: ["Opportunities in Cabo Verde | CaboVerde Conecta", "Explore opportunities, offers and listings across Cabo Verde."],
    professional: ["Professional directory | CaboVerde Conecta", "Find professionals and businesses in Cabo Verde and contact service providers."],
    careers: ["Jobs and careers in Cabo Verde | CaboVerde Conecta", "Discover job and career opportunities in Cabo Verde."],
    stores: ["Shops and products | CaboVerde Conecta", "Explore shops and business products across Cabo Verde."]
  },
  fr: {
    home: ["CaboVerde Conecta | Annuaire et opportunités", "Trouvez des hébergements, restaurants, transports, construction, biens immobiliers, entreprises, professionnels et emplois au Cap-Vert."],
    properties: ["Immobilier au Cap-Vert | CaboVerde Conecta", "Explorez maisons, appartements, terrains et annonces immobilières au Cap-Vert. Contactez directement les annonceurs."],
    vehicles: ["Véhicules au Cap-Vert | CaboVerde Conecta", "Découvrez voitures, motos et autres véhicules proposés au Cap-Vert."],
    products: ["Produits et boutiques au Cap-Vert | CaboVerde Conecta", "Découvrez des produits, boutiques et opportunités d'achat au Cap-Vert."],
    services: ["Professionnels et services au Cap-Vert | CaboVerde Conecta", "Trouvez des professionnels, entreprises et services au Cap-Vert."],
    opportunities: ["Opportunités au Cap-Vert | CaboVerde Conecta", "Explorez les offres et opportunités au Cap-Vert."],
    professional: ["Annuaire des professionnels | CaboVerde Conecta", "Trouvez des professionnels et entreprises au Cap-Vert et contactez leurs prestataires."],
    careers: ["Emploi et carrières au Cap-Vert | CaboVerde Conecta", "Découvrez des opportunités d'emploi et de carrière au Cap-Vert."],
    stores: ["Boutiques et produits | CaboVerde Conecta", "Explorez les boutiques et produits des entreprises au Cap-Vert."]
  },
  es: {
    home: ["CaboVerde Conecta | Directorio y oportunidades", "Encuentra alojamientos, restaurantes, transporte, construcción, inmuebles, empresas, profesionales y empleos en Cabo Verde."],
    properties: ["Inmuebles en Cabo Verde | CaboVerde Conecta", "Explora casas, apartamentos, terrenos y anuncios inmobiliarios en Cabo Verde. Contacta directamente con los anunciantes."],
    vehicles: ["Vehículos en Cabo Verde | CaboVerde Conecta", "Descubre coches, motos y otros vehículos anunciados en Cabo Verde."],
    products: ["Productos y tiendas en Cabo Verde | CaboVerde Conecta", "Descubre productos, tiendas y oportunidades de compra en Cabo Verde."],
    services: ["Profesionales y servicios en Cabo Verde | CaboVerde Conecta", "Encuentra profesionales, empresas y servicios en Cabo Verde."],
    opportunities: ["Oportunidades en Cabo Verde | CaboVerde Conecta", "Explora ofertas y oportunidades en Cabo Verde."],
    professional: ["Directorio de profesionales | CaboVerde Conecta", "Encuentra profesionales y empresas en Cabo Verde y contacta con proveedores."],
    careers: ["Empleo y oportunidades profesionales | CaboVerde Conecta", "Descubre oportunidades de empleo y carrera en Cabo Verde."],
    stores: ["Tiendas y productos | CaboVerde Conecta", "Explora tiendas y productos de negocios en Cabo Verde."]
  }
};
const normalize = (value) => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function categoryKey(category) {
  const value = normalize(category);
  if (/imov|imob|casa|apart|terreno|hosped|aloj|quarto/.test(value)) return "properties";
  if (/viatur|veicul|carro|moto|automov|transporte/.test(value)) return "vehicles";
  if (/produto|loja|comerc|equipamento/.test(value)) return "products";
  if (/oportun|emprego|vaga|trabalho/.test(value)) return "opportunities";
  if (/servic|profissional|empresa|construc|eletric|canaliz|limpeza|mecan/.test(value)) return "services";
  return "home";
}
export function getSeoMetadata(language = "pt", tab = "home", category = "", subcategory = "") {
  const locale = COPY[language] ? language : "pt";
  const section = tab === "professional" ? "professional" : tab === "careers" || tab === "employers" ? "careers" : tab === "stores" ? "stores" : tab === "home" ? categoryKey(category) : "home";
  const [baseTitle, baseDescription] = COPY[locale][section];
  const detail = String(subcategory || category || "").trim();
  const title = detail && tab === "home" && section !== "home" ? `${detail} em Cabo Verde | CaboVerde Conecta` : baseTitle;
  const description = detail && tab === "home" && section !== "home" ? `${baseDescription} Categoria: ${detail}.` : baseDescription;
  return { title, description, ogDescription: description, locale: ({pt:"pt_CV",en:"en_GB",fr:"fr_FR",es:"es_ES"})[locale] };
}

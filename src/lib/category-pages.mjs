export const CATEGORY_PAGES = [
  {
    slug: "alojamentos",
    path: "/alojamentos",
    title: "Alojamentos em Cabo Verde | CaboVerde Conecta",
    description: "Encontre hotéis, pensões, residenciais, casas de férias e alojamentos locais em todas as ilhas de Cabo Verde. Consulte referências e contacte diretamente os responsáveis.",
    heading: "Alojamentos em Cabo Verde",
    intro: "Explore alojamentos nas ilhas de Cabo Verde. Pesquise referências, consulte a localização e contacte diretamente os responsáveis para confirmar disponibilidade e condições.",
    schemaType: "LodgingBusiness",
  },
  {
    slug: "restaurantes",
    path: "/restaurantes",
    title: "Restaurantes em Cabo Verde | CaboVerde Conecta",
    description: "Descubra restaurantes, cafés e espaços de restauração em todas as ilhas de Cabo Verde. Pesquise por localização e contacte diretamente os estabelecimentos.",
    heading: "Restaurantes em Cabo Verde",
    intro: "Descubra restaurantes e espaços de restauração em Cabo Verde. Explore opções por ilha e concelho e confirme diretamente com cada estabelecimento os serviços disponíveis.",
    schemaType: "Restaurant",
  },
  {
    slug: "transportes",
    path: "/transportes",
    title: "Transportes em Cabo Verde | CaboVerde Conecta",
    description: "Encontre táxis, transfers, transporte de passageiros e operadores de transporte em todas as ilhas de Cabo Verde. Contacte diretamente os prestadores.",
    heading: "Transportes em Cabo Verde",
    intro: "Consulte referências de táxis, transfers e serviços de transporte nas ilhas de Cabo Verde. Confirme percursos, horários, preços e disponibilidade diretamente com os prestadores.",
    schemaType: "TransportationService",
  },
  {
    slug: "construcao",
    path: "/construcao",
    title: "Construção em Cabo Verde | CaboVerde Conecta",
    description: "Encontre empresas, empreiteiros, técnicos, materiais e serviços de construção em Cabo Verde. Explore referências por especialidade e localização.",
    heading: "Construção em Cabo Verde",
    intro: "Explore empresas, profissionais, fornecedores e serviços ligados à construção em Cabo Verde. Consulte as referências e confirme diretamente especialidades, condições e disponibilidade.",
    schemaType: "HomeAndConstructionBusiness",
  },
  {
    slug: "imoveis",
    path: "/imoveis",
    title: "Imóveis em Cabo Verde | CaboVerde Conecta",
    description: "Explore moradias, apartamentos, terrenos, edifícios e oportunidades imobiliárias em todas as ilhas de Cabo Verde. Contacte diretamente os anunciantes.",
    heading: "Imóveis em Cabo Verde",
    intro: "Pesquise referências imobiliárias em Cabo Verde, incluindo moradias, apartamentos, terrenos e edifícios. Confirme sempre a documentação, as condições e a disponibilidade diretamente com o anunciante.",
    schemaType: "RealEstateListing",
  },
];

export function getCategoryPage(slug) {
  return CATEGORY_PAGES.find((page) => page.slug === String(slug ?? "").trim().toLowerCase()) ?? null;
}

const CATEGORY_KIND_BY_SLUG = {
  alojamentos: "accommodation",
  restaurantes: "restaurant",
  transportes: "transport",
  construcao: "construction",
  imoveis: "property",
};

export function getCategoryKindFromPath(pathname) {
  const normalizedPath = String(pathname ?? "").replace(/\\/+$/, "") || "/";
  const page = CATEGORY_PAGES.find((item) => item.path === normalizedPath);
  return page ? CATEGORY_KIND_BY_SLUG[page.slug] ?? null : null;
}

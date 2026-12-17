export type FurnitureDirectoryRecord = {
  id: string;
  name: string;
  category: string;
  island: string;
  islands?: string[];
  municipality: string;
  location: string;
  phone?: string;
  email?: string;
  website?: string;
  source: string;
  sourceLabel: string;
  description: string;
};

const yellowPagesManufacturers = "https://www.paginasamarelas.cv/business-category/mobiliario-fabricantes";
const yellowPagesDecor = "https://www.paginasamarelas.cv/search-results/decoracao-artigos";
const furnitureStoresDirectory = "https://cabo-verde.cv/listing-category/furniture-stores/";
const researchDate = "Consulta em 17/12/2026";

export const furnitureDirectory: FurnitureDirectoryRecord[] = [
  {
    id: "FUR-001", name: "Farran CV Store", category: "Mobiliário e artigos para o lar",
    island: "Santiago", municipality: "Praia", location: "Achada São Filipe, Praia",
    email: "farranhussein88@gmail.com", source: yellowPagesManufacturers,
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Referência pública de fornecedor na categoria de fabricantes de mobiliário. A ficha consultada indica presença em Achada São Filipe.",
  },
  {
    id: "FUR-002", name: "Acácia Madeiras — Indústria de Carpintaria e Mobiliário, S.A.",
    category: "Carpintaria, marcenaria e fabrico de mobiliário",
    island: "Santiago", municipality: "Praia", location: "Achada Grande Trás, Praia",
    phone: "+238 336 21 45", source: yellowPagesManufacturers,
    sourceLabel: "Páginas Amarelas e ficha empresarial pública · " + researchDate,
    description: "Empresa referenciada publicamente na área de carpintaria e mobiliário. O contacto telefónico deve ser confirmado antes de utilização.",
  },
  {
    id: "FUR-003", name: "Arcângelo — Mobiliário e Decoração, Lda",
    category: "Mobiliário e decoração",
    island: "Sal", municipality: "Sal", location: "Santa Maria, Sal",
    email: "arcangelo@cvtelecom.cv", source: yellowPagesManufacturers,
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Referência pública de empresa de mobiliário e decoração em Santa Maria. O endereço de email consta da ficha consultada.",
  },
  {
    id: "FUR-004", name: "Decormóvel — Mobiliário e Decoração, Sociedade Unipessoal, Lda",
    category: "Loja de móveis e decoração",
    island: "Santiago", municipality: "Praia", location: "Palmarejo, Praia",
    source: yellowPagesManufacturers,
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Empresa listada nas categorias de mobiliário e decoração, com localização indicada no Palmarejo.",
  },
  {
    id: "FUR-005", name: "Fetuli, Lda",
    category: "Carpintaria e marcenaria",
    island: "Santiago", municipality: "Praia", location: "Achada São Filipe, Praia",
    phone: "+238 919 61 34", source: yellowPagesManufacturers,
    sourceLabel: "Páginas Amarelas e ficha empresarial pública · " + researchDate,
    description: "Negócio identificado publicamente como carpintaria e marcenaria. Confirmar diretamente os serviços e o contacto antes de encomendar.",
  },
  {
    id: "FUR-006", name: "Neferkara",
    category: "Loja de móveis",
    island: "Santiago", municipality: "Praia", location: "Achada São Filipe, Praia",
    source: furnitureStoresDirectory,
    sourceLabel: "Diretório Cabo-Verde.CV · " + researchDate,
    description: "Loja incluída na categoria pública de lojas de mobiliário. A oferta, os contactos e a atividade atual ainda carecem de confirmação.",
  },
  {
    id: "FUR-007", name: "Movicasa — Comercialização de Móveis e Materiais de Construção, Sociedade Unipessoal, Lda",
    category: "Loja de móveis e materiais para casa",
    island: "Santiago", municipality: "Praia", location: "Achada São Filipe, Praia",
    source: furnitureStoresDirectory,
    sourceLabel: "Diretório Cabo-Verde.CV · " + researchDate,
    description: "Referência pública de loja de mobiliário e materiais de construção em Achada São Filipe.",
  },
  {
    id: "FUR-008", name: "Mobiliários Holanda",
    category: "Loja de móveis",
    island: "Santiago", municipality: "São Miguel", location: "Calheta, São Miguel",
    source: furnitureStoresDirectory,
    sourceLabel: "Diretório Cabo-Verde.CV · " + researchDate,
    description: "Loja de mobiliário referenciada em Calheta, concelho de São Miguel.",
  },
  {
    id: "FUR-009", name: "Sun Mei Gin",
    category: "Loja de móveis",
    island: "Santiago", municipality: "Praia", location: "Achada Grande Frente, Praia",
    source: furnitureStoresDirectory,
    sourceLabel: "Diretório Cabo-Verde.CV · " + researchDate,
    description: "Referência pública na categoria de lojas de mobiliário, localizada em Achada Grande Frente.",
  },
  {
    id: "FUR-010", name: "Oficina Cláudio Freitas — Móveis Cláudio",
    category: "Fabrico de mobiliário de madeira",
    island: "São Vicente", municipality: "São Vicente", location: "Mindelo, Avenida 5 de Julho",
    phone: "+238 232 38 67", email: "oficinaclaudiofreitas@gmail.com",
    source: "https://www.camara.cv/associados/vitrina-de-associados/moveis-claudio/",
    sourceLabel: "Câmara de Comércio de Barlavento · " + researchDate,
    description: "A Vitrina de Associados identifica a oficina como fabricante de mobiliário de madeira e apresenta a situação do associado como ativa na consulta. A informação deve ser reconfirmada periodicamente.",
  },
  {
    id: "FUR-011", name: "Oficina de Carpintaria e Marcenaria Victor Pio, Lda",
    category: "Carpintaria, marcenaria e fabrico de mobiliário",
    island: "São Vicente", municipality: "São Vicente", location: "Ribeira Bota, Mindelo",
    phone: "+238 232 84 95",
    source: "https://www.camara.cv/associados/vitrina-de-associados/oficina-de-carpintaria-e-marcenaria-victor-pio-lda/",
    sourceLabel: "Câmara de Comércio de Barlavento · " + researchDate,
    description: "Ficha empresarial da Câmara de Comércio indica atividade de fabricação de mobiliário de madeira e sede em Ribeira Bota, Mindelo.",
  },
  {
    id: "FUR-012", name: "CAM'S Decor",
    category: "Móveis e objetos de decoração",
    island: "São Vicente", municipality: "São Vicente", location: "Rua Cidade Invicta, zona do Mercado da Ribeirinha, Mindelo",
    phone: "+238 591 22 45 / +238 599 93 95", email: "ccamsdecor@gmail.com",
    source: "https://fic.cv/wp-content/uploads/2024/11/FIC-2024-Catalogo-da-Feira.pdf#page=25",
    sourceLabel: "Catálogo oficial FIC 2024 · referência histórica consultada em 17/12/2026",
    description: "Expositor identificado no catálogo FIC 2024 com móveis e objetos de decoração. Contactos e atividade atual precisam de confirmação.",
  },
  {
    id: "FUR-013", name: "OMP — Indústria e Serviços, Lda",
    category: "Carpintaria, marcenaria e design de interiores",
    island: "São Vicente", municipality: "São Vicente", location: "Mindelo, São Vicente",
    website: "https://omp.cv/industria-servicos/servicos/",
    source: "https://omp.cv/industria-servicos/servicos/",
    sourceLabel: "Website da empresa · " + researchDate,
    description: "A empresa apresenta serviços de carpintaria, marcenaria e design de interiores, incluindo cozinhas, sofás, roupeiros, camas, mesas e estantes.",
  },
  {
    id: "FUR-014", name: "Silvia Antunes Sociedade Unipessoal, Lda",
    category: "Mobiliário de escritório e equipamento",
    island: "Santiago", islands: ["Santiago", "São Vicente", "Sal", "Boa Vista"], municipality: "Várias localidades", location: "Lojas indicadas em Praia, Mindelo, Espargos e Sal Rei",
    website: "https://cv.asb-ie.com/about/",
    source: "https://cv.asb-ie.com/about/",
    sourceLabel: "Website da empresa · " + researchDate,
    description: "A empresa declara comercializar mobiliário de escritório, produtos de hotelaria, eletrodomésticos e informática, com lojas indicadas em Santiago, São Vicente, Sal e Boa Vista.",
  },
  {
    id: "FUR-015", name: "Salamatane — Estofos e Decoração, Sociedade Unipessoal, Lda",
    category: "Estofos e decoração",
    island: "Santiago", municipality: "Praia", location: "Fazenda, Praia",
    source: yellowPagesDecor,
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Referência pública na categoria de estofos e decoração. Serviços específicos e contactos ainda não confirmados.",
  },
  {
    id: "FUR-016", name: "Costa & Goudiaby — Móveis e Decoração",
    category: "Móveis de cozinha e decoração",
    island: "Sal", municipality: "Sal", location: "Espargos, Sal",
    source: yellowPagesDecor,
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Referência pública associada a móveis para cozinha e decoração em Espargos.",
  },
  {
    id: "FUR-017", name: "Edvisn — Caixilharias, Mobiliários e Decoração de Interiores, Lda",
    category: "Mobiliário e decoração de interiores",
    island: "Sal", municipality: "Sal", location: "Zona Industrial 8/24, Espargos",
    email: "edvisn@cvtelecom.cv", source: yellowPagesDecor,
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Empresa referenciada na categoria de caixilharias, mobiliário e decoração de interiores.",
  },
];

export const furnitureDirectoryResearchNotes = {
  consultedAt: "2026-12-17",
  scope: "Primeiro levantamento público de lojas, fabricantes, carpintarias, decoração e mobiliário de escritório.",
  limitation: "As referências não representam confirmação de atividade atual, parceria ou validação comercial. Contactos e moradas devem ser reconfirmados antes de campanhas de contacto.",
};

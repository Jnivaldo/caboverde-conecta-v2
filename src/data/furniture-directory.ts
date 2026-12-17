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
    id: "FUR-018", name: "Carpilux — Serviços de Carpintaria, Lda",
    category: "Carpintaria e marcenaria",
    island: "São Vicente", municipality: "São Vicente", location: "Zona Industrial, Mindelo",
    phone: "+238 232 96 77", source: "https://www.paginasamarelas.cv/business-category/carpintarias-e-marcenarias/business-details/501254-carpilux-servicos-de-carpintaria-lda",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Oficina de carpintaria identificada na Zona Industrial do Mindelo. A ficha pública apresenta o contacto telefónico; confirmar disponibilidade e serviços.",
  },
  {
    id: "FUR-019", name: "Oficina Éva, Lda",
    category: "Carpintaria e marcenaria",
    island: "São Vicente", municipality: "São Vicente", location: "Avenida Manuel Matos, Zona Industrial, Mindelo",
    phone: "+238 232 13 53", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Oficina referenciada no diretório público de carpintarias e marcenarias do Mindelo.",
  },
  {
    id: "FUR-020", name: "Oficina Bom Sucesso — Carpintaria e Marcenaria",
    category: "Carpintaria e marcenaria",
    island: "São Vicente", municipality: "São Vicente", location: "Ribeirinha, Areia Branca, Mindelo",
    phone: "+238 231 82 62", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Oficina identificada no diretório público de carpintarias e marcenarias em São Vicente.",
  },
  {
    id: "FUR-021", name: "Habimóvel — Cabo Verde, Lda",
    category: "Mobiliário e carpintaria",
    island: "São Vicente", municipality: "São Vicente", location: "Mercado Municipal, Mindelo",
    phone: "+238 232 13 15", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Empresa referenciada no diretório público na área de mobiliário e carpintaria.",
  },
  {
    id: "FUR-022", name: "Carpintaria Cunha, Lda",
    category: "Carpintaria e marcenaria",
    island: "Sal", municipality: "Sal", location: "Lomba Branca, Espargos",
    phone: "+238 241 42 01", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Carpintaria referenciada em Espargos, com uma segunda referência de localização em Sal Rei no diretório consultado. Confirmar a cobertura atual.",
  },
  {
    id: "FUR-023", name: "Madel, Lda",
    category: "Carpintaria e marcenaria",
    island: "Sal", municipality: "Sal", location: "Preguiça, Espargos",
    phone: "+238 241 28 40 / +238 241 35 73", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Empresa referenciada no diretório público de carpintarias e marcenarias em Espargos.",
  },
  {
    id: "FUR-024", name: "Mix-Carpintaria",
    category: "Carpintaria e marcenaria",
    island: "Santiago", municipality: "Praia", location: "Achada São Filipe, Praia",
    phone: "+238 264 00 45", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Oficina de carpintaria referenciada em Achada São Filipe, Praia.",
  },
  {
    id: "FUR-025", name: "Rujacor — Sociedade de Carpintaria e Marcenaria",
    category: "Carpintaria e marcenaria",
    island: "Santiago", municipality: "Praia", location: "Tira-Chapéu, Praia",
    phone: "+238 262 72 40", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Empresa de carpintaria e marcenaria referenciada em Tira-Chapéu, Praia.",
  },
  {
    id: "FUR-026", name: "Oajo — Oficina António José Oliveira, Sociedade Unipessoal, Lda",
    category: "Carpintaria e marcenaria",
    island: "São Vicente", municipality: "São Vicente", location: "Zona Industrial, Mindelo",
    phone: "+238 232 61 44", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Oficina identificada no diretório público de carpintarias e marcenarias em Mindelo.",
  },
  {
    id: "FUR-027", name: "Soares & Soares — Carpintaria e Marcenaria, Lda",
    category: "Carpintaria e marcenaria",
    island: "São Vicente", municipality: "São Vicente", location: "Travessa 7, Monte Sossego, Mindelo",
    phone: "+238 231 90 89", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Empresa de carpintaria e marcenaria referenciada em Monte Sossego, Mindelo.",
  },
  {
    id: "FUR-028", name: "Oficina Carpintaria e Drogaria Ramos",
    category: "Carpintaria e marcenaria",
    island: "Maio", municipality: "Maio", location: "Rua Amílcar Cabral, Cidade do Porto Inglês",
    phone: "+238 255 16 17", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Oficina referenciada no diretório público de carpintarias e marcenarias na ilha do Maio.",
  },
  {
    id: "FUR-029", name: "Sena, Luís Barbosa",
    category: "Carpintaria e marcenaria",
    island: "Fogo", municipality: "São Filipe", location: "Santa Filomena, São Filipe",
    phone: "+238 281 14 95", source: "https://www.paginasamarelas.cv/search-results/carpintarias%20e%20marcenarias",
    sourceLabel: "Páginas Amarelas · " + researchDate,
    description: "Profissional referenciado no diretório público na categoria de carpintarias e marcenarias em São Filipe.",
  },
  {
    id: "FUR-030", name: "3L Costura Criativa",
    category: "Têxteis para o lar e decoração",
    island: "Santiago", municipality: "Praia", location: "Cidadela, junto à Escola Portuguesa, Praia",
    phone: "+238 992 13 13", source: "https://www.paginasamarelas.cv/business-category/mobiliario-fabricantes",
    sourceLabel: "Ficha empresarial pública · " + researchDate,
    description: "Ateliê de têxteis para o lar com artigos por medida para cama, mesa e banho. Incluída como fornecedor complementar de decoração têxtil.",
  },
  {
    id: "FUR-031", name: "Oficina Jairson Mota — Benk",
    category: "Carpintaria e marcenaria",
    island: "São Vicente", municipality: "São Vicente", location: "Campo de Fonte Francês, Mindelo",
    phone: "+238 983 04 63", source: "https://www.google.com/maps/search/?api=1&query=Oficina+Jairson+Mota+Benk+Mindelo+Cabo+Verde",
    sourceLabel: "Ficha comercial pública em mapas · " + researchDate,
    description: "Pequena oficina de carpintaria referenciada em Campo de Fonte Francês, Mindelo. Serviços e atividade atual devem ser confirmados diretamente.",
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
  scope: "Segundo levantamento público: lojas, fabricantes, carpintarias, marcenarias, decoração e têxteis para o lar em várias ilhas.",
  limitation: "As referências não representam confirmação de atividade atual, parceria ou validação comercial. Contactos e moradas devem ser reconfirmados antes de campanhas de contacto.",
};

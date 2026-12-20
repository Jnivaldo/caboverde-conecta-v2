import type { ConstructionDirectoryRecord } from "./construction-directory-data";

const officialSources = {
  cmcv: "https://cmcvlda.cv/",
  itom: "https://www.itom.cv/",
  gesso: "https://www.paginasamarelas.cv/business-category/projectos-e-estudos-servicos",
  cimertex: "https://www.cimertex.pt/",
};

export const constructionSectorCompanies: ConstructionDirectoryRecord[] = [
  {
    id: "cmcv-estruturas-metalicas",
    name: "Construções Metálicas de Cabo Verde (CMCV)",
    island: "Santiago",
    municipality: "Praia",
    category: "Estruturas metálicas e engenharia",
    description: "Fabrico, fornecimento e montagem de estruturas metálicas; serralharia em ferro, aço inox e alumínio; tratamento de superfícies. O portefólio institucional apresenta trabalhos em Santiago, São Vicente, Sal, Santo Antão e Boa Vista.",
    website: officialSources.cmcv,
    source: officialSources.cmcv,
    sourceLabel: "Website oficial da empresa",
    verification: "Serviços e portefólio publicados no website oficial. Contactar a empresa para confirmar endereço de atendimento, contactos comerciais e disponibilidade."
  },
  {
    id: "itom-distribuidora",
    name: "ITOM Distribuidora, Lda.",
    island: "Santiago",
    municipality: "Praia",
    category: "Distribuição de materiais e equipamentos",
    description: "Distribuidora com lojas e contactos publicados em Santiago, São Vicente, Sal e Santo Antão. Atua em materiais de construção, materiais elétricos e artigos auto.",
    phone: "+238 261 80 98",
    email: "vendas.praia@itom.cv",
    website: officialSources.itom,
    source: officialSources.itom,
    sourceLabel: "Website oficial · lojas e contactos",
    verification: "Rede de lojas e contactos publicados no website oficial. Confirmar stock, marcas, entrega e condições comerciais."
  },
  {
    id: "gesso-perfil",
    name: "Gesso & Perfil — Construções e Comércio, Lda.",
    island: "Santiago",
    municipality: "Praia",
    category: "Construção a seco e acabamentos",
    description: "Especialista em sistemas de construção a seco, gesso cartonado, divisórias, tetos falsos e acabamentos.",
    phone: "+238 263 10 75",
    email: "comercial@gessoperfil.com",
    source: officialSources.gesso,
    sourceLabel: "Diretório empresarial público",
    verification: "Atividade e contactos encontrados em diretório empresarial. Confirmar diretamente serviços atuais, marcas representadas e disponibilidade."
  },
  {
    id: "cimertex-equipamentos",
    name: "Cimertex — Sucursal Cabo Verde",
    island: "Santiago",
    municipality: "Praia",
    category: "Máquinas e equipamentos pesados",
    description: "Comercialização e assistência de máquinas e equipamentos industriais e de construção.",
    phone: "+238 262 01 02",
    source: "https://www.paginasamarelas.cv/business-category/construo-e-obras-publicas-materiais-e-equipamentos",
    sourceLabel: "Diretório empresarial público",
    verification: "Presença e contacto identificados em diretório empresarial. Confirmar marcas, assistência, peças e disponibilidade diretamente."
  }
];

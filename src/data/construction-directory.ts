export type ConstructionDirectoryRecord = {
  id: string;
  name: string;
  category: string;
  island: string;
  municipality: string;
  location: string;
  phone: string;
  email?: string;
  website?: string;
  source: string;
  status: string;
  description: string;
};

const igotciSource = "https://igotci-backend.gov.cv/uploads/1_Rel_Empres_Alvara_Valido_Fev2026_5bc4d0b927.pdf";
const igotciStatus = "Registo oficial IGOTCI consultado em fevereiro de 2026 · validade indicada até 31/01/2027 · confirmar diretamente antes de contratar";

const licensedCompanies = [
  ["CON-001","Empreit.Figueiredo, S.A.R.L.","Praia","Santiago","263 38 64","1","Classe 9"],
  ["CON-002","GRINER CVC - Construções, S.A.","Praia","Santiago","263 38 79","3","Classe 9"],
  ["CON-003","CONSTUR, Lda","Sal","Sal","241 80 91","4","Classe 7"],
  ["CON-004","Semedo & Brito, Lda","Praia","Santiago","263 41 00","9","Classe 3"],
  ["CON-005","SÓ-CONSTRÓI, Lda","Praia","Santiago","262 76 33","11","Classe 4"],
  ["CON-006","CFS - Construções Figueiredo e Soares, S.A.","Boa Vista","Boa Vista","251 11 81","21","Classe 5"],
  ["CON-007","JP Construções, Sociedade Unipessoal, Lda","Sal","Sal","242 18 44","26","Classe 3"],
  ["CON-008","SGL - Sociedade de Construções, S.A.","Praia","Santiago","262 63 83","32","Classe 9"],
  ["CON-009","MCV - Marpe Cabo Verde Construções, S.A.","Praia","Santiago","262 73 43","43","Classe 4"],
  ["CON-010","SCI - Spencer Construções e Imobiliária, Lda","Ribeira Grande","Por confirmar","221 23 23","72","Classe 7"],
  ["CON-011","CAD - Engenharia e Construções","Sal","Sal","993 35 61","80","Classe 4"],
  ["CON-012","ARMANDO CUNHA, S.A.","São Vicente","São Vicente","232 96 77","81","Classe 8"],
  ["CON-013","Construções OÁSIS, Lda","Boa Vista","Boa Vista","251 10 80","88","Classe 4"],
  ["CON-014","QUALITÉCNICA, Lda","Praia","Santiago","991 89 10","201","Classe 2"],
  ["CON-015","SINA Construções - Sociedade de Investimentos","São Vicente","São Vicente","230 05 50","180","Classe 5"],
  ["CON-016","Construções Metálicas de Cabo Verde, Lda","São Vicente","São Vicente","232 44 00","232","Classe 3"],
  ["CON-017","A3 - Engenharia e Construções, Lda","Ribeira Grande","Por confirmar","992 77 98","299","Classe 3"],
  ["CON-018","APEX CONSTRUCTION, S.A.","Praia","Santiago","983 97 88","307","Classe 7"],
  ["CON-019","SERRALHARIA VIDAL CV, Sociedade Unipessoal","Praia","Santiago","261 21 77","312","Classe 3"],
  ["CON-020","HIDROPÓRTICO - Estruturas e Construção, Sociedade Unipessoal, Lda","Santa Catarina","Santiago","911 44 14","356","Classe 3"],
  ["CON-021","AFR - Construção Civil, Sociedade Unipessoal, Lda","São Filipe","Fogo","993 27 78","357","Classe 3"],
  ["CON-022","GAMA Engenharia e Construção, Sociedade Unipessoal, Lda","São Miguel","Santiago","989 20 20","368","Classe 4"],
  ["CON-023","HBC - Hidráulica, Betão e Construções, S.A.","Praia","Santiago","991 27 68","402","Classe 3"],
  ["CON-024","Mota Construções, Lda","Porto Novo","Santo Antão","971 42 44","511","Classe 4"],
  ["CON-025","Gesso & Perfil CV - Construções e Comércio, Lda","Praia","Santiago","973 60 77","496","Classe 2"],
  ["CON-026","JINCONSTRUÇÕES, Sociedade Unipessoal, Lda","São Vicente","São Vicente","992 18 21","594","Classe 4"],
  ["CON-027","TECNAE Construções, Lda","Porto Novo","Santo Antão","982 08 77","662","Classe 1"],
  ["CON-028","F&N ENGENHARIA, LDA","Sal","Sal","984 23 95","665","Classe 1"],
  ["CON-029","ENG-FOGO, LDA","São Filipe","Fogo","998 09 21","681","Classe 1"],
  ["CON-030","Construções Electel, S.A.","Boa Vista","Boa Vista","985 43 42","456","Classe 1"],
  ["CON-031","NETCHA Teotónio Construções, Lda","São Vicente","São Vicente","999 73 45","686","Classe 1"],
  ["CON-032","AIE - Arquitetura e Construção, Lda","Praia","Santiago","980 55 91","685","Classe 1"],
  ["CON-033","Solar Impact CV - Soluções em Engenharia de Cabo Verde","Praia","Santiago","591 57 03","683","Classe 2"],
  ["CON-034","Vidral CV - Vidros, Alumínios e Plásticos","Praia","Santiago","999 80 46","684","Classe 1"],
  ["CON-035","Capsony - Construção, Comércio Geral e Pesca, Lda","Santa Catarina","Santiago","593 13 66","697","Classe 1"],
  ["CON-036","SM CONSTRÓI, Sociedade Unipessoal, Lda","Praia","Santiago","951 56 27","698","Classe 3"],
  ["CON-037","Mulatinho - Construção, Comércio e Transporte","Santa Catarina","Santiago","528 24 56","682","Classe 1"],
  ["CON-038","Elevo Engenharia Cabo Verde, Sociedade Unipessoal, S.A.","Praia","Santiago","594 36 85","691","Classe 5"],
  ["CON-039","Idélcio Neves Construções - Sociedade Unipessoal, Lda","São Vicente","São Vicente","970 54 43","692","Classe 1"],
  ["CON-040","Construcan Construções, Sociedade Unipessoal, Lda","São Vicente","São Vicente","593 13 66","696","Classe 3"],
  ["CON-041","Batente Construções Imobiliária - Sociedade Unipessoal, Lda","Praia","Santiago","933 74 03","689","Classe 3"],
  ["CON-042","André Construções e Serviços, Sociedade Unipessoal, Lda","Praia","Santiago","986 44 44","690","Classe 1"],
  ["CON-043","PLANALTO, Sociedade Unipessoal, Lda","Santa Catarina","Santiago","930 33 06","688","Classe 1"],
  ["CON-044","C & S Engenharia, Lda","Praia","Santiago","995 99 19","614","Classe 3"],
  ["CON-045","FG Construção, Projetos e Fiscalização, Sociedade Unipessoal, Lda","Praia","Santiago","997 88 11","617","Classe 2"],
  ["CON-046","MM Engenharia e Construções, Sociedade Unipessoal, Lda","Praia","Santiago","972 35 61","638","Classe 3"],
  ["CON-047","Ideia Projectos, Lda","Boa Vista","Boa Vista","983 28 97","546","Classe 1"],
  ["CON-048","C-TE - Engenharia e Construção, Lda","Praia","Santiago","920 66 61","548","Classe 3"],
  ["CON-049","SOLID ENGENHARIA, LDA","Praia","Santiago","262 01 68","556","Classe 4"],
  ["CON-050","SBM Construções, Lda","Praia","Santiago","911 05 48","564","Classe 4"],
  ["CON-051","EVOL - Engenharia, Lda","Praia","Santiago","924 20 21","568","Classe 2"],
  ["CON-052","Centeio Engenharia, Lda","Praia","Santiago","911 81 11","574","Classe 3"],
  ["CON-053","ERGO - Engenharia, Construção e Gestão de Projectos, Lda","Praia","Santiago","991 91 72","576","Classe 3"],
  ["CON-054","VESTÍGIOS & LUGARES - Cabo Verde, Sociedade Unipessoal, Lda","Praia","Santiago","588 64 59","579","Classe 3"],
] as const;

const officialRecords: ConstructionDirectoryRecord[] = licensedCompanies.map(([id,name,municipality,island,phone,registerNumber,licenseClass]) => ({
  id, name, category: "Empresa de construção / titular de alvará", island, municipality,
  location: municipality, phone: "+238 " + phone, source: igotciSource,
  status: igotciStatus,
  description: "N.º de registo " + registerNumber + " · " + licenseClass + " · validade indicada até 31/01/2027.",
}));

const officialRecordsWithContacts = officialRecords.map((item) => {
  if (item.id === "CON-016") return { ...item, email: "orcamentos@cmcvlda.cv", website: "https://www.cmcvlda.cv/", source: "https://www.cmcvlda.cv/" };
  if (item.id === "CON-019") return { ...item, email: "orcamentos@svidal.cv", website: "https://www.svidal.cv/", source: "https://www.svidal.cv/" };
  return item;
});

export const constructionDirectory: ConstructionDirectoryRecord[] = [
  ...officialRecordsWithContacts,
  {
    id: "SUP-MJ-PRAIA", name: "MJ - Materiais de Construção (Loja Praia)", category: "Fornecedor de materiais de construção",
    island: "Santiago", municipality: "Praia", location: "Tira Chapéu, CP 415",
    phone: "+238 263 35 52", website: "https://mj.cv/contactos/", source: "https://mj.cv/contactos/",
    status: "Contacto publicado pela empresa · confirmar disponibilidade de stock",
    description: "Materiais de construção; a empresa indica entregas inter-ilhas através dos Correios de Cabo Verde.",
  },
  {
    id: "SUP-MJ-MINDELO", name: "MJ - Materiais de Construção (Sede Mindelo)", category: "Fornecedor de materiais de construção",
    island: "São Vicente", municipality: "São Vicente", location: "Avenida Manuel Matos n.º 13, Mindelo",
    phone: "+238 231 90 21", website: "https://mj.cv/contactos/", source: "https://mj.cv/contactos/",
    status: "Contacto publicado pela empresa · confirmar disponibilidade de stock",
    description: "Sede e loja de materiais de construção da MJ em Mindelo.",
  },
  {
    id: "SUP-MJ-RIBEIRA-GRANDE", name: "MJ - Loja Nova Aliança", category: "Fornecedor de materiais de construção",
    island: "Santo Antão", municipality: "Ribeira Grande", location: "Serrado, Ribeira Grande",
    phone: "+238 352 52 84", website: "https://mj.cv/contactos/", source: "https://mj.cv/contactos/",
    status: "Contacto publicado pela empresa · confirmar disponibilidade de stock",
    description: "Loja de materiais de construção indicada pela MJ em Santo Antão.",
  },
].map((item) => ({
  ...item,
  email: item.email || "",
}));

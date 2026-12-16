import { nationalDirectoryMaster, type NationalDirectoryKind } from "./national-directory-master";

export type NationalDirectoryResearchLead = {
  leadId: string;
  name: string;
  kind: NationalDirectoryKind;
  category: string;
  island: string;
  municipality: string;
  phone: string;
  email: string;
  website: "";
  sourceUrl: "";
  sourceNote: string;
  verificationStatus: "unverified";
  suggestedPublicVisibility: false;
};

type LeadSeed = [name: string, island: string, category: string, phone?: string, email?: string];

const construction: LeadSeed[] = [
  ["Armando Cunha","São Vicente","Construção e empreitadas","+238 231 96 77"],
  ["Empreitel Figueiredo","São Vicente","Construção e empreitadas","+238 232 61 75","franciscofigueiredo@empreitel.cv"],
  ["Daltre","São Vicente","Construção e empreitadas","+238 980 09 72"],
  ["JINCONSTRUÇÕES","São Vicente","Construção e empreitadas","+238 992 18 21"],
  ["SINA","São Vicente","Construção e empreitadas","+238 230 05 50"],
  ["Anildo","São Vicente","Construção e empreitadas","+238 232 96 80"],
  ["Coutinho","São Vicente","Construção e empreitadas","+238 994 42 12"],
  ["Bengaló","São Vicente","Construção e empreitadas","+238 984 00 62"],
  ["BATI","São Vicente","Construção e empreitadas","+238 232 18 46"],
  ["Pró-obras","São Vicente","Construção e empreitadas","+238 999 74 47"],
  ["JMP","São Vicente","Construção e empreitadas","+238 230 07 25","jmp@jmp.cv"],
  ["GPI","São Vicente","Construção e empreitadas","+238 353 41 42"],
  ["Matec","São Vicente","Construção e empreitadas","+238 232 10 32"],
  ["SEFI","São Vicente","Construção e empreitadas","+238 232 61 19"],
  ["CMCV","São Vicente","Construção e empreitadas","+238 232 44 00","cmcvlda@cvtelecom.cv / orcamentos@cmcvlda.cv"],
  ["Carpilux","São Vicente","Carpintaria e alumínio","+238 999 40 67"],
  ["MJ","São Vicente","Construção e empreitadas","+238 231 90 21"],
  ["STEC","São Vicente","Construção e empreitadas"],
  ["Electrotech","São Vicente","Instalações elétricas"],
  ["ALS","São Vicente","Construção e empreitadas"],
  ["JBC","São Vicente","Construção e empreitadas"],
  ["Prolar","São Vicente","Materiais e serviços de construção"],
  ["Pavicabo","São Vicente","Pavimentação e construção"],
  ["Tunha","São Vicente","Construção e empreitadas"],
  ["Spencer/SCI","Santo Antão","Construção e empreitadas"],
  ["ADEC","Santo Antão","Construção e empreitadas"],
  ["CSA","Santo Antão","Construção e empreitadas"],
  ["MOTA","Santo Antão","Construção e empreitadas"],
  ["Moderna Atelier","Santo Antão","Arquitetura e construção"],
  ["Construções Amador","Santo Antão","Construção e empreitadas"],
  ["Concept","Santo Antão","Construção e empreitadas"],
  ["Sociex","Santo Antão","Construção e empreitadas"],
  ["MJ Nova Aliança","Santo Antão","Construção e empreitadas"],
  ["Construções Flor","Santo Antão","Construção e empreitadas"],
  ["Empresas de carpintaria e alumínio","Santo Antão","Carpintaria e alumínio"],
  ["INGEFEI CABO VERDE","Sal","Construção e empreitadas"],
  ["ACD","Sal","Construção e empreitadas"],
  ["Euro Service","Sal","Construção e empreitadas"],
  ["IMOBCAN","Sal","Construção e empreitadas"],
  ["Ivah","Sal","Construção e empreitadas"],
  ["Carpintaria Cunha","Sal","Carpintaria"],
  ["Serralharia Vidal","Sal","Serralharia"],
  ["SOCID","Sal","Construção e empreitadas"],
  ["Buracona Center","Sal","Materiais e serviços de construção"],
  ["Sedes Grancasa","Sal","Materiais de construção"],
  ["Aquavalor","Sal","Canalização e equipamentos"],
  ["FOFSET7","Sal","Construção e serviços"],
  ["Solarsal","Sal","Energia solar"],
  ["Rui Aguas Reparações","Sal","Reparações e manutenção"],
  ["LimparBem","Sal","Limpeza profissional"],
  ["RESILIMPO","Sal","Limpeza profissional"],
  ["MISTOLIN","Sal","Materiais e produtos de limpeza"],
  ["Imporquimica","Sal","Materiais e produtos químicos"],
  ["Frank — Imobiliária e Transportes","Sal","Imobiliária e transportes"],
  ["Técnicos acreditados Samsung","Sal","Reparação e assistência técnica"],
  ["Euma","Boa Vista","Construção e empreitadas","+238 992 93 33"],
  ["CFS","Boa Vista","Construção e empreitadas","+238 991 22 14"],
  ["Oasis Buildings","Boa Vista","Construção e empreitadas","+238 251 10 80"],
  ["Terragora","Boa Vista","Construção e empreitadas","+238 587 48 82"],
  ["Socol","Boa Vista","Construção e empreitadas","+238 251 16 22"],
  ["SITA","Boa Vista","Construção e empreitadas","+238 251 11 40"],
  ["Navex","Boa Vista","Construção e empreitadas","+238 251 15 99"],
  ["CERPA","Boa Vista","Construção e empreitadas","+238 582 66 85"],
  ["Boa Vista Betões","Boa Vista","Betão e materiais de construção","+238 251 19 32"],
  ["G.M.C.","Boa Vista","Construção e empreitadas","+238 996 75 81"],
  ["CIMPOR","Boa Vista","Cimento e materiais de construção","+238 251 14 70"],
  ["RENOVA","Boa Vista","Construção e empreitadas"],
  ["PIRES & REIS","Boa Vista","Construção e empreitadas"],
  ["ELECTRO 24H","Boa Vista","Instalações elétricas e assistência"],
  ["Serralharia Vidal","Boa Vista","Serralharia"],
];

const tourism: LeadSeed[] = [
  ["Eco Dive School","Sal","Mergulho e atividades náuticas"],
  ["Cabo Verde Diving Aquarium","Sal","Mergulho e atividades náuticas"],
  ["Atlantic Star","Sal","Passeios marítimos e excursões"],
  ["No Limits Adventure Boa Vista","Boa Vista","Aventura e excursões"],
  ["KatlantiK","Boa Vista","Atividades turísticas"],
  ["Boavista Creolo","Boa Vista","Atividades turísticas"],
  ["Diving Center Riamar","Boa Vista","Mergulho e atividades náuticas"],
  ["ScubaCaribe Boa Vista","Boa Vista","Mergulho e atividades náuticas"],
  ["Discover Santiago Island","Santiago","Tours e experiências"],
  ["Santiago Tours–MininuMandadu","Santiago","Tours e experiências"],
  ["KulturaTour","Santiago","Tours culturais"],
  ["Experitourz","Santiago","Tours e experiências"],
  ["MAR & ROCHA TRAVEL","Santiago","Agência e experiências turísticas"],
  ["Nôs Turs","Santiago","Tours e experiências"],
  ["Jose Lopes Tourisme","Santiago","Tours e experiências"],
  ["Barracuda Tours","Santiago","Tours e experiências"],
  ["Strela Tours","Santiago","Tours e experiências"],
  ["Terra Terra Tours","Santiago","Tours e experiências"],
  ["La Barque de Sety","Santiago","Passeios e experiências"],
  ["Orla Kriolo","Santiago","Tours e experiências"],
  ["New Blue","Santiago","Atividades turísticas"],
  ["Somada Tour","Santiago","Tours e experiências","+238 599 67 45 / +238 912 94 37"],
  ["R&S Tours","Santiago","Tours e experiências","+238 981 16 85"],
  ["Praiatur","Santiago","Agência e experiências turísticas","+238 261 57 46 / +238 972 11 04"],
  ["Montour Cap Vert","Santo Antão","Trekking e excursões","+238 921 71 45"],
  ["Cova Trekking","Santo Antão","Trekking e caminhadas","+238 997 49 40"],
  ["On Trip CV","Santo Antão","Tours e experiências","+238 950 15 28"],
  ["Walk Santo Antao","Santo Antão","Trekking e caminhadas","+238 957 44 72"],
  ["Roca's","Santo Antão","Tours e experiências","+238 973 74 00"],
  ["Santo Antao Tours","Santo Antão","Tours e experiências","+238 526 11 68"],
  ["Ekotours","Santo Antão","Ecoturismo e caminhadas","+238 982 24 10"],
  ["Cabo Mundo","São Vicente","Tours e experiências","+238 953 95 02"],
  ["Dilson Cruz","Santo Antão","Guia e experiências turísticas","+238 995 79 76"],
  ["Hélder Bentub","Santo Antão","Guia e experiências turísticas"],
];

const slug = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const phoneKey = (value: string) => value.replace(/\D/g, "");

function classifyLeadKind(category: string): NationalDirectoryKind {
  const value = category.toLocaleLowerCase("pt-PT");
  if (/tour|turíst|trekking|mergulho|náutic|ecoturismo|caminhadas|guia|passeios|aventura|excurs/.test(value)) return "tourism_activity";
  if (/materiais|cimento|betão|produtos|equipamentos|ferragens|fornecedores|distribui/.test(value)) return "supplier";
  if (/imobiliária/.test(value)) return "business";
  if (/reparaç|limpeza|carpintaria|serralharia|instalações|energia solar|assistência|técnicos|canalização|pintura|elétric|arquitetura/.test(value)) return "professional";
  return "construction";
}
export const nationalDirectoryResearchLeads: NationalDirectoryResearchLead[] = [...construction, ...tourism].map((seed, index) => {
  const [name, island, category, phone = "", email = ""] = seed;
  return {
    leadId: `research-2026-12-15:${String(index + 1).padStart(4, "0")}:${slug(name)}`,
    name,
    kind: classifyLeadKind(category),
    category,
    island,
    municipality: "",
    phone,
    email,
    website: "",
    sourceUrl: "",
    sourceNote: "Nome/contacto recuperado de notas de pesquisa anteriores; fonte direta e atividade atual ainda por confirmar.",
    verificationStatus: "unverified",
    suggestedPublicVisibility: false,
  };
});

/** Possible matches only; never merges, removes, or promotes records.
 * Checks every phone embedded in a lead (some notes contain two numbers),
 * normalized names, and close spelling variants. All hits remain manual-review
 * candidates; a shared phone or similar name is not proof of one entity.
 */
const normalizeEntityName = (value: string) =>
  slug(value)
    .replace(/-(lda|sa|s-a|sociedade|unipessoal|limitada|inc|ltd)$/g, "")
    .replace(/^-+|-+$/g, "");

const extractPhoneKeys = (value: string) =>
  [...value.matchAll(/\+?\d[\d\s().-]{6,}\d/g)]
    .map(([phone]) => phone.replace(/\D/g, ""))
    .filter((phone) => phone.length >= 8);

function editDistance(left: string, right: string): number {
  const row = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i += 1) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= right.length; j += 1) {
      const above = row[j];
      row[j] = Math.min(
        row[j] + 1,
        row[j - 1] + 1,
        diagonal + (left[i - 1] === right[j - 1] ? 0 : 1),
      );
      diagonal = above;
    }
  }
  return row[right.length];
}

function similarName(left: string, right: string): boolean {
  const a = normalizeEntityName(left);
  const b = normalizeEntityName(right);
  if (a.length < 5 || b.length < 5) return false;
  const distance = editDistance(a, b);
  return 1 - distance / Math.max(a.length, b.length) >= 0.88;
}

export function findResearchLeadMatches() {
  return nationalDirectoryResearchLeads.flatMap((lead) => {
    const leadName = normalizeEntityName(lead.name);
    const leadPhones = new Set(extractPhoneKeys(lead.phone));
    const matches = nationalDirectoryMaster.flatMap((entry) => {
      const entryName = normalizeEntityName(entry.name);
      const entryPhones = new Set([
        ...extractPhoneKeys(entry.phone),
        ...extractPhoneKeys(entry.whatsapp),
      ]);
      const exactName = Boolean(leadName && leadName === entryName);
      const closeName = !exactName && similarName(lead.name, entry.name);
      const sharedPhones = [...leadPhones].filter((phone) => entryPhones.has(phone));
      if (!exactName && !closeName && sharedPhones.length === 0) return [];

      const locationConflict =
        Boolean(lead.island && entry.island) &&
        slug(lead.island) !== slug(entry.island);
      const matchReasons = [
        exactName ? "nome_exato" : "",
        closeName ? "nome_semelhante_revisao" : "",
        sharedPhones.length ? "telefone_partilhado" : "",
      ].filter(Boolean);

      return [{
        sourceRecordId: entry.sourceRecordId,
        sourceSet: entry.sourceSet,
        name: entry.name,
        island: entry.island,
        municipality: entry.municipality,
        phone: entry.phone,
        matchReasons,
        sharedPhones,
        locationConflict,
      }];
    });
    return matches.length ? [{ lead, matches }] : [];
  });
}

export const nationalDirectoryResearchMatchSummary = (() => {
  const matches = findResearchLeadMatches();
  return {
    leadsWithPossibleMatches: matches.length,
    leadsWithoutMatches: nationalDirectoryResearchLeads.length - matches.length,
    totalPossiblePairs: matches.reduce((total, item) => total + item.matches.length, 0),
    exactNamePairs: matches.reduce(
      (total, item) => total + item.matches.filter((match) => match.matchReasons.includes("nome_exato")).length,
      0,
    ),
    similarNamePairs: matches.reduce(
      (total, item) => total + item.matches.filter((match) => match.matchReasons.includes("nome_semelhante_revisao")).length,
      0,
    ),
    sharedPhonePairs: matches.reduce(
      (total, item) => total + item.matches.filter((match) => match.matchReasons.includes("telefone_partilhado")).length,
      0,
    ),
    locationConflictPairs: matches.reduce(
      (total, item) => total + item.matches.filter((match) => match.locationConflict).length,
      0,
    ),
    automaticMerges: 0,
    recordsPromotedToPublic: 0,
  };
})();

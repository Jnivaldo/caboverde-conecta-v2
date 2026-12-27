export const MUNICIPALITIES_BY_ISLAND = {
  "Santo Antão": ["Paul", "Porto Novo", "Ribeira Grande"],
  "São Vicente": ["São Vicente"],
  "São Nicolau": ["Ribeira Brava", "Tarrafal de São Nicolau"],
  Sal: ["Sal"],
  "Boa Vista": ["Boa Vista"],
  Maio: ["Maio"],
  Santiago: [
    "Praia", "São Domingos", "Santa Catarina", "Santa Cruz", "São Miguel",
    "São Salvador do Mundo", "São Lourenço dos Órgãos",
    "Ribeira Grande de Santiago", "Tarrafal",
  ],
  Fogo: ["São Filipe", "Mosteiros", "Santa Catarina do Fogo"],
  Brava: ["Brava"],
};

export const NATIONAL_ISLANDS = Object.keys(MUNICIPALITIES_BY_ISLAND);
export const NATIONAL_MUNICIPALITY_COUNT = Object.values(MUNICIPALITIES_BY_ISLAND).reduce(
  (total, municipalities) => total + municipalities.length,
  0,
);

export const MUNICIPALITY_ALIASES_BY_ISLAND = {
  "Santo Antão": {
    "Ribeira Grande": ["Ponta do Sol", "Povoação"],
    Paul: ["Pombas", "Cidade das Pombas"],
    "Porto Novo": [],
  },
  "São Vicente": { "São Vicente": ["Mindelo", "Baía das Gatas", "São Pedro"] },
  "São Nicolau": {
    "Ribeira Brava": ["Vila da Ribeira Brava"],
    "Tarrafal de São Nicolau": ["Tarrafal", "Praia Branca"],
  },
  Sal: { Sal: ["Espargos", "Santa Maria"] },
  "Boa Vista": { "Boa Vista": ["Sal Rei", "Rabil"] },
  Maio: { Maio: ["Vila do Maio", "Porto Inglês"] },
  Santiago: {
    Praia: ["Cidade da Praia"],
    "São Domingos": ["Várzea da Igreja"],
    "Santa Catarina": ["Assomada"],
    "Santa Cruz": ["Pedra Badejo"],
    "São Miguel": ["Calheta de São Miguel"],
    "São Salvador do Mundo": ["Achada Igreja", "Picos"],
    "São Lourenço dos Órgãos": ["João Teves"],
    "Ribeira Grande de Santiago": ["Cidade Velha", "Santiago de Cabo Verde"],
    Tarrafal: ["Vila do Tarrafal"],
  },
  Fogo: {
    "São Filipe": [],
    Mosteiros: ["Igreja"],
    "Santa Catarina do Fogo": ["Cova Figueira"],
  },
  Brava: { Brava: ["Nova Sintra"] },
};

const normalizePlace = (value) => String(value ?? "")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .trim()
  .toLocaleLowerCase("pt-PT");

export function municipalityMatches(island, canonicalMunicipality, recordMunicipality) {
  const target = normalizePlace(recordMunicipality);
  if (!target) return false;
  const aliases = MUNICIPALITY_ALIASES_BY_ISLAND[island]?.[canonicalMunicipality] ?? [];
  return [canonicalMunicipality, ...aliases].some((name) => normalizePlace(name) === target);
}

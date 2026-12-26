export const FREGUESIAS_BY_MUNICIPALITY = {
  "Santo Antão": {
    "Ribeira Grande": [
      "Nossa Senhora do Rosário",
      "Nossa Senhora do Livramento",
      "Santo Crucifixo",
      "São Pedro Apóstolo",
    ],
    Paul: ["Santo António das Pombas"],
    "Porto Novo": ["São João Baptista", "Santo André"],
  },
  "São Vicente": {
    "São Vicente": ["Nossa Senhora da Luz"],
  },
  "São Nicolau": {
    "Ribeira Brava": ["Nossa Senhora da Lapa", "Nossa Senhora do Rosário"],
    "Tarrafal de São Nicolau": ["São Francisco de Assis"],
  },
  Sal: {
    Sal: ["Nossa Senhora das Dores"],
  },
  "Boa Vista": {
    "Boa Vista": ["São João Baptista", "Santa Isabel"],
  },
  Maio: {
    Maio: ["Nossa Senhora da Luz"],
  },
  Santiago: {
    Tarrafal: ["Santo Amaro Abade"],
    "Santa Catarina": ["Santa Catarina"],
    "Santa Cruz": ["Santiago Maior"],
    Praia: ["Nossa Senhora da Graça"],
    "São Domingos": ["Nossa Senhora da Luz", "São Nicolau Tolentino"],
    "São Miguel": ["São Miguel do Arcanjo"],
    "São Salvador do Mundo": ["São Salvador do Mundo"],
    "São Lourenço dos Órgãos": ["São Lourenço dos Órgãos"],
    "Ribeira Grande de Santiago": ["Santíssimo Nome de Jesus", "São João Baptista"],
  },
  Fogo: {
    Mosteiros: ["Nossa Senhora da Ajuda"],
    "São Filipe": ["São Lourenço", "Nossa Senhora da Conceição"],
    "Santa Catarina do Fogo": ["Santa Catarina"],
  },
  Brava: {
    Brava: ["São João Baptista", "Nossa Senhora do Monte"],
  },
};

export const NATIONAL_FREGUESIA_COUNT = Object.values(FREGUESIAS_BY_MUNICIPALITY)
  .flatMap((municipalities) => Object.values(municipalities))
  .reduce((total, freguesias) => total + freguesias.length, 0);

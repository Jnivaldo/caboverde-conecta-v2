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

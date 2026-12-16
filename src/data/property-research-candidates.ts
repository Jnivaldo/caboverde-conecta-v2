/**
 * Research-only property candidates from CaboVerdeConecta_Registo_Mestre_Imobiliario_v2.xlsx.
 * These are NOT public listings. Availability, deduplication and permission to republish
 * must be confirmed before any candidate is promoted to the public marketplace.
 * Keep prices, currencies and conflicting source values exactly as researched.
 */
export type PropertyResearchCandidate = {
  id: string; island: string; municipality: string; locality: string; category: string; type: string;
  price: string; alternatePrice: string; area: string; landArea: string; rooms: string; bathrooms: string;
  features: string; description: string; availability: string; verification: string;
  source: string; sourceUrl: string; secondarySource: string; secondaryUrl: string;
  contact: string; photos: string; notes: string;
};

export const propertyResearchCandidates: PropertyResearchCandidate[] = [
  {
    id:"CV-IMO-SANTIAGO-PRAIA-HOD-BETA24",island:"Santiago",municipality:"Praia",locality:"Cidadela",category:"Moradia / Vila",type:"T3",
    price:"387.500 EUR",alternatePrice:"394.748 EUR (anúncio Expo Imóveis)",area:"289,40 m² (ficha oficial); 265 m² (anúncio Expo)",landArea:"200 m²",rooms:"3",bathrooms:"4",
    features:"Garagem 43,22 m²; piscina privada 16,36 m²; área interior 191 m²; exterior 98,40 m²; cozinha exterior/pergola segundo anúncio.",
    description:"Vila T3 na Cidadela, com piscina privada, garagem e espaços exteriores. A ficha oficial e o anúncio secundário apresentam diferenças de preço e área; confirmar os dados atualizados diretamente com o anunciante.",
    availability:"Por confirmar",verification:"Pendente — divergência de preço e área",source:"DuarGema — ficha oficial",sourceUrl:"https://duargema.com/pt-pt/property/duargema-beta-24/",
    secondarySource:"Expo Imóveis (anúncio partilhado pelo utilizador)",secondaryUrl:"",contact:"",photos:"",
    notes:"Unidade individual do empreendimento House of Diaspora / Villas. Associar à ficha-mãe do empreendimento, sem contar o empreendimento como outra moradia."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-HOD-GAMMA14",island:"Santiago",municipality:"Praia",locality:"Cidadela",category:"Moradia / Vila",type:"T3",
    price:"aprox. 381.000 EUR (catálogo oficial consultado)",alternatePrice:"355.465 EUR (anúncio Expo Imóveis)",area:"278,04 m² (ficha oficial); 265 m² (anúncio Expo)",landArea:"200 m²",rooms:"3",bathrooms:"4",
    features:"Garagem 43,22 m²; terraços 79,33 m² e piscina privada 17,85 m² segundo anúncio Expo.",
    description:"Vila T3 na Cidadela, integrada no empreendimento House of Diaspora / Villas, com garagem, terraços e piscina privada. Existem diferenças entre o catálogo oficial e o anúncio secundário; confirmar preço, áreas e disponibilidade.",
    availability:"Por confirmar",verification:"Pendente — divergência de preço e área",source:"DuarGema — ficha oficial",sourceUrl:"https://duargema.com/pt-pt/property/duargema-gamma-14/",
    secondarySource:"Expo Imóveis (anúncio partilhado pelo utilizador)",secondaryUrl:"",contact:"",photos:"",
    notes:"Unidade individual do empreendimento. Confirmar se permanece disponível; não confundir com outras unidades Gamma."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-EXPO-XB14",island:"Santiago",municipality:"Praia",locality:"Palmarejo, Avenida de Santo Antão",category:"Edifício residencial / uso misto",type:"Duplex + apartamento T2",
    price:"30.000.000 CVE (anúncio partilhado pelo utilizador; negociável)",alternatePrice:"",area:"240 m² (página Expo); 130 m² (anúncio partilhado pelo utilizador)",landArea:"",rooms:"Duplex indicado como T4 + apartamento T2; confirmar",bathrooms:"Informação divergente; confirmar",
    features:"Duplex distribuído por rés-do-chão e 1.º andar; apartamento T2 no 2.º andar.",
    description:"Imóvel com duas unidades residenciais em Palmarejo: um duplex e um apartamento T2 no piso superior. A área e a composição dos quartos/instalações sanitárias divergem entre as fontes e devem ser confirmadas antes da publicação.",
    availability:"Por confirmar",verification:"Pendente — divergência de área e composição",source:"Expo Imóveis — página XB14",sourceUrl:"https://expoimoveiscv.com/imoveis_servicos/duplex-e-apartamento-t2-a-venda-em-palmarejo/",
    secondarySource:"Anúncio Expo Imóveis partilhado pelo utilizador",secondaryUrl:"https://maps.app.goo.gl/gBXRjX6DWaqqwKsE9",contact:"",photos:"",
    notes:"Uma única propriedade física com duas unidades; não contar como dois imóveis. O link do mapa é localização partilhada, não fonte do anúncio."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-PLATO-T2-75",island:"Santiago",municipality:"Praia",locality:"Platô",category:"Apartamento",type:"T2",
    price:"13.000.000 CVE",alternatePrice:"",area:"75 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"Duas suítes; sala open-space; cozinha equipada; climatização; ventilação mecânica.",
    description:"Apartamento T2 remodelado no Platô, com duas suítes, sala em espaço aberto e cozinha equipada. A descrição refere ainda climatização e ventilação mecânica.",
    availability:"Por confirmar",verification:"Pendente — confronto com histórico e confirmação de disponibilidade",source:"Homescape Verde",sourceUrl:"https://www.homescapeverde.com/pt/properties/apartamento-t2-424089",
    secondarySource:"",secondaryUrl:"",contact:"Homescape Verde — +238 997 0959; info@ekriola.cv",photos:"",
    notes:"O anúncio apresenta 2 casas de banho nos campos e menciona 2 suítes + lavabo na descrição; confirmar a contagem exata. Fonte consultada esta semana."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-PALMAREJO-T3-120",island:"Santiago",municipality:"Praia",locality:"Palmarejo Centro, próximo da Praça Center",category:"Apartamento",type:"T3",
    price:"13.750.000 CVE",alternatePrice:"",area:"120 m²",landArea:"",rooms:"3",bathrooms:"2",
    features:"Quarto andar; uma suíte; varandas; sala/cozinha open-space; ar condicionado na sala e suíte; estores elétricos; eletrodomésticos incluídos.",
    description:"Apartamento T3 novo no Palmarejo Centro, próximo da Praça Center. Inclui suíte, varandas, cozinha em espaço aberto e equipamentos descritos no anúncio.",
    availability:"Por confirmar",verification:"Pendente — confronto com histórico e confirmação de disponibilidade",source:"Homescape Verde",sourceUrl:"https://www.homescapeverde.com/pt/properties/apartamento-t3-418617",
    secondarySource:"",secondaryUrl:"",contact:"Homescape Verde — +238 997 0959; info@ekriola.cv; contacto indicado no texto: 919 6603 / 980 8935",photos:"",
    notes:"Comparar com qualquer ficha antiga de T3 120 m² em Palmarejo antes de declarar único. Fonte rastreada há cerca de uma semana."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-PALMAREJO-GRANDE-T3-128",island:"Santiago",municipality:"Praia",locality:"Palmarejo Grande",category:"Apartamento",type:"T3",
    price:"13.000.000 CVE",alternatePrice:"",area:"128 m²",landArea:"",rooms:"3",bathrooms:"2",
    features:"Uma suíte com closet; varanda; cozinha open-space equipada; edifício com elevador e segurança.",
    description:"Apartamento T3 no Palmarejo Grande, com três quartos, uma suíte, varanda e cozinha em espaço aberto. O edifício dispõe de elevador e segurança, segundo o anúncio.",
    availability:"Por confirmar",verification:"Pendente — confronto com histórico e confirmação de disponibilidade",source:"Homescape Verde",sourceUrl:"https://www.homescapeverde.com/pt/properties/apartamento-t3-407286",
    secondarySource:"",secondaryUrl:"",contact:"Homescape Verde — +238 997 0959; info@ekriola.cv",photos:"",
    notes:"Uma fotografia indicada na página. Confirmar endereço exato, estado de conservação e disponibilidade."
  },
  {
    id:"CV-IMO-SANTIAGO-TARRAFAL-CHAO-BOM-LOTE9378",island:"Santiago",municipality:"Tarrafal",locality:"Chão Bom — Lém Mendes",category:"Terreno",type:"Lote residencial",
    price:"2.150.000 CVE",alternatePrice:"",area:"135,90 m²",landArea:"",rooms:"",bathrooms:"",
    features:"Lote n.º 9378; planta municipal indica rés-do-chão + 2 pisos; documentação municipal disponível; registo na Conservatória ainda por concluir.",
    description:"Terreno residencial em Chão Bom, Lém Mendes, Tarrafal, com indicação municipal para construção de rés-do-chão mais dois pisos. O registo na Conservatória ainda está por concluir.",
    availability:"Por confirmar",verification:"Possível duplicado de registo anterior — associar fonte e confirmar",source:"Ditudu",sourceUrl:"https://ditudu.cv/anuncios/vende-se-terreno-no-tarrafal",
    secondarySource:"",secondaryUrl:"",contact:"Contacto não visível sem conta Ditudu",photos:"",
    notes:"Anúncio publicado em 05/12/2026. Já constava como candidato no histórico; não contar como novo."
  },
  {
    id:"CV-IMO-SANTIAGO-TARRAFAL-TERR-158",island:"Santiago",municipality:"Tarrafal",locality:"Tarrafal (localidade mais específica não divulgada)",category:"Terreno",type:"Lote para habitação multifamiliar",
    price:"2.500.000 CVE",alternatePrice:"",area:"158 m²",landArea:"",rooms:"",bathrooms:"",
    features:"Anúncio indica uso multifamiliar e possibilidade de rés-do-chão + 2 pisos.",
    description:"Terreno em Tarrafal indicado para construção multifamiliar, com possibilidade de rés-do-chão e dois pisos, conforme descrição do anunciante.",
    availability:"Por confirmar",verification:"Pendente — confronto com histórico e confirmação de disponibilidade",source:"Homescape Verde",sourceUrl:"https://www.homescapeverde.com/pt/properties/terreno-para-moradia-409841",
    secondarySource:"",secondaryUrl:"",contact:"Homescape Verde — +238 997 0959; info@ekriola.cv",photos:"",
    notes:"Confirmar localização exata e documentação."
  },
  {
    id:"CV-IMO-SANTIAGO-TARRAFAL-TERR-1875",island:"Santiago",municipality:"Tarrafal",locality:"Tarrafal (localidade mais específica não divulgada)",category:"Terreno",type:"Lote residencial",
    price:"2.500.000 CVE",alternatePrice:"",area:"187,50 m² (campo da página mostra 188 m²)",landArea:"",rooms:"",bathrooms:"",
    features:"Uso residencial; capacidade indicada para rés-do-chão + 2 pisos; descrição refere duas vistas.",
    description:"Terreno residencial em Tarrafal com duas vistas, indicado para construção até rés-do-chão mais dois pisos.",
    availability:"Por confirmar",verification:"Pendente — confronto com histórico e confirmação de disponibilidade",source:"Homescape Verde",sourceUrl:"https://www.homescapeverde.com/pt/properties/terreno-para-moradia-410229",
    secondarySource:"",secondaryUrl:"",contact:"Homescape Verde — +238 997 0959; info@ekriola.cv",photos:"",
    notes:"O campo da página mostra 188 m², descrição indica 187,50 m². Guardar ambos."
  },
  ...[
    {id:"L04",price:"1.250.000 $00",area:"136 m²"},
    {id:"L05",price:"1.200.000 $00",area:"125 m²"},
    {id:"L06",price:"1.200.000 $00",area:"125 m²"},
    {id:"L07",price:"1.350.000 $00",area:"156,7 m²"},
    {id:"L01",price:"1.100.000 $00",area:"117 m²"},
    {id:"L02",price:"1.300.000 $00",area:"147 m²"},
    {id:"L03",price:"1.400.000 $00",area:"132 m²"},
  ].map((lot) => ({
    id:"CV-IMO-SANTIAGO-SANTACATARINA-ACHADAGALEGO-" + lot.id,island:"Santiago",municipality:"Santa Catarina",locality:"Assomada — Achada Galego",
    category:"Terreno",type:"Lote residencial " + lot.id,price:lot.price,alternatePrice:"",area:lot.area,landArea:"",rooms:"",bathrooms:"",
    features:"Sete lotes anunciados no mesmo conjunto; uso e características individuais adicionais não divulgados.",
    description:"Lote " + lot.id + " em Achada Galego, Assomada. Área e preço conforme a descrição do anúncio; contactar o anunciante para confirmar documentação, infraestruturas e condições de construção.",
    availability:"Por confirmar",verification:"Pendente — preço/moeda e situação atual a confirmar",source:"Homescape Verde",
    sourceUrl:"https://www.homescapeverde.com/pt/properties/terreno-para-moradia-398567",secondarySource:"",secondaryUrl:"",
    contact:"Homescape Verde — +238 997 0959; info@ekriola.cv",photos:"",
    notes:"A página apresenta preço sob consulta no cabeçalho, mas discrimina valores em '$00' na descrição. Preservar '$00' sem conversão automática. Provável correspondência com o conjunto histórico de 7 lotes Achada Galego (Imobisol 000260); não contar automaticamente como novos."
  })),
  {
    id:"CV-IMO-SANTIAGO-TARRAFALBAYIV-T1-4819",island:"Santiago",municipality:"Tarrafal",locality:"Ponta de Atum — Tarrafal Bay IV",category:"Apartamento",type:"T1 — frações E/F/I/J",
    price:"81.500 EUR",alternatePrice:"",area:"48,19 m²",landArea:"",rooms:"1",bathrooms:"1",
    features:"Pré-venda em projeto; cozinha equipada; pré-instalação de ar condicionado; elevador; controlo de acessos; porteiro; contadores individuais.",
    description:"Apartamentos T1 em pré-venda no empreendimento Tarrafal Bay IV, em Ponta de Atum, próximos da Baía do Tarrafal, supermercado e farmácia. A página identifica quatro frações de 48,19 m² ao preço indicado.",
    availability:"Por confirmar",verification:"Pendente — confronto com histórico e confirmação de disponibilidade",source:"Homescape Verde",sourceUrl:"https://www.homescapeverde.com/pt/properties/apartamento-t1-em-projeto-ponta-de-atum-tarrafal-j1u90",
    secondarySource:"",secondaryUrl:"",contact:"Homescape Verde — +238 997 0959; info@ekriola.cv",photos:"",
    notes:"O mesmo anúncio discrimina outras frações T1: 63,77 m² por 81.500 EUR e 53 m² por 83.000 EUR. Esta ficha agrupa quatro frações idênticas E/F/I/J; confirmar disponibilidade individual. Possível atualização/duplicado do histórico."
  },
  {
    id:"CV-IMO-SANTIAGO-TARRAFALBAYIV-LOJA-A-21417",island:"Santiago",municipality:"Tarrafal",locality:"Ponta de Atum — Tarrafal Bay IV",category:"Comercial",type:"Loja R/C + cave — Fração A",
    price:"180.000 EUR",alternatePrice:"",area:"214,17 m²",landArea:"",rooms:"",bathrooms:"1",
    features:"Terraço traseiro aproximado de 46 m²; área de arrumos na cave; montras com vidro anti-intrusão; contadores individuais.",
    description:"Espaço comercial em pré-venda no rés-do-chão e cave do Tarrafal Bay IV, fração A, com terraço traseiro e área de arrumos.",
    availability:"Por confirmar",verification:"Pendente — confronto com histórico e confirmação de disponibilidade",source:"Homescape Verde",sourceUrl:"https://www.homescapeverde.com/pt/properties/loja-comercial-com-terraco-e-arrumos-ponta-de-atum-tarrafal-n3ly0",
    secondarySource:"",secondaryUrl:"",contact:"Homescape Verde — +238 997 0959; info@ekriola.cv",photos:"",
    notes:"Preço anunciado por fração. Empreendimento comercial Tarrafal Bay IV já constava do histórico; associar fonte em vez de contar automaticamente como novo."
  },
  {
    id:"CV-IMO-SANTIAGO-TARRAFALBAYIV-LOJA-B-22599",island:"Santiago",municipality:"Tarrafal",locality:"Ponta de Atum — Tarrafal Bay IV",category:"Comercial",type:"Loja R/C + cave — Fração B",
    price:"180.000 EUR",alternatePrice:"",area:"225,99 m²",landArea:"",rooms:"",bathrooms:"1",
    features:"Terraço traseiro aproximado de 46 m²; área de arrumos na cave; montras com vidro anti-intrusão; contadores individuais.",
    description:"Espaço comercial em pré-venda no rés-do-chão e cave do Tarrafal Bay IV, fração B, com terraço traseiro e área de arrumos.",
    availability:"Por confirmar",verification:"Pendente — confronto com histórico e confirmação de disponibilidade",source:"Homescape Verde",sourceUrl:"https://www.homescapeverde.com/pt/properties/loja-comercial-com-terraco-e-arrumos-ponta-de-atum-tarrafal-n3ly0",
    secondarySource:"",secondaryUrl:"",contact:"Homescape Verde — +238 997 0959; info@ekriola.cv",photos:"",
    notes:"Preço anunciado por fração. Empreendimento comercial Tarrafal Bay IV já constava do histórico; associar fonte em vez de contar automaticamente como novo."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-PALHAC-VILAACACIAII-T3",island:"Santiago",municipality:"Praia",locality:"Palha C — Vila Acácia II",category:"Apartamento",type:"T3",
    price:"7.700.000 CVE",alternatePrice:"",area:"Não divulgado",landArea:"",rooms:"3",bathrooms:"2",
    features:"Usado; não mobilado; sala ampla; cozinha; área de serviço; documentação/escritura indicada como existente; quatro fotografias.",
    description:"Apartamento T3 usado na Vila Acácia II, Palha C, com sala ampla, cozinha e área de serviço. O anúncio indica duas casas de banho e documentação existente.",
    availability:"Por confirmar",verification:"Possível duplicado de registo anterior — associar fonte e confirmar",source:"Ditudu",sourceUrl:"https://ditudu.cv/anuncios/apartamento-t3-vila-acacia-ii-palha-c",
    secondarySource:"",secondaryUrl:"",contact:"Contacto não visível sem conta Ditudu",photos:"",
    notes:"Ficha antiga já mencionava T3 Vila Acácia II, Palha C, 7.700.000 CVE; área original aparece como 0. Não contar como novo."
  },

  // Boa Vista — 14 unidades/candidatos recuperados da pesquisa de 15/12/2026.
  // Registos de investigação, não anúncios públicos. Sete já tinham sido incluídos
  // provisoriamente numa base anterior de 180; não somar aos 299 até reconciliação.
  ...[
    {id:"BV-BLUE-LUXURY-T2-108",name:"Blue Luxury Tower",locality:"Sal Rei",category:"Apartamento",type:"T2",area:"108 m²",price:"",notes:"Unidade T2 identificada na pesquisa de 15/12/2026. Comparar com as referências AL034V (T2, 96,12 m²) e outras unidades Blue Luxury; não presumir que são a mesma fração."},
    {id:"BV-NOS-KASA-BB-190",name:"Nos Kasa B&B",locality:"Povoação Velha",category:"Imóvel / unidade de alojamento",type:"Unidade — tipologia por confirmar",area:"190 m²",price:"",notes:"Registo recuperado da pesquisa; confirmar se a oferta corresponde a imóvel para venda/arrendamento de longo prazo ou apenas alojamento turístico. Manter fora da categoria Alojamentos até clarificar a finalidade."},
    {id:"BV-CA-JINNY-T2-99",name:"Ca' Jinny",locality:"João Questão",category:"Apartamento",type:"T2",area:"99 m²",price:"",notes:"Candidato identificado na pesquisa de 15/12/2026. Comparar com AL031V (T2, 99 m², João Questão) antes de contar: possível correspondência, não fundir sem confirmação."},
    {id:"BV-BLUE-LUXURY-T1-70",name:"Blue Luxury Tower",locality:"Sal Rei",category:"Apartamento",type:"T1",area:"70 m²",price:"99.400 EUR",notes:"Referência CDG035V recuperada posteriormente: T1, 70 m², €99.400. Candidato correspondente à mesma tipologia/área; manter uma única ficha após confronto."},
    {id:"BV-TAMBRA-T3-195",name:"Tambra",locality:"Sal Rei",category:"Apartamento",type:"T3",area:"195 m²",price:"",notes:"Unidade identificada na pesquisa de 15/12/2026; preço, referência individual e URL não recuperados no histórico disponível."},
    {id:"BV-B1-PENTHOUSE-T2-183",name:"B1 Residences",locality:"João Questão",category:"Apartamento",type:"Penthouse T2",area:"183 m²",price:"",notes:"Unidade penthouse individual. Comparar com referências B1 AL13V/AL15V e restantes unidades, sem assumir equivalência: as áreas recuperadas para essas referências são diferentes."},
    {id:"BV-ROSA-DEI-VENTI-T2-71",name:"Rosa Dei Venti",locality:"Sal Rei",category:"Apartamento",type:"T2",area:"71 m²",price:"",notes:"Candidato identificado na pesquisa de 15/12/2026; preço, referência individual e URL não recuperados."},
    {id:"BV-ROTXINHA-T1-77",name:"Rotxinha",locality:"Sal Rei",category:"Apartamento",type:"T1",area:"77 m²",price:"",notes:"Candidato identificado na pesquisa de 15/12/2026; preço, referência individual e URL não recuperados."},
    {id:"BV-B1-T1-73",name:"B1 Residences",locality:"João Questão",category:"Apartamento",type:"T1",area:"73 m²",price:"",notes:"Unidade B1 individual. Distinguir da unidade T1 de 77 m²; confirmar áreas exatas com as referências AL06V (72,35 m²) e AL08V (76,70 m²)."},
    {id:"BV-B1-T1-77",name:"B1 Residences",locality:"João Questão",category:"Apartamento",type:"T1",area:"77 m²",price:"",notes:"Unidade B1 individual, distinta da T1 de 73 m² segundo a pesquisa. Comparar com AL08V (76,70 m²), sem fusão automática."},
    {id:"BV-WHITE-HOTEL-T1-40",name:"White Hotel",locality:"Sal Rei",category:"Apartamento / unidade",type:"T1",area:"40 m²",price:"",notes:"Candidato identificado na pesquisa de 15/12/2026; confirmar natureza do imóvel e se é uma unidade individual para venda."},
    {id:"BV-SUMA-SPORT-T1-90",name:"Suma Sport",locality:"Sal Rei",category:"Apartamento",type:"T1",area:"90 m²",price:"",notes:"Candidato identificado na pesquisa de 15/12/2026; preço, referência individual e URL não recuperados."},
    {id:"BV-B1-T2-104",name:"B1 Residences",locality:"João Questão",category:"Apartamento",type:"T2",area:"104 m²",price:"",notes:"Unidade B1 individual. Comparar com as referências B1 AL12V/AL14V/AL16V; áreas e características não coincidem claramente no resumo recuperado."},
    {id:"BV-BLUE-LUXURY-T2-90",name:"Blue Luxury Tower",locality:"Sal Rei",category:"Apartamento",type:"T2",area:"90 m²",price:"",notes:"Segunda unidade T2 identificada no empreendimento; manter distinta da unidade T2 de 108 m² enquanto as áreas indicarem frações diferentes."},
  ].map((item) => ({
    id:"CV-IMO-BOAVISTA-" + item.id,island:"Boa Vista",municipality:"Boa Vista",locality:item.locality,
    category:item.category,type:item.type,price:item.price,alternatePrice:"",area:item.area,landArea:"",
    rooms:"",bathrooms:"",features:"",description:item.name + " — " + item.type + " identificado em pesquisa imobiliária na Boa Vista.",
    availability:"Por confirmar",verification:"Pesquisa recuperada — deduplicação com a base histórica de 299 pendente",
    source:"Boavista2000 — pesquisa de 15/12/2026",sourceUrl:"",
    secondarySource:"imoveis.CV (agregador; usar apenas como referência cruzada)",secondaryUrl:"",
    contact:"",photos:"",
    notes:item.notes + " URL individual, contacto e preço não recuperados no resumo histórico; confirmar na fonte original antes de qualquer publicação."
  })),
];


/**
 * Referências adicionais recuperadas na segunda passagem da pesquisa da Boa Vista.
 * São pistas de comparação, não contagens de imóveis adicionais por si só.
 */
export const boaVistaAuditReferences = [
  {code:"AL034V",project:"Blue Luxury Tower",locality:"Sal Rei",type:"T2",area:"96,12 m²",price:"134.600 EUR"},
  {code:"CDG035V",project:"Blue Luxury Tower",locality:"Sal Rei",type:"T1",area:"70 m²",price:"99.400 EUR"},
  {code:"AL031V",project:"",locality:"João Questão",type:"T2",area:"99 m² + terraço 24 m²",price:""},
  {code:"AL04V",project:"",locality:"Sal Rei",type:"T2",area:"85 m²",price:""},
  {code:"AL041V",project:"",locality:"Estoril",type:"T2",area:"85 m² + terraço 18 m²",price:""},
  {code:"AL066V",project:"Praia de Cabral",locality:"Boa Vista",type:"T2",area:"86 m²",price:"165.000 EUR"},
  {code:"AL042V",project:"Praia de Cabral",locality:"Boa Vista",type:"T3",area:"140 m²",price:"265.000 EUR"},
  {code:"AL06V",project:"B1 Residences",locality:"João Questão",type:"T1",area:"72,35 m²",price:""},
  {code:"AL08V",project:"B1 Residences",locality:"João Questão",type:"T1",area:"76,70 m²",price:""},
  {code:"AL10V",project:"B1 Residences",locality:"João Questão",type:"T1",area:"69,28 m²",price:""},
  {code:"AL11V",project:"B1 Residences",locality:"João Questão",type:"T1",area:"69,28 m²",price:""},
  {code:"AL12V",project:"B1 Residences",locality:"João Questão",type:"T1",area:"61,40 m²",price:""},
  {code:"AL13V",project:"B1 Residences",locality:"João Questão",type:"Penthouse T2",area:"174 m²",price:""},
  {code:"AL15V",project:"B1 Residences",locality:"João Questão",type:"Penthouse T2",area:"204,32 m²",price:""},
  {code:"AL14V",project:"B1 Residences",locality:"João Questão",type:"T2",area:"166,58 m² + terraço 69,6 m²",price:""},
  {code:"AL16V",project:"B1 Residences",locality:"João Questão",type:"T2",area:"166,62 m² + terraço 68,11 m²",price:""},
  {code:"AL003V",project:"",locality:"Boa Vista",type:"",area:"",price:""},
  {code:"AL09V",project:"",locality:"Boa Vista",type:"",area:"",price:""},
  {code:"CDG036V",project:"",locality:"Boa Vista",type:"",area:"",price:""},
  {code:"AL037V",project:"",locality:"Boa Vista",type:"",area:"",price:""},
  {code:"AL70V",project:"",locality:"Boa Vista",type:"",area:"",price:""},
  {code:"AL05V",project:"",locality:"Boa Vista",type:"",area:"",price:""},
  {code:"AL022V",project:"",locality:"Boa Vista",type:"",area:"",price:""},
  {code:"AL35V",project:"",locality:"Boa Vista",type:"",area:"",price:""},
  {code:"AL073V",project:"",locality:"Boa Vista",type:"",area:"",price:""},
  {code:"AL016PV",project:"",locality:"Boa Vista",type:"",area:"",price:""}
] as const;

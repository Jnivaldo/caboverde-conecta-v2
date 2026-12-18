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
  {id:"CV-IMO-FGO-SFILIPE-MORADIA-F001-2026",island:"Fogo",municipality:"São Filipe",locality:"São Filipe",category:"Moradia",type:"Moradia — tipologia por confirmar",price:"Sob consulta",alternatePrice:"",area:"9.292 m² (área indicada na pesquisa; confirmar se é área do terreno)",landArea:"",rooms:"",bathrooms:"",features:"",description:"Moradia — tipologia por confirmar — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Island Homes",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"+238 970 00 08",photos:"",notes:"Referência F001/2026. A natureza exata da área (terreno ou área total) e tipologia carecem de confirmação."},
  {id:"CV-IMO-FGO-SFILIPE-EDIFICIO-NSCONCEICAO",island:"Fogo",municipality:"São Filipe",locality:"Nossa Senhora da Conceição",category:"Edifício",type:"Prédio urbano",price:"Sob consulta",alternatePrice:"",area:"163 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Prédio urbano — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Casa Sapo",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência CasaSAPO_EDI_750. URL individual não foi preservado no histórico recuperado; validar localização e disponibilidade."},
  {id:"CV-IMO-FGO-SLOURENCO-CASAPENA-SLAG7-2025",island:"Fogo",municipality:"São Lourenço",locality:"Casa Pena",category:"Terreno",type:"Terreno",price:"Sob consulta",alternatePrice:"",area:"140 m² (ficha); 1.400.000 m² (resumo divergente — não utilizar sem confirmação)",landArea:"",rooms:"",bathrooms:"",features:"",description:"Terreno — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Casa Sapo",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência SL AG 7/2025. Divergência grave de área; confirmar documento original. Não contar como novo até deduplicação."},
  {id:"CV-IMO-FGO-XAGUATE-SLAG8-2025",island:"Fogo",municipality:"São Filipe",locality:"Xaguate",category:"Terreno",type:"Terreno / projeto em quatro fases",price:"Sob consulta",alternatePrice:"",area:"30.695,97 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Terreno / projeto em quatro fases — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Casa Sapo",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência SL AG 8/2025. Projeto com lotes de 135 m² e 148,5 m². Pode integrar venda conjunta de parcelas; confirmar divisão e disponibilidade."},
  {id:"CV-IMO-FGO-FRAGOSO-SLAG9-2025",island:"Fogo",municipality:"São Filipe",locality:"Fragoso",category:"Terreno",type:"Terreno",price:"Sob consulta",alternatePrice:"",area:"60.000 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Terreno — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Casa Sapo",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência SL AG 9/2025; cerca de 600 m do centro segundo pesquisa. Pode pertencer ao conjunto de quatro parcelas; confirmar venda individual ou conjunta."},
  {id:"CV-IMO-BOAVISTA-LESGEMMES-BRONZE-PJ10P1008",island:"Boa Vista",municipality:"Boa Vista",locality:"João Questão — Sal Rei",category:"Moradia",type:"Villa Bronze T2",price:"298.000 EUR",alternatePrice:"",area:"125 m²",landArea:"",rooms:"2",bathrooms:"3",features:"",description:"Villa Bronze T2 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"NH21 Investment Real Estate Boavista",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência PJ10-P1008. Unidade distinta no empreendimento Les Gemmes. Confirmar preço/disponibilidade atual."},
  {id:"CV-IMO-BOAVISTA-LESGEMMES-SILVER-PJ10P1011",island:"Boa Vista",municipality:"Boa Vista",locality:"João Questão — Sal Rei",category:"Moradia",type:"Villa Silver T2",price:"320.000 EUR",alternatePrice:"",area:"141 m²",landArea:"",rooms:"2",bathrooms:"3",features:"Terraço 55 m²",description:"Villa Silver T2 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"NH21 Investment Real Estate Boavista",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência PJ10-P1011. Unidade individual distinta de Bronze/Golden/Diamond."},
  {id:"CV-IMO-BOAVISTA-LESGEMMES-GOLDEN-PJ10P1012",island:"Boa Vista",municipality:"Boa Vista",locality:"João Questão — Sal Rei",category:"Moradia",type:"Villa Golden T3",price:"370.000 EUR",alternatePrice:"",area:"168 m²",landArea:"",rooms:"3",bathrooms:"4",features:"Varanda 27 m²; terraço aproximado 66 m²",description:"Villa Golden T3 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"NH21 Investment Real Estate Boavista",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência PJ10-P1012. Unidade individual distinta."},
  {id:"CV-IMO-BOAVISTA-LESGEMMES-DIAMOND-PJ10P1013",island:"Boa Vista",municipality:"Boa Vista",locality:"João Questão — Sal Rei",category:"Moradia",type:"Villa Diamond T3",price:"398.000 EUR",alternatePrice:"",area:"184 m²",landArea:"",rooms:"3",bathrooms:"4",features:"",description:"Villa Diamond T3 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"NH21 Investment Real Estate Boavista",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência PJ10-P1013. Unidade individual distinta."},
  {id:"CV-IMO-BOAVISTA-SALREI-LOTE-L663",island:"Boa Vista",municipality:"Boa Vista",locality:"Sal Rei",category:"Terreno",type:"Lote L663",price:"100.000 EUR",alternatePrice:"",area:"265 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Lote L663 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Ocean Property",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Candidato de pesquisa. Confirmar anúncio original, limites e disponibilidade."},
  {id:"CV-IMO-BOAVISTA-SALREI-LOTE-L661",island:"Boa Vista",municipality:"Boa Vista",locality:"Sal Rei",category:"Terreno",type:"Lote L661",price:"110.000 EUR",alternatePrice:"",area:"297 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Lote L661 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Ocean Property",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Candidato de pesquisa. Confirmar anúncio original, limites e disponibilidade."},
  {id:"CV-IMO-BOAVISTA-SALREI-LOTE-L664",island:"Boa Vista",municipality:"Boa Vista",locality:"Sal Rei",category:"Terreno",type:"Lote L664",price:"120.000 EUR",alternatePrice:"",area:"314 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Lote L664 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Ocean Property",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Candidato de pesquisa. Confirmar anúncio original, limites e disponibilidade."},
  {id:"CV-IMO-BOAVISTA-RABIL-VILLA-P021",island:"Boa Vista",municipality:"Boa Vista",locality:"Rabil — Praia de Chaves",category:"Moradia",type:"Villa P021 T2",price:"",alternatePrice:"",area:"130 m²",landArea:"1.000 m²",rooms:"2",bathrooms:"",features:"",description:"Villa P021 T2 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Ocean Property",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Preço não recuperado. Confirmar se área de 1.000 m² é terreno e verificar disponibilidade."},
  {id:"CV-IMO-SAL-SANTAMARIA-LEME-BEDJE-T2",island:"Sal",municipality:"Sal",locality:"Lomba Branca — Santa Maria",category:"Apartamento",type:"T2",price:"317.250 EUR",alternatePrice:"",area:"77,5 m²",landArea:"",rooms:"2",bathrooms:"",features:"",description:"T2 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Empreendimento Leme Bedje. Possível comparação com ficha antiga T2 de 77,64 m²; não fundir sem verificar referência e características."},
  {id:"CV-IMO-SAL-SANTAMARIA-MARCOPOLO-STUDIO",island:"Sal",municipality:"Sal",locality:"Praia António Sousa — Santa Maria",category:"Apartamento",type:"Estúdio / T0",price:"98.500 EUR",alternatePrice:"",area:"30,85 m² + varanda 7,86 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Estúdio / T0 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Condomínio Marco Polo. Candidato histórico; URL individual não preservado."},
  {id:"CV-IMO-SAL-SANTAMARIA-CASAGIOGIO-T2",island:"Sal",municipality:"Sal",locality:"Santa Maria",category:"Apartamento",type:"T2",price:"165.000 EUR",alternatePrice:"",area:"98 m²",landArea:"",rooms:"2",bathrooms:"",features:"",description:"T2 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Designação Casa Giogio conforme pesquisa; confirmar grafia comercial e disponibilidade."},
  {id:"CV-IMO-SAL-SANTAMARIA-IMOFLEX-IM-SAL-001",island:"Sal",municipality:"Sal",locality:"Santa Maria",category:"Apartamento",type:"T2 com vista mar",price:"aprox. 20.619.555 CVE",alternatePrice:"",area:"80 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"T2 com vista mar — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Imoflex",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência IM-SAL-001. Pendente de comparação com anúncio T2 de 77,64 m²; possível duplicado ou atualização."},
  {id:"CV-IMO-SAL-MURDEIRA-IMOFLEX-IM-SAL-002",island:"Sal",municipality:"Sal",locality:"Murdeira",category:"Moradia",type:"T3",price:"aprox. 34.733.475 CVE",alternatePrice:"",area:"170 m²",landArea:"",rooms:"3",bathrooms:"",features:"",description:"T3 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Imoflex",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência IM-SAL-002. Pendente de comparação com base histórica."},
  {id:"CV-IMO-SAL-SANTAMARIA-BRANCOBAY-T0",island:"Sal",municipality:"Sal",locality:"Santa Maria",category:"Apartamento",type:"T0",price:"",alternatePrice:"",area:"35 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"T0 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Agentiz",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Empreendimento Branco Bay; conclusão indicada para novembro de 2027. Preço e URL individual não preservados no resumo."},
  {id:"CV-IMO-SV-MINDELO-CHA-ALECRIM-T2-A",island:"São Vicente",municipality:"São Vicente",locality:"Chã de Alecrim — Mindelo",category:"Apartamento",type:"T2",price:"aprox. 113.364 EUR",alternatePrice:"",area:"92 m²",landArea:"",rooms:"2",bathrooms:"",features:"",description:"T2 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Unidade em construção, conclusão indicada para maio de 2028. Existe outro T2 de 92 m² anunciado por cerca de €122.433; confirmar se são duas unidades ou preços divergentes do mesmo anúncio."},
  {id:"CV-IMO-SV-MINDELO-CHA-ALECRIM-T2-B",island:"São Vicente",municipality:"São Vicente",locality:"Chã de Alecrim — Mindelo",category:"Apartamento",type:"T2",price:"aprox. 122.433 EUR",alternatePrice:"",area:"92 m²",landArea:"",rooms:"2",bathrooms:"",features:"",description:"T2 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Possível segunda unidade ou divergência de preço da ficha T2 de 92 m²; não contar como distinta até confirmação."},
  {id:"CV-IMO-SV-LAZARETO-TG01SV",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto",category:"Apartamento",type:"T0",price:"66.000 EUR",alternatePrice:"",area:"35 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"T0 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Terra Cabo Verde",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência TG01SV. Vista mar/montanhas, cozinha equipada e terraço privado segundo pesquisa. URL individual não preservado; comparar com referências antigas Terra."},
  {id:"CV-IMO-SV-LAZARETO-TG02SV",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto",category:"Apartamento",type:"T0",price:"65.000 EUR",alternatePrice:"",area:"35 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"T0 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Terra Cabo Verde",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência TG02SV. Comparar com inventário antigo Terra antes de contar."},
  {id:"CV-IMO-SV-LAZARETO-TG03SV",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto",category:"Apartamento",type:"T2",price:"128.000 EUR",alternatePrice:"",area:"70 m²",landArea:"",rooms:"2",bathrooms:"",features:"",description:"T2 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Terra Cabo Verde",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência TG03SV. Vista mar/montanhas, cozinha equipada e terraço privado segundo pesquisa. Comparar com IM-SV-002 (T2, 70 m²) e anúncios Terra anteriores; possível duplicação."},
  {id:"CV-IMO-SV-LAZARETO-TG04SV",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto",category:"Apartamento",type:"T0",price:"65.000 EUR",alternatePrice:"",area:"35 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"T0 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Terra Cabo Verde",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência TG04SV. Comparar com inventário antigo Terra antes de contar."},
  {id:"CV-IMO-SV-LAZARETO-IMOFLEX-IM-SV-002",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto",category:"Apartamento",type:"T2 mobilado com garagem",price:"aprox. 11.577.825 CVE",alternatePrice:"",area:"70 m²",landArea:"",rooms:"2",bathrooms:"",features:"",description:"T2 mobilado com garagem — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Imoflex",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência IM-SV-002. Pode corresponder à unidade TG03SV (mesma tipologia e área); tratar como possível duplicado até cruzar fotos, bloco e referência."},
  {id:"CV-IMO-SV-LAZARETO-EDIFICIO-9-APTS",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto",category:"Edifício residencial",type:"Edifício com nove apartamentos",price:"200.000 EUR",alternatePrice:"",area:"442,50 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Edifício com nove apartamentos — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Terra Cabo Verde — pesquisa histórica",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Descrição: seis T2 no primeiro piso, dois T2 e um T1 no segundo; estacionamento para 10 carros. Possível duplicado de casa/edifício de nove quartos já visto. Não dividir em nove fichas sem prova de comercialização separada."},
  {id:"CV-IMO-SV-MINDELO-CENTRO-HISTORICO-T2",island:"São Vicente",municipality:"São Vicente",locality:"Centro Histórico — Mindelo",category:"Apartamento",type:"T2",price:"aprox. 130.000 EUR",alternatePrice:"",area:"89,65 m²",landArea:"",rooms:"2",bathrooms:"",features:"",description:"T2 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Candidato histórico; confirmar fonte, disponibilidade e se já existe no inventário de 299."},
  {id:"CV-IMO-SV-LAZARETO-IMOFLEX-IM-SV-001",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto",category:"Apartamento",type:"Apartamento — tipologia por confirmar",price:"",alternatePrice:"",area:"",landArea:"",rooms:"",bathrooms:"",features:"",description:"Apartamento — tipologia por confirmar — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Imoflex",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Referência IM-SV-001. A pesquisa anterior identificou uma carteira Imoflex com duas referências em São Vicente; tipologia/preço desta ficha não foram recuperados com segurança. Manter apenas como pista, não como contagem."},
  {id:"CV-IMO-SANTOANTAO-CHAIGREJA-T3",island:"Santo Antão",municipality:"Ribeira Grande",locality:"Chã de Igreja",category:"Moradia",type:"T3",price:"150.000 EUR",alternatePrice:"",area:"134 m²",landArea:"",rooms:"3",bathrooms:"",features:"",description:"T3 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Candidato identificado em pesquisa anterior; confirmar freguesia, disponibilidade e URL."},
  {id:"CV-IMO-SANTOANTAO-PORTONOVO-TERRENO",island:"Santo Antão",municipality:"Porto Novo",locality:"Porto Novo",category:"Terreno",type:"Lote",price:"2.425.830 CVE",alternatePrice:"",area:"228 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Lote — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Candidato histórico; confirmar documentação e disponibilidade."},
  {id:"CV-IMO-MAIO-MORRO-TERRENO-150",island:"Maio",municipality:"Maio",locality:"Morro",category:"Terreno",type:"Lote",price:"",alternatePrice:"",area:"150 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Lote — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Localização indicada a cerca de 50 m do mar. Preço e URL não preservados."},
  {id:"CV-IMO-MAIO-MORRO-VIVENDA-T3",island:"Maio",municipality:"Maio",locality:"Morro",category:"Moradia",type:"Vivenda T3",price:"",alternatePrice:"",area:"149 m²",landArea:"",rooms:"3",bathrooms:"",features:"",description:"Vivenda T3 — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Construção indicada como 2014; foram referidas reparações necessárias. Preço e disponibilidade não recuperados."},
  {id:"CV-IMO-SNICOLAU-RIBEIRABRAVA-TERRENO-815",island:"São Nicolau",municipality:"Ribeira Brava",locality:"Ribeira Brava",category:"Terreno",type:"Lote",price:"Sob consulta",alternatePrice:"",area:"815 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Lote — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Candidato histórico; confirmar documentação, localização e disponibilidade."},
  {id:"CV-IMO-BOAVISTA-CALHETA-VIVENDA-4PISOS",island:"Boa Vista",municipality:"Boa Vista",locality:"Calheta",category:"Moradia",type:"Vivenda de quatro pisos",price:"30.000.000 CVE",alternatePrice:"",area:"500 m²",landArea:"",rooms:"8",bathrooms:"",features:"",description:"Vivenda de quatro pisos — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Candidato de pesquisa; confirmar se 500 m² é área construída e disponibilidade."},
  {id:"CV-IMO-BOAVISTA-CALHETA-TERRENO-261",island:"Boa Vista",municipality:"Boa Vista",locality:"Calheta",category:"Terreno",type:"Lote habitacional",price:"5.500.000 CVE",alternatePrice:"",area:"261 m²",landArea:"",rooms:"",bathrooms:"",features:"",description:"Lote habitacional — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Pesquisa imobiliária — fonte original a recuperar",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Candidato de pesquisa; confirmar documentação e disponibilidade."},
  {id:"CV-IMO-BOAVISTA-SALREI-LOTES-CONJUNTO-4",island:"Boa Vista",municipality:"Boa Vista",locality:"Sal Rei",category:"Terreno",type:"Conjunto de quatro lotes — fichas individuais por recuperar",price:"85.000 EUR cada; 325.000 EUR conjunto",alternatePrice:"",area:"aprox. 419,77 m² cada",landArea:"",rooms:"",bathrooms:"",features:"",description:"Conjunto de quatro lotes — fichas individuais por recuperar — candidato de pesquisa imobiliária; não publicar antes de validação.",availability:"Por confirmar",verification:"Pesquisa histórica recuperada — deduplicação com a base provisória de 299 pendente",source:"Ocean Property",sourceUrl:"",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Quatro parcelas a cerca de 419,77 m² cada. Criar fichas individuais apenas após recuperar IDs/limites; não contar o conjunto e cada lote simultaneamente."},


  {id:"CV-IMO-SAL-DJADSAL-ID163",island:"Sal",municipality:"Sal",locality:"Dajsdal / Moradias Djad’Sal — Ponta Preta, Santa Maria",category:"Apartamento",type:"T3",price:"235.000 EUR",alternatePrice:"",area:"122 m² área coberta + jardim privativo de 69 m²",landArea:"69 m² (jardim privativo; confirmar definição no registo)",rooms:"3",bathrooms:"2",features:"Varanda, jardim privado, piscina, segurança 24/7, estacionamento em frente; condomínio indicado 1.600 EUR/ano em 2026.",description:"Apartamento T3 individual na ala norte de Dajsdal Moradias, primeira unidade de oeste para este. Não publicar antes de validação documental e de disponibilidade.",availability:"Por confirmar",verification:"Oportunidade identificada; comparação com histórico 299 pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/detalhe-propriedade/ilha-do-sal-sal/922220",secondarySource:"Properstar",secondaryUrl:"https://www.properstar.pt/anuncio/122670561",contact:"",photos:"",notes:"A página detalhada informa 122 m² cobertos e jardim 69 m²; o resumo mostra 69 m². Ligar ao projeto MUDDA.0046.86 sem fundir com o T2 de 101,98 m²."},
  {id:"CV-IMO-SAL-ALTRIPLEX-ID158",island:"Sal",municipality:"Sal",locality:"Altriplex — Vila Verde / Ponta Preta, Santa Maria",category:"Apartamento",type:"T2 mobilado",price:"149.000 EUR",alternatePrice:"152.000 EUR (versões de listagem)",area:"109,43 m²",landArea:"",rooms:"2",bathrooms:"2",features:"1.º andar; sala com varanda; suite com terraço; segundo quarto com terraço; mobiliário incluído.",description:"Apartamento T2 mobilado no empreendimento Altriplex, Ponta Preta. Não publicar antes de confirmar preço e disponibilidade.",availability:"Por confirmar",verification:"Oportunidade identificada; comparação com histórico 299 pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/918421",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Página individual indica 149.000 EUR; listagens de carteira mostram 152.000 EUR. Não fundir com ID_162 (Raphis, Bloco H, Fração CD)."},
  {id:"CV-IMO-SAL-MELIADUNAS-ID157",island:"Sal",municipality:"Sal",locality:"Meliá Dunas Beach Resort & Spa — Santa Maria",category:"Apartamento",type:"T2",price:"147.000 EUR",alternatePrice:"156.000 EUR (versão portuguesa/listagem)",area:"84,74 m² interior + 18,51 m² varandas = 103,25 m² total",landArea:"",rooms:"2",bathrooms:"2",features:"Apartamento 613, fração AJ, Bloco 7, 2.º andar; condomínio 297 EUR/mês; fora do rental scheme.",description:"Apartamento T2 no Meliá Dunas Beach Resort & Spa, identificado como apartamento 613 / fração AJ. Não publicar antes de confirmar preço e disponibilidade.",availability:"Por confirmar",verification:"Oportunidade identificada; divergência de preço e comparação com histórico 299 pendentes",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/en/property-detail/two-bedroom-apartment-for-sale-melia-tortuga-beach-resort-spa/918353",secondarySource:"Overseas Cape Verde — versão portuguesa",secondaryUrl:"https://www.overseascapeverde.com/detalle-propiedad/ilha-do-sal-sal/918353",contact:"+238 936 28 36",photos:"",notes:"147.000 EUR na página inglesa e 156.000 EUR na versão portuguesa/listagem. Uma só oferta; não confundir com SOL by Meliá Dunas Family Fun ID_161."},
  {id:"CV-IMO-SAL-FRAGATA-TERRENO-ID160",island:"Sal",municipality:"Sal",locality:"Fragata — Santa Maria",category:"Terreno",type:"Terreno urbano",price:"70.000 EUR",alternatePrice:"90.000 EUR (listagem indexada)",area:"150 m²",landArea:"150 m²",rooms:"",bathrooms:"",features:"Taxa de ocupação indicada 86%; potencial construtivo até 600 m², sujeito a validação urbanística; uso indicado habitação, comércio e/ou serviços.",description:"Terreno urbano de 150 m² em Fragata, Santa Maria. Não publicar antes de confirmar preço, certidão e parâmetros urbanísticos.",availability:"Por confirmar",verification:"Oportunidade identificada; divergência de preço e comparação com histórico 299 pendentes",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/detalhe-propriedade/terreno-para-venda-150-m-fragata-santa-maria/918830",secondarySource:"Overseas Cape Verde — listagem indexada",secondaryUrl:"https://www.overseascapeverde.com/lista-propriedades?max=12",contact:"",photos:"",notes:"Detalhe indica 70.000 EUR; listagem indexada apresentou 90.000 EUR. Potencial até 600 m² não é licença aprovada; confirmar com município."},
  {id:"CV-IMO-SAL-VILAVERDE-VILLA-ID159",island:"Sal",municipality:"Sal",locality:"Vila Verde — Santa Maria",category:"Moradia",type:"Moradia T3 (plantas mostram até quatro divisões potencialmente utilizáveis como quartos)",price:"235.000 EUR",alternatePrice:"",area:"140–155 m² interiores estimados; 238–276 m² incluindo terraços/varandas (estimativa baseada em plantas)",landArea:"",rooms:"3 anunciados; até 4 divisões possíveis nas plantas",bathrooms:"3",features:"Dois pisos habitacionais, terraços exteriores e terraço na cobertura; necessita de renovação; vendida sem mobiliário.",description:"Moradia T3 em Vila Verde para renovação, vendida no estado atual. Áreas estimadas a partir de desenhos arquitetónicos, não uma área oficial confirmada.",availability:"Por confirmar",verification:"Oportunidade identificada; área estimada e comparação com histórico 299 pendentes",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/detalhe-propriedade/ilha-do-sal-sal/918461",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Não confundir com os apartamentos ID_158/ID_162 apenas pela localidade Vila Verde. A quarta divisão é potencial, não tipologia confirmada."},
  {id:"CV-IMO-SAL-ANTONIOSOUSA-LOTE-ID154",island:"Sal",municipality:"Sal",locality:"Praia António Sousa — Santa Maria",category:"Terreno",type:"Terreno urbano — Lote 19-G",price:"295.000 EUR",alternatePrice:"",area:"225,15 m²",landArea:"225,15 m²",rooms:"",bathrooms:"",features:"Valor patrimonial 6.000.000 CVE; parâmetros publicados: ocupação 75%, índice 2,25, rés-do-chão + 2 pisos; confirmar junto do município.",description:"Lote urbano n.º 19-G em Praia António Sousa, Santa Maria. Não publicar antes de validar documentação, limites e parâmetros urbanísticos.",availability:"Por confirmar",verification:"Oportunidade identificada; comparação com histórico 299 pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/pt/detalhe-propriedade/lote-de-terreno-para-venda-em-praia-antonio-sousa-santa-maria-ilha-do-sal/910322",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"Não confundir com o candidato Marco Polo T0 na mesma zona: natureza e área são diferentes."},
  {id:"CV-IMO-SAL-VIVEIRO-R7-ID164",island:"Sal",municipality:"Sal",locality:"Viveiro Golf Resort — Santa Maria",category:"Terreno",type:"Lote R7",price:"300.000 EUR",alternatePrice:"",area:"1.000 m²",landArea:"1.000 m²",rooms:"",bathrooms:"",features:"Finalidade moradia/prédio; parâmetros de construção publicados 50%–150%, rés-do-chão + 2/3 pisos; sujeitos a confirmação.",description:"Parcela R7 individualizada no Viveiro Golf Resort. Não publicar antes de confirmar titularidade, limites e disponibilidade.",availability:"Por confirmar",verification:"Oportunidade identificada; comparação com histórico 299 pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/property-detail/terreno-localizacao-privilegiada-sal-santa-maria-golfe/923729",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Manter separada dos lotes R16, R17 e R23 do mesmo empreendimento."},
  {id:"CV-IMO-SAL-VIVEIRO-R16-ID165",island:"Sal",municipality:"Sal",locality:"Viveiro Golf Resort — Santa Maria",category:"Terreno",type:"Lote R16",price:"355.800 EUR",alternatePrice:"",area:"1.186 m²",landArea:"1.186 m²",rooms:"",bathrooms:"",features:"Finalidade moradia/prédio; parâmetros de construção publicados 50%–150%, rés-do-chão + 2/3 pisos; sujeitos a confirmação.",description:"Parcela R16 individualizada no Viveiro Golf Resort. Não publicar antes de confirmar titularidade, limites e disponibilidade.",availability:"Por confirmar",verification:"Oportunidade identificada; comparação com histórico 299 pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/detalhe-propriedade/ilha-do-sal-sal/923788",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Manter separada dos lotes R7, R17 e R23 do mesmo empreendimento."},
  {id:"CV-IMO-SAL-VIVEIRO-R17-ID166",island:"Sal",municipality:"Sal",locality:"Viveiro Golf Resort — Santa Maria",category:"Terreno",type:"Lote R17",price:"1.037.400 EUR",alternatePrice:"",area:"3.458 m²",landArea:"3.458 m²",rooms:"",bathrooms:"",features:"Finalidade moradia/prédio; parâmetros de construção publicados 50%–150%, rés-do-chão + 2/3 pisos; sujeitos a confirmação.",description:"Parcela R17 individualizada no Viveiro Golf Resort. Não publicar antes de confirmar titularidade, limites e disponibilidade.",availability:"Por confirmar",verification:"Oportunidade identificada; comparação com histórico 299 pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/detalhe-propriedade/terreno-localizacao-privilegiada-sal-santa-maria-golfe/923792",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Manter separada dos lotes R7, R16 e R23 do mesmo empreendimento."},
  {id:"CV-IMO-SAL-VIVEIRO-R23-ID167",island:"Sal",municipality:"Sal",locality:"Viveiro Golf Resort — Santa Maria",category:"Terreno",type:"Lote R23",price:"303.600 EUR",alternatePrice:"",area:"1.012 m²",landArea:"1.012 m²",rooms:"",bathrooms:"",features:"Finalidade moradia/prédio; parâmetros de construção publicados 50%–150%, rés-do-chão + 2/3 pisos; sujeitos a confirmação.",description:"Parcela R23 individualizada no Viveiro Golf Resort. Não publicar antes de confirmar titularidade, limites e disponibilidade.",availability:"Por confirmar",verification:"Oportunidade identificada; comparação com histórico 299 pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/property-detail/land-prime-location-sal-santa-maria-golf/923794",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Manter separada dos lotes R7, R16 e R17 do mesmo empreendimento."},


  {id:"CV-IMO-SAL-VILAVERDE-PENTHOUSE-T2-ID149",island:"Sal",municipality:"Sal",locality:"Vila Verde Resort — Ponta Preta, Santa Maria",category:"Apartamento",type:"Penthouse T2",price:"140.000 EUR",alternatePrice:"",area:"125 m²",landArea:"",rooms:"2",bathrooms:"3",features:"Distribuição por três pisos; terraços privativos e cobertura; vendido sem mobiliário.",description:"Penthouse T2 individual no Vila Verde Resort, com três pisos e terraços privativos. Não publicar antes de confirmar fração, preço e disponibilidade.",availability:"Por confirmar",verification:"Oportunidade identificada; comparação com histórico 299 pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907632",secondarySource:"",secondaryUrl:"",contact:"",photos:"",notes:"Manter separada de ID_148, ID_158 e ID_162; não fundir ofertas apenas por partilharem o Vila Verde Resort/localidade."},
  {id:"CV-IMO-SAL-VILAVERDE-PENTHOUSE-T3-ID148",island:"Sal",municipality:"Sal",locality:"Vila Verde Resort — Ponta Preta, Santa Maria",category:"Apartamento",type:"Penthouse T3",price:"170.000 EUR",alternatePrice:"",area:"162 m²",landArea:"",rooms:"3",bathrooms:"3",features:"Vários pisos, terraços privativos; série limitada indicada como 3 unidades num trecho e 7 noutro.",description:"Penthouse T3 individual no Vila Verde Resort. A referência à quantidade de unidades no texto é contraditória; não inferir ou criar outras fichas.",availability:"Por confirmar",verification:"Oportunidade identificada; divergência do texto do empreendimento e comparação com histórico 299 pendentes",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907631",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"Preço 170.000 EUR; preservar a contradição interna entre série de três e sete unidades."},
  {id:"CV-IMO-SAL-MELIA-T1-ID147",island:"Sal",municipality:"Sal",locality:"Meliá Dunas Beach Resort & Spa — Ponta Preta, Santa Maria",category:"Apartamento",type:"T1",price:"98.000 EUR",alternatePrice:"",area:"52,39 m² interior + 4,32 m² terraço = 56,71 m² total",landArea:"",rooms:"1",bathrooms:"1",features:"Terraço privativo; resort com piscinas, restaurantes, spa, ginásio e acesso à praia, sujeito às regras do resort.",description:"Apartamento T1 no Meliá Dunas Beach Resort & Spa. Não publicar antes de confirmar identificação da unidade, preço e disponibilidade.",availability:"Por confirmar",verification:"Oportunidade identificada; comparação com histórico 299 pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/pt/detalhe-propriedade/apartamento-t1-com-terraco-privativo-no-melia-dunas-beach-resort-spa-ilha-do-sal-cabo-verde/907630",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"Não fundir com ID_110/ID_161 (área total próxima de 68 m² e terraço 13,89 m²) nem com ID_157 T2."},
  {id:"CV-IMO-SAL-VILAVERDE-C04B-ID145",island:"Sal",municipality:"Sal",locality:"Vila Verde Resort — Ponta Preta, Santa Maria",category:"Apartamento",type:"T3",price:"150.000 EUR",alternatePrice:"",area:"129 m²",landArea:"",rooms:"3",bathrooms:"2",features:"Rés-do-chão; código individual C04B; terraço privativo.",description:"Apartamento T3 C04B, uma das cinco unidades identificadas no anúncio agrupado ID_145. Não contar a página-mãe como outra unidade.",availability:"Por confirmar",verification:"Unidade individual identificada por código; disponibilidade e comparação com histórico 299 pendentes",source:"Overseas Cape Verde — anúncio agrupado ID_145",sourceUrl:"https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907581",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"Piso rés-do-chão, área 129 m² e preço individual 150.000 EUR conforme anúncio-mãe. Confirmar planta/fração individual."},
  {id:"CV-IMO-SAL-VILAVERDE-C04J-ID145",island:"Sal",municipality:"Sal",locality:"Vila Verde Resort — Ponta Preta, Santa Maria",category:"Apartamento",type:"T3",price:"150.000 EUR",alternatePrice:"",area:"129 m²",landArea:"",rooms:"3",bathrooms:"2",features:"Rés-do-chão; código individual C04J; terraço privativo.",description:"Apartamento T3 C04J, uma das cinco unidades identificadas no anúncio agrupado ID_145. Não contar a página-mãe como outra unidade.",availability:"Por confirmar",verification:"Unidade individual identificada por código; disponibilidade e comparação com histórico 299 pendentes",source:"Overseas Cape Verde — anúncio agrupado ID_145",sourceUrl:"https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907581",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"Piso rés-do-chão, área 129 m² e preço individual 150.000 EUR conforme anúncio-mãe. Confirmar planta/fração individual."},
  {id:"CV-IMO-SAL-VILAVERDE-C04J1-ID145",island:"Sal",municipality:"Sal",locality:"Vila Verde Resort — Ponta Preta, Santa Maria",category:"Apartamento",type:"T3",price:"150.000 EUR",alternatePrice:"",area:"134 m²",landArea:"",rooms:"3",bathrooms:"2",features:"1.º andar; código individual C04-J1; terraço privativo.",description:"Apartamento T3 C04-J1, uma das cinco unidades identificadas no anúncio agrupado ID_145. Não contar a página-mãe como outra unidade.",availability:"Por confirmar",verification:"Unidade individual identificada por código; disponibilidade e comparação com histórico 299 pendentes",source:"Overseas Cape Verde — anúncio agrupado ID_145",sourceUrl:"https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907581",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"1.º andar, área 134 m² e preço individual 150.000 EUR conforme anúncio-mãe. Confirmar planta/fração individual."},
  {id:"CV-IMO-SAL-VILAVERDE-C04J2-ID145",island:"Sal",municipality:"Sal",locality:"Vila Verde Resort — Ponta Preta, Santa Maria",category:"Apartamento",type:"T3",price:"150.000 EUR",alternatePrice:"",area:"134 m²",landArea:"",rooms:"3",bathrooms:"2",features:"2.º andar; código individual C04-J2; terraço privativo.",description:"Apartamento T3 C04-J2, uma das cinco unidades identificadas no anúncio agrupado ID_145. Não contar a página-mãe como outra unidade.",availability:"Por confirmar",verification:"Unidade individual identificada por código; disponibilidade e comparação com histórico 299 pendentes",source:"Overseas Cape Verde — anúncio agrupado ID_145",sourceUrl:"https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907581",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"2.º andar, área 134 m² e preço individual 150.000 EUR conforme anúncio-mãe. Confirmar planta/fração individual."},
  {id:"CV-IMO-SAL-VILAVERDE-C04F3-ID145",island:"Sal",municipality:"Sal",locality:"Vila Verde Resort — Ponta Preta, Santa Maria",category:"Apartamento",type:"T3",price:"150.000 EUR",alternatePrice:"",area:"134 m²",landArea:"",rooms:"3",bathrooms:"2",features:"3.º andar; código individual C04-F3; terraço privativo.",description:"Apartamento T3 C04-F3, uma das cinco unidades identificadas no anúncio agrupado ID_145. Não contar a página-mãe como outra unidade.",availability:"Por confirmar",verification:"Unidade individual identificada por código; disponibilidade e comparação com histórico 299 pendentes",source:"Overseas Cape Verde — anúncio agrupado ID_145",sourceUrl:"https://www.overseascapeverde.com/property-detail/ilha-do-sal-sal/907581",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"3.º andar, área 134 m² e preço individual 150.000 EUR conforme anúncio-mãe. Confirmar planta/fração individual."},
  {id:"CV-IMO-SAL-SANTAMARIA-TERRENO-ID144",island:"Sal",municipality:"Sal",locality:"Entrada de Santa Maria — proximidade do projeto Oasis",category:"Terreno",type:"Terreno urbano",price:"2.500.000 EUR",alternatePrice:"",area:"3.000,13 m²",landArea:"3.000,13 m²",rooms:"",bathrooms:"",features:"Usos publicados: residencial, comercial e/ou serviços; térreo + 2 pisos superiores; altura de beiral indicada 10,5 m.",description:"Terreno urbano de 3.000,13 m² à entrada de Santa Maria, próximo do projeto Oasis. Não publicar antes de validar limites, título e parâmetros urbanísticos.",availability:"Por confirmar",verification:"Oportunidade identificada; comparação com histórico 299 pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/detalle-propiedad/ilha-do-sal-sal/906039",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"Não confundir proximidade do projeto Oasis com integração formal no empreendimento; confirmar plano municipal e limites cadastrais."},
  {id:"CV-IMO-SAL-PORTADOVENTO-HOTEL-ID143",island:"Sal",municipality:"Sal",locality:"Rua/Avenida João de Deus Maximiano — Santa Maria",category:"Imóvel comercial / Hotel",type:"Hotel em funcionamento",price:"1.300.000 EUR",alternatePrice:"",area:"920 m² (área indicada no anúncio; natureza não discriminada)",landArea:"",rooms:"15 quartos",bathrooms:"15 casas de banho privativas",features:"37 camas; restaurante e bar; equipa referida de quatro pessoas; IUP anual aproximado 1.300 EUR; negócio e imóvel anunciados em conjunto.",description:"Hotel Porta do Vento, operação hoteleira em funcionamento anunciada juntamente com o imóvel. Não publicar antes de confirmar titularidade, licenças, dívidas, reservas, equipa e situação operacional.",availability:"Por confirmar",verification:"Oportunidade comercial identificada; validação documental e comparação com histórico 299 pendentes",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/pt/property-detail/ilha-do-sal-sal/902049",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36; sikalova@overseascapeverde.com",photos:"",notes:"A fonte afirma que o hotel está operacional, licenças em vigor e titularidade plena sem hipotecas/dívidas; tratar como declarações do anunciante, não como factos verificados."},
  {id:"CV-IMO-SAL-SANTAMARIA-PENTHOUSE-T2-ID152",island:"Sal",municipality:"Sal",locality:"Rua Amílcar Cabral — centro de Santa Maria",category:"Apartamento",type:"Penthouse T2",price:"625.000 EUR",alternatePrice:"",area:"248,61 m² total indicado; 72,98 m² interiores descritos; 7,91 m² varandas; 86,83 m² cobertura",landArea:"",rooms:"2",bathrooms:"2",features:"Terraço privativo na cobertura com piscina; duas varandas; acesso à cobertura por cartão especial.",description:"Penthouse T2 no centro de Santa Maria, Rua Amílcar Cabral. A área interior tem divergência entre cabeçalho e descrição; preservar ambos e confirmar plantas.",availability:"Por confirmar",verification:"Oportunidade identificada; divergência de áreas e comparação com histórico 299 pendentes",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/pt/property-detail/luxury-t2-penthouse-with-private-rooftop-terrace-and-swimming-pool-%E2%80%93-in-the-heart-of-santa-maria-sal-island/909944",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"Cabeçalho lista 80,89 m² como área intermédia; texto detalhado indica 72,98 m² interiores. Não fundir com ID_151, que é T4 e tem áreas/terraço diferentes."},
  {id:"CV-IMO-SAL-SANTAMARIA-PENTHOUSE-T4-ID151",island:"Sal",municipality:"Sal",locality:"Rua Amílcar Cabral — centro de Santa Maria",category:"Apartamento",type:"Penthouse T4",price:"775.000 EUR",alternatePrice:"",area:"228,86 m² total indicado; 163,35 m² interiores; 121,51 m² espaços exteriores na cobertura",landArea:"",rooms:"4 quartos + escritório",bathrooms:"2",features:"Terraço privativo 85,66 m²; deck com piscina privativa 35,85 m²; elevador; edifício indicado com cinco pisos.",description:"Penthouse T4 de luxo na Rua Amílcar Cabral, Santa Maria. Não publicar antes de confirmar fração, áreas e disponibilidade.",availability:"Por confirmar",verification:"Oportunidade identificada; divergência entre área total e soma das áreas discriminadas pendente",source:"Overseas Cape Verde",sourceUrl:"https://www.overseascapeverde.com/detalhe-propriedade/ilha-do-sal-sal/909933",secondarySource:"",secondaryUrl:"",contact:"+238 936 28 36",photos:"",notes:"O cabeçalho indica 228,86 m², enquanto a descrição indica 163,35 m² interiores e 121,51 m² exteriores; manter os campos separados. Não fundir com ID_152."},


  {
    id:"CV-IMO-SANTOANTAO-PORTONOVO-APT0044",island:"Santo Antão",municipality:"Porto Novo",locality:"Porto Novo",category:"Apartamento",type:"T3",
    price:"95.000 EUR / 10.475.175 CVE",alternatePrice:"",area:"96 m²",landArea:"",rooms:"3",bathrooms:"2",
    features:"3.º andar; varanda com vista mar; despensa e área de serviço; anúncio marcado como exclusivo AMICV.",
    description:"Apartamento T3 no Porto Novo, Santo Antão, com 96 m² e varanda com vista mar. Registo de investigação; confirmar disponibilidade, fração e documentação antes de qualquer publicação.",
    availability:"Por confirmar diretamente com AMICV",verification:"Nova oportunidade de ficha face aos ficheiros internos consultados; comparação com a lista-mãe histórica dos 299 pendente",
    source:"AMICV — referência APT-0044-EX-05",sourceUrl:"https://amicv.cv/property/t3-porto-novo-com-varanda-vista-mar/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4620",photos:"",notes:"A versão inglesa da mesma página confirma a referência APT-0044-EX-05; não contar a versão linguística como anúncio separado."
  },
  {
    id:"CV-IMO-SANTOANTAO-RIBEIRAGRANDE-LOMBOBRANCO-3000",island:"Santo Antão",municipality:"Ribeira Grande",locality:"Lombo Branco",category:"Terreno",type:"Terreno para projeto turístico/residencial",
    price:"90.000 EUR / 9.923.850 CVE",alternatePrice:"",area:"3.000 m²",landArea:"3.000 m²",rooms:"",bathrooms:"",
    features:"A agência indica projeto aprovado para construção de 8 vilas com estacionamento; confirmar validade, conteúdo e titularidade do projeto junto das entidades competentes.",
    description:"Terreno de 3.000 m² em Lombo Branco, Ribeira Grande, Santo Antão. A AMICV anuncia projeto aprovado para oito vilas. Não assumir que as licenças permanecem válidas sem confirmação.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; projeto/licenciamento carece de validação independente",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/terreno-lombobranco-santoantao/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"Um terreno/parcela anunciado com projeto para oito unidades; não criar oito registos de imóveis físicos a partir da capacidade projetada."
  },
  {
    id:"CV-IMO-SANTOANTAO-PORTONOVO-VIV0050",island:"Santo Antão",municipality:"Porto Novo",locality:"Praia do Topo",category:"Moradia / Residencial",type:"Vivenda-residencial T4",
    price:"250.000 EUR / 27.566.250 CVE",alternatePrice:"",area:"1.600 m² (área indicada da propriedade)",landArea:"",rooms:"4",bathrooms:"4",
    features:"Apartamento T1 independente; três quartos para hóspedes; painéis solares; reserva de água de 4.000 litros; garagem e terraços. A página classifica também a propriedade como hotel/vivenda.",
    description:"Vivenda-residencial T4 na Praia do Topo, Porto Novo, com unidade T1 independente e quartos para hóspedes. Potencial de uso misto/hospedagem indicado pela agência; confirmar enquadramento e licenças.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; classificação de uso e área do terreno a confirmar",
    source:"AMICV — referência VIV-0050-EX-05",sourceUrl:"https://amicv.cv/property/vivenda-residencial-t4-praia-do-topo-porto-novo/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4620",photos:"",notes:"Não confundir com os lotes de terreno também anunciados na Praia do Topo; a moradia tem identificação própria VIV-0050-EX-05."
  },
  {
    id:"CV-IMO-SANTOANTAO-PORTONOVO-TOPOLLOTS-3X1600",island:"Santo Antão",municipality:"Porto Novo",locality:"Praia do Topo",category:"Terreno",type:"Conjunto anunciado de 3 lotes",
    price:"56.000 EUR / 6.174.840 CVE por lote de 1.600 m²; 168.000 EUR / 18.524.520 CVE pelo conjunto",alternatePrice:"",area:"1.600 m² cada; 4.800 m² total",landArea:"4.800 m² total",rooms:"",bathrooms:"",
    features:"A poucos metros do mar, segundo o anúncio. Três lotes apresentados em conjunto, sem números de parcela publicados.",
    description:"Conjunto de três lotes de terreno na Praia do Topo, Porto Novo, com 1.600 m² cada (4.800 m² no total). Registar como uma oferta agrupada até obter identificação cadastral individual de cada lote.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Oportunidade agrupada; não multiplicar em três imóveis confirmados sem números de lote/documentos",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/terrenos-praia-de-topo-porto-novo/",secondarySource:"",secondaryUrl:"",
    contact:"+238 952 2747",photos:"",notes:"A página indica preço unitário e preço total. Manter a distinção entre três lotes comerciais e a ausência de referências cadastrais individuais."
  },
  {
    id:"CV-IMO-SANTOANTAO-PORTONOVO-TRR400",island:"Santo Antão",municipality:"Porto Novo",locality:"Zona SOTUR",category:"Terreno",type:"Lote",
    price:"25.000 EUR / 2.756.625 CVE",alternatePrice:"",area:"400 m²",landArea:"400 m²",rooms:"",bathrooms:"",
    features:"O anúncio descreve a localização como excelente; não apresenta parâmetros urbanísticos nem número de lote.",
    description:"Terreno de 400 m² na zona SOTUR, Porto Novo, Santo Antão. Confirmar limites, acesso, titularidade e viabilidade de construção.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; documentação e parâmetros urbanísticos não apresentados na página",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/terreno-porto-novo-400m2/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"Não confundir com o terreno de 228 m² em Porto Novo já registado no inventário; áreas e anúncios são distintos."
  },
  {
    id:"CV-IMO-SV-BAIADASGATAS-TRR0054-600",island:"São Vicente",municipality:"São Vicente",locality:"Baía das Gatas",category:"Terreno",type:"Lote para construção",
    price:"30.000 EUR / 3.307.950 CVE",alternatePrice:"",area:"600 m²",landArea:"600 m²",rooms:"",bathrooms:"",
    features:"A agência refere bons acessos, proximidade da praia e do centro da localidade; lote indicado para moradia unifamiliar, casa de férias ou investimento turístico.",
    description:"Terreno de 600 m² em Baía das Gatas, São Vicente. Confirmar situação registral, acesso, limites e parâmetros de construção.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; confirmar documentação e disponibilidade",
    source:"AMICV — referência TRR-0054-EX-06",sourceUrl:"https://amicv.cv/property/terreno-baia-das-gatas-600m2/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4619",photos:"",notes:"Não fundir com outros terrenos de Baía das Gatas de 569 m², 625 m², 626 m² ou 776 m²; áreas e referências devem permanecer separadas."
  },
  {
    id:"CV-IMO-SV-MINDELO-HORTASECA-TRR0026-12370",island:"São Vicente",municipality:"São Vicente",locality:"Horta Seca, Mindelo",category:"Terreno",type:"Lote com projeto",
    price:"20.000 EUR / 2.205.300 CVE",alternatePrice:"",area:"123,70 m²",landArea:"123,70 m²",rooms:"",bathrooms:"",
    features:"A AMICV anuncia projeto aprovado e indica que está pronto para iniciar construção; confirmar validade do projeto e respetivas condições.",
    description:"Terreno de 123,70 m² em Horta Seca, Mindelo, com projeto de construção aprovado segundo o anúncio. A aprovação e a validade devem ser verificadas junto da Câmara Municipal.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; projeto aprovado carece de confirmação documental",
    source:"AMICV — referência TRR-0026-EX-05",sourceUrl:"https://amicv.cv/property/terreno-horta-seca-com-projeto-12370m2/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4620",photos:"",notes:"Não confundir com outros lotes Horta Seca de 68,23 m² ou 192 m² que surgem noutras páginas da agência."
  },
  {
    id:"CV-IMO-SV-MINDELO-RIBEIRINHA-200",island:"São Vicente",municipality:"São Vicente",locality:"Ribeirinha, Mindelo",category:"Terreno",type:"Lote para edifício",
    price:"45.345 EUR / 5.000.000 CVE",alternatePrice:"",area:"200 m²",landArea:"200 m²",rooms:"",bathrooms:"",
    features:"A agência indica projeto aprovado para edifício de cinco pisos; confirmar o projeto, a sua validade e parâmetros urbanísticos.",
    description:"Terreno de 200 m² na Ribeirinha, Mindelo, com projeto para prédio de cinco pisos segundo o anúncio. Confirmar aprovação, titularidade e condições de construção.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; projeto e documentação pendentes de confirmação",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/terreno-ribeirinha-3/",secondarySource:"",secondaryUrl:"",
    contact:"+238 952 2747",photos:"",notes:"Não confundir com o terreno Ribeira de Julião de 200 m² que aparece noutra ficha AMICV; são localidades diferentes."
  },
  {
    id:"CV-IMO-SV-MINDELO-MADEIRALZINHO-APT0030",island:"São Vicente",municipality:"São Vicente",locality:"Madeiralzinho, Mindelo",category:"Apartamento",type:"T3",
    price:"167.778 EUR / 18.500.000 CVE",alternatePrice:"",area:"150 m²",landArea:"",rooms:"3",bathrooms:"2",
    features:"1.º andar; vendido sem mobília; vídeo-vigilância; cozinha equipada com eletrodomésticos Siemens; varanda. Anúncio marcado como exclusivo AMICV.",
    description:"Apartamento T3 de 150 m² no Madeiralzinho, Mindelo, perto da Sita. A página identifica a referência APT-0030-EX-05; confirmar disponibilidade e estado atual.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha face aos ficheiros internos consultados; comparação com histórico 299 pendente",
    source:"AMICV — referência APT-0030-EX-05",sourceUrl:"https://amicv.cv/property/t3-madeiralzinho/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4620",photos:"",notes:"O índice AMICV Madeiralzinho apresenta também outras unidades T3/T2 e uma penthouse reservada; não as fundir com esta referência individual."
  },
  {
    id:"CV-IMO-SV-MINDELO-EDIFICIOLISBOA-T2",island:"São Vicente",municipality:"São Vicente",locality:"Rua Senador Vera-Cruz, centro do Mindelo",category:"Projeto imobiliário / Apartamentos",type:"Edifício em construção com unidades T2 e loja",
    price:"143.000–162.000 EUR para T2 de 102 m²; outras unidades até 154.000 EUR para 107 m²",alternatePrice:"Loja de 102,40 m² anunciada por 150.000 EUR",area:"102–107 m² por apartamento",landArea:"",rooms:"2",bathrooms:"3",
    features:"Edifício Lisboa; perto de Laginha, centro da cidade e terminal de cruzeiros. A página lista unidades em diferentes pisos e indica o 7.º andar como vendido.",
    description:"Projeto Edifício Lisboa, em construção, na Rua Senador Vera-Cruz, Mindelo. A ficha reúne várias unidades T2 e uma loja; registar como oferta de projeto, não como uma única fração nem como múltiplas unidades confirmadas sem números de fração.",
    availability:"Página indica unidades disponíveis e uma fração vendida; reconfirmar mapa de disponibilidade",verification:"Nova oportunidade de projeto; unidades individuais e disponibilidade carecem de reconfirmação",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/t2-edificio-lisboa-centro-cidade-do-mindelo/",secondarySource:"",secondaryUrl:"",
    contact:"AMICV — +238 231 4867 / info@amicv.cv",photos:"",notes:"Os preços e áreas variam por piso/unidade. Não somar todas as frações como novas propriedades sem lista de unidades e números cadastrais."
  },
  {
    id:"CV-IMO-SV-MINDELO-ALTOFORTIM-T2T3-PROJETO",island:"São Vicente",municipality:"São Vicente",locality:"Alto Fortim, Mindelo",category:"Projeto imobiliário / Apartamentos",type:"Edifício em construção com unidades T2/T3 e penthouse",
    price:"T2 desde 130.000 EUR; T3 de 116,05 m² anunciado por 174.000 EUR",alternatePrice:"Outras unidades T2 anunciadas entre 135.000 e 141.000 EUR",area:"93–221 m² conforme tipologia/unidade",landArea:"",rooms:"2–3",bathrooms:"2–4",
    features:"Possibilidade de estacionamento fechado; penthouse com piscina privada. A página indica várias frações reservadas e outras anunciadas como disponíveis.",
    description:"Projeto residencial Alto Fortim, Mindelo, com apartamentos T2/T3 em construção. A página detalha áreas e preços por piso; confirmar o mapa atualizado de disponibilidade antes de promover qualquer fração.",
    availability:"Parcialmente reservado segundo a página; disponibilidade atual por confirmar",verification:"Nova oportunidade de projeto; não multiplicar as unidades nem assumir que todas continuam disponíveis",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/predio-alto-fortim-t2-e-t3/",secondarySource:"",secondaryUrl:"",
    contact:"AMICV — +238 231 4867 / +238 997 1504",photos:"",notes:"A penthouse T3 e algumas unidades T2/T3 surgem como reservadas. Manter os preços e áreas por piso separados em eventual fase de fichas individuais."
  },

  {
    id:"CV-IMO-SV-MINDELO-CHAALECRIM-APT0058",island:"São Vicente",municipality:"São Vicente",locality:"Chã de Alecrim, Mindelo",category:"Apartamento",type:"T2",
    price:"135.000 EUR / 14.885.775 CVE",alternatePrice:"",area:"91 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"1.º andar; garagem privativa de 19 m²; duas pequenas varandas; suíte; perto da Praia da Laginha.",
    description:"Apartamento T2 com garagem privativa em Chã de Alecrim, Mindelo, com 91 m². Confirmar disponibilidade e documentação diretamente com a agência.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; comparação histórica integral pendente",
    source:"AMICV — referência APT-0058-EX-05",sourceUrl:"https://amicv.cv/property/t2-cha-de-alecrim-com-garagem/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4620",photos:"",notes:"Não confundir com outros apartamentos T2 de Chã de Alecrim sem garagem ou com áreas diferentes."
  },
  {
    id:"CV-IMO-SV-MINDELO-FONTEFRANCES-TRR137",island:"São Vicente",municipality:"São Vicente",locality:"Fonte Francês / Monte Sossego, Mindelo",category:"Terreno",type:"Lote para projeto habitacional e comercial",
    price:"40.810 EUR / 4.500.000 CVE",alternatePrice:"",area:"137 m²",landArea:"137 m²",rooms:"",bathrooms:"",
    features:"Projeto de arquitetura e estabilidade anunciado para edifício de cinco pisos, sete apartamentos T1/T2/T3 e dois espaços comerciais; possibilidade de mais um piso a confirmar.",
    description:"Terreno de 137 m² em Fonte Francês/Monte Sossego, Mindelo, com projeto para edifício misto segundo a AMICV. A aprovação, validade e viabilidade devem ser verificadas junto das autoridades municipais.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; projeto e licenciamento pendentes de validação",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/terreno-fonte-frances-com-projeto-aprovado/",secondarySource:"",secondaryUrl:"",
    contact:"+238 584 3226",photos:"",notes:"Registar como terreno/projeto, não como oito imóveis já construídos ou disponíveis."
  },
  {
    id:"CV-IMO-SV-CALHAU-VILAMISERIA-CASAVELHA",island:"São Vicente",municipality:"São Vicente",locality:"Vila Miséria, Calhau",category:"Moradia",type:"Casa tradicional para remodelação",
    price:"54.414 EUR / 6.000.000 CVE",alternatePrice:"",area:"442 m² (área indicada pela agência; confirmar se é área construída ou do terreno)",landArea:"",rooms:"2",bathrooms:"1",
    features:"Terraço e jardim; localizada a poucos metros do mar, segundo o anúncio; necessita de remodelação.",
    description:"Casa tradicional na Vila Miséria, Calhau, com dois quartos e um WC. A página indica 442 m², mas não discrimina área construída e terreno; confirmar antes de publicar.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; área e estado físico carecem de confirmação",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/casa-velha-vila-miseria-calhau/",secondarySource:"",secondaryUrl:"",
    contact:"+238 584 3241",photos:"",notes:"Não inferir que os 442 m² correspondem integralmente à área construída."
  },
  {
    id:"CV-IMO-SV-MINDELO-CHA-ALECRIM-PLATO-APT",island:"São Vicente",municipality:"São Vicente",locality:"Platô de Chã de Alecrim, Mindelo",category:"Apartamento",type:"T2 rés-do-chão",
    price:"63.483 EUR / 7.000.000 CVE",alternatePrice:"",area:"143 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"Garagem, quintal, arrecadação, suíte e varanda; vendido sem mobília, segundo a página.",
    description:"Apartamento T2 no rés-do-chão do Platô de Chã de Alecrim, Mindelo, com 143 m², garagem e quintal. Confirmar disponibilidade e composição da área.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; confirmar área e documentação",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/t2-cha-de-alecrim-plato-com-garagem/",secondarySource:"",secondaryUrl:"",
    contact:"+238 584 3241",photos:"",notes:"Manter separado do T2 de 91 m² com garagem em Chã de Alecrim; as áreas e descrições são diferentes."
  },
  {
    id:"CV-IMO-SV-MINDELO-LASROCHAS-APT0062",island:"São Vicente",municipality:"São Vicente",locality:"Aparthotel Las Rochas, Lazareto, Mindelo",category:"Apartamento",type:"T2 mobilado",
    price:"162.750 EUR / 17.945.628 CVE",alternatePrice:"",area:"81 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"4.º andar; vista para oceano e cidade; varanda; piscina comum, elevador, estacionamento, videovigilância e segurança no condomínio.",
    description:"Apartamento T2 mobilado no Aparthotel Las Rochas, Lazareto, Mindelo, com 81 m² e vista mar. Confirmar custos de condomínio, regras de utilização e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; condições do aparthotel e custos recorrentes por confirmar",
    source:"AMICV — referência APT-0062-NX-06",sourceUrl:"https://amicv.cv/property/t2-las-rochas-vista-oceano/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4619",photos:"",notes:"Não confundir com outros apartamentos ou unidades no complexo Las Rochas; a referência APT-0062-NX-06 identifica esta oferta."
  },
  {
    id:"CV-IMO-SV-MINDELO-MADEIRALZINHO-LOFT-DULCE",island:"São Vicente",municipality:"São Vicente",locality:"Madeiralzinho, Mindelo",category:"Apartamento",type:"Loft duplex",
    price:"164.603 EUR / 18.150.000 CVE",alternatePrice:"",area:"119 m²",landArea:"",rooms:"1",bathrooms:"3",
    features:"Dois níveis; duas salas de estar; suíte; duas varandas; vendido sem mobília segundo o anúncio.",
    description:"Loft duplex no Madeiralzinho, Mindelo, com 119 m², uma suíte e três casas de banho. Confirmar a tipologia comercial e disponibilidade com a agência.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; tipologia e disponibilidade a reconfirmar",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/duplex-t3-madeiralzinho/",secondarySource:"",secondaryUrl:"",
    contact:"AMICV — +238 231 4867 / info@amicv.cv",photos:"",notes:"Apesar de o slug do URL conter 'duplex-t3', a ficha individual descreve loft com um quarto e três casas de banho; preservar a divergência sem reclassificar como T3."
  },
  {
    id:"CV-IMO-SV-MINDELO-MONTESOSSEGO-APT-T2T3",island:"São Vicente",municipality:"São Vicente",locality:"Chã de Cemitério / Monte Sossego, junto ao Liceu Ludgero Lima",category:"Projeto imobiliário / Apartamentos",type:"Apartamentos T2 e T3 em construção",
    price:"T2 110.000 EUR / 12.129.150 CVE; T3 140.000 EUR / 15.437.100 CVE",alternatePrice:"",area:"T2 116 m²; T3 133 m²",landArea:"",rooms:"2–3",bathrooms:"2",
    features:"Acabamento final segundo a agência; elevador, varandas, lavandaria, cozinhas equipadas, vidro duplo e pré-instalação de ar condicionado.",
    description:"Projeto de apartamentos T2/T3 em Chã de Cemitério/Monte Sossego, Mindelo. Registar como oferta de projeto até obter números de fração e mapa atualizado de unidades.",
    availability:"Anunciado para compra; fase de obra e disponibilidade atual por confirmar",verification:"Nova oportunidade de projeto; não multiplicar frações sem identificação individual",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/t2-t3-cha-de-cemiterio/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4619",photos:"",notes:"O anúncio descreve unidades T2 e T3 distintas dentro do mesmo edifício; não tratar a faixa de tipologias como uma única fração."
  },
  {
    id:"CV-IMO-SV-MINDELO-ALTOSANTOANTONIO-APT",island:"São Vicente",municipality:"São Vicente",locality:"Alto Santo António / Alto Miramar, Mindelo",category:"Apartamento",type:"T3",
    price:"110.000 EUR / 12.129.150 CVE",alternatePrice:"",area:"127 m²",landArea:"",rooms:"3",bathrooms:"2",
    features:"2.º andar; vista para a cidade; uma suíte e dois quartos.",
    description:"Apartamento T3 de 127 m² no Alto Santo António/Alto Miramar, Mindelo. Confirmar disponibilidade, fração e estado atual.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; comparação com histórico 299 pendente",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/t3-alto-santo-antonio/",secondarySource:"",secondaryUrl:"",
    contact:"AMICV — contacto através da página do anúncio",photos:"",notes:"O preço e a tipologia apresentados no detalhe são 110.000 EUR e T3; uma listagem de categoria mais antiga mostra 127.000 EUR. Confirmar divergência de preço."
  },
  {
    id:"CV-IMO-SV-BAIADASGATAS-DUPLEX-NORTE-BAIA",island:"São Vicente",municipality:"São Vicente",locality:"Norte de Baía, Baía das Gatas",category:"Moradia / Apartamento",type:"Duplex T3",
    price:"99.800 EUR / 11.000.000 CVE",alternatePrice:"",area:"70 m²",landArea:"",rooms:"3",bathrooms:"2",
    features:"Vista mar; varanda; garagem indicada na ficha; sala/cozinha em open space e suíte.",
    description:"Duplex T3 em Norte de Baía, Baía das Gatas, com 70 m². Confirmar disponibilidade, identificação da unidade e se a garagem está incluída no preço.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; confirmar garagem e condições da venda",
    source:"AMICV",sourceUrl:"https://amicv.cv/en/property/duplex-t3-norte-de-baia-2/",secondarySource:"",secondaryUrl:"",
    contact:"+238 952 2747",photos:"",notes:"A página portuguesa/categoria pode usar a designação Duplex T3 Baía das Gatas; confirmar se é a mesma unidade antes de cruzar com outros anúncios de Baía."
  },
  {
    id:"CV-IMO-SV-MINDELO-SANTAFILOMENA-PALAU-T2",island:"São Vicente",municipality:"São Vicente",locality:"Santa Filomena, Mindelo — Edifício Palau",category:"Projeto imobiliário / Apartamentos",type:"Apartamentos T2 em construção",
    price:"100.000 EUR / 11.026.500 CVE (rés-do-chão); 110.000 EUR / 12.129.150 CVE (1.º andar, vista mar)",alternatePrice:"",area:"73,50–93,30 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"Últimas unidades segundo o anúncio; painéis solares, ar condicionado e cozinha equipada.",
    description:"Apartamentos T2 no Edifício Palau, Santa Filomena, Mindelo. A página apresenta preços por piso e áreas variáveis; confirmar o mapa atualizado de frações.",
    availability:"Anúncio indica últimas unidades; disponibilidade atual por confirmar",verification:"Nova oportunidade de projeto; não contar várias unidades sem números de fração",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/t2-santa-filomena-edificio-palau/",secondarySource:"",secondaryUrl:"",
    contact:"AMICV — +238 231 4867 / info@amicv.cv",photos:"",notes:"Página rastreada há cerca de três meses; preços e disponibilidade podem ter mudado. Não confundir com outros projetos em Santa Filomena."
  },
  {
    id:"CV-IMO-SV-MINDELO-SAOPEDRO-TRR3300",island:"São Vicente",municipality:"São Vicente",locality:"São Pedro",category:"Terreno",type:"Terreno para projeto turístico/residencial",
    price:"Sob consulta",alternatePrice:"",area:"3.300 m²",landArea:"3.300 m²",rooms:"",bathrooms:"",
    features:"A agência sugere potencial para eco-resort, alojamento turístico ou condomínio residencial; sem preço público.",
    description:"Terreno de 3.300 m² na aldeia de São Pedro, São Vicente, próximo do aeroporto e Mindelo segundo a descrição comercial. Confirmar uso permitido, acessos, titularidade e preço.",
    availability:"Anunciado para compra; preço e disponibilidade por confirmar",verification:"Nova oportunidade de ficha; sem preço público e sem parâmetros urbanísticos publicados",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/terreno-sao-pedro-3-300m2/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"Não inferir autorização para empreendimento turístico apenas pela sugestão comercial da agência."
  },
  {
    id:"CV-IMO-SV-MINDELO-RIBEIRAJULIAO-TRR200",island:"São Vicente",municipality:"São Vicente",locality:"Ribeira de Julião, Mindelo",category:"Terreno",type:"Lote",
    price:"27.207 EUR / 3.000.000 CVE",alternatePrice:"",area:"200 m²",landArea:"200 m²",rooms:"",bathrooms:"",
    features:"A página apresenta terreno para investimento em construção, sem parâmetros urbanísticos detalhados.",
    description:"Terreno de 200 m² em Ribeira de Julião, Mindelo. Confirmar número de lote, limites, titularidade e viabilidade construtiva.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; documentação e parâmetros urbanísticos pendentes",
    source:"AMICV",sourceUrl:"https://amicv.cv/property/terreno-ribeira-de-juliao-200m2/",secondarySource:"",secondaryUrl:"",
    contact:"AMICV — contacto através da página do anúncio",photos:"",notes:"Manter separado do terreno de 200 m² na Ribeirinha; são localidades diferentes. Confirmar se coincide com alguma referência antiga de Ribeira de Julião."
  },

  {
    id:"CV-IMO-SANTIAGO-TARRAFAL-PONTAATUM-ROMLOTETARRAFAL",island:"Santiago",municipality:"Tarrafal",locality:"Ponta de Atum, Tarrafal",category:"Terreno",type:"Lote para construção",
    price:"25.000 EUR",alternatePrice:"",area:"189 m²",landArea:"189 m²",rooms:"",bathrooms:"",
    features:"A ficha CCore indica possibilidade de rés-do-chão + 2 pisos; confirmar parâmetros urbanísticos e identificação predial.",
    description:"Lote de 189 m² em Ponta de Atum, Tarrafal, Santiago, anunciado por 25.000 EUR. Confirmar documentação, limites e viabilidade junto do município.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova referência comercial; comparar com os lotes de Tarrafal já registados, sem fusão por mera proximidade municipal",
    source:"CCore Investments — ROM_LOTE_TARRAFAL",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/praia-terrenos-para-venda-em-achada-dde-sao-filipe-cidade-da-praia-ilha-de-santiago-cabo-verde-terrenos-para-venda-na-ponta-de-atum-tarrafal-santiago-cabo-verde/850999",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Diferente do lote 9378 em Chão Bom/Lém Mendes: localidade, área e referência comercial diferentes. Não fundir sem confirmação cadastral."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-CIDADELA-DUAVILL-ALPHA26",island:"Santiago",municipality:"Praia",locality:"Cidadela",category:"Moradia / Vila",type:"Moradia T3 em condomínio privado",
    price:"384.748 EUR",alternatePrice:"",area:"265 m²",landArea:"",rooms:"3",bathrooms:"3",
    features:"Piscina privativa; garagem para dois carros; jardim; varandas e terraços; condomínio com apartamentos, lojas, restaurante, piscinas e ginásio.",
    description:"Moradia T3 de 265 m² na Cidadela, Praia, com piscina privativa e garagem. A ficha estima conclusão em junho de 2026, prazo já decorrido; confirmar se foi concluída, entregue e se continua à venda.",
    availability:"Por confirmar — prazo de conclusão publicado já passou",verification:"Nova referência CCore; possível sobreposição de empreendimento com candidatos DuarGema/HOD na Cidadela",
    source:"CCore Investments — DUAVILL_ALPHA26",sourceUrl:"https://www.ccoreinvestments.com/pt/detalhe-propriedade/villa-nova-para-venda-na-cidade-da-praia-ilha-de-santiago-cabo-verde-moradia-t3-nova-para-venda-em-condominio-privad-nova-construcao-cidadela-praia-ilha-de-sant/813166",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A CCore descreve um condomínio com 32 villas. Comparar localização, plantas, fotografias e bloco com as villas House of Diaspora já candidatas; não fundir nem contar como imóvel físico novo até resolver a possível sobreposição."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-CIDADELA-DUA-002A02P1",island:"Santiago",municipality:"Praia",locality:"Cidadela — Piso 1, Bloco A",category:"Apartamento",type:"T2",
    price:"195.592 EUR",alternatePrice:"",area:"113 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"Duas suítes; varanda de 16,76 m²; piscina, ginásio, lojas e segurança no condomínio; em construção.",
    description:"Apartamento T2 no primeiro piso do Bloco A, Cidadela, Praia, com 113 m². Integra um grande condomínio anunciado com 84 apartamentos e 32 villas; confirmar fração, estado de obra e disponibilidade.",
    availability:"Anunciado em construção; disponibilidade atual por confirmar",verification:"Nova unidade comercial individualizada; ligação ao projeto de condomínio, sem multiplicar unidades",
    source:"CCore Investments — DUA_002A02P1",sourceUrl:"https://www.ccoreinvestments.com/detail-de-la-propriete/nouveau-appartement-2-chambres-%C3%A0-vendre-sur-l%C3%AEle-de-santiago-ville-baln%C3%A9aire-cap-vert/844013",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Possível ligação ao mesmo grande condomínio descrito na ficha DUAVILL_ALPHA26; é uma unidade T2, não a moradia T3. Confirmar bloco e fase."
  },
  {
    id:"CV-IMO-SV-MINDELO-CENTROHISTORICO-CENTRHISTMIND02",island:"São Vicente",municipality:"São Vicente",locality:"Centro Histórico, Mindelo",category:"Apartamento",type:"T2",
    price:"135.000 EUR",alternatePrice:"",area:"89,65 m²",landArea:"",rooms:"2",bathrooms:"3",
    features:"3.º piso esquerdo; duas suítes; elevador; cozinha equipada; em construção, conclusão prevista para setembro de 2027.",
    description:"Apartamento T2 novo no Centro Histórico do Mindelo, com 89,65 m², duas suítes e elevador. Confirmar fração, fase de obra e disponibilidade.",
    availability:"Anunciado em construção; disponibilidade atual por confirmar",verification:"Nova oportunidade de ficha; comparação com inventário histórico pendente",
    source:"CCore Investments — CENTRHISTMIND_02ESQP3",sourceUrl:"https://www.ccoreinvestments.com/detail-de-la-propriete/appartements-%C3%A0-vendre-neufs-appartements-1-chambre-%C3%A0-mindelo-%C3%AEle-de-s%C3%A3o-vicente-cap-vert-appartement-1-chambre-2-chambres-3-chambres-%C3%A0-vendre-nouvelle-construct/903856",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A página anuncia duas suítes e WC de apoio; preservar a contagem de três casas de banho indicada nos metadados."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-ANGESPSANTMAR-01P2",island:"Sal",municipality:"Sal",locality:"Santa Maria",category:"Apartamento",type:"T1",
    price:"125.000 EUR",alternatePrice:"",area:"61,95 m²",landArea:"",rooms:"1",bathrooms:"1",
    features:"2.º andar; duas varandas; mobilado e equipado; edifício de 16 apartamentos, quatro por piso, com escada e elevador.",
    description:"Apartamento T1 mobilado e equipado em Santa Maria, com 61,95 m² e duas varandas. A ficha refere conclusão em dezembro de 2025; confirmar entrega, disponibilidade e custos de gestão.",
    availability:"Anunciado para venda; estado e disponibilidade atual por confirmar",verification:"Nova referência CCore; confirmar se continua disponível após a conclusão anunciada",
    source:"CCore Investments — ANGESPSANTMAR_01P2",sourceUrl:"https://www.ccoreinvestments.com/detail-de-la-propriete/appartement-1-chambre-%C3%A0-vendre-%C3%A0-santa-maria-%C3%AEle-de-sal-appartements-de-1-chambre-2-chambres-3-chambres-%C3%A0-vendre-neuf-%C3%A0-santa-maria-%C3%AEle-de-sal-cap-vert/910202",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A página indica comissão de 20% sobre rendimento bruto para um plano de gestão, além de despesas e comissões das plataformas; não apresentar rendimento garantido."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-ELO-02AEP5",island:"Sal",municipality:"Sal",locality:"Praia António Sousa, Santa Maria",category:"Apartamento",type:"T2",
    price:"185.000 EUR",alternatePrice:"",area:"87,81 m² na ficha detalhada; 76,63 m² no índice",landArea:"",rooms:"2",bathrooms:"1",
    features:"5.º andar; fração AE; varanda de 16 m²; vista mar; piscina comum no rooftop; elevador; em construção.",
    description:"Apartamento T2 em construção na Praia António Sousa, Santa Maria. A ficha detalhada indica 87,81 m², enquanto o índice de propriedades mostra 76,63 m²; preservar a divergência até confirmação da planta.",
    availability:"Anunciado em construção; conclusão indicada para janeiro de 2028; disponibilidade por confirmar",verification:"Nova referência individual; divergência de área a resolver",
    source:"CCore Investments — ELO_02AEP5",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/estudio-novo-para-venda-em-santa-maria-ilha-do-sal-cabo-verde-apartamentos-para-venda-na-ilha-do-sal-santa-maria-cabo-verde-apartamentos-novos-para-venda-t0-t1-/912966",secondarySource:"Índice CCore",secondaryUrl:"https://www.ccoreinvestments.com/pt/lista-propriedades",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Não escolher uma das áreas sem planta ou confirmação da agência. As imagens do anúncio são indicadas como ilustrativas."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-ELO-00WP3",island:"Sal",municipality:"Sal",locality:"Praia António Sousa, Santa Maria",category:"Estúdio",type:"T0 / Estúdio",
    price:"110.000 EUR",alternatePrice:"",area:"41,81 m² na ficha detalhada; 36,51 m² noutro resultado",landArea:"",rooms:"",bathrooms:"1",
    features:"Fração W, 3.º andar; varanda de 6,75 m²; piscina no rooftop; elevador; em construção.",
    description:"Estúdio em construção na Praia António Sousa, Santa Maria. A ficha detalhada indica 41,81 m² e o resultado de pesquisa também apresentou 36,51 m²; confirmar a área oficial.",
    availability:"Anunciado em construção; conclusão indicada para setembro de 2028 numa versão e janeiro de 2028 noutra; confirmar prazo",verification:"Nova referência individual; divergências de área e prazo de conclusão",
    source:"CCore Investments — ELO_00WP3",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/estudio-novo-para-venda-em-santa-maria-ilha-do-sal-cabo-verde-apartamentos-para-venda-na-ilha-do-sal-santa-maria-cabo-verde-apartamentos-novos-para-venda-t0-t1-/912964",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Manter separada da fração ELO_00LP1, também estúdio no mesmo empreendimento, com código e piso diferentes."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-ELO-00LP1",island:"Sal",municipality:"Sal",locality:"Praia António Sousa, Santa Maria",category:"Estúdio",type:"T0 / Estúdio",
    price:"105.000 EUR",alternatePrice:"",area:"49,52 m² na ficha detalhada; 41,62 m² no índice",landArea:"",rooms:"",bathrooms:"1",
    features:"Fração L, 1.º andar; varanda; piscina no rooftop; elevador; em construção.",
    description:"Estúdio em construção na Praia António Sousa, Santa Maria. A ficha detalhada indica 49,52 m², enquanto o índice apresenta 41,62 m²; confirmar a planta e a área correta.",
    availability:"Anunciado em construção; disponibilidade atual por confirmar",verification:"Nova referência individual; divergência de área a resolver",
    source:"CCore Investments — ELO_00LP1",sourceUrl:"https://www.ccoreinvestments.com/property-detail/new-studio-for-sale-in-santa-maria-sal-island-cape-verde-apartments-for-sale-in-sal-island-santa-maria-cape-verde-new-apartments-for-sale-t0-t1-t2-t3-in-sal-isl/912959",secondarySource:"Índice CCore",secondaryUrl:"https://www.ccoreinvestments.com/lista-propriedades?fav=1&page=2",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Mesmo empreendimento de ELO_00WP3, mas fração L no 1.º andar; não fundir as referências."
  },
  {
    id:"CV-IMO-SAL-ESPARGOS-HOTESPARG-LOTE",island:"Sal",municipality:"Sal",locality:"Espargos",category:"Terreno / Projeto comercial",type:"Terreno com projeto hoteleiro e comercial",
    price:"280.000 EUR",alternatePrice:"",area:"1.750 m²",landArea:"1.750 m²",rooms:"34 unidades de alojamento previstas",bathrooms:"",
    features:"Projeto arquitetónico anunciado como aprovado; implantação indicada de 80%; projeto prevê 34 unidades de alojamento, 15 lojas, restaurante, bar e estacionamento.",
    description:"Terreno de 1.750 m² em Espargos, Sal, anunciado com projeto para hotel e centro comercial. A aprovação, validade do projeto, licenças, titularidade e viabilidade financeira devem ser verificadas antes de qualquer promoção.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova oportunidade de terreno/projeto; confirmar aprovação e licenças com entidades competentes",
    source:"CCore Investments — HOTESPARG_LOTE",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/lote-de-terreno-para-venda-espargos-elha-do-sal-cabo-verde-hotel-aprovado-lote-de-terreno/912913",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Contar como um terreno/projeto, não como 34 hotéis nem 15 lojas já construídos. A página descreve projeto aprovado, não construção concluída."
  },
  {
    id:"CV-IMO-SV-MINDELO-SANTAFILOMENA-SANTFIL02",island:"São Vicente",municipality:"São Vicente",locality:"Santa Filomena, Mindelo",category:"Apartamento",type:"T2 com piscina privativa",
    price:"160.000 EUR",alternatePrice:"",area:"162,17 m²",landArea:"",rooms:"2",bathrooms:"3",
    features:"Varanda de 31,44 m² com piscina privativa; duas suítes; lugar de estacionamento; projeto de oito apartamentos em construção.",
    description:"Apartamento T2 novo em Santa Filomena, Mindelo, com piscina privativa na varanda e estacionamento. Conclusão prevista para maio de 2028; confirmar fração e disponibilidade.",
    availability:"Anunciado em construção; conclusão prevista maio de 2028; disponibilidade atual por confirmar",verification:"Nova referência CCore; projeto com outras unidades, não multiplicar sem números de fração",
    source:"CCore Investments — SANTFIL_02",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamentos-para-venda-novos-t1-em-mindelo-ilha-de-sao-vicente-cabo-verde-apartamento-t1-t2-t3-para-venda-nova-constru%C3%A7ao-em-mindelo-vista-mar-ilha-de-sao-vice/912289",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"O projeto é descrito como oito apartamentos: quatro T2 e quatro estúdios. Esta ficha representa uma unidade T2 individual."
  },
  {
    id:"CV-IMO-SV-MINDELO-SANTAFILOMENA-SANTFIL-ESTUDIO",island:"São Vicente",municipality:"São Vicente",locality:"Santa Filomena, Mindelo",category:"Estúdio",type:"T0 / Estúdio",
    price:"100.000 EUR",alternatePrice:"",area:"46,56 m²",landArea:"",rooms:"1",bathrooms:"1",
    features:"Open space; varanda indicada com 5,14 m²; edifício de oito apartamentos em construção, quatro T2 e quatro estúdios.",
    description:"Estúdio em projeto residencial na Santa Filomena, Mindelo, com 46,56 m² anunciados. Confirmar a soma das áreas discriminadas, fração e disponibilidade.",
    availability:"Anunciado em construção; conclusão do projeto indicada para maio de 2028; disponibilidade por confirmar",verification:"Nova referência CCore; área discriminada deve ser reconciliada com a área total",
    source:"CCore Investments — SANTFIL_ESTUDIO",sourceUrl:"https://www.ccoreinvestments.com/pt/detalhe-propriedade/apartamentos-para-venda-novos-t1-em-mindelo-ilha-de-sao-vicente-cabo-verde-apartamento-t1-t2-t3-para-venda-nova-constru%C3%A7ao-em-mindelo-vista-mar-ilha-de-sao-vice/912305",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A descrição discrimina 30,45 m² open space, 11,97 m² quarto e 5,14 m² varanda; a soma não coincide exatamente com os 46,56 m² anunciados. Confirmar planta."
  },
  {
    id:"CV-IMO-SV-MINDELO-LAZARETO-LAZARETMIND02P2",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto, Mindelo",category:"Apartamento",type:"T2 mobilado",
    price:"Sob consulta",alternatePrice:"",area:"200 m² (área anunciada; confirmar composição)",landArea:"",rooms:"2",bathrooms:"2",
    features:"Pequena piscina no terraço; vista mar; cozinha equipada; lavandaria; garagem na cave; vendido mobilado, sem decoração e mobiliário exterior.",
    description:"Apartamento T2 mobilado em Lazareto, Mindelo, com piscina no terraço e vista mar. Preço sob consulta; confirmar área, condomínio, fração e disponibilidade.",
    availability:"Anunciado para venda; preço e disponibilidade por confirmar",verification:"Nova referência CCore; área e custos recorrentes carecem de confirmação",
    source:"CCore Investments — LAZARETMIND_02P2",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamento-t2-com-piscina-e-vista-mar-apartamento-para-venda-com-piscina-e-vista-mar-t2-t3-penthouse-cabo-verde-mindelo-lazareto/910388",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A ficha indica 200 m², mas não discrimina interior/terraço. Não assumir que toda a área é interior."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-SALNRESID-00ACH2P",island:"Sal",municipality:"Sal",locality:"Entrada de Santa Maria",category:"Estúdio",type:"T0 / Estúdio",
    price:"95.800 EUR",alternatePrice:"",area:"37 m²",landArea:"",rooms:"",bathrooms:"1",
    features:"2.º andar; varanda; mobilado e equipado; ar condicionado e internet; empreendimento com piscinas, padel, ginásio, restaurante, bar e segurança 24 horas.",
    description:"Estúdio de 37 m² no 2.º andar de um novo empreendimento à entrada de Santa Maria. A ficha indica início de construção em setembro de 2026 e conclusão em março de 2028; confirmar fração e condições de gestão turística.",
    availability:"Anunciado em construção; conclusão prevista março de 2028; disponibilidade por confirmar",verification:"Nova referência individual em projeto agrupado; não contar como empreendimento separado",
    source:"CCore Investments — SALNRESID_00ACH2P",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/cabo-verde-vista-mar-em-frente-a-praia-com-piscina-ginasio-vista-mar-apartamento-estudio-to-para-venda-em-santa-maria-ilha-do-sal/922243",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Mesmo projeto de SALNRESID_00ADVP3, mas 2.º andar e referência própria; não fundir."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-SALNRESID-00ADVP3",island:"Sal",municipality:"Sal",locality:"Entrada de Santa Maria",category:"Estúdio",type:"T0 / Estúdio",
    price:"94.900 EUR",alternatePrice:"",area:"37 m²",landArea:"",rooms:"",bathrooms:"1",
    features:"3.º andar; varanda; mobilado e equipado; ar condicionado e internet; empreendimento com piscinas, padel, ginásio, restaurante, bar e segurança 24 horas.",
    description:"Estúdio de 37 m² no 3.º andar de um novo empreendimento à entrada de Santa Maria. A ficha indica início de construção em setembro de 2026 e conclusão em março de 2028; confirmar fração e condições de gestão turística.",
    availability:"Anunciado em construção; conclusão prevista março de 2028; disponibilidade por confirmar",verification:"Nova referência individual em projeto agrupado; não contar como empreendimento separado",
    source:"CCore Investments — SALNRESID_00ADVP3",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/cabo-verde-vista-mar-em-frente-a-praia-com-piscina-ginasio-vista-mar-apartamento-estudio-to-para-venda-em-santa-maria-ilha-do-sal/922246",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Mesmo projeto de SALNRESID_00ACH2P, mas 3.º andar e referência própria; não fundir."
  },
  {
    id:"CV-IMO-BOAVISTA-SALREI-BVIIPLZRESIDENCE-00A17",island:"Boa Vista",municipality:"Boa Vista",locality:"Praia do Estoril, Sal Rei",category:"Estúdio",type:"T0 / Estúdio",
    price:"66.657 EUR",alternatePrice:"",area:"46,78 m²",landArea:"",rooms:"",bathrooms:"1",
    features:"1.º andar; empreendimento com 69 apartamentos em cinco pisos, cinco espaços comerciais, dois bares, piscina, lavandaria, dois elevadores e receção.",
    description:"Estúdio de 46,78 m² em construção junto à Praia do Estoril, Sal Rei. A ficha refere conclusão em 2028; confirmar fração, prazo e disponibilidade.",
    availability:"Anunciado em construção; conclusão prevista para 2028; disponibilidade atual por confirmar",verification:"Nova referência individual; pertence a projeto com várias unidades, não multiplicar sem códigos próprios",
    source:"CCore Investments — BVIIPLZRESIDENCE_00A1.7",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/cabo-verde-apartamento-t1-noco-para-venda-sal-rei-praia-do-estoril-ilha-da-boavista-apartamentos-para-venda-na-ilha-da-boavista-praia-do-estoril-vista-mar-em-fr/906798",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Projeto com 69 apartamentos; esta ficha corresponde a um estúdio individual no primeiro andar."
  },
  {
    id:"CV-IMO-SV-MINDELO-MATOTAMIND-02P3",island:"São Vicente",municipality:"São Vicente",locality:"Mindelo — localização costeira, zona exata a confirmar",category:"Apartamento",type:"T2",
    price:"190.500 EUR",alternatePrice:"",area:"127 m²",landArea:"",rooms:"2",bathrooms:"3",
    features:"3.º piso; duas suítes; varanda; garagem incluída; cozinha equipada; elevador; vista mar; em construção.",
    description:"Apartamento T2 novo de 127 m² em Mindelo, com duas suítes, garagem e vista mar. Conclusão prevista para o primeiro trimestre de 2028; confirmar localização exata, fração e disponibilidade.",
    availability:"Anunciado em construção; conclusão prevista 1.º trimestre de 2028; disponibilidade por confirmar",verification:"Nova referência CCore; endereço/bairro exato não discriminado no detalhe",
    source:"CCore Investments — MATOTAMIND_02P3",sourceUrl:"https://www.ccoreinvestments.com/detail-de-la-propriete/appartements-%C3%A0-vendre-neufs-appartements-1-chambre-%C3%A0-mindelo-%C3%AEle-de-s%C3%A3o-vicente-cap-vert-appartement-1-chambre-2-chambres-3-chambres-%C3%A0-vendre-nouvelle-construct/900274",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Não associar automaticamente a Alto Fortim, Chã de Alecrim ou outro empreendimento de Mindelo sem endereço e plantas."
  },
  {
    id:"CV-IMO-BOAVISTA-SALREI-APCORBV-01RC",island:"Boa Vista",municipality:"Boa Vista",locality:"Praia do Estoril, Sal Rei",category:"Apartamento",type:"T1",
    price:"90.000 EUR",alternatePrice:"",area:"55 m²",landArea:"",rooms:"1",bathrooms:"1",
    features:"Rés-do-chão; mobilado e equipado; terraço; a poucos passos da praia.",
    description:"Apartamento T1 de 55 m² na Praia do Estoril, Sal Rei, anunciado por 90.000 EUR. Confirmar condomínio, documentação e disponibilidade.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova referência CCore; comparar com ofertas T1 no Estoril antes de publicação",
    source:"CCore Investments — APCORBV_01RC",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamento-t2-para-venda-na-ilha-da-boavista-estoril-apartamentos-para-venda-na-ilha-da-boa-vista-cabo-verde-ilha-da-boavista-apartamento-t1-para-venda-usado-f/924139",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"O título e o detalhe identificam T1, embora o slug da URL contenha T2. Usar a tipologia da ficha detalhada, sujeita a confirmação."
  },
  {
    id:"CV-IMO-BOAVISTA-SALREI-CAMADPETBV-02P3J",island:"Boa Vista",municipality:"Boa Vista",locality:"Praia do Estoril, Sal Rei",category:"Apartamento",type:"Penthouse T2",
    price:"250.000 EUR",alternatePrice:"",area:"99,87 m²",landArea:"",rooms:"2",bathrooms:"1",
    features:"3.º andar; mobilado; rooftop com vista mar; condomínio indicado de 63 EUR/mês; a 50 metros da praia.",
    description:"Penthouse T2 de 99,87 m² na Praia do Estoril, Sal Rei, com rooftop e vista mar. Confirmar fração, custos de condomínio e disponibilidade.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova referência comercial; possível comparação com outras penthouses do Estoril, sem fusão automática",
    source:"CCore Investments — CAMADPETBV_02P3J",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamento-t2-para-venda-na-ilha-da-boavista-estoril-apartamentos-para-venda-na-ilha-da-boa-vista-cabo-verde-ilha-da-boavista/924041",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Comparar com a referência CCore CAMADPENT_02JP3 e com NH21 P1219: mesma zona e áreas aproximadas, mas códigos, edifícios e preços diferentes; manter como possível cruzamento até confirmar frações."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-ANTOY-02VP4",island:"Sal",municipality:"Sal",locality:"Centro de Santa Maria",category:"Apartamento",type:"T2",
    price:"130.000 EUR",alternatePrice:"",area:"55,9 m²",landArea:"",rooms:"2",bathrooms:"1",
    features:"4.º andar; varanda; elevador; cozinha equipada; edifício de 11 apartamentos T1/T2 em construção.",
    description:"Apartamento T2 novo de 55,9 m² no centro de Santa Maria, Sal. O projeto iniciou construção em março de 2026 e tem conclusão indicada para julho de 2027; confirmar fração e disponibilidade.",
    availability:"Anunciado em construção; conclusão prevista julho de 2027; disponibilidade por confirmar",verification:"Nova referência CCore; confirmar se a área é privativa ou bruta e a fração individual",
    source:"CCore Investments — ANTOY_02VP4",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamentos-para-venda-em-santa-maria-entrada-de-santa-maria-apartamento-estudio-t0-novo-para-venda-entrada-de-santa-maria-apartamentos-t0-t1-t2-novos-para-ven/925099",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A página refere 11 apartamentos no edifício. Não multiplicar unidades sem referências individuais."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-BRAIIII-0009RC",island:"Sal",municipality:"Sal",locality:"Praia António Sousa, Santa Maria",category:"Estúdio",type:"T0 / Estúdio",
    price:"102.900 EUR",alternatePrice:"",area:"36,6 m²",landArea:"",rooms:"",bathrooms:"1",
    features:"Terraço; mobilado e equipado; piscina comum; ginásio; segurança 24 horas; gerador e abastecimento de água independentes.",
    description:"Estúdio de 36,6 m² num empreendimento novo de 50 apartamentos na Praia António Sousa, Santa Maria. A conclusão é indicada para o primeiro trimestre de 2027; confirmar fração e regime de gestão.",
    availability:"Anunciado em construção; conclusão prevista 1.º trimestre de 2027; disponibilidade por confirmar",verification:"Nova referência individual em empreendimento agrupado; não multiplicar as 50 unidades sem fichas próprias",
    source:"CCore Investments — BRAIIII_0009RC",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamentos-para-venda-em-santa-maria-praia-antinio-de-sousa-t0-t1-t2-t3-penthouse-ilha-do-sal-cabo-verde/924790",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"O projeto oferece uso próprio ou gestão turística pelo promotor; não apresentar rentabilidade como garantida."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-CIDADELA-ATRM-02DRTP2",island:"Santiago",municipality:"Praia",locality:"Cidadela — Edifício 4, 1.º andar direito",category:"Apartamento",type:"T2",
    price:"136.943 EUR",alternatePrice:"",area:"122,92 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"Suíte; varanda privativa; elevador; piscina, jardins, parque infantil e segurança 24 horas no condomínio; em construção.",
    description:"Apartamento T2 de 122,92 m² no primeiro andar direito do Edifício 4, Cidadela, Praia. Faz parte de um empreendimento de oito edifícios e 150 apartamentos; confirmar fração e disponibilidade.",
    availability:"Anunciado em construção; disponibilidade atual por confirmar",verification:"Nova referência CCore; ligação ao grande empreendimento, sem contar todo o projeto como nova propriedade",
    source:"CCore Investments — ATRM_02DRTP2",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamento-t1-para-venda-na-ilha-de-santiago-cidade-da-praia-cabo-verde-apartamentos-para-venda-novos-t1-t2-t3-t4-duplex-ilha-de-santiago-praia-cabo-verde/924010",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A ficha apresenta plano de pagamentos até dezembro de 2028; não inferir conclusão antes do prazo."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-RDRG-ST-02ESQP1",island:"Sal",municipality:"Sal",locality:"Santa Maria",category:"Apartamento",type:"T2",
    price:"152.000 EUR",alternatePrice:"",area:"80 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"1.º andar esquerdo; varanda; piscina comum no rooftop; elevador; ar condicionado incluído; em construção.",
    description:"Apartamento T2 de 80 m² em novo empreendimento em Santa Maria, com piscina no rooftop. Confirmar nome/endereço exato do edifício, fração e disponibilidade.",
    availability:"Anunciado em construção; disponibilidade atual por confirmar",verification:"Nova referência CCore; projeto partilhado com outra unidade T2, não fundir por proximidade",
    source:"CCore Investments — RDRG_ST_02ESQP1",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamentos-para-venda-na-praia-antonio-sousa-santa-maria-cabo-verde-ilha-do-sal-apartamento-t2-para-venda-em-santa-maria-ilha-do-sal/923791",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A ficha identifica 1.º andar esquerdo. Manter separado de RDRG-ST_02DRTP1, 1.º andar direito, até confirmação de frações."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-RDRG-ST-02DRTP1",island:"Sal",municipality:"Sal",locality:"Santa Maria",category:"Apartamento",type:"T2",
    price:"150.000 EUR",alternatePrice:"",area:"80 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"1.º andar direito; varanda; piscina comum no rooftop; elevador; ar condicionado incluído; em construção.",
    description:"Apartamento T2 de 80 m² em novo empreendimento em Santa Maria, com piscina no rooftop. Confirmar nome/endereço exato do edifício, fração e disponibilidade.",
    availability:"Anunciado em construção; disponibilidade atual por confirmar",verification:"Nova referência CCore; projeto partilhado com outra unidade T2, não fundir por proximidade",
    source:"CCore Investments — RDRG-ST_02DRTP1",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamentos-para-venda-na-praia-antonio-sousa-santa-maria-cabo-verde-ilha-do-sal-apartamento-t2-para-venda-em-santa-maria-ilha-do-sal/923777",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A ficha identifica 1.º andar direito. Manter separado de RDRG_ST_02ESQP1, 1.º andar esquerdo; confirmar que não são versões da mesma fração."
  },
  {
    id:"CV-IMO-SAL-PALMEIRA-LOTEDAJIN-60294",island:"Sal",municipality:"Sal",locality:"Vila Verde, Palmeira",category:"Terreno",type:"Lote urbano",
    price:"90.000 EUR",alternatePrice:"",area:"602,94 m²",landArea:"602,94 m²",rooms:"",bathrooms:"",
    features:"Certidão de identificação predial atualizada e situação fiscal regularizada segundo o anúncio; perto da costa; viabilidade de construção depende de licenciamento.",
    description:"Lote urbano de 602,94 m² em Vila Verde, Palmeira, Sal. A agência indica certidão predial atualizada e situação fiscal regularizada; confirmar parâmetros urbanísticos e disponibilidade.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova referência CCore; documentação anunciada deve ser conferida diretamente",
    source:"CCore Investments — LOTEDAJIN_PALMEIRA",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/terrenos-para-venda-em-santa-maria-lotes-de-terrenos-para-venda-praia-antonio-sousa-ilha-do-sal/917870",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Não fundir com o lote LOTE_PALMEIRAVVED de 305,85 m²: referências e áreas diferentes."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-LOTESANTIAGO-123358",island:"Santiago",municipality:"Praia",locality:"Achada de Santo António / Praia Sul — localização a reconciliar",category:"Terreno",type:"Terreno urbano para uso industrial não poluente",
    price:"1.000.000 EUR",alternatePrice:"",area:"1.233,58 m²",landArea:"1.233,58 m²",rooms:"",bathrooms:"",
    features:"Entre Rua n.º 3126 e Rua n.º 3130; classe de espaço urbana estruturante; uso indicado para indústria não poluente.",
    description:"Terreno urbano de 1.233,58 m² anunciado pela CCore como Praia Sul, mas o detalhe localiza-o em Achada de Santo António. Confirmar endereço, uso permitido, limites e valor.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova referência CCore; divergência entre título/localidade e detalhe deve ser resolvida",
    source:"CCore Investments — LOTESANTIAGO_PRAIA",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/terrenos-para-venda-em-santa-maria-lotes-de-terrenos-para-venda-praia-antonio-sousa-ilha-do-sal/917484",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A página usa título 'Praia Sul' e descrição/endereço Achada de Santo António. Não normalizar a localização sem confirmação documental."
  },
  {
    id:"CV-IMO-SAL-PALMEIRA-LOTEPALMEIRAVVED-30585",island:"Sal",municipality:"Sal",locality:"Palmeira",category:"Terreno",type:"Lote urbano para habitação",
    price:"55.000 EUR",alternatePrice:"",area:"305,85 m² (índice arredonda para 305 m²)",landArea:"305,85 m²",rooms:"",bathrooms:"",
    features:"Duas frentes para via pública; forma regular aproximada 21,5 m × 14 m; rés-do-chão + 1.º andar indicados; taxa de ocupação 46%.",
    description:"Lote urbano de 305,85 m² em Palmeira, Sal, anunciado para habitação. Confirmar parâmetros urbanísticos, limites, documentação e disponibilidade.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova referência CCore; não fundir com outro lote de Palmeira de 602,94 m²",
    source:"CCore Investments — LOTE_PALMEIRAVVED",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/terrenos-para-venda-em-santa-maria-lotes-de-terrenos-para-venda-praia-antonio-sousa-ilha-do-sal/916918",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A página detalhada indica 305,85 m²; a listagem resumida mostra 305 m². Preservar a medida detalhada e a diferença de arredondamento."
  },
  {
    id:"CV-IMO-BOAVISTA-SALREI-NH21-P1231",island:"Boa Vista",municipality:"Boa Vista",locality:"Vila Cabral / Praia Cabral, Sal Rei",category:"Apartamento",type:"T1",
    price:"120.000 EUR",alternatePrice:"",area:"68 m²",landArea:"",rooms:"1",bathrooms:"1",
    features:"1.º andar; mobilado e equipado; renovado; varanda com vista mar; estacionamento aberto.",
    description:"Apartamento T1 de 68 m² no edifício Cá Marta, Vila Cabral, Sal Rei, em primeira linha da Praia Cabral. Confirmar condomínio, documentação e disponibilidade.",
    availability:"Anúncio recente; disponibilidade atual por confirmar",verification:"Nova referência NH21; comparar com ofertas de mesma zona sem fundir por proximidade",
    source:"NH21 Investment — P1231",sourceUrl:"https://www.nh21investment.com/listings/apartarment-ca-marta-cabralbeach-salrei-boavista-p1231/",secondarySource:"",secondaryUrl:"",
    contact:"+238 971 7077 / investourcaboverde@gmail.com",photos:"",notes:"A página indica apartamento renovado e totalmente mobilado. Não assumir rendimento de arrendamento."
  },
  {
    id:"CV-IMO-BOAVISTA-SALREI-NH21-P1230",island:"Boa Vista",municipality:"Boa Vista",locality:"Estoril, Sal Rei — edifício Beach House",category:"Apartamento",type:"T2",
    price:"215.000 EUR",alternatePrice:"",area:"89 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"1.º andar; varanda com vista para a Praia do Estoril; cozinha mobilada sem eletrodomésticos; estacionamento aberto.",
    description:"Apartamento T2 de 89 m² no edifício Beach House, Estoril, Sal Rei. A vista mar é parcialmente obstruída por uma árvore, segundo o anúncio; confirmar situação e disponibilidade.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova referência NH21; confirmar vista, fração e estado atual",
    source:"NH21 Investment — P1230",sourceUrl:"https://www.nh21investment.com/listings/apartment-beachhouse-estoril-salrei-boavista-p1230/?lang=pt-pt",secondarySource:"",secondaryUrl:"",
    contact:"+238 971 7077 / info@nh21investments.com",photos:"",notes:"Não confundir com penthouse no edifício Artice (P1219) nem com outras ofertas do Estoril."
  },
  {
    id:"CV-IMO-BOAVISTA-SALREI-NH21-P1219",island:"Boa Vista",municipality:"Boa Vista",locality:"Estoril, Sal Rei — edifício Artice Residencial",category:"Apartamento",type:"Penthouse T2",
    price:"230.000 EUR",alternatePrice:"",area:"Área interior não indicada no resumo; terraço privado no 5.º piso",landArea:"",rooms:"2",bathrooms:"2",
    features:"4.º andar; suíte; dois pequenos terraços; cobertura privada com vista mar, pérgula, churrasqueira e WC/lavandaria.",
    description:"Penthouse T2 no edifício Artice Residencial, Estoril, Sal Rei, com terraço privado no piso superior. Confirmar áreas, condomínio, fração e disponibilidade.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova referência NH21; comparar com outras penthouses do Estoril, sem fusão automática",
    source:"NH21 Investment — P1219",sourceUrl:"https://www.nh21investment.com/listings/penthouse-with-private-terrace-and-sea-views-p1219/?lang=pt-pt",secondarySource:"",secondaryUrl:"",
    contact:"+238 971 7077 / info@nh21investments.com",photos:"",notes:"Manter separado de CCore CAMADPETBV_02P3J e CAMADPENT_02JP3 até confirmar edifício e fração."
  },
  {
    id:"CV-IMO-BOAVISTA-SALREI-NH21-ULTRA-PJ14",island:"Boa Vista",municipality:"Boa Vista",locality:"Av. dos Pescadores / Ultra Fishmarket, Sal Rei",category:"Projeto imobiliário / Apartamentos",type:"Projeto Ultra — apartamentos T0, T1 e duplex T2 em vários pisos",
    price:"A partir de 85.000 EUR; unidades individuais com preços diferentes",alternatePrice:"",area:"T0 40,5 m²; T1 87,5 m²; duplex T2 85,5 m²; penthouse T2 176 m² (conforme páginas por piso)",landArea:"",rooms:"0–2",bathrooms:"",
    features:"Projeto em construção/off-plan; unidades com vistas para o oceano e Praia de Cabral; páginas por piso discriminam apartamentos e disponibilidades individuais.",
    description:"Projeto residencial Ultra, referência PJ14, no centro de Sal Rei, Boa Vista. As páginas da NH21 discriminam várias unidades por piso; registar como projeto agrupado até cruzar cada unidade e respetiva fração.",
    availability:"Parcialmente anunciado para venda; disponibilidade por unidade deve ser confirmada",verification:"Nova referência de projeto; não multiplicar as unidades sem IDs/frações individuais e confirmação atual",
    source:"NH21 Investment — Ultra PJ14",sourceUrl:"https://www.nh21investment.com/listings/ultra-third-floor-apartments-salrei-boavista-pj14/?lang=pt-pt",secondarySource:"NH21 — primeiro andar",secondaryUrl:"https://www.nh21investment.com/listings/ultra-first-floor-apartments-salrei-boavista-pj14/?lang=pt-pt",
    contact:"+238 971 7077 / info@nh21investments.com",photos:"",notes:"No 3.º piso a página lista dois T1 de 87,5 m², um duplex T2 de 85,5 m² e dois estúdios de 40,5 m². Há ainda páginas separadas para os outros pisos; não somar como unidades novas até reconciliação integral."
  },
  {
    id:"CV-IMO-BOAVISTA-SALREI-NH21-BEACHLIVING-PJ8",island:"Boa Vista",municipality:"Boa Vista",locality:"Ribeirinha / Praia Cabral, Sal Rei",category:"Projeto imobiliário / Apartamentos",type:"Beach Living Residences — projeto com estúdios, T1, T2 e penthouses",
    price:"A partir de 48.000–49.000 EUR nos pisos standard; penthouses a partir de 120.000 EUR",alternatePrice:"",area:"Varia por unidade; 29 apartamentos anunciados em cinco pisos",landArea:"",rooms:"0–2",bathrooms:"",
    features:"Projeto em construção; varandas/terraços privados; vistas mar em muitas unidades; elevador; 29 apartamentos no total segundo a descrição do projeto.",
    description:"Projeto Beach Living Residences, na Ribeirinha, entre o centro de Sal Rei e a Praia de Cabral. A NH21 apresenta fichas por piso, incluindo quatro penthouses no último piso; confirmar cada fração antes de criar registos individuais.",
    availability:"Várias unidades anunciadas; disponibilidade atual por piso e fração a confirmar",verification:"Nova referência de projeto; manter agrupada e não contar cada unidade sem IDs e mapa atualizado",
    source:"NH21 Investment — Beach Living PJ8",sourceUrl:"https://www.nh21investment.com/projects-cape-verde/beach-living-boavista/",secondarySource:"NH21 — página do 4.º piso",secondaryUrl:"https://www.nh21investment.com/listings/beach-living-fourth-floor-boavista-salrei-cabralbeach-pj8/",
    contact:"+238 971 7077 / info@nh21investments.com",photos:"",notes:"A página do 4.º piso detalha quatro apartamentos com terraços privados; o projeto é descrito como 29 apartamentos em cinco pisos. Não somar os anúncios por piso como imóveis físicos adicionais."
  },

  {
    id:"CV-IMO-SANTIAGO-PRAIA-CIDADELA-DUAG-02P3B08",island:"Santiago",municipality:"Praia",locality:"Cidadela",category:"Apartamento",type:"T2",
    price:"197.418 EUR",alternatePrice:"",area:"116 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"Dois quartos com casa de banho privativa; varanda; condomínio privado com piscina, ginásio, jardins, segurança e elevador.",
    description:"Apartamento T2 de 116 m² na Cidadela, Praia, anunciado pela CCore como parte do condomínio privado de 84 apartamentos e 32 villas. Confirmar bloco, fração, disponibilidade e se coincide com alguma unidade já pesquisada do mesmo empreendimento.",
    availability:"Anunciado em construção; disponibilidade atual por confirmar",verification:"Nova referência individual dentro do condomínio Cidadela; possível ligação a outras referências DUAG/DUA, não fundir sem fração",
    source:"CCore Investments — DUAG_02P3B08",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamento-t2-novo-para-venda-ilha-de-santiago-cidade-da-praia-cabo-verde/849867",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A página repete o projeto de 84 apartamentos e 32 villas associado a DUA_002A02P1. Registar como unidade individual distinta, sem contar o projeto novamente."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-PALMAREJOBAIXO-ROMAURO-02P1",island:"Santiago",municipality:"Praia",locality:"Palmarejo de Baixo",category:"Apartamento",type:"T2",
    price:"126.967 EUR",alternatePrice:"",area:"65,85 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"1.º andar; suíte; varanda; cozinha equipada; rooftop com piscina; elevador; condomínio com estacionamento monitorizado.",
    description:"Apartamento T2 de 65,85 m² em Palmarejo de Baixo, Praia, num novo condomínio com piscina no rooftop. Conclusão indicada para fevereiro de 2027; confirmar fração e disponibilidade.",
    availability:"Anunciado em construção; conclusão prevista fevereiro de 2027; disponibilidade por confirmar",verification:"Nova referência CCore; comparar com outros T2 de Palmarejo de Baixo sem fusão por bairro",
    source:"CCore Investments — ROM_AURO_02P1",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamentos-para-venda-novos-em-palmarejo-de-baixo-nova-constru%C3%A7ao-apartamento-t2-para-venda-na-ilha-de-santiago-cabo-verde-nova-constru%C3%A7ao-palmarejo-baixo/903889",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A ficha descreve uma unidade T2 individual. Não confundir com o T3 Palmarejo Grande/Blocos já presente noutros cruzamentos."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-CIDADELA-ESPER-02B5P",island:"Santiago",municipality:"Praia",locality:"Cidadela",category:"Apartamento",type:"T2",
    price:"123.000 EUR",alternatePrice:"",area:"107,96 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"5.º andar; suíte; varanda; piscina no rooftop; elevador; pré-instalação de ar condicionado; projeto de 15 apartamentos T1/T2.",
    description:"Apartamento T2 de 107,96 m² no 5.º andar de um edifício com 15 apartamentos e piscina no rooftop, na Cidadela, Praia. A conclusão estava indicada para dezembro de 2026; confirmar se foi concluído e se permanece disponível.",
    availability:"Por confirmar — prazo de conclusão publicado é dezembro de 2026",verification:"Nova referência CCore; possível proximidade a outros projetos da Cidadela, mas projeto descrito com 15 unidades",
    source:"CCore Investments — ESPER_02B5P",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/apartamento-t2-novo-para-venda-ilha-de-santiago-cidade-da-praia-cabo-verde/849933",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Não assumir que pertence ao condomínio de 84 apartamentos/32 villas: a página descreve um edifício de 15 unidades. Confirmar morada e promotor."
  },
  {
    id:"CV-IMO-BOAVISTA-SALREI-BVIRESIDENCE-01P33-3",island:"Boa Vista",municipality:"Boa Vista",locality:"Praia do Estoril, Sal Rei",category:"Apartamento",type:"T1",
    price:"128.000 EUR",alternatePrice:"",area:"65,63 m²",landArea:"",rooms:"1",bathrooms:"1",
    features:"3.º andar; varanda; empreendimento com piscina e ginásio; em construção.",
    description:"Apartamento T1 de 65,63 m² no terceiro andar de um empreendimento na Praia do Estoril, Sal Rei. Confirmar nome do edifício, fração, conclusão e disponibilidade.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova referência CCore; comparar com outros empreendimentos do Estoril sem fundir por localização",
    source:"CCore Investments — BVIRESIDENCE_01P33.3",sourceUrl:"https://www.ccoreinvestments.com/pt/detalhe-propriedade/cabo-verde-apartamento-t1-noco-para-venda-sal-rei-praia-do-estoril-ilha-da-boavista-apartamentos-para-venda-na-ilha-da-boavista-praia-do-estoril-vista-mar-em-fr/907256",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Não confundir com o estúdio BVIIPLZRESIDENCE_00A1.7 ou o T1 BVIIPLZRESIDENCE_01A1.12; códigos e áreas diferentes."
  },
  {
    id:"CV-IMO-BOAVISTA-SALREI-BVIIPLZRESIDENCE-01A112",island:"Boa Vista",municipality:"Boa Vista",locality:"Praia do Estoril, Sal Rei",category:"Apartamento",type:"T1",
    price:"115.495 EUR",alternatePrice:"",area:"82,5 m²",landArea:"",rooms:"1",bathrooms:"1",
    features:"Apartamento em construção em empreendimento com piscina no rooftop; junto à Praia do Estoril.",
    description:"Apartamento T1 de 82,5 m² no empreendimento BII Plaza, em frente à Praia do Estoril, Sal Rei. Confirmar piso, fração, conclusão e disponibilidade atual.",
    availability:"Anunciado em construção; disponibilidade atual por confirmar",verification:"Nova referência individual; ligação ao projeto BII Plaza, não contar como empreendimento adicional",
    source:"CCore Investments — BVIIPLZRESIDENCE_01A1.12",sourceUrl:"https://www.ccoreinvestments.com/pt/detalhe-propriedade/cabo-verde-apartamento-t1-noco-para-venda-sal-rei-praia-do-estoril-ilha-da-boavista-apartamentos-para-venda-na-ilha-da-boavista-praia-do-estoril-vista-mar-em-fr/907554",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Mesmo empreendimento amplo que BVIIPLZRESIDENCE_00A1.7; esta é outra tipologia/referência comercial. Não fundir."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-CONDM-002B1P",island:"Sal",municipality:"Sal",locality:"Santa Maria",category:"Apartamento",type:"T2",
    price:"150.000 EUR",alternatePrice:"",area:"79,12 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"1.º andar; duas varandas; piscina comum de 40 m²; mobilado; condomínio privado com 54 frações T0/T1/T2.",
    description:"Apartamento T2 de 79,12 m² no primeiro andar de um condomínio privado em Santa Maria, com piscina comum. O anúncio indica início de obra em setembro de 2026 e entrega em setembro de 2028; confirmar fração e disponibilidade.",
    availability:"Anunciado em construção; entrega indicada setembro de 2028; disponibilidade por confirmar",verification:"Nova referência individual; projeto de 54 frações, não multiplicar sem identificação individual",
    source:"CCore Investments — CONDM_002B1P",sourceUrl:"https://www.ccoreinvestments.com/pt/detalhe-propriedade/aparatmentos-para-venda-em-santa-maria-novos-apartamento-estudio-t0-novo-na-praia-antonio-sousa-santa-maria-ilha-do-sal-apartamento-novo-com-oiscina-pra-venda-n/848029",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"O detalhe discrimina 79,12 m². Confirmar se o apartamento é entregue mobilado, como refere o anúncio."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-CONDM-001PC",island:"Sal",municipality:"Sal",locality:"Santa Maria",category:"Apartamento",type:"T1",
    price:"112.500 EUR",alternatePrice:"",area:"51,07 m²",landArea:"",rooms:"1",bathrooms:"1",
    features:"1.º andar; varanda; piscina comum; mobilado; condomínio privado com 54 frações T0/T1/T2.",
    description:"Apartamento T1 de 51,07 m² no primeiro andar de um condomínio privado em Santa Maria, com piscina comum. O anúncio indica início de obra em setembro de 2026 e entrega em setembro de 2028; confirmar fração e disponibilidade.",
    availability:"Anunciado em construção; entrega indicada setembro de 2028; disponibilidade por confirmar",verification:"Nova referência individual no mesmo projeto de CONDM_002B1P; não fundir as frações",
    source:"CCore Investments — CONDM_001PC",sourceUrl:"https://www.ccoreinvestments.com/detalhe-propriedade/aparatmentos-para-venda-em-santa-maria-novos-apartamento-estudio-t0-novo-na-praia-antonio-sousa-santa-maria-ilha-do-sal-apartamento-novo-com-oiscina-pra-venda-n/845819",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Mesmo condomínio de 54 frações da referência CONDM_002B1P, mas tipologia T1 e referência próprias."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-PRANTSOUS-02",island:"Sal",municipality:"Sal",locality:"Praia António Sousa, Santa Maria",category:"Apartamento",type:"T2 usado",
    price:"145.000 EUR",alternatePrice:"",area:"80 m²",landArea:"",rooms:"2",bathrooms:"1",
    features:"1.º piso; varanda frontal; mobilado e equipado; perto da praia.",
    description:"Apartamento T2 usado de 80 m² na Praia António Sousa, Santa Maria, mobilado e equipado. Confirmar estado, fração, condomínio e disponibilidade.",
    availability:"Anunciado para venda; disponibilidade atual por confirmar",verification:"Nova referência CCore; comparar com outros T2 na mesma zona, sem fusão automática",
    source:"CCore Investments — PRANTSOUS_02",sourceUrl:"https://www.ccoreinvestments.com/detail-de-la-propriete/ile-de-sal-cap-vert-appartement-3-chambres-a-vendre-avec-terrasse-et-balcon-au-rez-de-chaussee-santa-maria-ile-sal-acbo-verde-appartement-doccasion-2-chambres-a/900273",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A página descreve um apartamento usado e mobilado, distinto dos projetos em construção na Praia António Sousa."
  },
  {
    id:"CV-IMO-SAL-SANTAMARIA-CASCAMP-000P2",island:"Sal",municipality:"Sal",locality:"Centro de Santa Maria",category:"Estúdio",type:"T0 / Estúdio",
    price:"138.000 EUR",alternatePrice:"",area:"41,77 m²",landArea:"",rooms:"",bathrooms:"1",
    features:"2.º andar; cozinha equipada; varanda; empreendimento em fase final de conclusão.",
    description:"Estúdio novo de 41,77 m² no centro de Santa Maria, no segundo andar de um empreendimento em fase final de conclusão. Confirmar entrega, fração e disponibilidade.",
    availability:"Anunciado em fase final de conclusão; disponibilidade atual por confirmar",verification:"Nova referência CCore; validar se obra foi concluída e se anúncio continua ativo",
    source:"CCore Investments — CASCAMP_000P2",sourceUrl:"https://www.ccoreinvestments.com/detail-de-la-propriete/nouveaux-studios-a-vendre-a-santa-maria-ile-de-sal-cap-vert-appartements-a-vendre-a-lile-de-sal-santa-maria-cap-vert-nouveaux-appartements-a-vendre-t0-t1-t2-t3-/900311",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"A página descreve possibilidade de arrendamento particular, sem garantir rendimentos."
  },
  {
    id:"CV-IMO-SANTIAGO-PRAIA-CIDADELA-DUAG-01C10P3C2",island:"Santiago",municipality:"Praia",locality:"Cidadela",category:"Apartamento",type:"T1",
    price:"119.900 EUR",alternatePrice:"",area:"76 m²",landArea:"",rooms:"1",bathrooms:"1",
    features:"Varanda; orientação noroeste; acesso direto da sala e quarto à varanda; piscina e ginásio no condomínio.",
    description:"Apartamento T1 de 76 m² na Cidadela, Praia, integrado no grande condomínio descrito pela CCore com 84 apartamentos e 32 villas. Confirmar bloco, fração e disponibilidade.",
    availability:"Anunciado em construção; disponibilidade atual por confirmar",verification:"Nova referência individual do condomínio Cidadela; possível ligação às referências DUA/DUAVILL já registadas",
    source:"CCore Investments — DUAG_01C10P3C2",sourceUrl:"https://www.ccoreinvestments.com/detail-de-la-propriete/appartements-%C3%A0-vendre-nouveaux-t1-t2-t3-t4-penthouses-%C3%AEle-santiago-ville-de-praia-cap-vert-citadelle-nouvel-appartement-en-construction-avec-piscine-salle-de-sp/905884",secondarySource:"",secondaryUrl:"",
    contact:"+238 998 9559 / geral@ccoreinvestments.com",photos:"",notes:"Mesmo condomínio geral de DUA_002A02P1 e DUAG_02P3B08; não contar o projeto como uma nova propriedade física."
  },

  {
    id:"CV-IMO-SV-MINDELO-LAZARETO-LASROCHAS-T2-65M2",island:"São Vicente",municipality:"São Vicente",locality:"Aparthotel Las Rochas, Lazareto, Mindelo",category:"Apartamento",type:"T2 mobilado",
    price:"145.000 EUR / 15.988.425 CVE",alternatePrice:"",area:"65 m²",landArea:"",rooms:"2",bathrooms:"1",
    features:"5.º andar; mobilado e equipado; vista oceano e Monte Cara; estacionamento na garagem subterrânea; piscina comum e elevador.",
    description:"Apartamento T2 de 65 m² no 5.º andar do Aparthotel Las Rochas, Lazareto, Mindelo. Confirmar condomínio, estado, fração e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade individual; distinto da oferta T2 de 81 m² no 4.º andar, mas confirmar fração",
    source:"AMICV — T2 Las Rochas, 5.º andar",sourceUrl:"https://amicv.cv/property/t2-lasrochas-5/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"A página descreve 65 m², 5.º andar e preço 145.000 EUR. Manter separado do T2 de 81 m²/4.º andar e do T1 de 3.º andar; confirmar números de fração."
  },
  {
    id:"CV-IMO-SV-MINDELO-CHAALECRIM-T2-GROUP",island:"São Vicente",municipality:"São Vicente",locality:"Chã de Alecrim, Mindelo",category:"Projeto / Apartamentos",type:"Dois apartamentos T2 — 1.º e 2.º andar",
    price:"74.336 EUR / 8.200.000 CVE por unidade, conforme anúncio; confirmar",alternatePrice:"",area:"Não indicada",landArea:"",rooms:"2",bathrooms:"1",
    features:"Duas unidades T2 anunciadas no mesmo prédio; cozinha open space; sala de jantar e estar; varanda.",
    description:"A AMICV anuncia dois apartamentos T2 em Chã de Alecrim, um no primeiro e outro no segundo andar. Registar como oferta agrupada até obter áreas, frações e confirmação do preço por unidade.",
    availability:"Página indica duas unidades disponíveis; disponibilidade atual por confirmar",verification:"Nova oportunidade agrupada; não criar duas fichas de imóvel físico sem números de fração",
    source:"AMICV — T2 Chã de Alecrim",sourceUrl:"https://amicv.cv/property/t1-t2-cha-de-alecrim/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / info@amicv.cv",photos:"",notes:"A página apresenta preço 8.200.000 CVE/74.336 EUR, mas não esclarece explicitamente se é por unidade ou para ambas. Confirmar com a agência."
  },
  {
    id:"CV-IMO-SV-MINDELO-AV12SETEMBRO-APT0022SX06",island:"São Vicente",municipality:"São Vicente",locality:"Avenida 12 de Setembro, Fonte Cónego, Mindelo",category:"Apartamento",type:"Penthouse T2",
    price:"161.883 EUR / 17.850.000 CVE",alternatePrice:"",area:"111 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"6.º andar; terraço panorâmico com vista para Mindelo e Monte Cara; elevador; suíte e varanda.",
    description:"Penthouse T2 de 111 m² na Avenida 12 de Setembro, perto do Estádio Adérito Sena, Mindelo. A página diz que era a última unidade disponível; confirmar se continua à venda.",
    availability:"Anúncio indica última unidade; disponibilidade atual por confirmar",verification:"Nova referência individual AMICV; confirmar estado comercial recente",
    source:"AMICV — referência APT-0022-SX-06",sourceUrl:"https://amicv.cv/property/t2-t3-avenida-12-de-setembro/",secondarySource:"",secondaryUrl:"",
    contact:"AMICV — contacto através da página do anúncio",photos:"",notes:"A página agrupa tipologias T2/T3, mas identifica esta oferta final como penthouse T2 no 6.º andar."
  },
  {
    id:"CV-IMO-SV-CALHAU-MARTINIRESORT-VIVT2",island:"São Vicente",municipality:"São Vicente",locality:"Martini Resort, Calhau",category:"Moradia / Vila",type:"Vivenda T2",
    price:"136.035–136.036 EUR / 15.000.000 CVE",alternatePrice:"",area:"150 m²",landArea:"",rooms:"2",bathrooms:"3",
    features:"Condomínio fechado; piscina privada automatizada; acesso direto à praia; mobilada e equipada; ar condicionado; terraço e área exterior.",
    description:"Vivenda T2 de 150 m² no Martini Resort, Calhau, com piscina privada e acesso à praia. As páginas AMICV apresentam uma diferença de um euro no preço; confirmar o valor atual e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade; duas páginas AMICV parecem referir a mesma vivenda, não contar como dois imóveis",
    source:"AMICV — Vivenda T2 Martini Resort",sourceUrl:"https://amicv.cv/property/vivenda-t2-martini-resort-com-piscina-3/",secondarySource:"AMICV — versão mobilada",secondaryUrl:"https://amicv.cv/property/vivenda-t2-martini-resort-com-piscina-mobiliada/",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"As páginas mostram 136.035 EUR e 136.036 EUR, mas ambas indicam 15.000.000 CVE e 150 m²; tratar como uma única oferta."
  },
  {
    id:"CV-IMO-SV-CALHAU-MORADIA-T3T1-564M2",island:"São Vicente",municipality:"São Vicente",locality:"Calhau",category:"Moradia / Investimento",type:"Moradia com duas unidades independentes T3 + T1",
    price:"Sob consulta; índice AMICV também apresenta 475.000 EUR — confirmar",alternatePrice:"",area:"Terreno 564 m²; áreas privativas aproximadas 120 m² (T3) + 50 m² (T1)",landArea:"564 m²",rooms:"4",bathrooms:"4",
    features:"A 30 metros da praia; duas entradas independentes; T3 no rés-do-chão e T1 no primeiro andar; estacionamento para três veículos; mobiliada.",
    description:"Moradia T3+T1 no Calhau, São Vicente, com terreno de 564 m² e duas unidades habitacionais independentes. A página detalhada apresenta preço sob consulta, enquanto o índice AMICV lista 475.000 EUR; confirmar preço e disponibilidade.",
    availability:"Anunciado para compra; preço e disponibilidade por confirmar",verification:"Nova oportunidade; divergência de preço entre detalhe e índice",
    source:"AMICV — Moradia T3+T1 Calhau",sourceUrl:"https://amicv.cv/property/moradia-t3t1-calhau-30m-da-praia/",secondarySource:"Índice AMICV Calhau",secondaryUrl:"https://amicv.cv/city/calhau/",
    contact:"+238 231 4867 / +324 858 27973",photos:"",notes:"Uma propriedade com duas unidades independentes; não criar duas moradias físicas sem frações/documentos separados."
  },
  {
    id:"CV-IMO-SV-BAIADASGATAS-VIVT4-326M2",island:"São Vicente",municipality:"São Vicente",locality:"Baía das Gatas",category:"Moradia",type:"Vivenda T3+1 (título comercial T4)",
    price:"280.000 EUR / 30.874.200 CVE",alternatePrice:"",area:"326 m²",landArea:"",rooms:"4",bathrooms:"3",
    features:"Dois pisos; garagem; ar condicionado; escritório; boas condições; vendida sem mobília segundo a ficha.",
    description:"Vivenda T3+1 de 326 m² na Baía das Gatas, São Vicente, anunciada como T4. Confirmar estado, documentação e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova referência individual AMICV; comparação com outros imóveis da Baía das Gatas pendente",
    source:"AMICV — Vivenda T4 Baía das Gatas, VIV-0048-EX-05",sourceUrl:"https://amicv.cv/property/vivenda-t4-baia-das-gatas/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4620",photos:"",notes:"A descrição detalhada chama-lhe T3+1, enquanto o título e os metadados dizem T4; preservar a divergência."
  },
  {
    id:"CV-IMO-SV-BAIADASGATAS-VIVT3-320M2",island:"São Vicente",municipality:"São Vicente",locality:"Baía das Gatas",category:"Moradia",type:"Vivenda T3 em construção",
    price:"127.000 EUR / 14.003.655 CVE",alternatePrice:"",area:"320 m²",landArea:"",rooms:"3",bathrooms:"3",
    features:"Duas suítes; três casas de banho; garagem; obra por terminar, permitindo ao comprador personalizar acabamentos.",
    description:"Vivenda T3 em construção na Baía das Gatas, com 320 m². O anúncio indica que o comprador pode concluir e personalizar a obra; confirmar estágio atual e licenças.",
    availability:"Anunciado para compra; estado atual da obra e disponibilidade por confirmar",verification:"Nova referência individual AMICV",
    source:"AMICV — referência VIV-0052-EX-05",sourceUrl:"https://amicv.cv/property/vivenda-t2-baia-das-gatas-em-construcao/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4620",photos:"",notes:"O slug do URL contém T2, mas o título e o detalhe identificam T3; preservar esta divergência."
  },
  {
    id:"CV-IMO-SV-BAIADASGATAS-DUPLEXT3",island:"São Vicente",municipality:"São Vicente",locality:"Baía das Gatas",category:"Moradia / Duplex",type:"Duplex T3",
    price:"108.828 EUR / 12.000.000 CVE",alternatePrice:"",area:"Não indicada",landArea:"",rooms:"3",bathrooms:"3",
    features:"Rés-do-chão com cozinha/sala open space, despensa, WC e pátio; primeiro andar com suíte e dois quartos; possibilidade de estacionamento interno.",
    description:"Duplex T3 novo na Baía das Gatas. A página fala em duplexes no plural, sem identificar fração individual; manter como oferta agrupada até obter números de unidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade agrupada; não multiplicar sem identificação das unidades",
    source:"AMICV — Duplex T3 Baía das Gatas",sourceUrl:"https://amicv.cv/property/duplex-t3-baia-das-gatas/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"Não confundir com o Duplex T3 Norte de Baía de 70 m², já registado; este anúncio não indica área."
  },
  {
    id:"CV-IMO-SV-LAZARETO-LASROCHAS-T1-3FLOOR",island:"São Vicente",municipality:"São Vicente",locality:"Aparthotel Las Rochas, Lazareto, Mindelo",category:"Apartamento",type:"T1 mobilado",
    price:"100.000 EUR / 11.026.500 CVE",alternatePrice:"",area:"Não indicada",landArea:"",rooms:"1",bathrooms:"1",
    features:"3.º andar; mobilado e equipado; vista oceano e Monte Cara; estacionamento em garagem; piscina comum e elevador.",
    description:"Apartamento T1 no 3.º andar do Aparthotel Las Rochas, Lazareto, Mindelo, mobilado e equipado. Confirmar área, fração, condomínio e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova referência de unidade; não confundir com T2 de 65 m² ou 81 m² no mesmo aparthotel",
    source:"AMICV — T1 Las Rochas",sourceUrl:"https://amicv.cv/property/t1-las-rochas-vista-oceano/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"A página não apresenta área nem número de fração; não inventar esses dados."
  },
  {
    id:"CV-IMO-SV-LAZARETO-MORADIAAMARELA-T10",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto, Mindelo",category:"Moradia / Edifício residencial",type:"Moradia T10 dividida em três unidades",
    price:"345.000 EUR / 38.041.425 CVE",alternatePrice:"",area:"446,56 m²",landArea:"",rooms:"10",bathrooms:"6",
    features:"Pátio e garagem; cave com apartamento T2; rés-do-chão T3; duplex T5 no primeiro andar com terraço panorâmico; exterior recentemente pintado.",
    description:"Moradia T10 de 446,56 m² em Lazareto, Mindelo, já dividida em dois apartamentos e um duplex. Confirmar legalização das unidades, áreas, estado e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade; uma propriedade com três unidades internas, não três imóveis físicos automaticamente",
    source:"AMICV — Moradia Amarela T10 Lazareto",sourceUrl:"https://amicv.cv/property/moradia-amarela-lazareto/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"Não somar as três unidades internas como imóveis independentes sem confirmação de frações autónomas."
  },
  {
    id:"CV-IMO-SV-LAZARETO-DUPLEXT4-270M2",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto, Mindelo",category:"Apartamento",type:"Duplex T4",
    price:"195.000 EUR / 21.501.224 CVE",alternatePrice:"",area:"270 m²",landArea:"",rooms:"4",bathrooms:"4",
    features:"3.º andar; vista panorâmica 360°; varanda em todo o piso; mobilado e equipado; edifício de 2008 remodelado em julho de 2023.",
    description:"Apartamento duplex T4 de 270 m² em Lazareto, Mindelo, mobilado e equipado, com vista panorâmica e varanda em todo o piso. Confirmar disponibilidade e custos de condomínio.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova referência individual AMICV",
    source:"AMICV — referência APT-0031-EX-07",sourceUrl:"https://amicv.cv/property/duplex-t4-lazareto-vista-mar/",secondarySource:"",secondaryUrl:"",
    contact:"+238 952 2747",photos:"",notes:"A página descreve dois níveis internos no mesmo duplex; contar como uma unidade."
  },
  {
    id:"CV-IMO-SV-LAZARETO-VIVENDAT2DELUXE-303M2",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto, Mindelo",category:"Moradia / Vila",type:"Vivenda T2 deluxe",
    price:"280.000 EUR / 30.874.200 CVE",alternatePrice:"",area:"303 m²",landArea:"",rooms:"2",bathrooms:"3",
    features:"Duas suítes; jardim privado; quintal; varanda panorâmica com vista para a baía e oceano; mobilada e equipada; videovigilância e ar condicionado.",
    description:"Vivenda T2 deluxe de 303 m² em Lazareto, Mindelo, totalmente mobilada e equipada. Confirmar documentação, custos e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade individual AMICV",
    source:"AMICV — referência VIV-0036-SX-02",sourceUrl:"https://amicv.cv/property/vivenda-t2-deluxe-lazareto/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"A página indica possibilidade de construir piscina no quintal; não afirmar que existe piscina privada instalada."
  },
  {
    id:"CV-IMO-SV-LAZARETO-MORADIA9APARTAMENTOS-442M2",island:"São Vicente",municipality:"São Vicente",locality:"Lazareto, Mindelo",category:"Projeto residencial / Investimento",type:"Edifício para projeto de nove apartamentos",
    price:"200.000 EUR / 22.053.000 CVE",alternatePrice:"",area:"442,50 m²",landArea:"",rooms:"9 apartamentos previstos",bathrooms:"",
    features:"Projeto para seis T2 no primeiro piso, dois T2 e um T1 no segundo piso; cave com estacionamento fechado para 10 carros.",
    description:"Imóvel/projeto em Lazareto, Mindelo, com 442,50 m² e projeto anunciado para nove apartamentos. Confirmar estado de construção, licenças, áreas e se o projeto pode ser executado como apresentado.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Oportunidade de projeto agrupada; não contar nove apartamentos como unidades concluídas",
    source:"AMICV — Moradia 9 Apartamentos Lazareto",sourceUrl:"https://amicv.cv/property/moradia-9-apartamentos-lazareto/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"A mesma oferta aparece também como 'Moradia com 9 apartamentos Lazareto – 1.ª linha mar'; tratar as duas páginas como uma única oportunidade."
  },
  {
    id:"CV-IMO-SV-MINDELO-CHADEMARINHA-VIVT4-608M2",island:"São Vicente",municipality:"São Vicente",locality:"Chã de Marinha, Mindelo",category:"Moradia",type:"Vivenda T4",
    price:"430.000 EUR / 47.413.950 CVE",alternatePrice:"",area:"608 m²",landArea:"",rooms:"4",bathrooms:"6",
    features:"Quatro suítes; dois pisos; cave; anexos com duas garagens; piscina; churrasqueira; jardim e armazém/área técnica.",
    description:"Vivenda T4 de 608 m² em Chã de Marinha, Mindelo, com piscina, jardim e anexos. Confirmar estado, documentação e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade individual AMICV; não confundir com outras vivendas T4 de Chã de Marinha marcadas como vendidas/reservadas",
    source:"AMICV — Vivenda T4 Chã de Marinha",sourceUrl:"https://amicv.cv/property/vivenda-chademarinha600/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"A página detalha quatro suítes e seis casas de banho, embora a tipologia comercial seja T4."
  },
  {
    id:"CV-IMO-SV-MINDELO-CHADEMARINHA-VIVT5-360M2",island:"São Vicente",municipality:"São Vicente",locality:"Chã de Marinha, Mindelo",category:"Moradia",type:"Vivenda T5",
    price:"320.000 EUR / 35.284.800 CVE",alternatePrice:"",area:"360 m²",landArea:"",rooms:"5",bathrooms:"4",
    features:"Anúncio de venda ativo no índice AMICV; detalhe de áreas internas, terreno e características ainda por recuperar.",
    description:"Vivenda T5 de 360 m² em Chã de Marinha, Mindelo, anunciada por 320.000 EUR. A pesquisa recuperou a ficha no índice da área, mas ainda não o detalhe completo; confirmar morada, documentação e disponibilidade.",
    availability:"Anunciado para compra no índice AMICV; disponibilidade por confirmar",verification:"Candidato preliminar baseado em índice de categoria; ficha detalhada pendente",
    source:"AMICV — índice Chã de Marinha",sourceUrl:"https://amicv.cv/area/cha-de-marinha/",secondarySource:"",secondaryUrl:"",
    contact:"AMICV — contacto através do portal",photos:"",notes:"Não confundir com a vivenda T4 de 608 m² nem com imóveis T4 marcados vendidos/reservados na mesma zona."
  },
  {
    id:"CV-IMO-SV-MINDELO-RIBEIRAJULIAO-VIVT7-360M2",island:"São Vicente",municipality:"São Vicente",locality:"Ribeira de Julião, Mindelo",category:"Moradia",type:"Vivenda T7",
    price:"370.000 EUR / 40.798.050 CVE",alternatePrice:"",area:"360 m²",landArea:"",rooms:"7",bathrooms:"5",
    features:"Garagem para quatro carros; escritório; quarto de empregada com WC; cinco quartos e uma suíte no primeiro andar.",
    description:"Vivenda T7 de 360 m² em Ribeira de Julião, Mindelo, anunciada para venda e com potencial de arrendamento de quartos. Confirmar documentação e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova referência individual AMICV",
    source:"AMICV — referência VIV-0011-EX-05",sourceUrl:"https://amicv.cv/property/vivenda-t7-ribeira-de-juliao/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4620",photos:"",notes:"Não confundir com os terrenos de Ribeira de Julião já registados; esta é uma moradia distinta."
  },
  {
    id:"CV-IMO-SV-MINDELO-MONTESOSSEGO-T3-103M2",island:"São Vicente",municipality:"São Vicente",locality:"Monte Sossego, atrás do correio, Mindelo",category:"Apartamento",type:"T3",
    price:"81.621 EUR / 9.000.000 CVE",alternatePrice:"",area:"103 m²",landArea:"",rooms:"3",bathrooms:"1",
    features:"2.º andar; grande terraço; arrecadação; cozinha; sala de estar/jantar; vendido sem mobília.",
    description:"Apartamento T3 de 103 m² no Monte Sossego, Mindelo, atrás do correio. Confirmar disponibilidade, estado e documentação.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova referência AMICV — APT-0028-EX-06",
    source:"AMICV — T3 Monte Sossego",sourceUrl:"https://amicv.cv/property/t3-monte-sossego-4/",secondarySource:"",secondaryUrl:"",
    contact:"+238 986 4619",photos:"",notes:"Não confundir com a moradia Olt Casa d'Água nem com os projetos T2/T3 perto do Liceu Ludgero Lima."
  },
  {
    id:"CV-IMO-SV-MINDELO-MONTESOSSEGO-VIVOLT-120M2",island:"São Vicente",municipality:"São Vicente",locality:"Olt Casa d’Água, Monte Sossego, Mindelo",category:"Moradia",type:"Moradia T2",
    price:"72.552 EUR / 8.000.000 CVE",alternatePrice:"",area:"120 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"Dois pisos; duas cozinhas; varanda; terraço; quintal; possibilidade anunciada de construir mais um piso.",
    description:"Moradia T2 de 120 m² na zona Olt Casa d’Água, Monte Sossego, Mindelo. Confirmar situação urbanística da possibilidade de construir mais um piso e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova referência AMICV — VIV-0035-EX-05",
    source:"AMICV — Moradia Monte Sossego Olt Casa d’Água",sourceUrl:"https://amicv.cv/property/moradia-monte-sossego-olt-casa-dagua/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"A possibilidade de construir mais um piso é informação comercial; confirmar licença e parâmetros municipais."
  },
  {
    id:"CV-IMO-SV-MINDELO-SANTAFILOMENA-T4-309M2",island:"São Vicente",municipality:"São Vicente",locality:"Santa Filomena, Mindelo",category:"Apartamento",type:"T4",
    price:"250.000 EUR / 27.566.250 CVE",alternatePrice:"",area:"309 m²",landArea:"",rooms:"4",bathrooms:"3",
    features:"3.º andar; varanda com vista mar; garagem; duas suítes; escritório; terraço; opção de compra mobilado ou sem mobília com preço diferenciado.",
    description:"Apartamento T4 de 309 m² em Santa Filomena, Mindelo, com vista mar e garagem. Confirmar se o preço anunciado inclui mobília e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova referência individual AMICV; comparar com projetos T2/T3 de Santa Filomena sem fusão",
    source:"AMICV — T4 Santa Filomena",sourceUrl:"https://amicv.cv/property/t4-santa-filomena/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"A página indica preço atual com mobília 250.000 EUR e preço anterior 300.000 EUR; não usar o preço riscado."
  },
  {
    id:"CV-IMO-SV-CALHAU-TERRENO-1557-VILLAS",island:"São Vicente",municipality:"São Vicente",locality:"Calhau, frente mar",category:"Terreno / Projeto",type:"Terreno com projeto anunciado para seis villas",
    price:"Sob consulta",alternatePrice:"",area:"1.557 m²",landArea:"1.557 m²",rooms:"",bathrooms:"",
    features:"Frente mar; projeto anunciado como aprovado para construção de seis villas com vista mar.",
    description:"Terreno de 1.557 m² em frente ao mar no Calhau, São Vicente, com projeto anunciado para seis villas. Confirmar aprovação, validade, titularidade e preço.",
    availability:"Anunciado para compra; preço e disponibilidade por confirmar",verification:"Nova oportunidade de terreno/projeto; não contar seis villas como construídas ou imóveis individuais",
    source:"AMICV — Terreno Calhau 1557 m²",sourceUrl:"https://amicv.cv/property/terreno-calhau-1557m2-frente-mar/",secondarySource:"",secondaryUrl:"",
    contact:"+324 858 27973",photos:"",notes:"O anúncio diz projeto aprovado, mas não apresenta número de licença ou prazo de validade; verificar junto da Câmara Municipal."
  },
  {
    id:"CV-IMO-SV-SAOPEDRO-AQUILES-ECOHOTEL",island:"São Vicente",municipality:"São Vicente",locality:"Praça principal, São Pedro",category:"Hotel / Comercial",type:"Aquiles Eco Hotel — hotel de 13 quartos",
    price:"Sob consulta",alternatePrice:"",area:"Não indicada",landArea:"",rooms:"13",bathrooms:"14",
    features:"A 30 m da praia e 7 km do Mindelo; 13 quartos; receção, restaurante, cozinha, lavandaria e terraço; construção com soluções de reutilização de água.",
    description:"Aquiles Eco Hotel em São Pedro, São Vicente, com 13 quartos e 14 casas de banho, anunciado para venda por preço sob consulta. Confirmar área, licenças de atividade, titularidade e disponibilidade.",
    availability:"Anunciado para compra; preço e disponibilidade por confirmar",verification:"Nova oportunidade comercial/hoteleira; não classificar como moradia comum",
    source:"AMICV — Aquiles Eco Hotel",sourceUrl:"https://amicv.cv/property/aquile-eco-hotel-deluxe-sao-pedro/",secondarySource:"",secondaryUrl:"",
    contact:"+324 858 27973",photos:"",notes:"A descrição refere 13 quartos em estrutura de betão e madeira; confirmar licenciamento turístico e condições operacionais."
  },
  {
    id:"CV-IMO-SV-MINDELO-CENTRO-RESIDENCIALDELUXE-370M2",island:"São Vicente",municipality:"São Vicente",locality:"Centro da cidade, Mindelo",category:"Hotel / Comercial",type:"Residencial T5+1 com espaço comercial",
    price:"Sob pedido",alternatePrice:"",area:"370 m² no detalhe; índice secundário indica 392 m²",landArea:"",rooms:"6",bathrooms:"7",
    features:"Residencial equipado e mobilado; piscina; esplanada; cave com espaço comercial de 132 m²; painéis solares e baterias; videovigilância e ar condicionado.",
    description:"Residencial T5+1 no centro do Mindelo, com seis quartos/unidades, piscina e espaço comercial. O detalhe indica 370 m², enquanto um índice de categoria apresenta 392 m²; confirmar área e preço.",
    availability:"Anunciado para compra; preço sob pedido; disponibilidade por confirmar",verification:"Nova oportunidade comercial; divergência de área entre detalhe e índice",
    source:"AMICV — Residencial Deluxe Centro Cidade do Mindelo",sourceUrl:"https://amicv.cv/property/residencial-deluxe-centro-cidade-do-mindelo/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"Uma propriedade mista residencial/comercial; não separar o espaço comercial como imóvel autónomo sem fração/documentação."
  },
  {
    id:"CV-IMO-SANTOANTAO-CHADIGREJA-KASA-EC0LODGE",island:"Santo Antão",municipality:"Ribeira Grande",locality:"Chã d’Igreja",category:"Hotel / Alojamento turístico",type:"Kasa d’Igreja Ecolodge",
    price:"500.000 EUR / 55.132.500 CVE",alternatePrice:"",area:"Terreno 4.000 m²",landArea:"4.000 m²",rooms:"",bathrooms:"",
    features:"Ecolodge com casa principal em pedra, quartos, receção, escritório, cozinha e terraços; materiais locais; vista oceano e montanha.",
    description:"Kasa d’Igreja Ecolodge em Chã d’Igreja, Santo Antão, anunciado por 500.000 EUR e com terreno de 4.000 m². Confirmar área construída, número de quartos, licenças e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade de alojamento; possível sobreposição com Retreat Chã de Igreja, não contar como imóvel físico novo até comparar",
    source:"AMICV — Kasa d’Igreja Ecolodge",sourceUrl:"https://amicv.cv/property/kasa-digreja-ecolodge-2/",secondarySource:"",secondaryUrl:"",
    contact:"AMICV — contacto através da página do anúncio",photos:"",notes:"Localidade e tipo de empreendimento aproximam-se do Retreat Chã de Igreja (HTL-0010-SX-02), mas área e preço diferem; verificar se são propriedades distintas ou duas apresentações do mesmo local."
  },
  {
    id:"CV-IMO-SANTOANTAO-CHADIGREJA-RETREAT-HTL0010",island:"Santo Antão",municipality:"Ribeira Grande",locality:"Chã de Igreja",category:"Hotel / Alojamento turístico",type:"Retreat com casa privada e três bangalôs",
    price:"375.000 EUR / 41.349.375 CVE",alternatePrice:"",area:"5.000 m²",landArea:"5.000 m²",rooms:"4 unidades de alojamento principais",bathrooms:"",
    features:"Casa privada de 50 m²; três bangalôs de 24 m² cada; casa tradicional de pedra/cozinha; jardim botânico com mais de 500 plantas; mobiliado e equipado.",
    description:"Retreat em Chã de Igreja, Ribeira Grande, Santo Antão, com 5.000 m² e casa privada mais três bangalôs. Confirmar licenças turísticas, área predial e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade hoteleira; possível cruzamento com Kasa d’Igreja Ecolodge, manter como possível duplicado",
    source:"AMICV — referência HTL-0010-SX-02",sourceUrl:"https://amicv.cv/property/retreat-cha-de-igreja-santo-antao/",secondarySource:"",secondaryUrl:"",
    contact:"+324 858 27973",photos:"",notes:"A localização e tipologia são próximas de Kasa d’Igreja; diferenças de área/descrição não bastam para confirmar dois imóveis físicos."
  },
  {
    id:"CV-IMO-SV-CALHAU-RESIDENCIALGOA-2000M2",island:"São Vicente",municipality:"São Vicente",locality:"Calhau, primeira linha do mar",category:"Hotel / Comercial",type:"Hotel-residencial GOA",
    price:"Sob pedido",alternatePrice:"",area:"2.000 m²",landArea:"",rooms:"10 quartos + 1 apartamento T1",bathrooms:"13",
    features:"Primeira linha do mar; 10 quartos com casas de banho privativas; apartamento T1 independente; restaurante/serviços e áreas comuns.",
    description:"Hotel-residencial GOA em Calhau, São Vicente, com 2.000 m², dez quartos e um apartamento T1 independente. Confirmar área construída, licenças, preço e disponibilidade.",
    availability:"Anunciado para compra; preço e disponibilidade por confirmar",verification:"Nova oportunidade comercial/hoteleira; uma propriedade, não 11 imóveis independentes",
    source:"AMICV — Residencial GOA Calhau",sourceUrl:"https://amicv.cv/property/residencial-goa-calhau-1-linha-mar/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / info@amicv.cv",photos:"",notes:"A página indica 10 quartos e um T1 independente; manter como uma unidade hoteleira mista até comprovar frações autónomas."
  },
  {
    id:"CV-IMO-SV-MINDELO-ALTOMORABEZA-TERRENO-556",island:"São Vicente",municipality:"São Vicente",locality:"Alto Morabeza, Mindelo",category:"Terreno",type:"Lote para construção",
    price:"299.000 EUR / 32.969.235 CVE",alternatePrice:"",area:"556 m²",landArea:"556 m²",rooms:"",bathrooms:"",
    features:"Perto da praia da Laginha; bons acessos; zona residencial consolidada.",
    description:"Terreno de 556 m² no Alto Morabeza, Mindelo, anunciado por 299.000 EUR. Confirmar limites, titularidade e parâmetros urbanísticos.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova referência AMICV; não confundir com outros terrenos de Mindelo de áreas diferentes",
    source:"AMICV — Terreno Alto Morabeza 556 m²",sourceUrl:"https://amicv.cv/property/terreno-alto-morabeza-556m2/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"O anúncio não apresenta número cadastral nem parâmetros de construção; não assumir volumetria."
  },
  {
    id:"CV-IMO-SAO-NICOLAU-TARRAFAL-VIVENDA-335M2",island:"São Nicolau",municipality:"Tarrafal",locality:"Alto Cadjeta, Tarrafal",category:"Moradia",type:"Vivenda T2",
    price:"130.000 EUR / 14.338.450 CVE",alternatePrice:"",area:"335 m² total indicado; construção 140 m²",landArea:"",rooms:"2",bathrooms:"2",
    features:"A 100 m do mar; mobilada; garagem; jardim com árvores de fruto; varanda coberta; sistema fotovoltaico independente de 3 kW.",
    description:"Vivenda T2 em Alto Cadjeta, Tarrafal de São Nicolau, com 335 m² totais indicados e cerca de 140 m² de construção. Confirmar área do terreno, documentação e disponibilidade.",
    availability:"Anunciado para compra; disponibilidade atual por confirmar",verification:"Nova oportunidade numa ilha diferente de Santiago; confirmar discriminação entre área construída e terreno",
    source:"AMICV — Vivenda Tarrafal, São Nicolau",sourceUrl:"https://amicv.cv/property/vivenda-tarrafal/",secondarySource:"",secondaryUrl:"",
    contact:"+238 231 4867 / +238 997 1504",photos:"",notes:"Tarrafal de São Nicolau, não Tarrafal de Santiago. A página distingue 140 m² de construção e 335 m² totais."
  },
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

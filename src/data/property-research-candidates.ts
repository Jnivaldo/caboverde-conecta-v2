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

  {
    id:"CV-IMO-SANTIAGO-TARRAFAL-IMOBISOL-000394",island:"Santiago",municipality:"Tarrafal",locality:"Tarrafal (zona exata não divulgada)",category:"Moradia",type:"Moradia T5",
    price:"24.000.000 CVE",alternatePrice:"",area:"Não divulgada",landArea:"",rooms:"5",bathrooms:"7",
    features:"Moradia de três pisos; cinco suítes no 1.º piso; rés-do-chão em open space com sala e cozinha; duas casas de banho no rés-do-chão; terraço coberto com cerca de 80 m².",
    description:"Moradia T5 em Tarrafal, Santiago, com cinco suítes, sete casas de banho e terraço coberto de cerca de 80 m². A área total construída não está divulgada na ficha consultada.",
    availability:"Por confirmar",verification:"Pendente — confirmar disponibilidade, área total e endereço exato",
    source:"Imobisol — ref. 000394",sourceUrl:"https://imobisol.cv/pt/properties/vende-se-moradia-em-tarrafal-imqui",
    secondarySource:"",secondaryUrl:"",contact:"Imobisol — +238 994 91 27",photos:"",
    notes:"Ficha consultada em dezembro de 2026. Distinguir do duplex de 200 m²/ref. 000374 e de outras moradias T5 em Tarrafal. Não assumir área construída."
  },
  {
    id:"CV-IMO-SANTIAGO-TARRAFAL-IMOBISOL-000374",island:"Santiago",municipality:"Tarrafal",locality:"Ponta d’Atum",category:"Moradia",type:"Moradia duplex",
    price:"7.900.000 CVE",alternatePrice:"",area:"200 m² (área bruta do lote indicada)",landArea:"200 m² (lote de esquina; confirmar se coincide com a área indicada)",rooms:"",bathrooms:"",
    features:"Duplex situado em Ponta d’Atum; lote de esquina.",
    description:"Moradia duplex em Ponta d’Atum, Tarrafal, num lote de esquina com área bruta indicada de 200 m². A ficha não detalha quartos nem casas de banho.",
    availability:"Por confirmar",verification:"Pendente — confirmar disponibilidade, área construída e composição interior",
    source:"Imobisol — ref. 000374",sourceUrl:"https://imobisol.cv/pt/properties/vende-se-duplex-ponta-d-atum-tarrafal-vsocv",
    secondarySource:"",secondaryUrl:"",contact:"Imobisol — +238 994 91 27",photos:"",
    notes:"Ficha consultada em dezembro de 2026. Os 200 m² são descritos como área bruta do lote; não apresentar como área construída. Distinguir da moradia T5 ref. 000394."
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

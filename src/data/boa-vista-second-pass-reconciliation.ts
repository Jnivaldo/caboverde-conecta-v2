/**
 * Segunda passagem de reconciliação — referências adicionais Boa Vista
 * e quatro leads fornecidos pelo utilizador.
 *
 * Comparação exclusivamente com dados já recuperados no repositório/histórico.
 * Não houve pesquisa imobiliária nova, contacto com agentes, publicação ou
 * alteração de dados operacionais.
 */
export const boaVistaAdditionalReferenceReconciliation = [
  {code:"AL04V",type:"T2",area:"85 m²",locality:"Sal Rei",relatedCandidateIds:[],historicalComparison:"Ficha histórica Sal Rei T2 de 93 m² (ficha 24) tem área diferente e não há prova de identidade.",status:"unresolved_historical_299",decision:"Manter separado; não fundir com T2 de 93 m² sem projeto, fração ou fotografias."},
  {code:"AL041V",type:"T2",area:"85 m² + terraço 18 m²",locality:"Estoril",relatedCandidateIds:[],historicalComparison:"Nenhuma correspondência individual segura recuperada.",status:"unresolved_historical_299",decision:"Manter pendente; não confundir com AL04V, pois a localidade e o terraço diferem."},
  {code:"AL066V",type:"T2",area:"86 m²",locality:"Praia de Cabral",relatedCandidateIds:[],historicalComparison:"Histórico contém outros candidatos de Praia de Cabral (IMOR 0047, 199,55 m²; PDC005V T2, 111,75 m²), com áreas diferentes.",status:"unresolved_historical_299",decision:"Não fundir com os imóveis de 199,55 m² ou 111,75 m². Confirmar fração e fonte."},
  {code:"AL042V",type:"T3",area:"140 m²",locality:"Praia de Cabral",relatedCandidateIds:[],historicalComparison:"Nenhuma correspondência T3 de 140 m² com identidade comprovada foi recuperada.",status:"unresolved_historical_299",decision:"Manter como referência pendente, não contar como novo."},
  {code:"AL10V",type:"T1",area:"69,28 m²",locality:"B1 Residences — Sal Rei, Boa Vista",relatedCandidateIds:[],historicalComparison:"Página individual Terra Cabo Verde/Boavista2000 recuperada: €94.865, terraço 6,64 m², 1 quarto e 1 casa de banho. A referência AL11V tem a mesma área interior mas preço e terraço diferentes (€96.455; 6,69 m²).",status:"distinct_agency_reference_identity_unresolved",decision:"Não fundir AL10V com AL11V: as páginas identificam referências diferentes e pequenas diferenças de preço/terraço, mas não fornecem fração/planta que confirme duas unidades físicas. Não contar separadamente até confirmar unidade."},
  {code:"AL11V",type:"T1",area:"69,28 m²",locality:"B1 Residences — Sal Rei, Boa Vista",relatedCandidateIds:[],historicalComparison:"Página individual Terra Cabo Verde/Boavista2000 recuperada: €96.455, terraço 6,69 m², 1 quarto e 1 casa de banho. AL10V tem preço €94.865 e terraço 6,64 m².",status:"distinct_agency_reference_identity_unresolved",decision:"Não fundir AL11V com AL10V: referências e características comerciais diferem, mas falta identificação de fração/planta para provar duas unidades físicas. Não contar separadamente até confirmar."},
  {code:"AL12V",type:"T1",area:"61,40 m²",locality:"B1 Residences — Sal Rei, Boa Vista",relatedCandidateIds:[],historicalComparison:"Página individual Terra Cabo Verde/Boavista2000 recuperada: €93.880, terraço 6,63 m², 1 quarto e 1 casa de banho. Área interior distinta de AL10V/AL11V (69,28 m²).",status:"separate_reference_same_project_unit_identity_pending",decision:"Manter AL12V separado das referências AL10V/AL11V devido à área interior distinta; confirmar fração e comparar com as restantes unidades do B1 antes de contar como novo."},
  {code:"AL003V",type:"T0 / suite",area:"40 m² (31,9 m² interiores + terraço 8,1 m²)",locality:"White Hotel — Sal Rei Centro",relatedCandidateIds:[],historicalComparison:"Terra Cabo Verde: €77.000; suite com 1 quarto e 1 casa de banho. O anúncio descreve suites nos pisos 1.º a 4.º, sem identificar o piso/fração desta referência.",status:"development_unit_identity_pending",decision:"Não multiplicar pelas suites/pisos mencionados nem contar como unidade física nova sem número de fração."},
  {code:"AL09V",type:"T3 (descrição: 2 quartos)",area:"143 m²; jardim aprox. 150 m²; terraço no telhado aprox. 50 m²",locality:"Praia Estoril — Sal Rei",relatedCandidateIds:[],historicalComparison:"Terra Cabo Verde: €270.000; moradia em dois pisos, piscina privada, 2 quartos duplos com casa de banho privativa e 3 casas de banho no total. O campo tipologia T3 diverge da descrição de dois quartos.",status:"source_details_recovered_identity_pending",decision:"Manter a divergência T3/2 quartos explícita; confirmar planta e endereço antes de reconciliar com o histórico ou contar como novo."},
  {code:"CDG036V",type:"T2",area:"107,69 m² + terraço 23,1 m²",locality:"Blue Luxury Tower — Sal Rei (zona EN-BV-01)",relatedCandidateIds:[],historicalComparison:"Terra Cabo Verde/Boavista2000: €172.300; 5.º piso, 2 quartos e 3 casas de banho. A referência AL037V também identifica Blue Luxury Tower, mas descreve unidade no 6.º piso com área diferente.",status:"same_development_unit_identity_pending",decision:"Não fundir com AL037V nem contar automaticamente como unidade nova; confirmar número da fração e comparar com a ficha histórica do edifício."},
  {code:"AL037V",type:"T2",area:"90,04 m² + terraço 19,7 m²",locality:"Blue Luxury Tower — Sal Rei (zona EN-BV-01)",relatedCandidateIds:[],historicalComparison:"Terra Cabo Verde: €170.000; 6.º piso, 2 quartos e 2 casas de banho. CDG036V refere o mesmo edifício, no 5.º piso, com 107,69 m² + terraço 23,1 m².",status:"same_development_unit_identity_pending",decision:"Manter separado de CDG036V devido a piso e áreas diferentes; confirmar fração e cruzar com inventário histórico do empreendimento antes de contar."},
  {code:"AL70V",type:"T2",area:"66 m²",locality:"Complexo Chério do Mar — Sal Rei, Praia de Cabral",relatedCandidateIds:[],historicalComparison:"Terra Cabo Verde: €150.000; apartamento mobilado no 1.º andar, 2 quartos, 1 casa de banho, junto à Praia de Cabral. Há outras referências históricas de Praia de Cabral, mas sem identidade de fração confirmada.",status:"source_details_recovered_historical_match_pending",decision:"Não fundir com os T2 históricos de 86 m² ou 111,75 m²; confirmar bloco/fração e fotografias."},
  {code:"AL05V",type:"T1",area:"64,61 m² + terraço 10,25 m²",locality:"B1 Residences — Sal Rei",relatedCandidateIds:[],historicalComparison:"Terra Cabo Verde: €97.205; 1 quarto e 1 casa de banho. Mesmo empreendimento das referências AL10V, AL11V e AL12V, com áreas distintas.",status:"same_development_unit_identity_pending",decision:"Não inferir fração nem contar como novo imóvel até confirmar a unidade e comparar com o conjunto B1."},
  {code:"AL022V",type:"T1",area:"56 m² + terraço 10 m²",locality:"Vista do Mar — Sal Rei",relatedCandidateIds:[],historicalComparison:"Boa Vista Official/Boavista2000: €85.000; apartamento no rés-do-chão, renovado, 1 quarto e 1 casa de banho, terraço com vista mar. Fonte individual: https://www.boavistaofficial.com/property/al022v/",status:"source_details_recovered_historical_match_pending",decision:"Não fundir com outros T1 de Sal Rei apenas por tipologia; confirmar fração Vista do Mar e comparar fotografias/endereço com a lista histórica."},
  {code:"AL35V",type:"T1",area:"65 m²",locality:"Sal Rei",relatedCandidateIds:[],historicalComparison:"Boavista2000/Terra Cabo Verde: €72.500; 1.º andar, 1 quarto e 1 casa de banho, mobilado, terraço, cerca de 100 m da praia. Fonte individual: https://boavista2000.com/immobili/luminoso-e-spazioso-bilocale-a-pochi-passi-dal-mare/",status:"source_details_recovered_identity_pending",decision:"Manter pendente de comparação por endereço, condomínio e fotografias; não presumir que é diferente de outros T1 de Sal Rei."},
  {code:"AL073V",type:"T1",area:"65,23 m²",locality:"Estrela do Mar — Praia do Estoril, Sal Rei",relatedCandidateIds:[],historicalComparison:"Terra Cabo Verde/Boavista2000: €75.000; 1 quarto, 1 casa de banho, mobilado, varanda/terraço coberto e vista parcial para o mar. Fonte individual: https://www.terracaboverde.com/pt/imoveis/apartamento-t1-mobilado-com-varanda-coberta-e-vista-parcial-para-o-mar-estrela-do-mar-sal-rei/",status:"source_details_recovered_development_unit_pending",decision:"Não contar separadamente de outras referências do complexo Estrela do Mar sem identificação de fração; não confundir apenas pela área com AL35V."},
  {code:"AL016PV",type:"T2",area:"163 m²",locality:"Povoação Velha — Boa Vista",relatedCandidateIds:[],historicalComparison:"Terra Cabo Verde/Boavista2000: €245.000; casa de dois quartos e duas casas de banho, vendida mobilada. Fonte individual: https://www.terracaboverde.com/es/inmuebles/una-casa-con-alma-caboverdiana-en-povoacao-velha/",status:"source_details_recovered_identity_pending",decision:"Manter como referência individual; confirmar endereço/documentação e comparar com a lista histórica antes de considerar novo imóvel único."},
] as const;

export const userLeadHistoricalCrosscheck = [
  {leadId:"USER-FB-PRAIA-COVA-MINHOTO-T3-164",lead:"Apartamento T3, Cidadela/Cova Minhoto, 164 m²",historicalComparison:"Nenhum candidato recuperado com esta combinação de localidade, tipologia e área.",status:"no_match_in_recovered_candidates",decision:"Manter lead separado; não declarar novo imóvel único face aos 299 sem lista-mãe."},
  {leadId:"USER-FB-PRAIA-VILA-ESPERANCA-LOTE-210",lead:"Terreno Vila Esperança, 210 m²",historicalComparison:"Histórico menciona lotes de Vila Esperança de 200 m²; a diferença de 10 m² não prova identidade nem distinção.",status:"possible_related_record",decision:"Manter separado e solicitar/recuperar número de lote, localização exata ou planta para decidir."},
  {leadId:"USER-FB-PRAIA-FUNDU-KOBON-T0-T1-RENT",lead:"Apartamentos T0/T1 para arrendamento em Fundu Kobon/Achada de Santo António",historicalComparison:"Nenhuma correspondência com os candidatos de venda recuperados; o histórico pode conter arrendamentos excluídos da contagem de imóveis para venda.",status:"different_market_scope_pending",decision:"Manter como lead de arrendamento, fora da contagem de imóveis para venda até esclarecer se são frações individuais."},
  {leadId:"USER-FB-PRAIA-CIDADELA-LOTE-250",lead:"Terreno Cidadela, 250 m², duas frentes",historicalComparison:"Não foi recuperado candidato com correspondência exata de 250 m² e esta localização; existem outros terrenos Cidadela, mas sem identidade comprovada.",status:"no_exact_match_in_recovered_candidates",decision:"Manter separado; confirmar lote, coordenadas/documentação e viabilidade urbanística."},
] as const;

export const secondPassReconciliationSummary = {
  boaVistaAdditionalReferencesReviewed:17,
  withRecoveredPropertyDetails:17,
  referenceOnlyWithoutDetails:0,
  possibleDistinctUnitsWithinSameDevelopment:2,
  possibleDuplicateReferencePairs:1,
  confirmedDuplicatePairs:0,
  userProvidedLeadsReviewed:4,
  leadsWithExactRecoveredMatch:0,
  leadsNeedingSpecialAttention:["Vila Esperança 210 m² vs referências históricas de 200 m²"],
  confirmedNewUniqueProperties:0,
  historical299Changed:false,
  publicListingsCreated:0,
  supabaseMutations:0,
  researchMethod:"repository history plus individual public source pages for ten Boa Vista references; no live inventory or property ownership verification",
} as const;


/** Fontes individuais recuperadas no lote seguinte de Boa Vista. */
export const boaVistaFourReferenceSourceRecovery = [
  { reference:"AL022V", sourceUrl:"https://www.boavistaofficial.com/property/al022v/", area:"56 m² + terraço 10 m²", price:"€85.000", status:"fraction_identity_pending" },
  { reference:"AL35V", sourceUrl:"https://boavista2000.com/immobili/luminoso-e-spazioso-bilocale-a-pochi-passi-dal-mare/", area:"65 m²", price:"€72.500", status:"address_and_photo_match_pending" },
  { reference:"AL073V", sourceUrl:"https://www.terracaboverde.com/pt/imoveis/apartamento-t1-mobilado-com-varanda-coberta-e-vista-parcial-para-o-mar-estrela-do-mar-sal-rei/", area:"65,23 m²", price:"€75.000", status:"development_fraction_identity_pending" },
  { reference:"AL016PV", sourceUrl:"https://www.terracaboverde.com/es/inmuebles/una-casa-con-alma-caboverdiana-en-povoacao-velha/", area:"163 m²", price:"€245.000", status:"historical_identity_pending" }
] as const;

export const boaVistaFourReferenceRecoveryControl = {
  individualReferencesWithSource:4,
  referencesStillWithoutDetails:0,
  confirmedDistinctPhysicalUnits:0,
  confirmedDuplicates:0,
  confirmedNewUniqueProperties:0,
  historical299Changed:false,
  publicListingsCreated:0,
  supabaseMutations:0
} as const;

/** Fontes individuais recuperadas para as referências B1 Residences. */
export const b1ResidencesIndividualSourceRecovery = [
  {
    reference: "AL10V",
    sourceUrl: "https://boavista2000.com/immobili/esclusivo-bilocale-di-design-immerso-nel-verde-di-b1-residences-4/",
    alternateSourceUrl: "https://www.terracaboverde.com/properties/exclusive-designer-one-bedroom-apartment-surrounded-by-greenery-at-b1-residences-6/",
    area: "69,28 m²",
    terrace: "6,64 m²",
    price: "€94.865",
    status: "unit_identity_pending"
  },
  {
    reference: "AL11V",
    sourceUrl: "https://boavista2000.com/immobili/esclusivo-bilocale-di-design-immerso-nel-verde-di-b1-residences-3/",
    alternateSourceUrl: "https://www.terracaboverde.com/properties/exclusive-designer-one-bedroom-apartment-surrounded-by-greenery-at-b1-residences-5/",
    area: "69,28 m²",
    terrace: "6,69 m²",
    price: "€96.455",
    status: "unit_identity_pending"
  },
  {
    reference: "AL12V",
    sourceUrl: "https://boavista2000.com/immobili/esclusivo-bilocale-di-design-immerso-nel-verde-di-b1-residences-2/",
    alternateSourceUrl: "https://www.terracaboverde.com/pt/imoveis/exclusivo-apartamento-t1-de-design-contemporaneo-rodeado-de-areas-verdes-no-b1-residences-6/",
    area: "61,40 m²",
    terrace: "6,63 m²",
    price: "€93.880",
    status: "different_area_same_project_unit_identity_pending"
  }
] as const;

export const b1ResidencesSourceRecoveryControl = {
  individualReferencesWithSource: 3,
  sameAreaReferencesRequiringUnitProof: ["AL10V", "AL11V"],
  differentAreaReference: ["AL12V"],
  confirmedDistinctPhysicalUnits: 0,
  confirmedDuplicates: 0,
  confirmedNewUniqueProperties: 0,
  historical299Changed: false,
  publicListingsCreated: 0,
  supabaseMutations: 0
} as const;

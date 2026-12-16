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
  {code:"AL10V",type:"T1",area:"69,28 m²",locality:"B1 Residences — João Questão",relatedCandidateIds:[],historicalComparison:"Primeira passagem já contém T1 B1 de 73 m²/AL06V e 77 m²/AL08V; esta referência tem área diferente.",status:"possible_distinct_unit_same_project",decision:"Não fundir por pertencer ao mesmo empreendimento. Confirmar fração; unidade pode ser distinta."},
  {code:"AL11V",type:"T1",area:"69,28 m²",locality:"B1 Residences — João Questão",relatedCandidateIds:[],historicalComparison:"Mesma área que AL10V; sem número de fração ou fotos não se sabe se são duas unidades ou repetição da referência.",status:"possible_duplicate_of_AL10V",decision:"Não contar separadamente até confirmar frações distintas."},
  {code:"AL12V",type:"T1",area:"61,40 m²",locality:"B1 Residences — João Questão",relatedCandidateIds:[],historicalComparison:"Mesmo empreendimento, mas área diferente das referências AL06V, AL08V, AL10V e AL11V.",status:"possible_distinct_unit_same_project",decision:"Manter como possível unidade distinta; não fundir apenas pelo empreendimento."},
  {code:"AL003V",type:"",area:"",locality:"Boa Vista",relatedCandidateIds:[],historicalComparison:"Detalhes do imóvel não foram recuperados.",status:"reference_only",decision:"Não inferir tipologia, área ou identidade. Aguardar recuperação do registo original."},
  {code:"AL09V",type:"",area:"",locality:"Boa Vista",relatedCandidateIds:[],historicalComparison:"Detalhes do imóvel não foram recuperados.",status:"reference_only",decision:"Não confundir com o T1 Rotxinha ou outros códigos sem a ficha de origem."},
  {code:"CDG036V",type:"",area:"",locality:"Boa Vista",relatedCandidateIds:[],historicalComparison:"Detalhes do imóvel não foram recuperados. CDG035V já corresponde fortemente ao Blue Luxury T1 70 m², mas código próximo não prova mesma unidade.",status:"reference_only",decision:"Não inferir que é outra unidade Blue Luxury nem que é duplicado de CDG035V."},
  {code:"AL037V",type:"",area:"",locality:"Boa Vista",relatedCandidateIds:[],historicalComparison:"Detalhes do imóvel não foram recuperados.",status:"reference_only",decision:"Aguardar ficha original."},
  {code:"AL70V",type:"",area:"",locality:"Boa Vista",relatedCandidateIds:[],historicalComparison:"Detalhes do imóvel não foram recuperados.",status:"reference_only",decision:"Aguardar ficha original."},
  {code:"AL05V",type:"",area:"",locality:"Boa Vista",relatedCandidateIds:[],historicalComparison:"Detalhes do imóvel não foram recuperados.",status:"reference_only",decision:"Aguardar ficha original."},
  {code:"AL022V",type:"",area:"",locality:"Boa Vista",relatedCandidateIds:[],historicalComparison:"Detalhes do imóvel não foram recuperados.",status:"reference_only",decision:"Aguardar ficha original."},
  {code:"AL35V",type:"",area:"",locality:"Boa Vista",relatedCandidateIds:[],historicalComparison:"Detalhes do imóvel não foram recuperados.",status:"reference_only",decision:"Aguardar ficha original."},
  {code:"AL073V",type:"",area:"",locality:"Boa Vista",relatedCandidateIds:[],historicalComparison:"Detalhes do imóvel não foram recuperados.",status:"reference_only",decision:"Aguardar ficha original."},
  {code:"AL016PV",type:"",area:"",locality:"Boa Vista",relatedCandidateIds:[],historicalComparison:"Detalhes do imóvel não foram recuperados.",status:"reference_only",decision:"Aguardar ficha original."},
] as const;

export const userLeadHistoricalCrosscheck = [
  {leadId:"USER-FB-PRAIA-COVA-MINHOTO-T3-164",lead:"Apartamento T3, Cidadela/Cova Minhoto, 164 m²",historicalComparison:"Nenhum candidato recuperado com esta combinação de localidade, tipologia e área.",status:"no_match_in_recovered_candidates",decision:"Manter lead separado; não declarar novo imóvel único face aos 299 sem lista-mãe."},
  {leadId:"USER-FB-PRAIA-VILA-ESPERANCA-LOTE-210",lead:"Terreno Vila Esperança, 210 m²",historicalComparison:"Histórico menciona lotes de Vila Esperança de 200 m²; a diferença de 10 m² não prova identidade nem distinção.",status:"possible_related_record",decision:"Manter separado e solicitar/recuperar número de lote, localização exata ou planta para decidir."},
  {leadId:"USER-FB-PRAIA-FUNDU-KOBON-T0-T1-RENT",lead:"Apartamentos T0/T1 para arrendamento em Fundu Kobon/Achada de Santo António",historicalComparison:"Nenhuma correspondência com os candidatos de venda recuperados; o histórico pode conter arrendamentos excluídos da contagem de imóveis para venda.",status:"different_market_scope_pending",decision:"Manter como lead de arrendamento, fora da contagem de imóveis para venda até esclarecer se são frações individuais."},
  {leadId:"USER-FB-PRAIA-CIDADELA-LOTE-250",lead:"Terreno Cidadela, 250 m², duas frentes",historicalComparison:"Não foi recuperado candidato com correspondência exata de 250 m² e esta localização; existem outros terrenos Cidadela, mas sem identidade comprovada.",status:"no_exact_match_in_recovered_candidates",decision:"Manter separado; confirmar lote, coordenadas/documentação e viabilidade urbanística."},
] as const;

export const secondPassReconciliationSummary = {
  boaVistaAdditionalReferencesReviewed:17,
  withRecoveredPropertyDetails:7,
  referenceOnlyWithoutDetails:10,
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
  researchMethod:"recovered repository and conversation history only; no new property web search",
} as const;

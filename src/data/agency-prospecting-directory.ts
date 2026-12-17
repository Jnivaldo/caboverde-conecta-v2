/**
 * Prospecting directory of real-estate agencies and property developers
 * with a public digital presence in Cabo Verde.
 *
 * These are B2B onboarding leads, not endorsements or verified licence records.
 * Before account activation, verify legal identity, current licence where
 * applicable, representative authority, contact details and consent to publish.
 */

export type AgencyProspect = {
  id: string;
  name: string;
  role: "Imobiliária" | "Promotor imobiliário" | "Portal/agregador";
  knownIslands: string[];
  website: string;
  sourceUrl: string;
  publicFootprint: string;
  onboardingPriority: "Alta" | "Média";
  verification: string;
};

export const agencyProspectingDirectory: AgencyProspect[] = [
  {
    id: "CV-AGENCY-CCORE",
    name: "CCore Investments",
    role: "Imobiliária",
    knownIslands: ["Sal", "Boa Vista", "Maio", "Santiago", "São Vicente"],
    website: "https://ccoreinvestments.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Fonte independente acompanha mais de uma centena de anúncios atribuídos à agência em cinco ilhas.",
    onboardingPriority: "Alta",
    verification: "Contactar a empresa e confirmar entidade legal, licença aplicável, autorização para cada anúncio e contactos oficiais."
  },
  {
    id: "CV-AGENCY-NH21",
    name: "NH21 Investment",
    role: "Imobiliária",
    knownIslands: ["Boa Vista", "Santiago"],
    website: "https://nh21investment.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Fonte independente acompanha mais de uma centena de anúncios atribuídos à agência.",
    onboardingPriority: "Alta",
    verification: "Confirmar site oficial, entidade, licença aplicável e autorização para publicação de cada oferta."
  },
  {
    id: "CV-AGENCY-ESTATECV",
    name: "Estate CV",
    role: "Imobiliária",
    knownIslands: ["Santiago", "São Vicente"],
    website: "https://estatecv.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Carteira pública multi-ilha e presença em Santiago e São Vicente.",
    onboardingPriority: "Alta",
    verification: "Confirmar a cobertura atual, entidade licenciada e autorização dos anunciantes."
  },
  {
    id: "CV-AGENCY-TERRA-CV",
    name: "Terra Cabo Verde",
    role: "Imobiliária",
    knownIslands: ["Boa Vista", "São Vicente"],
    website: "https://terracaboverde.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Apresenta serviços de mediação, desenvolvimento e investimento imobiliário; carteira atribuída em duas ilhas.",
    onboardingPriority: "Alta",
    verification: "Confirmar papel de mediação versus promoção em cada empreendimento e a licença aplicável."
  },
  {
    id: "CV-AGENCY-REMAX-CV",
    name: "RE/MAX Cape Verde",
    role: "Imobiliária",
    knownIslands: ["Maio", "Sal", "Santiago", "São Vicente"],
    website: "https://remax.cv/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Rede imobiliária com anúncios atribuídos em quatro ilhas.",
    onboardingPriority: "Alta",
    verification: "Contactar a agência local/franchisado, confirmar titularidade da conta e direitos de publicação dos anúncios."
  },
  {
    id: "CV-AGENCY-CAPE-VERDE-PROPERTY24",
    name: "Cape Verde Property 24",
    role: "Imobiliária",
    knownIslands: ["Boa Vista", "Maio"],
    website: "https://capeverdeproperty24.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Fonte acompanha dezenas de anúncios atribuídos à marca em Boa Vista e Maio.",
    onboardingPriority: "Média",
    verification: "Confirmar se atua como agência, portal ou intermediário e identificar o titular de cada anúncio."
  },
  {
    id: "CV-AGENCY-HOMES-CASA-VERDE",
    name: "Homes Casa Verde",
    role: "Imobiliária",
    knownIslands: ["Boa Vista", "Sal", "Santo Antão", "São Nicolau", "São Vicente"],
    website: "https://homescasaverde.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Carteira pública atribuída em cinco ilhas, com base operacional indicada no Sal.",
    onboardingPriority: "Alta",
    verification: "Confirmar empresa, licença aplicável, equipa responsável e autorização dos proprietários/promotores."
  },
  {
    id: "CV-AGENCY-SIMPLY-CV",
    name: "Simply Cape Verde",
    role: "Imobiliária",
    knownIslands: ["Boa Vista", "Sal", "São Vicente"],
    website: "https://simplycapeverde.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Anúncios atribuídos em três ilhas.",
    onboardingPriority: "Média",
    verification: "Confirmar entidade e se os anúncios são próprios, de parceiros ou republicações autorizadas."
  },
  {
    id: "CV-AGENCY-OCEAN-PROPERTY24",
    name: "Ocean Property 24",
    role: "Imobiliária",
    knownIslands: ["Sal"],
    website: "https://oceanproperty24.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Carteira pública atribuída sobretudo a Santa Maria e ilha do Sal.",
    onboardingPriority: "Média",
    verification: "Confirmar dados legais, licença e disponibilidade atual das ofertas."
  },
  {
    id: "CV-AGENCY-CABO-HOUSE",
    name: "Cabo House Property",
    role: "Imobiliária",
    knownIslands: ["Sal"],
    website: "https://cabohouseproperty.com/",
    sourceUrl: "https://casacaboverde.com/pt/agents",
    publicFootprint: "Presença pública com carteira atribuída na ilha do Sal.",
    onboardingPriority: "Média",
    verification: "Confirmar entidade, licença e autorização para divulgar cada imóvel."
  },
  {
    id: "CV-AGENCY-URBAN-PROPERTY",
    name: "Urban Property",
    role: "Imobiliária",
    knownIslands: ["São Vicente", "Fogo", "Sal", "Boa Vista", "Santiago"],
    website: "https://urbanproperty.cv/",
    sourceUrl: "https://urbanproperty.cv/",
    publicFootprint: "Site próprio apresenta ofertas de compra e arrendamento em Mindelo, Fogo, Sal, Boa Vista e Santiago.",
    onboardingPriority: "Alta",
    verification: "Confirmar se todas as ofertas multi-ilha são carteira direta, parceria ou representação; validar licença e contactos."
  },
  {
    id: "CV-AGENCY-IMO-MAIO",
    name: "IMO-MAIO - Mediação Imobiliária, Lda",
    role: "Imobiliária",
    knownIslands: ["Maio"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial de empresas licenciadas consultada, com município do Maio e validade indicada até 07/05/2028.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade e dados diretamente no IGOTCI antes de ativar conta profissional."
  },
  {
    id: "CV-AGENCY-CAPO-VERDE-CASE",
    name: "CAPO VERDE CASE - Mediação Imobiliária, Lda",
    role: "Imobiliária",
    knownIslands: ["São Vicente"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial consultada, com município de São Vicente e validade indicada até 02/06/2028.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade, marca comercial e contactos junto da empresa e do IGOTCI."
  },
  {
    id: "CV-AGENCY-MORADA-MORABEZA",
    name: "MORADA E Morabeza - Mediação Imobiliária, Lda",
    role: "Imobiliária",
    knownIslands: ["Sal"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial consultada, com município do Sal e validade indicada até 17/06/2028.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade, contactos e nome comercial antes do contacto comercial."
  },
  {
    id: "CV-AGENCY-CABO-VERDE-RENTALS",
    name: "CABO VERDE RENTALS, Mediação Imobiliária e Serviços, Lda",
    role: "Imobiliária",
    knownIslands: ["Sal"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial consultada, com município do Sal e validade indicada até 06/05/2030.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade, contactos e atividade efetiva junto da entidade."
  },
  {
    id: "CV-AGENCY-BOAVISTARE",
    name: "BOAVISTARE - Gestão e Mediação Imobiliária e Administração de Condomínios, Lda",
    role: "Imobiliária",
    knownIslands: ["Boa Vista"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial consultada, com município da Boa Vista e validade indicada até 21/11/2030.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade, contactos e carteira atual junto da empresa e do IGOTCI."
  },
  {
    id: "CV-AGENCY-SIGMA",
    name: "SIGMA - Mediação Imobiliária e Administração de Condomínios, Lda",
    role: "Imobiliária",
    knownIslands: ["Santiago"],
    website: "",
    sourceUrl: "https://igotci-backend.gov.cv/uploads/4_Rel_Empresas_Licenc_Mediac_Imobiliaria_Valida_Fev2026_410c633410.pdf#page=1",
    publicFootprint: "Consta da relação oficial consultada, com município da Praia e validade indicada até 29/01/2030.",
    onboardingPriority: "Alta",
    verification: "Reconfirmar validade, contactos e atividade antes do onboarding."
  }
];

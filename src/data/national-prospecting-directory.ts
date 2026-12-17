/**
 * National prospecting directory — Cabo Verde Conecta.
 *
 * Internal research dataset. Inclusion requires only business/professional name,
 * published telephone contact and location. Email and website are optional.
 * Public-source listing is not proof of current operation or willingness to advertise.
 * Keep source URLs and recheck contact details before outreach.
 */

export type NationalProspect = {
  id: string;
  name: string;
  category: string;
  island: string;
  municipality: string;
  location: string;
  phone: string;
  sourceUrl: string;
  sourceLabel: string;
  notes: string;
};

export const nationalProspectingDirectory: NationalProspect[] = [
  {
    id: "CV-NAT-0001",
    name: "Electrotel",
    category: "Instalações elétricas, fiscalização e manutenção",
    island: "Santiago",
    municipality: "Praia",
    location: "Zona Industrial de Achada Grande Frente, Praia",
    phone: "+238 350 10 35 / +238 994 31 29",
    sourceUrl: "https://electrotel.cv/",
    sourceLabel: "Website da empresa · contactos",
    notes: "Serviços de instalações elétricas, fiscalização de obras e manutenção preventiva/corretiva."
  },
  {
    id: "CV-NAT-0002",
    name: "Caetano Cabo Verde",
    category: "Automóveis, peças, oficina e rent-a-car",
    island: "Santiago",
    municipality: "Praia",
    location: "Zona Industrial, Achada Grande Trás, Praia; presença e serviços também em Assomada e Santa Maria, Sal",
    phone: "+238 262 99 35 / +238 991 41 46",
    sourceUrl: "https://caetano.cv/caetano-express/",
    sourceLabel: "Website oficial Caetano Cabo Verde · contactos e localizações",
    notes: "Grupo com venda de peças, após-venda e rent-a-car. Registado uma vez como empresa, não como entradas separadas por filial."
  },
  {
    id: "CV-NAT-0003",
    name: "CERPA — Climatização e Energias",
    category: "Climatização, eletricidade, canalização e construção",
    island: "Santiago",
    municipality: "Praia",
    location: "Achada Fazenda, Praia",
    phone: "+238 582 66 85 / +238 920 14 58",
    sourceUrl: "https://www.findglocal.com/CV/Praia/105003738266414/CERPA",
    sourceLabel: "Diretório comercial e página pública da empresa",
    notes: "Prestador multidisciplinar de AVAC, energias, canalização predial e construção civil."
  },
  {
    id: "CV-NAT-0004",
    name: "Stand.cv",
    category: "Automóveis e classificados de viaturas",
    island: "Santiago",
    municipality: "Praia",
    location: "Rua da UCCLA, Praia",
    phone: "+238 999 12 62",
    sourceUrl: "https://www.stand.cv/",
    sourceLabel: "Ficha comercial pública em mapas e website",
    notes: "Portal e diretório automóvel com contacto e localização publicados. Confirmar se o contacto é também canal comercial para adesão."
  },
  {
    id: "CV-NAT-0005",
    name: "Padaria Vitória",
    category: "Panificação e comércio alimentar",
    island: "São Vicente e Santiago",
    municipality: "Mindelo e Praia",
    location: "Sede/fábrica: Parque Industrial do Lazareto, Mindelo; lojas na Várzea, Praia, e Ribeirinha, Mindelo",
    phone: "+238 232 12 17 / +238 261 42 10 / +238 913 67 85 / +238 232 16 93",
    sourceUrl: "https://padariavitoriacv.com/",
    sourceLabel: "Website oficial · sede, fábrica e lojas",
    notes: "Empresa de panificação com presença comercial em São Vicente e Santiago."
  },
  {
    id: "CV-NAT-0006",
    name: "Be Safe Group",
    category: "Consultoria agrícola, pecuária, pesca e apoio rural",
    island: "Santiago",
    municipality: "Praia",
    location: "Avenida Amílcar Cabral, n.º 81, 3.º andar, Plateau, Praia",
    phone: "+238 356 45 51 / +238 976 41 51 / +238 911 12 61",
    sourceUrl: "https://besafegroup.cv/?page_id=14",
    sourceLabel: "Website oficial · áreas de atuação e contactos",
    notes: "Atua em agricultura, pecuária, pesca, aquicultura, agroindústria e assistência técnica."
  },
  {
    id: "CV-NAT-0007",
    name: "Laboratórios Inpharma",
    category: "Indústria farmacêutica e análises laboratoriais",
    island: "Santiago",
    municipality: "Praia",
    location: "Zona Industrial de Tira-Chapéu, Praia",
    phone: "+238 436 60 15",
    sourceUrl: "https://inpharma.cv/contact/",
    sourceLabel: "Website oficial · página de contacto",
    notes: "Empresa industrial farmacêutica; contacto telefónico e localização publicados no website."
  },
  {
    id: "CV-NAT-0008",
    name: "Suinave, Lda.",
    category: "Agropecuária, rações e equipamentos agrícolas",
    island: "Santiago",
    municipality: "Praia",
    location: "Achada Grande Frente, Praia",
    phone: "+238 991 42 61",
    sourceUrl: "https://suinavelda.paginasamarelas.cv/",
    sourceLabel: "Páginas Amarelas · ficha comercial da empresa",
    notes: "Comercialização de rações, máquinas e equipamentos agrícolas e produtos para pecuária."
  },
  {
    id: "CV-NAT-0009",
    name: "Garden Center — Plantas, Flores e Artigos para Animais, Lda.",
    category: "Jardinagem, plantas, flores e artigos para animais",
    island: "São Vicente",
    municipality: "Mindelo",
    location: "Avenida 5 de Julho, Mindelo",
    phone: "+238 231 43 86",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/garden-center-plantas-flores-e-artigos-para-animais-lda/",
    sourceLabel: "Câmara de Comércio · vitrina de associados, situação indicada como ativa",
    notes: "Importação e comercialização de flores, plantas e artigos para animais."
  },
  {
    id: "CV-NAT-0010",
    name: "ITOM Distribuidora, Lda.",
    category: "Distribuição e comércio por grosso",
    island: "São Vicente, Santiago e Sal",
    municipality: "Mindelo, Praia e Espargos",
    location: "Zona Industrial Sul, Mindelo; Achada Grande Trás, Praia; Rua Abel Jassi, Espargos",
    phone: "+238 232 57 57 / +238 261 80 98 / +238 241 34 00",
    sourceUrl: "https://www.itom.cv/sobre/",
    sourceLabel: "Website oficial · história e contactos das delegações",
    notes: "Empresa com delegações em São Vicente, Santiago, Sal e Porto Novo, Santo Antão. Registada uma vez para evitar duplicação por filial."
  },
  {
    id: "CV-NAT-0011",
    name: "2J Import Export, Lda.",
    category: "Peças automóveis, ferramentas e hidráulica",
    island: "São Vicente",
    municipality: "Mindelo",
    location: "Rua da Luz, Madeiralzinho, Mindelo",
    phone: "+238 979 03 21",
    sourceUrl: "https://2jlda.cv/",
    sourceLabel: "Website oficial · contactos e localização da loja",
    notes: "Importação e distribuição de peças, acessórios automóveis, ferramentas e produtos hidráulicos."
  },
  {
    id: "CV-NAT-0012",
    name: "Guia de Serviços",
    category: "Limpeza profissional e manutenção",
    island: "Santiago",
    municipality: "Praia",
    location: "Achada de Santo António, Rua 13 de Janeiro, Praia",
    phone: "+238 261 25 00 / +238 261 96 45",
    sourceUrl: "https://guiadeservicos.cv/limpeza-2/",
    sourceLabel: "Website da empresa · serviços e contactos",
    notes: "Limpeza de hotéis, alojamentos, fachadas, vidros, estofos e serviços pós-obra."
  },
  {
    id: "CV-NAT-0013",
    name: "Grupo White",
    category: "Limpeza, desinfestação e segurança privada",
    island: "Santiago",
    municipality: "Praia",
    location: "Palmarejo Baixo, Praia",
    phone: "+238 261 81 84 / +238 952 52 11",
    sourceUrl: "https://grupowhite.cv/",
    sourceLabel: "Website oficial · página de contactos",
    notes: "Serviços de limpeza e higienização, controlo de pragas e segurança privada."
  },
  {
    id: "CV-NAT-0014",
    name: "Limpeza Impecável, Lda.",
    category: "Limpeza e higienização profissional",
    island: "Santiago",
    municipality: "Praia",
    location: "Praia, Cabo Verde",
    phone: "+238 581 29 39 / +238 930 12 00",
    sourceUrl: "https://limpezaimpecavel.com/",
    sourceLabel: "Website oficial · contactos",
    notes: "Limpeza profissional ao domicílio, higienização de sofás e colchões e planos para empresas e alojamentos."
  },
  {
    id: "CV-NAT-0015",
    name: "Residencial Nova Cidade",
    category: "Hospedagem e restauração",
    island: "Santo Antão",
    municipality: "Porto Novo",
    location: "Alto Peixinho, Porto Novo",
    phone: "+238 222 18 82 / +238 978 74 63",
    sourceUrl: "https://visitsantoantao.net/portfolio-item/residencial-nova-cidade/",
    sourceLabel: "Visit Santo Antão · ficha de alojamento",
    notes: "Residencial com restaurante, lavandaria e capacidade publicada de 21 camas."
  },
  {
    id: "CV-NAT-0016",
    name: "MAX AUTO PEÇAS — Sociedade Unipessoal, Lda.",
    category: "Peças e acessórios para veículos automóveis",
    island: "Sal",
    municipality: "Espargos",
    location: "Espargos, ilha do Sal",
    phone: "+238 241 37 80",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/max-auto-pecas-sociedade-unipessoal-lda/",
    sourceLabel: "Câmara de Comércio · vitrina de associados",
    notes: "Importação e comercialização de peças e acessórios automóveis; ficha institucional identifica a situação como ativa."
  },
  {
    id: "CV-NAT-0017",
    name: "LACIFTECH",
    category: "Tecnologia, informática, multimédia e formação",
    island: "Santiago",
    municipality: "Praia",
    location: "Cidade da Praia, Santiago",
    phone: "+238 992 84 48 / +238 926 10 92 / +238 985 27 70",
    sourceUrl: "https://laciftech.cv/",
    sourceLabel: "Website da empresa · contactos",
    notes: "Serviços de tecnologia, infraestrutura informática, multimédia, marketing digital e formação."
  },
  {
    id: "CV-NAT-0018",
    name: "Oficina Mecânica VTD",
    category: "Reparação automóvel, pneus, peças e manutenção",
    island: "Sal",
    municipality: "Espargos",
    location: "Rua Morro Curral, antigo estabelecimento DMM, Espargos",
    phone: "+238 521 19 35 / +238 522 12 56",
    sourceUrl: "https://vanytaxidrivers.wixsite.com/centraltaxicv/maintenance",
    sourceLabel: "Website público da oficina",
    notes: "Serviços publicados incluem diagnóstico, mecânica, bate-chapa, pintura, lavagem, pneus e venda de peças."
  },

  {
    id: "CV-NAT-0019",
    name: "SS Travel",
    category: "Agência de viagens, turismo e serviços de viagem",
    island: "Santiago e São Nicolau",
    municipality: "Praia e Ribeira Brava",
    location: "Avenida de Santo Antão, n.º 126, 1.º piso, Praça do Palmarejo, Praia; Rua Baltazar Lopes da Silva, Ribeira Brava, São Nicolau",
    phone: "+238 582 14 81 / +238 534 84 98 / +238 235 18 30",
    sourceUrl: "https://sstravel.cv/contactos/",
    sourceLabel: "Website oficial SS Travel · contactos e agências",
    notes: "Agência de viagens com presença publicada em Santiago e São Nicolau; registada uma vez para evitar duplicação por agência."
  },
  {
    id: "CV-NAT-0020",
    name: "EUMA — Engenharia e Construções, Lda.",
    category: "Engenharia, construção civil e promoção imobiliária",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Zona de Bom Sossego Norte, Sal Rei, Boa Vista",
    phone: "+238 992 93 33",
    sourceUrl: "https://euma.cv/",
    sourceLabel: "Website da empresa · apresentação e contactos",
    notes: "Empresa de engenharia e construção com projetos publicados na Boa Vista; telefone e localização indicados no website."
  },
  {
    id: "CV-NAT-0021",
    name: "Soldifogo Coop",
    category: "Cooperativa e serviços de microfinanças",
    island: "Fogo",
    municipality: "São Filipe",
    location: "Ao lado da Farmácia São Filipe, São Filipe, ilha do Fogo",
    phone: "+238 281 31 67 / +238 989 33 70",
    sourceUrl: "https://soldifogocoop.org/index.php/contatos/",
    sourceLabel: "Website oficial · página de contactos",
    notes: "Cooperativa com serviços de microfinanças; contactos e endereço publicados na página institucional."
  },
  {
    id: "CV-NAT-0022",
    name: "Souvenir Ciz",
    category: "Comércio de lembranças e produtos locais",
    island: "Fogo",
    municipality: "Santa Catarina",
    location: "Portela, Chã das Caldeiras, ilha do Fogo",
    phone: "+238 954 04 81",
    sourceUrl: "https://ilhadefogo.org/onde-ficar-comer-e-visitar/",
    sourceLabel: "Rede Natour-Fogo · diretório de restaurantes e produtos locais",
    notes: "Estabelecimento de souvenirs listado na rede local de turismo; confirmar contacto antes de abordagem."
  },
  {
    id: "CV-NAT-0023",
    name: "ADEGA CHA",
    category: "Produção e comercialização de vinho e produtos locais",
    island: "Fogo",
    municipality: "Santa Catarina",
    location: "Cova Tina, Chã das Caldeiras, ilha do Fogo",
    phone: "+238 996 54 35",
    sourceUrl: "https://ilhadefogo.org/onde-ficar-comer-e-visitar/",
    sourceLabel: "Rede Natour-Fogo · diretório de produtos locais",
    notes: "Adega listada na rede local de turismo e produtos; telefone e localização publicados."
  },
  {
    id: "CV-NAT-0024",
    name: "Cooperativa Coopap",
    category: "Cooperativa agrícola e produtos locais",
    island: "Fogo",
    municipality: "Fogo",
    location: "Ilha do Fogo, Cabo Verde; localização detalhada a confirmar",
    phone: "+238 995 10 30 / +238 989 00 55",
    sourceUrl: "https://ilhadefogo.org/onde-ficar-comer-e-visitar/",
    sourceLabel: "Rede Natour-Fogo · diretório de produtos locais",
    notes: "Cooperativa listada no diretório da rede local; a página consultada publica telefone, mas não especifica o município."
  },
  {
    id: "CV-NAT-0026",
    name: "Vista Verde Tours, Lda.",
    category: "Operador turístico e organização de excursões",
    island: "Fogo",
    municipality: "São Filipe",
    location: "Lém de Baixo, junto ao novo Mercado Sucupira, São Filipe, ilha do Fogo",
    phone: "+238 281 23 80 / +238 281 11 29 / +238 973 72 61",
    sourceUrl: "https://ilhadefogo.org/onde-ficar-comer-e-visitar/",
    sourceLabel: "Rede Natour-Fogo · diretório de guias e agências de viagem",
    notes: "Operador turístico listado no diretório local; contactos publicados sem indicação de email ou website."
  },

  {
    id: "CV-NAT-0028",
    name: "Tuttifrutti — Restaurante",
    category: "Restauração",
    island: "Maio",
    municipality: "Porto Inglês",
    location: "Porto Inglês, ilha do Maio, Cabo Verde",
    phone: "+238 255 15 75 / +238 997 91 95",
    sourceUrl: "https://www.caboverde-info.com/Economia/Empresas/Tuttifrutti-Restaurante",
    sourceLabel: "Diretório comercial Cabo Verde Info",
    notes: "Restaurante listado no diretório comercial; registo com publicação antiga, confirmar se o estabelecimento e os contactos continuam ativos."
  },
  {
    id: "CV-NAT-0029",
    name: "Casablanca Minimarket — Mariama in Morro",
    category: "Minimercado, comércio alimentar e restauração",
    island: "Maio",
    municipality: "Morro",
    location: "Rua principal, Morro, ilha do Maio, Cabo Verde",
    phone: "+238 956 41 49",
    sourceUrl: "https://www.maiocapeverde.com/casablanca-mercado-morro",
    sourceLabel: "Maiocapeverde.com · ficha do minimercado",
    notes: "Minimercado e café/restaurante local com contacto e morada publicados."
  },
  {
    id: "CV-NAT-0030",
    name: "Supermercado Poupança — Mini Mercado Poupança, Lda.",
    category: "Supermercado e comércio alimentar",
    island: "Brava",
    municipality: "Nova Sintra",
    location: "Vila Nova Sintra, ilha Brava, Cabo Verde",
    phone: "+238 285 11 36",
    sourceUrl: "",
    sourceLabel: "Ficha comercial pública em mapas · URL de origem não disponibilizada",
    notes: "Estabelecimento de comércio alimentar localizado em Nova Sintra; nome empresarial Mini Mercado Poupança, Lda. aparece associado ao negócio. Confirmar contacto antes de abordagem."
  },
  {
    id: "CV-NAT-0032",
    name: "Rent-a-Car Lopes, Lda.",
    category: "Aluguer de viaturas e serviços de transporte",
    island: "São Nicolau",
    municipality: "Tarrafal de São Nicolau",
    location: "Edifício Mar & Sol, Telha, Tarrafal de São Nicolau, Cabo Verde",
    phone: "+238 994 51 46",
    sourceUrl: "https://lopescars.com/contactos/",
    sourceLabel: "Website oficial · contactos",
    notes: "Empresa de rent-a-car com aluguer com/sem condutor e serviços de motorista e transfer."
  },
  {
    id: "CV-NAT-0033",
    name: "Casa do Agricultor, Lda.",
    category: "Comércio de produtos e equipamentos agrícolas e pecuários",
    island: "São Vicente e São Nicolau",
    municipality: "Mindelo e Tarrafal de São Nicolau",
    location: "Sede: Monte Sossego, Mindelo, São Vicente; loja: Praia Tedja, Tarrafal de São Nicolau",
    phone: "+238 231 38 22 / +238 919 13 25",
    sourceUrl: "https://www.casadoagricultor.online/c%C3%B3pia-loja-ribeira-grande",
    sourceLabel: "Website da empresa · loja São Nicolau e sede",
    notes: "Registada uma única vez para representar a empresa e as suas localizações, evitando duplicação por filial. Comercializa rações, sementes, ferramentas e equipamentos agropecuários."
  },

  {
    id: "CV-NAT-0034",
    name: "Mini Mercado Almeida e Graça",
    category: "Supermercado e comércio alimentar",
    island: "São Nicolau",
    municipality: "Ribeira Brava",
    location: "Ribeira Brava, ilha de São Nicolau, Cabo Verde",
    phone: "+238 236 11 73",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/mini-mercado-almeida-e-graca/",
    sourceLabel: "Câmara de Comércio de Barlavento · vitrina de associados",
    notes: "Ficha de associado indica situação ativa e telefone fixo; número original publicado sem indicativo internacional."
  },
  {
    id: "CV-NAT-0035",
    name: "Farmácia Gabi",
    category: "Farmácia e comércio de produtos de saúde",
    island: "São Nicolau",
    municipality: "São Nicolau",
    location: "Ilha de São Nicolau, Cabo Verde; município exato não especificado na ficha",
    phone: "+238 235 11 73",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/farmacia-gabi/",
    sourceLabel: "Câmara de Comércio de Barlavento · vitrina de associados",
    notes: "Ficha de associado indica situação ativa e telefone; confirmar localização municipal exata antes de contacto."
  },
  {
    id: "CV-NAT-0036",
    name: "Padaria Toffer — Sociedade Unipessoal, Lda.",
    category: "Padaria e pastelaria",
    island: "São Nicolau",
    municipality: "Ribeira Brava",
    location: "Ribeira Brava, ilha de São Nicolau, Cabo Verde",
    phone: "+238 237 10 38",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/padaria-toffer-sociedade-unipessoal-lda/",
    sourceLabel: "Câmara de Comércio de Barlavento · vitrina de associados",
    notes: "Atividade de panificação, bolachas, biscoitos e pastelaria; telefone publicado na ficha de associado."
  },
  {
    id: "CV-NAT-0037",
    name: "Mercearia Preguiça, Lda.",
    category: "Mercearia e comércio alimentar",
    island: "São Nicolau",
    municipality: "Preguiça",
    location: "Localidade de Preguiça, ilha de São Nicolau, Cabo Verde",
    phone: "+238 235 15 92",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/mercearia-preguica-lda/",
    sourceLabel: "Câmara de Comércio de Barlavento · vitrina de associados",
    notes: "Ficha de associado indica comércio alimentar e telefone fixo; confirmar morada mais detalhada."
  },
  {
    id: "CV-NAT-0038",
    name: "Sociedade Lopes & Filhos, Lda.",
    category: "Comércio grossista e distribuição alimentar",
    island: "Santo Antão",
    municipality: "Porto Novo",
    location: "Abufadouro, Porto Novo, ilha de Santo Antão, Cabo Verde",
    phone: "+238 222 18 47 / +238 993 90 82",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/sociedade-lopes-filhos-lda/",
    sourceLabel: "Câmara de Comércio de Barlavento e website da empresa",
    notes: "Empresa familiar de comércio geral; a ficha da Câmara e o website apresentam contactos distintos associados à mesma empresa. Consolidada num único registo."
  },
  {
    id: "CV-NAT-0039",
    name: "Delfortes — Comércio & Importações, Lda.",
    category: "Comércio e importação de cosméticos, higiene e produtos alimentares",
    island: "Santo Antão",
    municipality: "Porto Novo",
    location: "Porto Novo, ilha de Santo Antão, Cabo Verde",
    phone: "+238 352 74 66",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/delfortes-comercio-importacoes-lda/",
    sourceLabel: "Câmara de Comércio de Barlavento · vitrina de associados",
    notes: "Ficha de associado indica situação ativa, telefone e atividades de comércio de produtos de beleza, higiene, cosméticos e carne."
  },
  {
    id: "CV-NAT-0040",
    name: "Casa Delgado, Lda.",
    category: "Importação e comércio de produtos alimentares",
    island: "Santo Antão",
    municipality: "Porto Novo",
    location: "Porto Novo, ilha de Santo Antão, Cabo Verde",
    phone: "+238 222 13 72",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/casa-delgado-lda/",
    sourceLabel: "Câmara de Comércio de Barlavento · vitrina de associados",
    notes: "Ficha de associado indica situação ativa e telefone fixo; comércio de produtos alimentares."
  },
  {
    id: "CV-NAT-0041",
    name: "Sociedade Comercial Valmonte, Lda.",
    category: "Comércio grossista e distribuição de produtos alimentares",
    island: "Santo Antão",
    municipality: "Porto Novo",
    location: "Porto Novo, ilha de Santo Antão, Cabo Verde",
    phone: "+238 222 22 14",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/sociedade-comercial-valmonte-lda/",
    sourceLabel: "Câmara de Comércio de Barlavento · vitrina de associados",
    notes: "Ficha de associado indica situação ativa, telefone e comércio/distribuição grossista de produtos alimentares."
  },
  {
    id: "CV-NAT-0042",
    name: "Águas de Porto Novo, S.A.",
    category: "Serviços de água, tratamento e distribuição",
    island: "Santo Antão",
    municipality: "Porto Novo",
    location: "Porto Novo, ilha de Santo Antão, Cabo Verde",
    phone: "+238 222 27 32",
    sourceUrl: "https://www.camara.cv/associados/vitrina-de-associados/aguas-de-porto-novo-s-a/",
    sourceLabel: "Câmara de Comércio de Barlavento · vitrina de associados",
    notes: "Empresa de captação, tratamento e distribuição de água; ficha de associado indica situação ativa e telefone."
  },
  {
    id: "CV-NAT-0043",
    name: "Cabo Sementes",
    category: "Comércio de sementes, produtos e equipamentos agrícolas",
    island: "Santo Antão, Fogo e Santiago",
    municipality: "Porto Novo, São Filipe e Praia",
    location: "Loja em Estrada Abufadouro, Porto Novo; loja em Cruz de Passo, São Filipe; sede em Achada São Filipe, Praia",
    phone: "+238 222 21 01 / +238 597 17 18 / +238 281 48 58 / +238 264 75 05",
    sourceUrl: "https://cabosementes.com/contacto/",
    sourceLabel: "Website da empresa · contactos e lojas",
    notes: "Empresa com lojas publicadas em Santo Antão, Fogo e Santiago; consolidada num único registo para evitar duplicação por filial."
  },

  {
    id: "CV-NAT-0044",
    name: "Terra Mediação Imobiliária, S.A. (Terra Cabo Verde)",
    category: "Mediação e gestão imobiliária",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Avenida 4 de Julho, Palácio Entrada, 5111 Sal Rei, Boa Vista, Cabo Verde",
    phone: "+238 998 78 53",
    sourceUrl: "https://www.terracaboverde.com/pt/contactos/",
    sourceLabel: "Website oficial da empresa",
    notes: "Agência imobiliária com serviços de compra, venda, arrendamento e gestão imobiliária; contacto publicado no website."
  },
  {
    id: "CV-NAT-0045",
    name: "BBAS — Barbosa Bettencourt AutoService",
    category: "Oficina e assistência automóvel",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Sal Rei, ilha da Boa Vista, Cabo Verde",
    phone: "+238 241 13 21",
    sourceUrl: "https://www.turismo.cv/page/rent-car",
    sourceLabel: "Diretório oficial de turismo de Cabo Verde",
    notes: "Listado no diretório de rent-a-car/serviços automóveis; confirmar se o contacto continua ativo."
  },
  {
    id: "CV-NAT-0046",
    name: "Alucar — Rent-a-Car",
    category: "Aluguer de viaturas",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Sal Rei, ilha da Boa Vista, Cabo Verde",
    phone: "+238 251 14 45",
    sourceUrl: "https://www.turismo.cv/page/rent-car",
    sourceLabel: "Diretório oficial de turismo de Cabo Verde",
    notes: "Contacto publicado no diretório nacional de rent-a-car; confirmar atualidade antes de contacto comercial."
  },
  {
    id: "CV-NAT-0047",
    name: "Olicar — Rent-a-Car",
    category: "Aluguer de viaturas",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Largo Santa Isabel, Sal Rei, Boa Vista, Cabo Verde",
    phone: "+238 251 17 43 / +238 251 80 57",
    sourceUrl: "https://www.turismo.cv/page/rent-car",
    sourceLabel: "Diretório oficial de turismo de Cabo Verde",
    notes: "Dois contactos telefónicos publicados no diretório nacional; confirmar atualidade."
  },
  {
    id: "CV-NAT-0048",
    name: "OnCarus Rent a Car",
    category: "Aluguer de viaturas",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Rua 4 de Julho, Sal Rei, Boa Vista, Cabo Verde",
    phone: "+238 939 33 70",
    sourceUrl: "",
    sourceLabel: "Ficha pública de negócio (listagem local)",
    notes: "Contacto e localização associados à empresa em Sal Rei; verificar diretamente antes de abordagem comercial."
  },
  {
    id: "CV-NAT-0049",
    name: "Autovilla Rent a Car",
    category: "Aluguer de viaturas",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Sal Rei, ilha da Boa Vista, Cabo Verde",
    phone: "+238 973 92 66",
    sourceUrl: "",
    sourceLabel: "Ficha pública de negócio (listagem local)",
    notes: "Contacto telefónico publicado em ficha de negócio; confirmar endereço exato e disponibilidade."
  },
  {
    id: "CV-NAT-0050",
    name: "La Perla Rent a Car",
    category: "Aluguer de viaturas",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Largo Santa Isabel, Sal Rei, Boa Vista, Cabo Verde",
    phone: "+238 997 48 63",
    sourceUrl: "",
    sourceLabel: "Ficha pública de negócio (listagem local)",
    notes: "Agência de aluguer de viaturas identificada em Sal Rei; confirmar contacto antes de prospeção."
  },
  {
    id: "CV-NAT-0051",
    name: "A&V Tours, Lda.",
    category: "Agência de viagens, turismo e aluguer de viaturas",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Rua Bom Sossego, Sal Rei, Boa Vista, Cabo Verde",
    phone: "+238 251 21 01 / +238 598 33 91",
    sourceUrl: "https://www.avtourbv.com/",
    sourceLabel: "Website oficial da empresa",
    notes: "Empresa apresenta serviços de turismo, viagens, aluguer de carros/motos e apoio a alojamento; os dois números aparecem associados aos seus serviços."
  },
  {
    id: "CV-NAT-0052",
    name: "Melitour — Rent a Car",
    category: "Aluguer de viaturas",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Avenida 4 de Julho, Sal Rei, Boa Vista, Cabo Verde",
    phone: "+238 958 27 03",
    sourceUrl: "",
    sourceLabel: "Ficha pública de negócio (listagem local)",
    notes: "Telefone e localização obtidos em ficha pública de negócio; confirmar contacto e operação."
  },
  {
    id: "CV-NAT-0053",
    name: "Morena Agência de Viagem e Rent a Car",
    category: "Agência de viagens e aluguer de viaturas",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Rua do Polidesportivo, Sal Rei, Boa Vista, Cabo Verde",
    phone: "+238 992 48 72",
    sourceUrl: "",
    sourceLabel: "Ficha pública de negócio (listagem local)",
    notes: "Telefone e localização publicados em ficha de negócio; confirmar diretamente antes de prospeção."
  },
  {
    id: "CV-NAT-0054",
    name: "SGC — Sociedade de Gestão e Administração de Condomínios, Lda.",
    category: "Gestão de condomínios, arrendamento e administração imobiliária",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Loja D, Prédio Zodiaco, Avenida 4 de Julho, Sal Rei, Boa Vista, Cabo Verde",
    phone: "+238 592 78 84",
    sourceUrl: "https://sgcboavista.com/pt",
    sourceLabel: "Website oficial da empresa",
    notes: "Website apresenta serviços de gestão de condomínios, arrendamento e venda/gestão imobiliária; contacto WhatsApp Business publicado."
  },
  {
    id: "CV-NAT-0055",
    name: "Clínica Dentária Dentoestética, Sociedade Unipessoal, Lda.",
    category: "Clínica dentária e saúde oral",
    island: "Santo Antão",
    municipality: "Porto Novo",
    location: "Avenida Amílcar Cabral, localidade de Armazém, Porto Novo, Santo Antão, Cabo Verde",
    phone: "+238 222 26 90 / +238 998 97 96",
    sourceUrl: "https://www.garantia.cv/pt/empresas/saude/rede_prestadores_em_cabo_verde/Paginas/Rede-Medica-Cabo-Verde.aspx",
    sourceLabel: "Rede médica publicada pela Garantia Seguros",
    notes: "Prestador listado na rede médica; confirmar se mantém convenção e contactos antes de contacto comercial."
  },
  {
    id: "CV-NAT-0056",
    name: "Fisiolótus — Clínica de Fisioterapia e Yoga, Sociedade Unipessoal, Lda.",
    category: "Fisioterapia e bem-estar",
    island: "Santo Antão",
    municipality: "Ribeira Grande",
    location: "Rua Padre Fernando Barreto, Terreiro, Povoação, Ribeira Grande, Santo Antão, Cabo Verde",
    phone: "+238 221 30 80 / +238 984 05 20",
    sourceUrl: "https://www.garantia.cv/pt/empresas/saude/rede_prestadores_em_cabo_verde/Paginas/Rede-Medica-Cabo-Verde.aspx",
    sourceLabel: "Rede médica publicada pela Garantia Seguros",
    notes: "Clínica listada na rede médica; confirmar contactos e atividade atual antes de contacto comercial."
  },
  {
    id: "CV-NAT-0057",
    name: "Medicentro — Prestação de Serviços de Saúde, Lda. (Porto Novo)",
    category: "Clínica e prestação de serviços de saúde",
    island: "Santo Antão",
    municipality: "Porto Novo",
    location: "Porto Novo, ilha de Santo Antão, Cabo Verde",
    phone: "+238 352 73 01 / +238 581 32 71",
    sourceUrl: "https://www.garantia.cv/pt/empresas/saude/rede_prestadores_em_cabo_verde/Paginas/Rede-Medica-Cabo-Verde.aspx",
    sourceLabel: "Rede médica publicada pela Garantia Seguros",
    notes: "Prestador listado na rede médica com dois contactos; confirmar morada detalhada e atividade atual."
  }

  {
    id: "CV-NAT-0058",
    name: "Kulor Café, Sociedade Unipessoal, Lda.",
    category: "Café, restaurante, minimercado e alojamento",
    island: "Maio",
    municipality: "Porto Inglês (Nossa Senhora da Luz)",
    location: "Vila do Maio, junto ao Mercado Municipal, ilha do Maio, Cabo Verde",
    phone: "+238 981 13 03",
    sourceUrl: "https://kulor-cafe.com/",
    sourceLabel: "Website oficial da empresa e OpenStreetMap",
    notes: "Estabelecimento com café/bar, mercearia e apartamentos para alojamento. O website publica 981 13 03; diretório externo apresenta também 255 21 16, a confirmar diretamente."
  },
  {
    id: "CV-NAT-0059",
    name: "São Nicolau Diving",
    category: "Mergulho, formação e experiências marítimas",
    island: "São Nicolau",
    municipality: "Tarrafal de São Nicolau",
    location: "Casa do Pescador, Avenida Assis Cadório, Tarrafal de São Nicolau, Cabo Verde",
    phone: "+238 975 46 56",
    sourceUrl: "https://www.saonicolaudiving.com/visit-us",
    sourceLabel: "Website oficial da empresa",
    notes: "Centro de mergulho que anuncia atividades, cursos e eventos privados; website informa funcionamento durante todo o ano."
  },
  {
    id: "CV-NAT-0060",
    name: "Cardiomed — Centro Cardiológico, Sociedade Unipessoal, Lda. (Boa Vista)",
    category: "Clínica médica e cardiologia",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "Lado da Escola Secundária, Sal Rei, ilha da Boa Vista, Cabo Verde",
    phone: "+238 251 27 91 / +238 918 88 86",
    sourceUrl: "https://www.garantia.cv/pt/empresas/saude/rede_prestadores_em_cabo_verde/Paginas/Rede-Medica-Cabo-Verde.aspx",
    sourceLabel: "Rede médica publicada pela Garantia Seguros",
    notes: "Prestador identificado na rede médica para Boa Vista; confirmar contactos e situação atual antes de abordagem comercial."
  },
  {
    id: "CV-NAT-0061",
    name: "Esperança Clínica Médica, Lda.",
    category: "Clínica médica e cuidados de saúde",
    island: "Boa Vista",
    municipality: "Rabil e Sal Rei",
    location: "Rua do Caboco, Rabil; e Estoril, Sal Rei, ilha da Boa Vista, Cabo Verde",
    phone: "+238 251 14 16 / +238 955 24 24 / +238 251 14 66 / +238 997 23 76",
    sourceUrl: "https://www.garantia.cv/pt/empresas/saude/rede_prestadores_em_cabo_verde/Paginas/Rede-Medica-Cabo-Verde.aspx",
    sourceLabel: "Rede médica publicada pela Garantia Seguros",
    notes: "A rede médica apresenta duas moradas e quatro contactos. Consolidada num único registo empresarial para evitar duplicação por unidade."
  },
  {
    id: "CV-NAT-0062",
    name: "Tavares Laboratórios, Sociedade Unipessoal, Lda.",
    category: "Laboratório de análises clínicas",
    island: "Boa Vista",
    municipality: "Sal Rei",
    location: "João Questão Norte, Santa Isabel, Sal Rei, Boa Vista, Cabo Verde",
    phone: "+238 598 45 48 / +238 984 76 20",
    sourceUrl: "https://www.garantia.cv/pt/empresas/saude/rede_prestadores_em_cabo_verde/Paginas/Rede-Medica-Cabo-Verde.aspx",
    sourceLabel: "Rede médica publicada pela Garantia Seguros",
    notes: "Laboratório listado na rede médica com dois contactos; confirmar serviços, morada e contactos atuais."
  }
];

export const nationalProspectingResearchMeta = {
  consultedAt: "2026-12-17",
  scope: "Pesquisa nacional acumulativa: ronda inicial e expansões por turismo, comércio, engenharia, microfinanças, produtos locais, alojamento, restauração e serviços, com prioridade a ilhas menos representadas.",
  inclusionRule: "Nome + telefone + localização. Email, website e fonte institucional não são requisitos.",
  limitation: "A inclusão regista informação comercial publicamente divulgada; não confirma contacto funcional, atividade atual, licença, parceria ou intenção de anunciar.",
};

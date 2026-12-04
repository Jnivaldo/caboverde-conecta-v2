import React, { useState } from "react";

type GuideEntry = { title: string; text: string; tip?: string };
type GuideCategory = { id: string; label: string; icon: string; intro: string; entries: GuideEntry[] };
type IslandGuide = { subtitle: string; categories: GuideCategory[]; sources: { label: string; url: string }[] };

const guideLibrary: Record<string, IslandGuide> = {
  Santiago: {
    subtitle: "A ilha onde a história, a cultura crioula, as montanhas e o quotidiano cabo-verdiano se encontram.",
    categories: [
      { id: "historia", label: "História e património", icon: "🏛️", intro: "Santiago guarda alguns dos capítulos mais marcantes da formação histórica de Cabo Verde. Conhecer estes lugares é também compreender a memória da colonização e da escravatura.", entries: [
        { title: "Cidade Velha — memória do Atlântico", text: "Antiga Ribeira Grande, foi um dos primeiros núcleos urbanos coloniais europeus nos trópicos. O Pelourinho, a Rua Banana, as ruínas da Sé e a Fortaleza Real de São Filipe testemunham a sua importância e o papel que desempenhou nas rotas atlânticas e no tráfico transatlântico de pessoas escravizadas.", tip: "Reserve pelo menos meio dia. Faça a visita a pé e, se possível, recorra a um guia local para contextualizar os monumentos e a história." },
        { title: "Plateau — o centro histórico da Praia", text: "O Plateau reúne praças, edifícios públicos, comércio, mercados e espaços culturais. É um retrato da evolução da capital e da vida urbana contemporânea.", tip: "Explore a Praça Alexandre Albuquerque, as ruas comerciais e os mercados durante o dia." },
        { title: "Campo de Concentração do Tarrafal", text: "O antigo campo de Chão Bom é um lugar de memória da repressão política durante o período colonial. A visita ajuda a conhecer uma parte difícil, mas essencial, da história contemporânea de Cabo Verde.", tip: "Visite com tempo e respeito; confirme previamente os horários de funcionamento." }
      ]},
      { id: "cultura", label: "Cultura e tradições", icon: "🥁", intro: "A cultura de Santiago é marcada por expressões comunitárias, música, dança, oralidade, festas e saberes transmitidos entre gerações.", entries: [
        { title: "Batuque", text: "Uma expressão cultural profundamente associada a Santiago, com canto responsorial, percussão, dança e poesia. É uma prática coletiva que transporta memória, identidade e criatividade.", tip: "Procure atuações e encontros culturais organizados por grupos locais e valorize os artistas da comunidade." },
        { title: "Tabanka", text: "Manifestação cultural e comunitária com música, cortejos, símbolos e organização própria. As celebrações variam entre localidades e fazem parte da memória social da ilha.", tip: "Pergunte aos moradores sobre as festas locais e as datas, que podem variar de comunidade para comunidade." },
        { title: "Festas populares e religiosidade", text: "As festas de romaria, os encontros familiares e as celebrações dos santos padroeiros animam diferentes localidades ao longo do ano.", tip: "Consulte a programação municipal antes da viagem; algumas festas alteram transportes e movimento local." }
      ]},
      { id: "gastronomia", label: "Gastronomia e sabores", icon: "🍲", intro: "A mesa de Santiago combina milho, feijão, produtos agrícolas, peixe, carnes e receitas que variam de família para família.", entries: [
        { title: "Cachupa", text: "Prato emblemático preparado com milho e feijões, podendo levar legumes, peixe ou carne. A receita e os acompanhamentos mudam conforme a casa e a ocasião.", tip: "Experimente a cachupa guisada ao pequeno-almoço e pergunte quais são os ingredientes da versão da casa." },
        { title: "Caldo de peixe e peixe grelhado", text: "A proximidade do mar torna o peixe uma presença importante na cozinha da ilha. Caldos e preparações grelhadas refletem a disponibilidade da pesca local.", tip: "Escolha restaurantes que indiquem a captura do dia e confirme os acompanhamentos." },
        { title: "Produtos do interior", text: "Milho, feijão, mandioca, batata-doce, frutas e hortaliças dos vales e zonas agrícolas enriquecem a cozinha local.", tip: "Visite mercados municipais e prove produtos da época." }
      ]},
      { id: "natureza", label: "Praias e natureza", icon: "🌿", intro: "De baías abrigadas a serras e vales agrícolas, Santiago apresenta paisagens muito diferentes ao longo da ilha.", entries: [
        { title: "Praia do Tarrafal", text: "Uma baía conhecida pela areia clara, palmeiras e ambiente costeiro. A vila mantém uma forte ligação ao mar e à pesca.", tip: "Respeite as indicações locais sobre correntes e condições de banho." },
        { title: "Serra da Malagueta", text: "Área montanhosa protegida com trilhos, encostas e vistas amplas sobre o interior norte da ilha. A vegetação e a paisagem variam com as condições da época.", tip: "Confirme o estado dos trilhos e considere acompanhamento local. Leve água e calçado adequado." },
        { title: "Ribeira da Barca e baías da costa", text: "A costa de Santiago alterna enseadas, pequenas comunidades piscatórias e zonas de mar aberto, oferecendo diferentes paisagens e formas de contacto com o oceano.", tip: "Planeie os acessos e evite aproximar-se de zonas rochosas com ondulação forte." }
      ]},
      { id: "lugares", label: "Lugares imperdíveis", icon: "📍", intro: "Uma seleção de lugares que ajuda a conhecer a diversidade histórica, urbana e natural de Santiago.", entries: [
        { title: "Cidade Velha e Fortaleza Real", text: "Património Mundial da UNESCO, com monumentos que contam a história da antiga Ribeira Grande.", tip: "Combine a visita ao centro histórico com a subida à fortaleza." },
        { title: "Assomada e o mercado", text: "Um centro importante do interior da ilha, com comércio, produtos agrícolas e movimento local.", tip: "Os dias de mercado são especialmente interessantes para observar a vida quotidiana." },
        { title: "Pico da Antónia e Rui Vaz", text: "Paisagens de altitude e miradouros que revelam os vales e montanhas do interior.", tip: "Confirme as condições meteorológicas antes de seguir para zonas altas." }
      ]},
      { id: "rotas", label: "Rotas e passeios", icon: "🧭", intro: "Sugestões de percursos que podem ser adaptados ao tempo disponível e ao ponto de partida.", entries: [
        { title: "Rota da história — Praia e Cidade Velha", text: "Comece no Plateau, siga para Cidade Velha e explore o Pelourinho, a Rua Banana e a Fortaleza Real. É um percurso centrado na história e no património.", tip: "Reserve meio dia ou mais e combine previamente o transporte de regresso." },
        { title: "Rota das montanhas — interior de Santiago", text: "Passe por São Domingos, São Jorge dos Órgãos, Assomada e zonas de altitude, observando a agricultura e as paisagens do interior.", tip: "Um veículo com condutor local facilita as paragens e a leitura da paisagem." },
        { title: "Rota norte — Serra da Malagueta e Tarrafal", text: "Combine a serra, os miradouros e a chegada à baía do Tarrafal para terminar junto ao mar.", tip: "Saia cedo e confirme as condições dos trilhos e da estrada." }
      ]},
      { id: "pratico", label: "Guia prático", icon: "🎒", intro: "Pequenos cuidados tornam a visita mais confortável e ajudam a respeitar os lugares e as comunidades.", entries: [
        { title: "Como circular", text: "Táxis, aluguer de viatura e transportes coletivos ligam a capital a diferentes localidades. A frequência pode variar conforme o destino e o dia.", tip: "Combine o preço do táxi antes da viagem e confirme o último transporte de regresso." },
        { title: "O que levar", text: "Roupa leve, proteção solar, chapéu, água e calçado confortável são úteis. Para caminhadas, leve equipamento adequado ao percurso.", tip: "Em zonas de altitude, o vento e a temperatura podem ser diferentes dos da costa." },
        { title: "Quando visitar", text: "As condições variam ao longo do ano. A época mais húmida pode tornar a paisagem interior mais verde, mas também alterar estradas e trilhos.", tip: "Consulte a previsão local pouco antes da viagem; não trate médias climáticas como garantia do tempo." }
      ]}
    ],
    sources: [{ label: "Instituto do Património Cultural", url: "https://ipc.cv/monumento-e-sitio/sitios-historicos/" }, { label: "UNESCO — Cidade Velha", url: "https://whc.unesco.org/en/list/1310/" }, { label: "Turismo de Cabo Verde — Santiago", url: "https://turismo.cv/page/santiago" }]
  },
  Sal: {
    subtitle: "Praias extensas, salinas históricas, desportos náuticos e a energia de Santa Maria.",
    categories: [
      { id: "historia", label: "História e património", icon: "🏛️", intro: "A história do Sal está ligada à exploração do sal, à navegação e ao crescimento das comunidades costeiras.", entries: [
        { title: "Pedra de Lume e a história do sal", text: "A cratera de Pedra de Lume acolhe antigas salinas, um dos lugares históricos classificados como património cultural nacional. A exploração do sal marcou a economia e a identidade da ilha.", tip: "Respeite as áreas sinalizadas e informe-se sobre as condições de acesso às salinas." },
        { title: "Santa Maria e o desenvolvimento costeiro", text: "A vila cresceu em torno da atividade salineira, da pesca e, mais tarde, do turismo. O seu pontão continua a ser um lugar de encontro e de observação da vida marítima.", tip: "Visite o pontão de manhã para acompanhar a chegada e a atividade dos pescadores." },
        { title: "Espargos e o aeroporto", text: "A cidade de Espargos cresceu com a importância estratégica do aeroporto e das ligações aéreas, tornando-se um centro de serviços e vida local.", tip: "Reserve algum tempo para conhecer a cidade para além das zonas balneares." }
      ]},
      { id: "cultura", label: "Cultura e tradições", icon: "🎶", intro: "Apesar da sua imagem turística, o Sal tem comunidades, música, artesanato e tradições que merecem ser descobertas.", entries: [
        { title: "Música e convívio", text: "Morna, coladeira, funaná e outros estilos cabo-verdianos fazem parte da vida cultural, em concertos, bares e encontros comunitários.", tip: "Consulte a programação local e procure espaços com músicos da ilha." },
        { title: "Artesanato local", text: "Trabalhos com tecido, madeira, fibras, conchas e outros materiais refletem criatividade e influências do arquipélago.", tip: "Prefira comprar diretamente a artesãos e pergunte sobre a origem das peças." },
        { title: "Festas e celebrações", text: "As festas religiosas, eventos culturais e encontros comunitários animam Santa Maria, Espargos e outras localidades.", tip: "Confirme datas e locais junto dos serviços municipais ou da comunidade." }
      ]},
      { id: "gastronomia", label: "Gastronomia e sabores", icon: "🐟", intro: "A cozinha do Sal combina peixe e marisco com pratos tradicionais cabo-verdianos e influências de visitantes de várias partes do mundo.", entries: [
        { title: "Peixe fresco e grelhados", text: "Atum, serra e outras espécies disponíveis na pesca local aparecem em preparações simples, grelhadas ou em pratos do dia.", tip: "Pergunte qual é o peixe fresco disponível e se a captura é local." },
        { title: "Cachupa e cozinha cabo-verdiana", text: "A cachupa, os pastéis e os acompanhamentos de milho e feijão ligam a experiência gastronómica do Sal à tradição nacional.", tip: "Procure também restaurantes frequentados por residentes para conhecer receitas caseiras." },
        { title: "Doçaria e bebidas locais", text: "Doces tradicionais e bebidas do arquipélago completam a experiência, variando conforme o estabelecimento e a época.", tip: "Pergunte pelos produtos feitos na ilha e pelas especialidades da casa." }
      ]},
      { id: "natureza", label: "Praias e natureza", icon: "🏖️", intro: "O litoral é o grande destaque do Sal, com praias abertas, águas transparentes e condições que atraem praticantes de desportos de vento.", entries: [
        { title: "Praia de Santa Maria", text: "Uma extensa praia de areia clara junto à principal zona turística da ilha, com espaços para descanso e atividades no mar.", tip: "Respeite as bandeiras e recomendações dos nadadores-salvadores e operadores." },
        { title: "Baía da Murdeira", text: "Uma baía de paisagem costeira ampla, conhecida pela sua vida marinha e pela vista sobre o mar.", tip: "Observe as regras de proteção ambiental e evite retirar conchas ou organismos." },
        { title: "Kite Beach e Ponta Preta", text: "Zonas conhecidas pelas condições de vento e ondas, procuradas por praticantes de kitesurf e surf.", tip: "Escolha operadores qualificados e não entre em áreas reservadas a desportos náuticos." }
      ]},
      { id: "lugares", label: "Lugares imperdíveis", icon: "📍", intro: "Estes lugares mostram diferentes faces do Sal, entre costa, salinas e vida urbana.", entries: [
        { title: "Salinas de Pedra de Lume", text: "Uma paisagem singular dentro de uma cratera vulcânica, ligada à história da exploração do sal.", tip: "Confirme horários, regras de acesso e condições de banho antes da visita." },
        { title: "Pontão de Santa Maria", text: "Um dos espaços mais conhecidos da ilha, onde se cruzam pesca, comércio e passeio.", tip: "Observe a atividade sem bloquear o trabalho dos pescadores." },
        { title: "Buracona e Olho Azul", text: "Formação costeira rochosa onde, em determinadas condições de luz e mar, se observa o efeito conhecido como Olho Azul.", tip: "A entrada no mar depende da ondulação; siga sempre as indicações locais." }
      ]},
      { id: "rotas", label: "Rotas e passeios", icon: "🧭", intro: "O tamanho da ilha permite combinar vários pontos num passeio de meio dia ou dia inteiro.", entries: [
        { title: "Rota do sal — Espargos, Pedra de Lume e Palmeira", text: "Percurso pelo interior e pela costa, com paragem nas salinas e na vila piscatória de Palmeira.", tip: "Confirme o acesso às salinas e combine o transporte de regresso." },
        { title: "Rota costeira — Santa Maria, Ponta Preta e Murdeira", text: "Um passeio para conhecer diferentes praias e baías, observando as mudanças da paisagem costeira.", tip: "Planeie as paragens de acordo com o vento e as condições do mar." },
        { title: "Rota norte — Buracona e costa ocidental", text: "Explore formações rochosas e paisagens áridas do litoral norte e ocidental.", tip: "Leve água, proteção solar e evite aproximar-se de falésias expostas." }
      ]},
      { id: "pratico", label: "Guia prático", icon: "🎒", intro: "O sol, o vento e o mar fazem parte da experiência do Sal. Prepare-se para as condições do dia.", entries: [
        { title: "Como circular", text: "Táxis, aluguer de viatura e excursões organizadas ligam Santa Maria, Espargos e os principais pontos da ilha.", tip: "Combine o preço do transporte antes de iniciar o percurso." },
        { title: "O que levar", text: "Proteção solar, chapéu, água, roupa leve e uma camada corta-vento podem ser úteis, sobretudo em passeios de barco.", tip: "Use calçado adequado para zonas rochosas e não caminhe descalço sobre superfícies quentes." },
        { title: "Mar e atividades", text: "Vento, correntes e ondulação podem mudar rapidamente as condições para nadar e praticar desportos náuticos.", tip: "Confirme as condições com operadores locais e respeite as zonas de segurança." }
      ]}
    ],
    sources: [{ label: "Instituto do Património Cultural — Salinas de Pedra de Lume", url: "https://ipc.cv/monumento-e-sitio/sitios-historicos/" }, { label: "Turismo de Cabo Verde", url: "https://turismo.cv/" }]
  },
  "São Vicente": {
    subtitle: "Mindelo, música, carnaval, gastronomia e uma das baías mais emblemáticas do arquipélago.",
    categories: [
      { id: "historia", label: "História e património", icon: "🏛️", intro: "A história de São Vicente está ligada ao Porto Grande, à navegação atlântica e ao crescimento do Mindelo como cidade cosmopolita.", entries: [
        { title: "Porto Grande e a navegação", text: "A baía do Porto Grande teve importância estratégica para navios que cruzavam o Atlântico. A atividade portuária contribuiu para o crescimento do Mindelo e para a circulação de pessoas e ideias.", tip: "Observe a baía a partir da marginal e dos miradouros da cidade." },
        { title: "Centro histórico do Mindelo", text: "As ruas, praças e edifícios do centro refletem diferentes fases do desenvolvimento urbano, com influências ligadas à atividade portuária e à presença internacional.", tip: "Faça um passeio a pé e repare nos edifícios históricos e nos espaços culturais." },
        { title: "Torre de Belém e património marítimo", text: "A réplica da Torre de Belém, junto à zona portuária, integra a paisagem patrimonial do Mindelo e recorda a relação histórica da cidade com o mar.", tip: "Combine a visita com o mercado de peixe e a marginal." }
      ]},
      { id: "cultura", label: "Cultura e tradições", icon: "🎭", intro: "São Vicente é uma referência cultural do país, conhecida pela música, pelo carnaval, pelo teatro e pela vida artística do Mindelo.", entries: [
        { title: "Morna e coladeira", text: "A música ocupa um lugar central na identidade da ilha. A morna, a coladeira e outros géneros são ouvidos em concertos, bares e encontros culturais.", tip: "Procure música ao vivo e respeite os espaços de atuação dos artistas." },
        { title: "Carnaval do Mindelo", text: "O carnaval é uma das grandes manifestações populares de São Vicente, com grupos, música, figurinos e preparação comunitária ao longo do ano.", tip: "Se viajar na época carnavalesca, reserve alojamento e transporte com antecedência." },
        { title: "Teatro, artes e festivais", text: "O Mindelo acolhe iniciativas de teatro, artes visuais, literatura e música que reforçam a sua reputação como centro cultural.", tip: "Consulte a agenda cultural local antes e durante a estadia." }
      ]},
      { id: "gastronomia", label: "Gastronomia e sabores", icon: "🍤", intro: "A cozinha de São Vicente combina produtos do mar, receitas tradicionais e uma cultura de cafés e restaurantes muito ligada ao Mindelo.", entries: [
        { title: "Peixe e marisco", text: "A pesca e a proximidade do oceano dão destaque a peixe fresco, polvo, búzios e outros produtos do mar, preparados de diferentes formas.", tip: "Pergunte pelo prato do dia e pela disponibilidade da pesca local." },
        { title: "Cachupa e pratos tradicionais", text: "A cachupa e outras receitas cabo-verdianas estão presentes nas mesas da ilha, com variações familiares e regionais.", tip: "Experimente versões caseiras e pergunte sobre as diferenças entre receitas." },
        { title: "Cafés e vida noturna", text: "O Mindelo tem uma tradição de convívio em cafés, esplanadas e espaços com música, onde a gastronomia acompanha a vida cultural.", tip: "Escolha espaços locais e confirme a programação da noite." }
      ]},
      { id: "natureza", label: "Praias e natureza", icon: "🌊", intro: "Para além da cidade, São Vicente oferece praias, baías e paisagens de origem vulcânica.", entries: [
        { title: "Praia da Laginha", text: "Praia urbana de areia clara, próxima do centro do Mindelo, muito procurada por residentes e visitantes.", tip: "Evite deixar objetos de valor sem vigilância e siga as indicações sobre o mar." },
        { title: "Baía das Gatas", text: "Baía conhecida pelas águas geralmente abrigadas e pelo festival de música que ali se realiza.", tip: "Confirme a programação do festival e organize o transporte de regresso." },
        { title: "Monte Verde", text: "O ponto mais elevado da ilha oferece vistas amplas sobre São Vicente e, em dias de boa visibilidade, sobre ilhas vizinhas.", tip: "O vento e a neblina podem alterar rapidamente a visibilidade; leve uma camada de agasalho." }
      ]},
      { id: "lugares", label: "Lugares imperdíveis", icon: "📍", intro: "Uma seleção entre o centro urbano, as praias e os miradouros da ilha.", entries: [
        { title: "Mindelo e Praça Nova", text: "O centro da vida urbana, com comércio, cafés, edifícios históricos e espaços culturais.", tip: "Explore a pé durante o dia e volte à noite para conhecer a programação cultural." },
        { title: "Mercado Municipal e mercado de peixe", text: "Espaços importantes para conhecer produtos, sabores e a atividade comercial da cidade.", tip: "Visite de manhã, quando a atividade costuma ser mais intensa." },
        { title: "Baía das Gatas e Calhau", text: "Duas zonas costeiras com paisagens distintas, ideais para conhecer a diversidade do litoral de São Vicente.", tip: "Confirme as condições da estrada e do mar antes de sair." }
      ]},
      { id: "rotas", label: "Rotas e passeios", icon: "🧭", intro: "A partir do Mindelo é possível combinar património urbano, praias e miradouros em percursos curtos.", entries: [
        { title: "Rota cultural do Mindelo", text: "Percorra o centro histórico, a Praça Nova, os mercados, a marginal e os espaços culturais.", tip: "Faça parte do percurso a pé e deixe tempo para uma atuação musical." },
        { title: "Rota costeira — Laginha, Baía das Gatas e Calhau", text: "Um passeio para conhecer praias e paisagens do litoral oriental da ilha.", tip: "Combine transporte e horário de regresso, sobretudo fora do centro." },
        { title: "Rota panorâmica — Monte Verde", text: "Subida ao ponto alto da ilha para observar a baía e a paisagem vulcânica.", tip: "Escolha um dia de boa visibilidade e confirme o estado do acesso." }
      ]},
      { id: "pratico", label: "Guia prático", icon: "🎒", intro: "Mindelo é uma boa base para explorar São Vicente e organizar a ligação marítima a Santo Antão.", entries: [
        { title: "Como circular", text: "Táxis e transportes coletivos servem a cidade e algumas localidades. Para passeios fora do Mindelo, pode ser útil combinar transporte privado.", tip: "Confirme horários e preços antes de iniciar o percurso." },
        { title: "Ligação a Santo Antão", text: "O ferry entre Mindelo e Porto Novo é uma ligação importante entre as duas ilhas. Os horários podem mudar.", tip: "Consulte a operadora e compre o bilhete com antecedência em períodos movimentados." },
        { title: "O que levar", text: "Roupa confortável, proteção solar e uma peça corta-vento são úteis, especialmente em zonas expostas e de altitude.", tip: "Leve algum dinheiro em numerário para pequenas compras e transportes." }
      ]}
    ],
    sources: [{ label: "Turismo de Cabo Verde", url: "https://turismo.cv/" }, { label: "Visit Cabo Verde — cultura e património", url: "https://www.visit-caboverde.com/en/things-to-do/culture-and-art" }]
  }
};

type GuideLanguage = "pt" | "en" | "fr" | "es";

const guideUiTranslations: Record<Exclude<GuideLanguage, "pt">, Record<string, string>> = {
  en: {
    "Guia de": "Guide to", "em preparação": "coming soon",
    "Estamos a reunir histórias, cultura, gastronomia, lugares, rotas e informação prática desta ilha. O conteúdo será acrescentado com atenção às referências locais.": "We are gathering the island’s stories, culture, cuisine, places, routes and practical information. More content will be added with care for local references.",
    "Explore": "Explore", "por temas": "by topic",
    "Escolha uma categoria para abrir histórias, sugestões e dicas de visita.": "Choose a category to explore stories, suggestions and visitor tips.",
    "Categorias do guia de": "Guide categories for", "Dica:": "Tip:", "Para aprofundar:": "Learn more:",
    "História e património": "History and heritage", "Cultura e tradições": "Culture and traditions",
    "Gastronomia e sabores": "Food and local flavours", "Praias e natureza": "Beaches and nature",
    "Lugares imperdíveis": "Must-see places", "Rotas e passeios": "Routes and excursions", "Guia prático": "Practical guide"
  },
  fr: {
    "Guia de": "Guide de", "em preparação": "en préparation",
    "Estamos a reunir histórias, cultura, gastronomia, lugares, rotas e informação prática desta ilha. O conteúdo será acrescentado com atenção às referências locais.": "Nous rassemblons les récits, la culture, la gastronomie, les lieux, les itinéraires et les informations pratiques de cette île. Le contenu sera enrichi en tenant compte des références locales.",
    "Explore": "Explorez", "por temas": "par thème",
    "Escolha uma categoria para abrir histórias, sugestões e dicas de visita.": "Choisissez une catégorie pour découvrir des récits, des suggestions et des conseils de visite.",
    "Categorias do guia de": "Catégories du guide de", "Dica:": "Conseil :", "Para aprofundar:": "Pour aller plus loin :",
    "História e património": "Histoire et patrimoine", "Cultura e tradições": "Culture et traditions",
    "Gastronomia e sabores": "Gastronomie et saveurs", "Praias e natureza": "Plages et nature",
    "Lugares imperdíveis": "Lieux incontournables", "Rotas e passeios": "Itinéraires et excursions", "Guia prático": "Guide pratique"
  },
  es: {
    "Guia de": "Guía de", "em preparação": "en preparación",
    "Estamos a reunir histórias, cultura, gastronomia, lugares, rotas e informação prática desta ilha. O conteúdo será acrescentado com atenção às referências locais.": "Estamos reuniendo historias, cultura, gastronomía, lugares, rutas e información práctica de esta isla. Añadiremos contenido teniendo en cuenta las referencias locales.",
    "Explore": "Explora", "por temas": "por temas",
    "Escolha uma categoria para abrir histórias, sugestões e dicas de visita.": "Elige una categoría para descubrir historias, sugerencias y consejos para la visita.",
    "Categorias do guia de": "Categorías de la guía de", "Dica:": "Consejo:", "Para aprofundar:": "Para saber más:",
    "História e património": "Historia y patrimonio", "Cultura e tradições": "Cultura y tradiciones",
    "Gastronomia e sabores": "Gastronomía y sabores", "Praias e natureza": "Playas y naturaleza",
    "Lugares imperdíveis": "Lugares imprescindibles", "Rotas e passeios": "Rutas y excursiones", "Guia prático": "Guía práctica"
  }
};

export default function IslandGuideLibrary({ island, language = "pt" }: { island: string; language?: GuideLanguage }) {
  const guide = guideLibrary[island];
  const [activeCategory, setActiveCategory] = useState("historia");
  const t = (value: string) => language === "pt" ? value : (guideUiTranslations[language]?.[value] ?? value);
  if (!guide) return <section className="discover-guide-library"><h3>{t("Guia de")} {island} {t("em preparação")}</h3><p>{t("Estamos a reunir histórias, cultura, gastronomia, lugares, rotas e informação prática desta ilha. O conteúdo será acrescentado com atenção às referências locais.")}</p></section>;
  const category = guide.categories.find((item) => item.id === activeCategory) ?? guide.categories[0];
  return (
    <section className="discover-guide-library" aria-label={`Guia completo de ${island}`}>
      <style>{`
        .discover-guide-library{margin-top:1rem;padding:clamp(.85rem,2.5vw,1.25rem);border:1px solid rgba(56,214,160,.27);border-radius:17px;background:linear-gradient(145deg,rgba(7,15,30,.84),rgba(13,35,49,.78))}
        .discover-library-heading{margin-bottom:1rem}.discover-library-heading h3{margin:0 0 .35rem;color:#F8FAFC;font-size:1.2rem}.discover-library-heading p{margin:0;color:#B5C3D8;font-size:.86rem;line-height:1.6}
        .discover-library-categories{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.5rem;margin:1rem 0}
        .discover-library-category{display:flex;align-items:center;gap:.5rem;min-height:48px;padding:.55rem .65rem;border:1px solid rgba(181,195,216,.2);border-radius:11px;background:#14243A;color:#EAF2FC;text-align:left;font-size:.78rem;font-weight:750;cursor:pointer}
        .discover-library-category[aria-pressed=true]{border-color:#6EE7B7;background:rgba(16,185,129,.16);color:#A7F3D0;box-shadow:inset 0 0 0 1px rgba(56,214,160,.12)}
        .discover-library-category span:first-child{font-size:1.05rem}
        .discover-library-content{padding:1rem;border:1px solid rgba(148,163,184,.16);border-radius:13px;background:rgba(5,10,22,.4)}
        .discover-library-content h4{margin:0 0 .3rem;color:#A7F3D0;font-size:1rem}.discover-library-intro{margin:0 0 .9rem;color:#B5C3D8;font-size:.84rem;line-height:1.6}
        .discover-library-entries{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.7rem}
        .discover-library-entry{padding:.85rem;border:1px solid rgba(148,163,184,.17);border-radius:11px;background:rgba(20,36,58,.75)}
        .discover-library-entry h5{margin:0 0 .4rem;color:#F8FAFC;font-size:.9rem}.discover-library-entry p{margin:0;color:#C5D2E2;font-size:.82rem;line-height:1.65}
        .discover-library-tip{margin-top:.65rem;padding:.65rem .7rem;border-radius:9px;background:rgba(16,185,129,.09);color:#D7E6F4;font-size:.77rem;line-height:1.55}
        .discover-library-tip strong{color:#A7F3D0}.discover-library-sources{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.9rem;color:#8294AC;font-size:.72rem}.discover-library-sources a{color:#9CC7F5;text-decoration:underline;text-underline-offset:3px}
        @media(max-width:760px){.discover-library-categories{grid-template-columns:repeat(2,minmax(0,1fr));gap:.42rem}.discover-library-category{min-height:44px;padding:.5rem;font-size:.76rem}.discover-library-entries{grid-template-columns:1fr}.discover-library-content{padding:.75rem}.discover-library-entry{padding:.75rem}}
      `}</style>
      <div className="discover-library-heading"><h3>{t("Explore")} {island} {t("por temas")}</h3><p>{guide.subtitle} {t("Escolha uma categoria para abrir histórias, sugestões e dicas de visita.")}</p></div>
      <nav className="discover-library-categories" aria-label={`${t("Categorias do guia de")} ${island}`}>
        {guide.categories.map((item) => <button key={item.id} type="button" className="discover-library-category" aria-pressed={activeCategory === item.id} onClick={() => setActiveCategory(item.id)}><span aria-hidden="true">{item.icon}</span><span>{t(item.label)}</span></button>)}
      </nav>
      <div className="discover-library-content" aria-live="polite">
        <h4>{category.icon} {t(category.label)}</h4><p className="discover-library-intro">{category.intro}</p>
        <div className="discover-library-entries">{category.entries.map((entry) => <article className="discover-library-entry" key={entry.title}><h5>{entry.title}</h5><p>{entry.text}</p>{entry.tip && <div className="discover-library-tip"><strong>{t("Dica:")}</strong> {entry.tip}</div>}</article>)}</div>
      </div>
      <div className="discover-library-sources"><span>{t("Para aprofundar:")}</span>{guide.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}</div>
    </section>
  );
}

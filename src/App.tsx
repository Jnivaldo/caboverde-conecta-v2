import React, { useEffect, useMemo, useRef, useState } from "react";
import "./responsive.css";import type { User } from "@supabase/supabase-js";
import { supabase } from "./lib/supabase";
import TranslatedListingContent from "./components/TranslatedListingContent";
import TourismGuide from "./components/TourismGuide";
import StoreDirectory from "./components/StoreDirectory";
import NationalSectorHub from "./components/NationalSectorHub";
import CompanyDirectory from "./components/CompanyDirectory";
type SiteLanguage = "pt" | "en" | "fr" | "es";
const SITE_TRANSLATIONS: Record<SiteLanguage, Record<string, string>> = {
  pt: {},
  en: {
    "Campanha de lançamento: até 50 anúncios gratuitos · 3 meses · Após campanha: 1.500 CVE":"Launch campaign: up to 50 free listings · 3 months · After campaign: CVE 1,500",
    "Minha Conta":"My Account","Loja Conecta":"Connect Shop","Os Meus Anúncios":"My Listings","Página Profissional":"Professional Page","Início":"Home","Publicar Anúncio":"Post a Listing","Procuro & Ofereço":"Requests & Offers","Encomendas & Rotas":"Deliveries & Routes","Administração":"Administration",
    "A verificar sessão...":"Checking session...","Sessão iniciada":"Signed in","Não autenticado":"Not signed in","A carregar notificações…":"Loading notifications…",
    "O mercado digital de Cabo Verde":"Cabo Verde's digital marketplace","A plataforma de anúncios de Cabo Verde":"Cabo Verde's marketplace for listings",
    "Imóveis, viaturas, produtos, serviços e oportunidades — tudo num só lugar.":"Properties, vehicles, products, services and opportunities — all in one place.",
    "BREVEMENTE":"COMING SOON",
    "Uma plataforma premium de alojamento está a chegar a Cabo Verde.":"A premium accommodation platform is coming to Cabo Verde.",
    "Apenas 7% de comissão sobre o faturamento mensal do seu alojamento.":"Just 7% commission on your accommodation’s monthly revenue.",
    "Proprietários de alojamento: preparem-se para conhecer uma nova oportunidade.":"Accommodation owners: get ready to discover a new opportunity.",
    "Campanha de lançamento":"Launch campaign","50 anúncios gratuitos · 3 meses":"50 free listings · 3 months","vagas gratuitas restantes":"free spots remaining",
    "Garanta uma das 50 vagas de lançamento e publique o seu anúncio gratuitamente durante 3 meses.":"Claim one of the first 50 launch spots and publish your listing free for 3 months.",
    "Vagas já utilizadas":"Spots already used","0 vagas":"0 spots","50 vagas":"50 spots","% preenchido":"% filled",
    "anúncio(s) publicado(s) neste momento":"listing(s) currently published","Após os 3 meses gratuitos:":"After the 3 free months:","por anúncio":"per listing",
    "Todas as categorias":"All categories","Todas as subcategorias":"All subcategories","Todas as ilhas":"All islands","Todos os concelhos":"All municipalities",
    "Categoria":"Category","Subcategoria":"Subcategory","Ilha":"Island","Concelho":"Municipality","Preço mínimo":"Minimum price","Preço máximo":"Maximum price","Ordenar anúncios":"Sort listings",
    "Entre na sua conta para consultar os anúncios associados ao seu perfil em qualquer dispositivo.":"Sign in to view listings associated with your profile on any device.",
    "A verificar sessão segura...":"Checking secure session...","Consulte estados, edite publicações e acompanhe os seus destaques.":"Check statuses, edit listings and follow your featured promotions.",
    "SUBMISSÃO DE ANÚNCIO":"LISTING SUBMISSION",
    "Publique com apenas quatro elementos: nome, pelo menos uma fotografia, localização e contacto. Os anúncios gratuitos são publicados automaticamente; a equipa poderá analisá-los depois e pedir melhorias. O pagamento dos anúncios pagos continua sujeito a confirmação.":"Publish with just four essentials: title, at least one photo, location and contact details. Free listings are published automatically; our team may review them later and request improvements. Paid listings are published after payment confirmation.",
    "Anúncio submetido com sucesso!":"Listing submitted successfully!",
    "O anúncio fica visível imediatamente e recebe a indicação «Novo anúncio» durante 24 horas. A equipa poderá analisá-lo depois e, se precisar de melhorias, notificará o proprietário.":"Your listing is visible immediately and marked “New listing” for 24 hours. Our team may review it later and notify you if improvements are needed.",
    "O anúncio será publicado depois da confirmação do pagamento e da validação dos quatro elementos essenciais.":"Your listing will be published after payment is confirmed and the four essential details are validated.",
    "Continuar":"Continue",
    "1. Dados Principais e Localização":"1. Main Details and Location",
    "Título do anúncio (ex.: Moradia T2 no Tarrafal)":"Listing title (e.g. 2-bedroom house in Tarrafal)",
    "＋ Outra categoria — escrever":"＋ Other category — enter manually",
    "− Usar uma categoria da lista":"− Use a category from the list",
    "+ Não encontrou a categoria? Adicionar outra":"+ Can't find the category? Add another",
    "Escreva a nova categoria (ex.: Instrumentos náuticos)":"Enter the new category (e.g. nautical equipment)",
    "− Usar uma subcategoria da lista":"− Use a subcategory from the list",
    "+ Não encontrou o produto ou serviço? Adicionar outro":"+ Can't find the product or service? Add another",
    "Descreva o produto, subproduto ou serviço":"Describe the product, sub-product or service",
    "Escreva o produto, subproduto ou serviço":"Enter the product, sub-product or service",
    "Preço ou valor (opcional — deixe em branco para preço sob consulta)":"Price or value (optional — leave blank for price on request)",
    "Usaremos automaticamente o email da sua conta para gerir o anúncio. Não precisa de o preencher novamente.":"We will automatically use your account email to manage the listing. You do not need to enter it again.",
    "URL da imagem (enquadrada em 4:3 com ampliação ao clicar)":"Image URL (4:3 crop, click to enlarge)",
    "Descreva o imóvel, viatura, produto, serviço ou oportunidade...":"Describe the property, vehicle, product, service or opportunity...",
    "2. Fotografias":"2. Photos",
    "É necessária pelo menos uma fotografia. Vídeos são opcionais.":"At least one photo is required. Videos are optional.",
    "A carregar gestor de fotografias…":"Loading photo manager…",
    "3. Tipo de anúncio e preço":"3. Listing type and price",
    "Os primeiros 50 anúncios Normais são gratuitos durante 3 meses a partir da publicação. Após esse período, a renovação custa 1.500 CVE por anúncio.":"The first 50 Standard listings are free for 3 months from publication. After that, renewal costs CVE 1,500 per listing.",
    "Durante a campanha, os destaques Premium são atribuídos gratuitamente pela administração a anúncios selecionados.":"During the campaign, Premium highlights are assigned free of charge by the administration to selected listings.",
    "Depois de esgotadas as 50 vagas gratuitas, cada anúncio Normal custa 1.500 CVE por 30 dias. O anúncio Premium custa 2.500 CVE por 30 dias.":"Once the 50 free launch spots are filled, Standard listings cost CVE 1,500 per 30 days. Premium listings cost CVE 2,500 per 30 days.",
    "Anúncio Normal — 1.500 CVE":"Standard Listing — 1,500 CVE",
    "Publicação durante 30 dias":"Published for 30 days",
    "Anúncio Premium — 2.500 CVE":"Premium Listing — 2,500 CVE",
    "Mais visibilidade e destaque durante 30 dias":"More visibility and prominence for 30 days",
    "Depois de submeter, aceda a Minha Conta para gerar o código CVC e efetuar a transferência. A publicação fica pendente até à confirmação do pagamento e moderação.":"After submitting, go to My Account to generate your CVC code and make the transfer. Publication remains pending until payment confirmation and moderation.",
    "Pré-visualização do anúncio":"Listing preview",
    "Veja como os dados principais ficarão antes de publicar.":"See how the main details will look before publishing.",
    "Ocultar pré-visualização":"Hide preview",
    "Ver pré-visualização":"View preview",
    "Preço a indicar":"Price to be confirmed",
    "ficheiro(s) selecionado(s)":"file(s) selected",
    "Pré-visualização privada · ainda não publicado":"Private preview · not published yet",
    "A publicar anúncio… Não feche esta página":"Publishing listing… Do not close this page",
    "Preço mais baixo":"Lowest price",
    "Preço mais alto":"Highest price",
    "Limpar filtros":"Clear filters",
    "Categorias do Marketplace":"Marketplace categories",
    "anúncio(s) no Marketplace":"listing(s) in the Marketplace",
    "Nenhum anúncio do Marketplace corresponde aos filtros":"No Marketplace listings match these filters",
    "Ainda não existem anúncios publicados":"There are no published listings yet",
    "Experimente alterar as palavras, aumentar o intervalo de preço ou retirar alguns filtros. Os resultados de Procuro & Ofereço, quando existirem, aparecem separadamente acima.":"Try changing your keywords, widening the price range or removing some filters. Any Requests & Offers results appear separately above.",
    "Os anúncios aprovados aparecerão aqui. Entretanto, pode explorar Procuro & Ofereço para encontrar oportunidades.":"Approved listings will appear here. In the meantime, explore Requests & Offers to find opportunities.",
    "Ver todos os anúncios":"View all listings",
    "Ver detalhes do anúncio":"View listing details",
    "Ler mais": "Read more",
    "Ler menos": "Read less",
    "Contactar via WhatsApp":"Contact via WhatsApp",
    "Ligar":"Call",
    "Preço sob consulta":"Price on request",
    "Olá! Tenho interesse no anúncio ": "Hello! I am interested in the listing ",
    "publicado no CaboVerde Conecta. Categoria:": "published on CaboVerde Conecta. Category:",
    "Localização:": "Location:",
    "Preço anunciado:": "Listed price:",
    "Gostaria de saber se ainda está disponível e obter mais informações. Obrigado(a)!": "I would like to know whether it is still available and get more information. Thank you!",
    "EM DESTAQUE":"FEATURED",
    "Alternativa relacionada":"Related alternative",
    "Novo anúncio":"New listing",
    "ÁREA DO ANUNCIANTE": "ADVERTISER AREA",
    "A carregar autenticação segura…": "Loading secure sign-in…",
    "A carregar pagamentos…": "Loading payments…",
    "Total": "Total",
    "Pendentes": "Pending",
    "Publicados": "Published",
    "Suspensos / rejeitados": "Suspended / rejected",
    "GESTÃO DO ANUNCIANTE": "LISTING MANAGEMENT",
    "anúncio(s)": "listing(s)",
    "Entre para consultar os seus anúncios": "Sign in to view your listings",
    "Crie uma conta e confirme o email. Os anúncios ficam associados à sua identidade autenticada.": "Create an account and confirm your email. Listings are linked to your verified account.",
    "Nenhum anúncio associado a esta conta": "No listings linked to this account",
    "Quando submeter anúncios, poderá acompanhar aqui os estados de análise e publicação.": "Once you submit listings, you can track their review and publication status here.",
    "Sem imagem enviada": "No image uploaded",
    "Pagamento:": "Payment:",
    "Anúncio:": "Listing:",
    "Melhorias pedidas pela equipa:": "Changes requested by our team:",
    "✦ O seu anúncio foi selecionado para Destaque Premium": "✦ Your listing was selected for Premium Feature",
    "Este destaque foi oferecido gratuitamente pela equipa durante a campanha.": "This feature was provided free of charge by our team during the campaign.",
    "✦ Atualizar para Destaque Premium · +1.000 CVE / 30 dias": "✦ Upgrade to Premium Feature · +1,000 CVE / 30 days",
    "Mais visibilidade na página inicial, etiqueta exclusiva e moldura dourada. O destaque só começa após confirmação do pagamento.": "More visibility on the homepage, an exclusive label and a gold frame. The feature starts only after payment is confirmed.",
    "Pedido registado — ": "Request registered — ",
    "aguarda pagamento e confirmação": "awaiting payment and confirmation",
    "Copiar código": "Copy code",
    "Banco para transferência": "Bank for transfer",
    "A registar pedido…": "Registering request…",
    "Atualizar para Premium · 1.000 CVE": "Upgrade to Premium · 1,000 CVE",
    "Voltar a publicar": "Republish",
    "Cancelar edição": "Cancel editing",
    "Editar anúncio": "Edit listing",
    "A carregar fotografias…": "Loading photos…",
    "Editar dados do anúncio": "Edit listing details",
    "Título": "Title",
    "Concelho / localidade": "Municipality / locality",
    "Preço / valor": "Price / value",
    "Telefone": "Phone",
    "Imagem (URL HTTPS)": "Image (HTTPS URL)",
    "Descrição": "Description",
    "Guardar alterações": "Save changes",
    "Cancelar": "Cancel",
    "DETALHES DO ANÚNCIO": "LISTING DETAILS",
    "Fechar ×": "Close ×",
    "Link direto deste anúncio:": "Direct link to this listing:",
    "Copiar link": "Copy link",
    "Link do anúncio copiado.": "Listing link copied.",
    "Ligar ao anunciante": "Call advertiser",
    "Contacte diretamente o anunciante e confirme os detalhes antes de qualquer negócio.": "Contact the advertiser directly and confirm all details before making a deal.",
    "Denunciar anúncio": "Report listing",
    "Entre na sua conta para denunciar um anúncio.": "Sign in to report a listing.",
    "Denúncia enviada": "Report submitted",
    "Qual é o problema?": "What is the problem?",
    "Suspeita de fraude": "Suspected fraud",
    "Informação falsa": "False information",
    "Conteúdo inadequado": "Inappropriate content",
    "Anúncio duplicado": "Duplicate listing",
    "Outro motivo": "Other reason",
    "Detalhes adicionais (opcional)": "Additional details (optional)",
    "A enviar…": "Sending…",
    "Enviar denúncia": "Submit report",
    "Já enviou uma denúncia para este anúncio.": "You have already reported this listing.",
    "Limite de 5 denúncias em 24 horas atingido. Tente novamente mais tarde.": "The limit of 5 reports in 24 hours has been reached. Try again later.",
    "Não foi possível enviar. Tente novamente.": "Could not submit. Please try again.",
    "Denúncia enviada. Obrigado por ajudar a comunidade.": "Report submitted. Thank you for helping the community.",
    "ESPALHE A CONEXÃO": "SPREAD THE CONNECTION",
    "Partilhar CaboVerde Conecta": "Share CaboVerde Conecta",
    "Progresso das vagas gratuitas utilizadas": "Progress of free listing slots used",
    "Convide amigos, familiares e empresas a conhecer o ponto de encontro entre quem procura e quem oferece em Cabo Verde.": "Invite friends, family and businesses to discover the place connecting people who seek and offer products and services in Cabo Verde.",
    "Copiar endereço": "Copy website address",
    "Mais opções no telemóvel ↗": "More options on mobile ↗",
    "Conheça o CaboVerde Conecta — encontre e divulgue produtos, imóveis, viaturas, profissionais e serviços em Cabo Verde: https://www.caboverdeconecta.com": "Discover CaboVerde Conecta — find and promote products, properties, vehicles, professionals and services in Cabo Verde: https://www.caboverdeconecta.com",
    "Conheça o CaboVerde Conecta!": "Discover CaboVerde Conecta!",
    "Visite https://www.caboverdeconecta.com — o ponto de encontro entre quem procura e quem oferece em Cabo Verde.": "Visit https://www.caboverdeconecta.com — the meeting point for people looking for and offering opportunities in Cabo Verde.",
    "Conheça o CaboVerde Conecta": "Discover CaboVerde Conecta",
    "Endereço copiado. Já pode colar no Instagram, YouTube ou onde desejar.": "Address copied. You can now paste it on Instagram, YouTube or wherever you like.",
    "Texto e endereço copiados para partilhar.": "Text and website address copied for sharing.",
    "Copie o endereço do site:": "Copy the website address:",
    "Copie para partilhar:": "Copy to share:",
    "Instagram e YouTube: copie o endereço e cole na descrição, biografia, publicação ou mensagem. A disponibilidade das opções depende da aplicação e do dispositivo.": "Instagram and YouTube: copy the address and paste it into a description, bio, post or message. Available options depend on the app and device.",
    "Fotografia anterior": "Previous photo",
    "Ver fotografia ": "View photo ",
    "Fotografia seguinte": "Next photo",
    "Abrir fotografia ": "Open photo ",
    " publicado no CaboVerde Conecta. Gostaria de obter mais informações. Obrigado(a)!": " published on CaboVerde Conecta. I would like more information. Thank you!",
    "Política de Privacidade": "Privacy Policy",
    "Feito para ligar Cabo Verde.": "Made to connect Cabo Verde.",
    "Todos os direitos reservados.": "All rights reserved.",
    "A sua conta está autenticada": "Your account is signed in",
    "Ainda não iniciou sessão": "You are not signed in",
    "Fotografia": "Photo",
    "WhatsApp (ex.: 2389361197)": "WhatsApp (e.g. 2389361197)",
    "Telefone (+238 936 11 97)": "Phone (+238 936 11 97)",
    "Símbolo CaboVerde Conecta": "CaboVerde Conecta symbol",
    "Olá! Preciso de ajuda com o CaboVerde Conecta.": "Hello! I need help with CaboVerde Conecta.",
    "Instagram CaboVerde Conecta, abre numa nova janela": "CaboVerde Conecta Instagram, opens in a new window",
    "CONTACTOS": "CONTACTS",
    "Apoio a utilizadores e anunciantes": "User and advertiser support",
    "INFORMAÇÃO": "INFORMATION",
    "A sua confiança e a proteção dos seus dados são importantes para nós.": "Your trust and the protection of your data are important to us.",
    "DIVULGUE A PLATAFORMA": "SPREAD THE WORD",
    "Ajude mais pessoas a encontrar produtos, imóveis, viaturas, profissionais e serviços em Cabo Verde.": "Help more people find products, properties, vehicles, professionals and services in Cabo Verde.",
    "O ponto de encontro entre quem procura e quem oferece em Cabo Verde.": "The meeting point for people looking for and offering goods and services in Cabo Verde.",
    "Esta política explica, de forma clara, como o CaboVerde Conecta recolhe, utiliza, conserva e protege informações quando visita a plataforma, cria uma conta, publica um anúncio ou entra em contacto connosco.": "This policy explains how CaboVerde Conecta collects, uses, retains and protects information when you visit the platform, create an account, publish a listing or contact us.",
    "1. Que informações podemos recolher": "1. What information may we collect",
    "Podemos tratar dados de conta e autenticação (como nome, endereço de email e dados necessários para iniciar sessão, incluindo através do Google); dados fornecidos nos anúncios (título, descrição, localização, fotografias, preço e contactos que o anunciante decida divulgar); mensagens enviadas ao suporte; denúncias de anúncios; e informação técnica básica necessária para segurança, funcionamento e diagnóstico da plataforma.": "We may process account and authentication data (such as your name, email address and sign-in information, including through Google); information provided in listings (title, description, location, photos, price and contact details the advertiser chooses to disclose); support messages; listing reports; and basic technical information needed for platform security, operation and diagnostics.",
    "2. Para que utilizamos os dados": "2. How we use the data",
    "Utilizamos os dados para criar e gerir contas, apresentar e administrar anúncios, permitir o contacto direto entre interessados e anunciantes, prestar apoio, gerir denúncias e prevenir fraude ou abuso, verificar pagamentos relacionados com anúncios e manter a segurança e o funcionamento do serviço.": "We use data to create and manage accounts, display and administer listings, enable direct contact between interested parties and advertisers, provide support, manage reports, prevent fraud or abuse, verify listing-related payments, and maintain the security and operation of the service.",
    "3. Anúncios e partilha de informação": "3. Listings and sharing information",
    "Os dados incluídos num anúncio publicado — incluindo fotografias, localização e contactos escolhidos pelo anunciante — podem ficar visíveis publicamente. O CaboVerde Conecta não deve ser utilizado para publicar dados pessoais de terceiros sem autorização. Quando contacta um anunciante, a comunicação pode continuar diretamente por telefone ou WhatsApp, sujeito também às políticas desses serviços.": "Information included in a published listing — including photos, location and contact details chosen by the advertiser — may be publicly visible. CaboVerde Conecta must not be used to publish third parties’ personal data without permission. When you contact an advertiser, communication may continue directly by phone or WhatsApp and is also subject to those services’ policies.",
    "4. Prestadores de serviços": "4. Service providers",
    "A plataforma utiliza prestadores tecnológicos para alojamento, base de dados, autenticação e operação do site, incluindo serviços da Supabase e da Vercel. Se escolher iniciar sessão com Google, a autenticação também envolve a Google. Estes prestadores tratam informação na medida necessária à prestação dos respetivos serviços, de acordo com os seus próprios termos e políticas.": "The platform uses technology providers for hosting, databases, authentication and website operations, including Supabase and Vercel. If you choose to sign in with Google, Google is also involved in authentication. These providers process information as necessary to deliver their services, under their own terms and policies.",
    "5. Conservação e segurança": "5. Data retention and security",
    "Conservamos os dados pelo período necessário para prestar o serviço, cumprir obrigações aplicáveis, resolver disputas e proteger a plataforma. Aplicamos medidas técnicas e organizativas razoáveis para proteger a informação, mas nenhum serviço online pode garantir segurança absoluta.": "We retain data for as long as necessary to provide the service, meet applicable obligations, resolve disputes and protect the platform. We apply reasonable technical and organisational measures to protect information, but no online service can guarantee absolute security.",
    "6. Os seus direitos e escolhas": "6. Your rights and choices",
    "Pode solicitar acesso, correção ou eliminação dos seus dados pessoais, bem como colocar questões sobre a sua utilização, através dos contactos indicados abaixo. Alguns dados poderão ter de ser conservados quando exista uma obrigação legal ou necessidade legítima de segurança, prevenção de fraude ou resolução de litígios. Pode também optar por não divulgar dados pessoais nos campos públicos dos anúncios.": "You may request access to, correction or deletion of your personal data, and ask questions about its use, through the contacts below. Some data may need to be retained where there is a legal obligation or a legitimate need for security, fraud prevention or dispute resolution. You may also choose not to disclose personal data in public listing fields.",
    "7. Cookies e tecnologias semelhantes": "7. Cookies and similar technologies",
    "A plataforma e os seus prestadores podem utilizar armazenamento local, cookies ou tecnologias semelhantes estritamente necessários à autenticação, segurança, preferências e funcionamento do serviço. As definições do navegador permitem gerir ou bloquear cookies, embora algumas funcionalidades possam deixar de funcionar corretamente.": "The platform and its providers may use local storage, cookies or similar technologies strictly necessary for authentication, security, preferences and service operation. Your browser settings allow you to manage or block cookies, although some features may no longer work properly.",
    "8. Alterações a esta política": "8. Changes to this policy",
    "Podemos atualizar esta política para refletir alterações no serviço ou nas obrigações aplicáveis. A versão em vigor será disponibilizada nesta página, com a respetiva data de atualização.": "We may update this policy to reflect changes to the service or applicable obligations. The current version will be made available on this page with its update date.",
    "9. Contactos": "9. Contact",
    "Para questões ou pedidos relacionados com privacidade e dados pessoais, contacte-nos por": "For questions or requests relating to privacy and personal data, contact us at",
    "Esta política é uma informação geral sobre o funcionamento da plataforma e deve ser revista para refletir a entidade jurídica responsável e os requisitos legais aplicáveis em Cabo Verde antes de ser considerada aconselhamento jurídico.": "This policy provides general information about how the platform operates. It should be reviewed to reflect the responsible legal entity and applicable legal requirements in Cabo Verde before being treated as legal advice.",
    "Imóveis":"Real Estate","Viaturas":"Vehicles","Produtos":"Products","Hospedagem":"Accommodation","Profissionais":"Professionals","Empresas":"Businesses","Serviços":"Services","Oportunidades":"Opportunities","Outros":"Other",
    "Casas": "Houses",
    "Moradias": "Homes",
    "Prédios": "Buildings",
    "Edifícios completos": "Entire buildings",
    "Apartamentos": "Apartments",
    "Estúdios e Kitnets": "Studios",
    "Quartos": "Rooms",
    "Terrenos para construção": "Building plots",
    "Terrenos agrícolas": "Agricultural land",
    "Lojas": "Shops",
    "Espaços comerciais": "Commercial spaces",
    "Escritórios": "Offices",
    "Armazéns e depósitos": "Warehouses and storage",
    "Garagens e estacionamentos": "Garages and parking",
    "Arrendamento": "Rentals",
    "Compra e venda": "For sale",
    "Carros ligeiros": "Cars",
    "Motas e scooters": "Motorcycles and scooters",
    "Ciclomotores": "Mopeds",
    "Carrinhas e comerciais": "Vans and commercial vehicles",
    "Pick-ups": "Pick-up trucks",
    "Jipes e todo-o-terreno": "SUVs and off-road vehicles",
    "Camiões e pesados": "Trucks and heavy vehicles",
    "Autocarros e minibus": "Buses and minibuses",
    "Táxis e transporte coletivo": "Taxis and public transport",
    "Veículos agrícolas": "Agricultural vehicles",
    "Barcos e embarcações": "Boats and vessels",
    "Motores náuticos": "Marine engines",
    "Peças e acessórios": "Parts and accessories",
    "Pneus e jantes": "Tyres and rims",
    "Baterias": "Batteries",
    "Aluguer de viaturas": "Vehicle rental",
    "Telemóveis e smartphones": "Mobile phones and smartphones",
    "Computadores e tablets": "Computers and tablets",
    "Televisores e áudio": "TVs and audio",
    "Fotografia e vídeo": "Photography and video",
    "Eletrodomésticos": "Home appliances",
    "Móveis e decoração": "Furniture and decor",
    "Casa e jardim": "Home and garden",
    "Materiais de construção": "Building materials",
    "Roupa e calçado": "Clothing and footwear",
    "Bolsas e acessórios": "Bags and accessories",
    "Relógios e joalharia": "Watches and jewellery",
    "Cosmética e beleza": "Cosmetics and beauty",
    "Bebés e crianças": "Babies and children",
    "Brinquedos e jogos": "Toys and games",
    "Livros e material escolar": "Books and school supplies",
    "Instrumentos musicais": "Musical instruments",
    "Alimentação e bebidas": "Food and drinks",
    "Produtos artesanais": "Handmade products",
    "Hotéis": "Hotels",
    "Apart-hotéis": "Aparthotels",
    "Pensões e residenciais": "Guesthouses",
    "Hostels": "Hostels",
    "Quartos para hóspedes": "Guest rooms",
    "Casas de férias": "Holiday homes",
    "Moradias turísticas": "Tourist villas",
    "Apartamentos turísticos": "Tourist apartments",
    "Alojamento rural": "Rural accommodation",
    "Alojamento de longa duração": "Long-term accommodation",
    "Eletricistas": "Electricians",
    "Canalizadores e picheleiros": "Plumbers",
    "Pedreiros e alvenaria": "Masons and bricklayers",
    "Pintores": "Painters",
    "Carpinteiros e marceneiros": "Carpenters and joiners",
    "Serralheiros e soldadores": "Metalworkers and welders",
    "Técnicos de frio e ar condicionado": "Refrigeration and AC technicians",
    "Mecânicos e eletricistas auto": "Mechanics and auto electricians",
    "Arquitetos": "Architects",
    "Engenheiros": "Engineers",
    "Topógrafos": "Surveyors",
    "Advogados e solicitadores": "Lawyers and legal professionals",
    "Contabilistas": "Accountants",
    "Consultores": "Consultants",
    "Designers e web developers": "Designers and web developers",
    "Fotógrafos e videógrafos": "Photographers and videographers",
    "Tradutores": "Translators",
    "Professores e explicadores": "Teachers and tutors",
    "Cabeleireiros e barbeiros": "Hairdressers and barbers",
    "Esteticistas": "Beauticians",
    "Cozinheiros e catering": "Cooks and catering",
    "Jardineiros": "Gardeners",
    "Limpeza doméstica": "House cleaning",
    "Restaurantes": "Restaurants",
    "Cafés e bares": "Cafés and bars",
    "Agências de viagens": "Travel agencies",
    "Oficinas e centros auto": "Auto repair shops",
    "Construção civil": "Construction",
    "Transportes e logística": "Transport and logistics",
    "Agricultura e pesca": "Agriculture and fishing",
    "Tecnologia e informática": "Technology and IT",
    "Marketing e comunicação": "Marketing and communications",
    "Saúde e bem-estar": "Health and wellness",
    "Educação e formação": "Education and training",
    "Limpeza doméstica e empresarial": "Residential and commercial cleaning",
    "Manutenção e reparações": "Maintenance and repairs",
    "Construção e remodelação": "Construction and renovation",
    "Canalização e eletricidade": "Plumbing and electrical work",
    "Pintura e decoração": "Painting and decorating",
    "Mudanças e transporte de carga": "Moving and freight transport",
    "Transporte de passageiros": "Passenger transport",
    "Táxi e transfer": "Taxi and transfer",
    "Assistência informática": "IT support",
    "Reparação de telemóveis e computadores": "Phone and computer repair",
    "Passeios e excursões": "Trips and excursions",
    "Visitas guiadas": "Guided tours",
    "Trilhos e caminhadas": "Trails and hikes",
    "Atividades marítimas": "Water activities",
    "Pesca desportiva": "Sport fishing",
    "Mergulho e snorkeling": "Diving and snorkeling",
    "Produtos agrícolas": "Agricultural products",
    "Frutas e legumes": "Fruit and vegetables",
    "Animais de criação": "Livestock",
    "Máquinas industriais": "Industrial machinery",
    "Ferramentas profissionais": "Professional tools",
    "Geradores e energia": "Generators and power",
    "Bicicletas": "Bicycles",
    "Equipamentos de ginásio": "Gym equipment",
    "Material desportivo": "Sports equipment",
    "Emprego": "Employment",
    "Ofertas de trabalho": "Job vacancies",
    "Procura de emprego": "Job seeking",
    "Estágios": "Internships",
    "Formação e bolsas": "Training and scholarships",
    "Parcerias comerciais": "Business partnerships",
    "Negócios à venda": "Businesses for sale",
    "Alternativa relacionada: outros produtos do mar, como mariscos.": "Related alternative: other seafood products, such as shellfish.",
    "Alternativa relacionada: outros veículos disponíveis.": "Related alternative: other available vehicles.",
    "Alternativa relacionada: outros tipos de imóveis e alojamento.": "Related alternative: other types of property and accommodation.",
    "Alternativa relacionada com a sua pesquisa.": "Related alternative to your search.",
    "Os resultados exatos aparecem primeiro; as alternativas estão identificadas.": "Exact matches appear first; alternatives are clearly labelled.",
    "Toque em Fechar para regressar ao anúncio": "Tap Close to return to the listing",
    "Deslize para a esquerda ou direita, ou use os controlos, para percorrer as fotografias": "Swipe left or right, or use the controls, to browse the photos",
    "Esc para fechar": "Press Esc to close",
    "Última atualização:": "Last updated:",
    "Fechar partilha": "Close sharing",
    "Fechar política de privacidade": "Close privacy policy",
    "A carregar…": "Loading…",
    "A verificar a sua sessão…": "Checking your session…",
    "Ver opções anteriores": "View previous options",
    "Navegação principal": "Main navigation",
    "Ver mais opções": "See more options",
    "Partilhar": "Share",
    "Mais recentes": "Newest first",
    "SELEÇÃO EXCLUSIVA": "EXCLUSIVE SELECTION",
    "Destaques Premium": "Premium highlights",
    "Oportunidades selecionadas com visibilidade especial no CaboVerde Conecta": "Selected opportunities with special visibility on CaboVerde Conecta",
    "✦ DESTAQUE PREMIUM": "✦ PREMIUM FEATURE",
    "Conhecer empresa / profissional →": "Discover business / professional →",
    "VER ANÚNCIOS COMPLETOS": "VIEW ALL LISTINGS",
    "Entrar em contacto com o anunciante pelo WhatsApp": "Contact the advertiser via WhatsApp",
    "ENTRAR EM CONTACTO - WHATSAPP": "CONTACT VIA WHATSAPP",
    "Anunciante sem WhatsApp indicado": "No WhatsApp contact provided by the advertiser",
    "WhatsApp indisponível": "WhatsApp unavailable",
    "A carregar a página profissional…": "Loading professional page…",
    "A carregar Procuro & Ofereço…": "Loading Requests & Offers…",
    "Destaque ativo até ": "Featured until ",
    " · aguarda pagamento e confirmação": " · awaiting payment confirmation",
    "Fechar galeria": "Close gallery",
    "Apresentação CaboVerde Conecta": "CaboVerde Conecta introduction",
    "Progresso da campanha de lançamento": "Launch campaign progress",
    "Anúncios em Destaque": "Featured listings",
    "Carrossel de anúncios Premium": "Premium listings carousel",
      "Quintas e propriedades rurais": "Farms and rural properties",
    "Imóveis industriais": "Industrial properties",
    "Imóveis em construção": "Properties under construction",
    "Imóveis para reabilitação": "Properties to renovate",
    "Ruínas": "Ruins",
    "Imóveis para investimento": "Investment properties",
    "Outros imóveis": "Other properties",
    "Reboques e atrelados": "Trailers",
    "Carros para peças": "Cars for parts",
    "Outras viaturas": "Other vehicles",
    "Arte e antiguidades": "Art and antiques",
    "Equipamentos desportivos": "Sports equipment",
    "Produtos usados": "Second-hand products",
    "Outros produtos": "Other products",
    "Espaços de campismo": "Camping sites",
    "Outras hospedagens": "Other accommodation",
    "Outros profissionais": "Other professionals",
      "Comércio e lojas": "Retail and shops",
    "Supermercados e minimercados": "Supermarkets and convenience stores",
    "Hotéis e alojamento": "Hotels and accommodation",
    "Imobiliárias": "Real estate agencies",
    "Indústria e produção": "Industry and manufacturing",
    "Serviços financeiros": "Financial services",
    "Associações e organizações": "Associations and organisations",
    "Distribuidores e fornecedores": "Distributors and suppliers",
    "Outras empresas": "Other businesses",
    "Aluguer de equipamentos": "Equipment rental",
    "Instalação de câmaras e redes": "Camera and network installation",
    "Marketing e publicidade": "Marketing and advertising",
    "Design e criação de conteúdos": "Design and content creation",
    "Contabilidade e apoio administrativo": "Accounting and administrative support",
    "Consultoria empresarial": "Business consulting",
    "Serviços jurídicos": "Legal services",
    "Aulas e explicações": "Lessons and tutoring",
    "Formação profissional": "Professional training",
    "Cuidados ao domicílio": "Home care",
    "Beleza e estética": "Beauty and aesthetics",
    "Organização de eventos": "Event planning",
    "Catering e festas": "Catering and parties",
    "Jardinagem e paisagismo": "Gardening and landscaping",
    "Lavandaria e engomadoria": "Laundry and ironing",
    "Entregas e estafetas": "Delivery and courier services",
    "Outros serviços": "Other services",
    "Turismo e Experiências": "Tourism and experiences",
    "Tours culturais e históricos": "Cultural and historical tours",
    "Excursões à natureza": "Nature excursions",
    "Passeios de barco": "Boat trips",
    "Surf e desportos aquáticos": "Surf and water sports",
    "Aluguer de caiaques": "Kayak rental",
    "Experiências gastronómicas": "Food experiences",
    "Experiências culturais": "Cultural experiences",
    "Observação da natureza": "Nature watching",
    "Transferes turísticos": "Tourist transfers",
    "Outras experiências": "Other experiences",
    "Agricultura e Pecuária": "Agriculture and livestock",
    "Sementes e plantas": "Seeds and plants",
    "Gado bovino": "Cattle",
    "Caprinos e ovinos": "Goats and sheep",
    "Aves e criação": "Poultry and breeding",
    "Rações e alimentação animal": "Animal feed",
    "Equipamentos agrícolas": "Agricultural equipment",
    "Tratores e alfaias": "Tractors and farm implements",
    "Serviços agrícolas": "Agricultural services",
    "Pesca e produtos do mar": "Fishing and seafood",
    "Outros produtos e serviços rurais": "Other rural products and services",
    "Máquinas e Equipamentos": "Machinery and equipment",
    "Equipamentos de construção": "Construction equipment",
    "Máquinas agrícolas": "Agricultural machinery",
    "Equipamentos de oficina": "Workshop equipment",
    "Equipamentos de restauração": "Restaurant equipment",
    "Equipamentos de escritório": "Office equipment",
    "Equipamentos informáticos": "IT equipment",
    "Equipamentos de frio": "Refrigeration equipment",
    "Equipamentos médicos": "Medical equipment",
    "Aluguer de máquinas": "Machinery rental",
    "Outras máquinas e equipamentos": "Other machinery and equipment",
    "Desporto e Lazer": "Sports and leisure",
    "Pesca e campismo": "Fishing and camping",
    "Atividades ao ar livre": "Outdoor activities",
    "Música e entretenimento": "Music and entertainment",
    "Jogos e colecionismo": "Games and collectibles",
    "Aulas e clubes desportivos": "Sports lessons and clubs",
    "Aluguer de equipamentos de lazer": "Leisure equipment rental",
    "Outros desportos e lazer": "Other sports and leisure",
    "Trabalho temporário": "Temporary work",
    "Representações e distribuição": "Representation and distribution",
    "Franchising": "Franchising",
    "Investimentos e projetos": "Investments and projects",
    "Sociedades e participações": "Companies and equity stakes",
    "Voluntariado": "Volunteering",
    "Outras oportunidades": "Other opportunities",
  },
  fr: {
    "Campanha de lançamento: até 50 anúncios gratuitos · 3 meses · Após campanha: 1.500 CVE":"Campagne de lancement : jusqu’à 50 annonces gratuites · 3 mois · Après les 3 mois gratuits : 1 500 CVE",
    "Minha Conta":"Mon compte","Os Meus Anúncios":"Mes annonces","Página Profissional":"Page professionnelle","Início":"Accueil","Publicar Anúncio":"Publier une annonce","Procuro & Ofereço":"Demandes et offres","Encomendas & Rotas":"Livraisons et itinéraires","Administração":"Administration",
    "Ver opções anteriores":"Voir les options précédentes","Ver mais opções":"Voir plus d’options","Mais recentes":"Les plus récents","Preço mais baixo":"Prix le plus bas","Preço mais alto":"Prix le plus élevé","✦ DESTAQUE PREMIUM":"✦ À LA UNE PREMIUM","EM DESTAQUE":"À LA UNE","Alternativa relacionada":"Résultat associé","Preço sob consulta":"Prix sur demande",
    "Experimente alterar as palavras, aumentar o intervalo de preço ou retirar alguns filtros. Os resultados de Procuro & Ofereço, quando existirem, aparecem separadamente acima.": "Essayez de modifier vos mots-clés, d’élargir la fourchette de prix ou de supprimer certains filtres. Les résultats de Demandes & Offres, le cas échéant, apparaîtront séparément ci-dessus.",
    "Os anúncios aprovados aparecerão aqui. Entretanto, pode explorar Procuro & Ofereço para encontrar oportunidades.": "Les annonces approuvées apparaîtront ici. En attendant, explorez Demandes & Offres pour trouver des opportunités.",
    "Olá! Tenho interesse no anúncio ": "Bonjour ! Je suis intéressé(e) par l’annonce ",
    "publicado no CaboVerde Conecta. Categoria:": "publiée sur CaboVerde Conecta. Catégorie :",
    "Localização:": "Lieu :",
    "Preço anunciado:": "Prix affiché :",
    "Gostaria de saber se ainda está disponível e obter mais informações. Obrigado(a)!": "Je voudrais savoir si elle est toujours disponible et obtenir plus d’informations. Merci !","Imagem (URL HTTPS)":"Image (URL HTTPS)","Descrição":"Description","Guardar alterações":"Enregistrer les modifications","Cancelar":"Annuler","Pagamento:":"Paiement :","Anúncio:":"Annonce :","Melhorias pedidas pela equipa:":"Modifications demandées par l’équipe :","✦ O seu anúncio foi selecionado para Destaque Premium":"✦ Votre annonce a été sélectionnée pour la mise en avant Premium","Este destaque foi oferecido gratuitamente pela equipa durante a campanha.":"Cette mise en avant a été offerte gratuitement par l’équipe pendant la campagne.","✦ Atualizar para Destaque Premium · +1.000 CVE / 30 dias":"✦ Passer à la mise en avant Premium · +1 000 CVE / 30 jours","Mais visibilidade na página inicial, etiqueta exclusiva e moldura dourada. O destaque só começa após confirmação do pagamento.":"Plus de visibilité sur la page d’accueil, un badge exclusif et un cadre doré. La mise en avant commence après confirmation du paiement.","Destaque ativo até ":"Mise en avant active jusqu’au ","Pedido registado — ":"Demande enregistrée — "," · aguarda pagamento e confirmação":" · en attente du paiement et de sa confirmation","Copiar código":"Copier le code","Banco para transferência":"Banque pour le virement","A registar pedido…":"Enregistrement de la demande…","Atualizar para Premium · 1.000 CVE":"Passer à Premium · 1 000 CVE","A carregar fotografias…":"Chargement des photos…","Sem fotografia":"Aucune photo","A carregar…":"Chargement…","A verificar a sua sessão…":"Vérification de votre session…","A carregar Procuro & Ofereço…":"Chargement de Demandes & Offres…","SELEÇÃO EXCLUSIVA":"SÉLECTION EXCLUSIVE","Destaques Premium":"À la une Premium","Oportunidades selecionadas com visibilidade especial no CaboVerde Conecta":"Des opportunités sélectionnées avec une visibilité spéciale sur CaboVerde Conecta","Conhecer empresa / profissional →":"Découvrir l’entreprise / le professionnel →","VER ANÚNCIOS COMPLETOS":"VOIR L’ANNONCE COMPLÈTE","ENTRAR EM CONTACTO - WHATSAPP":"CONTACTER PAR WHATSAPP","Entrar em contacto com o anunciante pelo WhatsApp":"Contacter l’annonceur par WhatsApp","WhatsApp indisponível":"WhatsApp indisponible","Anunciante sem WhatsApp indicado":"L’annonceur n’a pas indiqué de WhatsApp","A carregar a página profissional…":"Chargement de la page professionnelle…","Navegação principal":"Navigation principale","Partilhar":"Partager",
    "A verificar sessão...":"Vérification de la session...","Sessão iniciada":"Session ouverte","Não autenticado":"Non connecté","A carregar notificações…":"Chargement des notifications…",
    "O mercado digital de Cabo Verde":"Le marché numérique du Cap-Vert",
    "BREVEMENTE":"BIENTÔT",
    "Uma plataforma premium de alojamento está a chegar a Cabo Verde.":"Une plateforme premium d’hébergement arrive bientôt au Cap-Vert.",
    "Apenas 7% de comissão sobre o faturamento mensal do seu alojamento.":"Seulement 7 % de commission sur le chiffre d’affaires mensuel de votre hébergement.",
    "Proprietários de alojamento: preparem-se para conhecer uma nova oportunidade.":"Propriétaires d’hébergements : préparez-vous à découvrir une nouvelle opportunité.","A plataforma de anúncios de Cabo Verde":"La plateforme d’annonces du Cap-Vert",
    "Imóveis, viaturas, produtos, serviços e oportunidades — tudo num só lugar.":"Immobilier, véhicules, produits, services et opportunités — tout au même endroit.",
    "Campanha de lançamento":"Campagne de lancement","50 anúncios gratuitos · 3 meses":"50 annonces gratuites · 3 mois","vagas gratuitas restantes":"places gratuites restantes",
    "Garanta uma das 50 vagas de lançamento e publique o seu anúncio gratuitamente durante 3 meses.":"Profitez de l’une des 50 places de lancement pour publier votre annonce gratuitement pendant 3 mois.",
    "Vagas já utilizadas":"Places déjà utilisées","0 vagas":"0 place","50 vagas":"50 places","% preenchido":"% rempli",
    "anúncio(s) publicado(s) neste momento":"annonce(s) actuellement publiée(s)","Após os 3 meses gratuitos:":"Après les 3 mois gratuits :","por anúncio":"par annonce",
    "Todas as categorias":"Toutes les catégories","Todas as subcategorias":"Toutes les sous-catégories","Todas as ilhas":"Toutes les îles","Todos os concelhos":"Toutes les communes",
    "Categoria":"Catégorie","Subcategoria":"Sous-catégorie","Ilha":"Île","Concelho":"Commune","Preço mínimo":"Prix minimum","Preço máximo":"Prix maximum","Ordenar anúncios":"Trier les annonces",
    "Entre na sua conta para consultar os anúncios associados ao seu perfil em qualquer dispositivo.":"Connectez-vous pour consulter les annonces associées à votre profil sur n’importe quel appareil.",
    "A verificar sessão segura...":"Vérification de la session sécurisée...","Consulte estados, edite publicações e acompanhe os seus destaques.":"Consultez les statuts, modifiez vos annonces et suivez vos mises en avant.",
    "SUBMISSÃO DE ANÚNCIO":"PUBLICATION D’ANNONCE",
    "Publique com apenas quatro elementos: nome, pelo menos uma fotografia, localização e contacto. Os anúncios gratuitos são publicados automaticamente; a equipa poderá analisá-los depois e pedir melhorias. O pagamento dos anúncios pagos continua sujeito a confirmação.":"Publiez avec seulement quatre éléments essentiels : titre, au moins une photo, localisation et contact. Les annonces gratuites sont publiées automatiquement ; notre équipe peut les examiner ensuite et demander des améliorations. Les annonces payantes sont publiées après confirmation du paiement.",
    "Anúncio submetido com sucesso!":"Annonce envoyée avec succès !",
    "O anúncio fica visível imediatamente e recebe a indicação «Novo anúncio» durante 24 horas. A equipa poderá analisá-lo depois e, se precisar de melhorias, notificará o proprietário.":"Votre annonce est immédiatement visible et marquée « Nouvelle annonce » pendant 24 heures. Notre équipe peut l’examiner ensuite et vous avertir si des améliorations sont nécessaires.",
    "O anúncio será publicado depois da confirmação do pagamento e da validação dos quatro elementos essenciais.":"Votre annonce sera publiée après confirmation du paiement et validation des quatre informations essentielles.",
    "Continuar":"Continuer",
    "1. Dados Principais e Localização":"1. Informations principales et localisation",
    "Título do anúncio (ex.: Moradia T2 no Tarrafal)":"Titre de l’annonce (ex. : maison T2 à Tarrafal)",
    "＋ Outra categoria — escrever":"＋ Autre catégorie — saisir",
    "− Usar uma categoria da lista":"− Utiliser une catégorie de la liste",
    "+ Não encontrou a categoria? Adicionar outra":"+ Catégorie introuvable ? En ajouter une",
    "Escreva a nova categoria (ex.: Instrumentos náuticos)":"Saisissez la nouvelle catégorie (ex. : équipements nautiques)",
    "− Usar uma subcategoria da lista":"− Utiliser une sous-catégorie de la liste",
    "+ Não encontrou o produto ou serviço? Adicionar outro":"+ Produit ou service introuvable ? En ajouter un",
    "Descreva o produto, subproduto ou serviço":"Décrivez le produit, sous-produit ou service",
    "Escreva o produto, subproduto ou serviço":"Saisissez le produit, sous-produit ou service",
    "Preço ou valor (opcional — deixe em branco para preço sob consulta)":"Prix ou valeur (facultatif — laissez vide pour un prix sur demande)",
    "Usaremos automaticamente o email da sua conta para gerir o anúncio. Não precisa de o preencher novamente.":"Nous utiliserons automatiquement l’adresse e-mail de votre compte pour gérer l’annonce. Vous n’avez pas besoin de la saisir à nouveau.",
    "URL da imagem (enquadrada em 4:3 com ampliação ao clicar)":"URL de l’image (format 4:3, agrandissement au clic)",
    "Descreva o imóvel, viatura, produto, serviço ou oportunidade...":"Décrivez le bien, véhicule, produit, service ou opportunité...",
    "2. Fotografias":"2. Photos",
    "É necessária pelo menos uma fotografia. Vídeos são opcionais.":"Au moins une photo est requise. Les vidéos sont facultatives.",
    "A carregar gestor de fotografias…":"Chargement du gestionnaire de photos…",
    "3. Tipo de anúncio e preço":"3. Type d’annonce et prix",
    "Os primeiros 50 anúncios Normais são gratuitos durante 3 meses a partir da publicação. Após esse período, a renovação custa 1.500 CVE por anúncio.":"Les 50 premières annonces Standard sont gratuites pendant 3 mois à compter de leur publication. Ensuite, le renouvellement coûte 1 500 CVE par annonce.",
    "Durante a campanha, os destaques Premium são atribuídos gratuitamente pela administração a anúncios selecionados.":"Pendant la campagne, les mises en avant Premium sont offertes par l’administration à certaines annonces.",
    "Depois de esgotadas as 50 vagas gratuitas, cada anúncio Normal custa 1.500 CVE por 30 dias. O anúncio Premium custa 2.500 CVE por 30 dias.":"Une fois les 50 places gratuites épuisées, l’annonce Standard coûte 1 500 CVE pour 30 jours. L’annonce Premium coûte 2 500 CVE pour 30 jours.",
    "Anúncio Normal — 1.500 CVE":"Annonce Standard — 1 500 CVE",
    "Publicação durante 30 dias":"Publication pendant 30 jours",
    "Anúncio Premium — 2.500 CVE":"Annonce Premium — 2 500 CVE",
    "Mais visibilidade e destaque durante 30 dias":"Plus de visibilité et de mise en avant pendant 30 jours",
    "Depois de submeter, aceda a Minha Conta para gerar o código CVC e efetuar a transferência. A publicação fica pendente até à confirmação do pagamento e moderação.":"Après l’envoi, accédez à Mon compte pour générer le code CVC et effectuer le virement. La publication reste en attente jusqu’à la confirmation du paiement et à la modération.",
    "Pré-visualização do anúncio":"Aperçu de l’annonce",
    "Veja como os dados principais ficarão antes de publicar.":"Voyez à quoi ressembleront les informations principales avant publication.",
    "Ocultar pré-visualização":"Masquer l’aperçu",
    "Ver pré-visualização":"Voir l’aperçu",
    "Preço a indicar":"Prix à préciser",
    "ficheiro(s) selecionado(s)":"fichier(s) sélectionné(s)",
    "Pré-visualização privada · ainda não publicado":"Aperçu privé · pas encore publié",
    "A publicar anúncio… Não feche esta página":"Publication de l’annonce… Ne fermez pas cette page",
    "Limpar filtros":"Effacer les filtres",
    "Categorias do Marketplace":"Catégories du marché",
    "anúncio(s) no Marketplace":"annonce(s) sur le marché",
    "Nenhum anúncio do Marketplace corresponde aos filtros":"Aucune annonce ne correspond à ces filtres",
    "Ainda não existem anúncios publicados":"Aucune annonce n’a encore été publiée",
    "Ver todos os anúncios":"Voir toutes les annonces",
    "Ver detalhes do anúncio":"Voir les détails de l’annonce",
    "Ler mais": "Lire la suite",
    "Ler menos": "Lire moins",
    "Contactar via WhatsApp":"Contacter par WhatsApp",
    "Ligar":"Appeler",
    "Novo anúncio":"Nouvelle annonce",
    "ÁREA DO ANUNCIANTE": "ESPACE ANNONCEUR",
    "A carregar autenticação segura…": "Chargement de la connexion sécurisée…",
    "A carregar pagamentos…": "Chargement des paiements…",
    "Total": "Total",
    "Pendentes": "En attente",
    "Publicados": "Publiées",
    "Suspensos / rejeitados": "Suspendues / rejetées",
    "GESTÃO DO ANUNCIANTE": "GESTION DES ANNONCES",
    "anúncio(s)": "annonce(s)",
    "Entre para consultar os seus anúncios": "Connectez-vous pour consulter vos annonces",
    "Crie uma conta e confirme o email. Os anúncios ficam associados à sua identidade autenticada.": "Créez un compte et confirmez votre e-mail. Les annonces sont associées à votre compte vérifié.",
    "Nenhum anúncio associado a esta conta": "Aucune annonce associée à ce compte",
    "Quando submeter anúncios, poderá acompanhar aqui os estados de análise e publicação.": "Après avoir soumis des annonces, vous pourrez suivre ici leur examen et leur publication.",
    "Sem imagem enviada": "Aucune image envoyée",
    "aguarda pagamento e confirmação": "en attente du paiement et de la confirmation",
    "Voltar a publicar": "Republier",
    "Cancelar edição": "Annuler la modification",
    "Editar anúncio": "Modifier l’annonce",
    "Editar dados do anúncio": "Modifier les informations de l’annonce",
    "Título": "Titre",
    "Concelho / localidade": "Commune / localité",
    "Preço / valor": "Prix / valeur",
    "Telefone": "Téléphone",
    "DETALHES DO ANÚNCIO": "DÉTAILS DE L’ANNONCE",
    "Fechar ×": "Fermer ×",
    "Link direto deste anúncio:": "Lien direct vers cette annonce :",
    "Copiar link": "Copier le lien",
    "Link do anúncio copiado.": "Lien de l’annonce copié.",
    "Ligar ao anunciante": "Appeler l’annonceur",
    "Contacte diretamente o anunciante e confirme os detalhes antes de qualquer negócio.": "Contactez directement l’annonceur et vérifiez les détails avant toute transaction.",
    "Denunciar anúncio": "Signaler l’annonce",
    "Entre na sua conta para denunciar um anúncio.": "Connectez-vous pour signaler une annonce.",
    "Qual é o problema?": "Quel est le problème ?",
    "Suspeita de fraude": "Suspicion de fraude",
    "Informação falsa": "Fausse information",
    "Conteúdo inadequado": "Contenu inapproprié",
    "Anúncio duplicado": "Annonce en double",
    "Outro motivo": "Autre motif",
    "Detalhes adicionais (opcional)": "Détails supplémentaires (facultatif)",
    "A enviar…": "Envoi…",
    "Enviar denúncia": "Envoyer le signalement",
    "Já enviou uma denúncia para este anúncio.": "Vous avez déjà signalé cette annonce.",
    "Limite de 5 denúncias em 24 horas atingido. Tente novamente mais tarde.": "La limite de 5 signalements en 24 heures est atteinte. Réessayez plus tard.",
    "Não foi possível enviar. Tente novamente.": "Échec de l’envoi. Veuillez réessayer.",
    "Denúncia enviada. Obrigado por ajudar a comunidade.": "Signalement envoyé. Merci d’aider la communauté.",
    "ESPALHE A CONEXÃO": "PARTAGEZ LA CONNEXION",
    "Partilhar CaboVerde Conecta": "Partager CaboVerde Conecta",
    "Progresso das vagas gratuitas utilizadas": "Progression des places gratuites utilisées",
    "Convide amigos, familiares e empresas a conhecer o ponto de encontro entre quem procura e quem oferece em Cabo Verde.": "Invitez vos amis, votre famille et les entreprises à découvrir le lieu de rencontre entre ceux qui cherchent et ceux qui proposent au Cabo Verde.",
    "Copiar endereço": "Copier l’adresse du site",
    "Mais opções no telemóvel ↗": "Plus d’options sur mobile ↗",
    "Endereço copiado. Já pode colar no Instagram, YouTube ou onde desejar.": "Adresse copiée. Vous pouvez maintenant la coller sur Instagram, YouTube ou ailleurs.",
    "Política de Privacidade": "Politique de confidentialité",
    "Feito para ligar Cabo Verde.": "Fait pour connecter le Cabo Verde.",
    "Todos os direitos reservados.": "Tous droits réservés.",
    "A sua conta está autenticada": "Votre compte est connecté",
    "Ainda não iniciou sessão": "Vous n’êtes pas connecté(e)",
    "Fotografia": "Photo",
    "WhatsApp (ex.: 2389361197)": "WhatsApp (ex. : 2389361197)",
    "Telefone (+238 936 11 97)": "Téléphone (+238 936 11 97)",
    "Símbolo CaboVerde Conecta": "Symbole CaboVerde Conecta",
    "Olá! Preciso de ajuda com o CaboVerde Conecta.": "Bonjour ! J’ai besoin d’aide avec CaboVerde Conecta.",
    "Instagram CaboVerde Conecta, abre numa nova janela": "Instagram CaboVerde Conecta, s’ouvre dans une nouvelle fenêtre",
    "CONTACTOS": "CONTACTS",
    "Apoio a utilizadores e anunciantes": "Assistance aux utilisateurs et aux annonceurs",
    "INFORMAÇÃO": "INFORMATIONS",
    "A sua confiança e a proteção dos seus dados são importantes para nós.": "Votre confiance et la protection de vos données sont importantes pour nous.",
    "DIVULGUE A PLATAFORMA": "FAITES CONNAÎTRE LA PLATEFORME",
    "Ajude mais pessoas a encontrar produtos, imóveis, viaturas, profissionais e serviços em Cabo Verde.": "Aidez davantage de personnes à trouver des produits, des biens immobiliers, des véhicules, des professionnels et des services au Cabo Verde.",
    "O ponto de encontro entre quem procura e quem oferece em Cabo Verde.": "Le point de rencontre entre ceux qui cherchent et ceux qui proposent au Cabo Verde.",
    "Esta política explica, de forma clara, como o CaboVerde Conecta recolhe, utiliza, conserva e protege informações quando visita a plataforma, cria uma conta, publica um anúncio ou entra em contacto connosco.": "Cette politique explique comment CaboVerde Conecta collecte, utilise, conserve et protège les informations lorsque vous visitez la plateforme, créez un compte, publiez une annonce ou nous contactez.",
    "1. Que informações podemos recolher": "1. Quelles informations pouvons-nous collecter",
    "Podemos tratar dados de conta e autenticação (como nome, endereço de email e dados necessários para iniciar sessão, incluindo através do Google); dados fornecidos nos anúncios (título, descrição, localização, fotografias, preço e contactos que o anunciante decida divulgar); mensagens enviadas ao suporte; denúncias de anúncios; e informação técnica básica necessária para segurança, funcionamento e diagnóstico da plataforma.": "Nous pouvons traiter les données de compte et d’authentification (nom, adresse e-mail et informations nécessaires à la connexion, y compris via Google) ; les informations fournies dans les annonces (titre, description, localisation, photos, prix et coordonnées que l’annonceur choisit de publier) ; les messages adressés au support ; les signalements d’annonces ; ainsi que les informations techniques de base nécessaires à la sécurité, au fonctionnement et au diagnostic de la plateforme.",
    "2. Para que utilizamos os dados": "2. Utilisation des données",
    "Utilizamos os dados para criar e gerir contas, apresentar e administrar anúncios, permitir o contacto direto entre interessados e anunciantes, prestar apoio, gerir denúncias e prevenir fraude ou abuso, verificar pagamentos relacionados com anúncios e manter a segurança e o funcionamento do serviço.": "Nous utilisons les données pour créer et gérer les comptes, afficher et administrer les annonces, permettre le contact direct entre les personnes intéressées et les annonceurs, fournir une assistance, gérer les signalements, prévenir la fraude ou les abus, vérifier les paiements liés aux annonces et assurer la sécurité et le fonctionnement du service.",
    "3. Anúncios e partilha de informação": "3. Annonces et partage d’informations",
    "Os dados incluídos num anúncio publicado — incluindo fotografias, localização e contactos escolhidos pelo anunciante — podem ficar visíveis publicamente. O CaboVerde Conecta não deve ser utilizado para publicar dados pessoais de terceiros sem autorização. Quando contacta um anunciante, a comunicação pode continuar diretamente por telefone ou WhatsApp, sujeito também às políticas desses serviços.": "Les informations figurant dans une annonce publiée — notamment les photos, la localisation et les coordonnées choisies par l’annonceur — peuvent être visibles publiquement. CaboVerde Conecta ne doit pas être utilisé pour publier les données personnelles de tiers sans autorisation. Lorsque vous contactez un annonceur, la communication peut se poursuivre directement par téléphone ou WhatsApp, également soumis aux politiques de ces services.",
    "4. Prestadores de serviços": "4. Prestataires de services",
    "A plataforma utiliza prestadores tecnológicos para alojamento, base de dados, autenticação e operação do site, incluindo serviços da Supabase e da Vercel. Se escolher iniciar sessão com Google, a autenticação também envolve a Google. Estes prestadores tratam informação na medida necessária à prestação dos respetivos serviços, de acordo com os seus próprios termos e políticas.": "La plateforme fait appel à des prestataires technologiques pour l’hébergement, les bases de données, l’authentification et le fonctionnement du site, notamment Supabase et Vercel. Si vous choisissez de vous connecter avec Google, Google intervient également dans l’authentification. Ces prestataires traitent les informations nécessaires à leurs services, conformément à leurs propres conditions et politiques.",
    "5. Conservação e segurança": "5. Conservation et sécurité",
    "Conservamos os dados pelo período necessário para prestar o serviço, cumprir obrigações aplicáveis, resolver disputas e proteger a plataforma. Aplicamos medidas técnicas e organizativas razoáveis para proteger a informação, mas nenhum serviço online pode garantir segurança absoluta.": "Nous conservons les données pendant la durée nécessaire à la fourniture du service, au respect des obligations applicables, au règlement des litiges et à la protection de la plateforme. Nous appliquons des mesures techniques et organisationnelles raisonnables pour protéger les informations, mais aucun service en ligne ne peut garantir une sécurité absolue.",
    "6. Os seus direitos e escolhas": "6. Vos droits et vos choix",
    "Pode solicitar acesso, correção ou eliminação dos seus dados pessoais, bem como colocar questões sobre a sua utilização, através dos contactos indicados abaixo. Alguns dados poderão ter de ser conservados quando exista uma obrigação legal ou necessidade legítima de segurança, prevenção de fraude ou resolução de litígios. Pode também optar por não divulgar dados pessoais nos campos públicos dos anúncios.": "Vous pouvez demander l’accès à vos données personnelles, leur rectification ou leur suppression, et poser des questions sur leur utilisation en utilisant les coordonnées ci-dessous. Certaines données peuvent devoir être conservées en raison d’une obligation légale ou d’un besoin légitime de sécurité, de prévention de la fraude ou de règlement des litiges. Vous pouvez également choisir de ne pas divulguer de données personnelles dans les champs publics des annonces.",
    "7. Cookies e tecnologias semelhantes": "7. Cookies et technologies similaires",
    "A plataforma e os seus prestadores podem utilizar armazenamento local, cookies ou tecnologias semelhantes estritamente necessários à autenticação, segurança, preferências e funcionamento do serviço. As definições do navegador permitem gerir ou bloquear cookies, embora algumas funcionalidades possam deixar de funcionar corretamente.": "La plateforme et ses prestataires peuvent utiliser le stockage local, des cookies ou des technologies similaires strictement nécessaires à l’authentification, à la sécurité, aux préférences et au fonctionnement du service. Les paramètres de votre navigateur permettent de gérer ou de bloquer les cookies, mais certaines fonctionnalités pourraient ne plus fonctionner correctement.",
    "8. Alterações a esta política": "8. Modifications de cette politique",
    "Podemos atualizar esta política para refletir alterações no serviço ou nas obrigações aplicáveis. A versão em vigor será disponibilizada nesta página, com a respetiva data de atualização.": "Nous pouvons mettre à jour cette politique pour tenir compte des changements du service ou des obligations applicables. La version en vigueur sera publiée sur cette page avec sa date de mise à jour.",
    "9. Contactos": "9. Contact",
    "Para questões ou pedidos relacionados com privacidade e dados pessoais, contacte-nos por": "Pour toute question ou demande concernant la confidentialité et les données personnelles, contactez-nous à",
    "Esta política é uma informação geral sobre o funcionamento da plataforma e deve ser revista para refletir a entidade jurídica responsável e os requisitos legais aplicáveis em Cabo Verde antes de ser considerada aconselhamento jurídico.": "Cette politique fournit des informations générales sur le fonctionnement de la plateforme. Elle doit être révisée afin de refléter l’entité juridique responsable et les exigences légales applicables au Cabo Verde avant d’être considérée comme un avis juridique.",
    "Imóveis":"Immobilier","Viaturas":"Véhicules","Produtos":"Produits","Hospedagem":"Hébergement","Profissionais":"Professionnels","Empresas":"Entreprises","Serviços":"Services","Oportunidades":"Opportunités","Outros":"Autres",

    "Alternativa relacionada: outros produtos do mar, como mariscos.": "Alternative pertinente : autres produits de la mer, comme les coquillages.",
    "Alternativa relacionada: outros veículos disponíveis.": "Alternative pertinente : autres véhicules disponibles.",
    "Alternativa relacionada: outros tipos de imóveis e alojamento.": "Alternative pertinente : autres types de biens et d’hébergement.",
    "Alternativa relacionada com a sua pesquisa.": "Alternative liée à votre recherche.",
    "Os resultados exatos aparecem primeiro; as alternativas estão identificadas.": "Les résultats exacts apparaissent en premier ; les alternatives sont clairement indiquées.",
    "Instagram e YouTube: copie o endereço e cole na descrição, biografia, publicação ou mensagem. A disponibilidade das opções depende da aplicação e do dispositivo.": "Instagram et YouTube : copiez l’adresse et collez-la dans une description, une biographie, une publication ou un message. Les options disponibles dépendent de l’application et de l’appareil.",
    "Toque em Fechar para regressar ao anúncio": "Touchez Fermer pour revenir à l’annonce",
    "Deslize para a esquerda ou direita, ou use os controlos, para percorrer as fotografias": "Balayez vers la gauche ou la droite, ou utilisez les commandes pour parcourir les photos",
    "Esc para fechar": "Appuyez sur Échap pour fermer",
    "Última atualização:": "Dernière mise à jour :",
    "Fechar partilha": "Fermer le partage",
    "Fechar política de privacidade": "Fermer la politique de confidentialité",
    
    "Conheça o CaboVerde Conecta — encontre e divulgue produtos, imóveis, viaturas, profissionais e serviços em Cabo Verde: https://www.caboverdeconecta.com": "Découvrez CaboVerde Conecta — trouvez et faites connaître des produits, des biens immobiliers, des véhicules, des professionnels et des services au Cabo Verde : https://www.caboverdeconecta.com",
    "Conheça o CaboVerde Conecta!": "Découvrez CaboVerde Conecta !",
    "Visite https://www.caboverdeconecta.com — o ponto de encontro entre quem procura e quem oferece em Cabo Verde.": "Visitez https://www.caboverdeconecta.com — le point de rencontre entre ceux qui cherchent et ceux qui proposent au Cabo Verde.",
    "Texto e endereço copiados para partilhar.": "Texte et adresse du site copiés pour être partagés.",
    "Copie o endereço do site:": "Copiez l’adresse du site :",
    "Copie para partilhar:": "Copiez pour partager :",
    " publicado no CaboVerde Conecta. Gostaria de obter mais informações. Obrigado(a)!": " publiée sur CaboVerde Conecta. Je souhaiterais obtenir plus d’informations. Merci !",
    "Fechar galeria": "Fermer la galerie",
    "Conheça o CaboVerde Conecta": "Découvrez CaboVerde Conecta",
    "Fotografia anterior": "Photo précédente",
    "Ver fotografia ": "Voir la photo ",
    "Fotografia seguinte": "Photo suivante",
    "Abrir fotografia ": "Ouvrir la photo ",
    "Apresentação CaboVerde Conecta": "Présentation de CaboVerde Conecta",
    "Progresso da campanha de lançamento": "Progression de la campagne de lancement",
    "Anúncios em Destaque": "Annonces à la une",
    "Carrossel de anúncios Premium": "Carrousel des annonces Premium",
      "Casas": "Maisons",
    "Moradias": "Maisons individuelles",
    "Prédios": "Immeubles",
    "Edifícios completos": "Immeubles entiers",
    "Apartamentos": "Appartements",
    "Estúdios e Kitnets": "Studios",
    "Quartos": "Chambres",
    "Terrenos para construção": "Terrains à bâtir",
    "Terrenos agrícolas": "Terrains agricoles",
    "Quintas e propriedades rurais": "Fermes et propriétés rurales",
    "Lojas": "Boutiques",
    "Espaços comerciais": "Locaux commerciaux",
    "Escritórios": "Bureaux",
    "Armazéns e depósitos": "Entrepôts et dépôts",
    "Garagens e estacionamentos": "Garages et parkings",
    "Imóveis industriais": "Biens immobiliers industriels",
    "Imóveis em construção": "Biens en construction",
    "Imóveis para reabilitação": "Biens à rénover",
    "Ruínas": "Ruines",
    "Arrendamento": "Location",
    "Compra e venda": "Achat et vente",
    "Imóveis para investimento": "Biens d’investissement",
    "Outros imóveis": "Autres biens immobiliers",
    "Carros ligeiros": "Voitures",
    "Motas e scooters": "Motos et scooters",
    "Ciclomotores": "Cyclomoteurs",
    "Carrinhas e comerciais": "Fourgonnettes et véhicules utilitaires",
    "Pick-ups": "Pick-up",
    "Jipes e todo-o-terreno": "4x4 et tout-terrain",
    "Camiões e pesados": "Camions et poids lourds",
    "Autocarros e minibus": "Autobus et minibus",
    "Táxis e transporte coletivo": "Taxis et transport collectif",
    "Veículos agrícolas": "Véhicules agricoles",
    "Reboques e atrelados": "Remorques",
    "Barcos e embarcações": "Bateaux et embarcations",
    "Motores náuticos": "Moteurs marins",
    "Peças e acessórios": "Pièces et accessoires",
    "Pneus e jantes": "Pneus et jantes",
    "Baterias": "Batteries",
    "Carros para peças": "Voitures pour pièces",
    "Aluguer de viaturas": "Location de véhicules",
    "Outras viaturas": "Autres véhicules",
    "Telemóveis e smartphones": "Téléphones mobiles et smartphones",
    "Computadores e tablets": "Ordinateurs et tablettes",
    "Televisores e áudio": "Téléviseurs et audio",
    "Fotografia e vídeo": "Photo et vidéo",
    "Eletrodomésticos": "Électroménager",
    "Móveis e decoração": "Meubles et décoration",
    "Casa e jardim": "Maison et jardin",
    "Materiais de construção": "Matériaux de construction",
    "Roupa e calçado": "Vêtements et chaussures",
    "Bolsas e acessórios": "Sacs et accessoires",
    "Relógios e joalharia": "Montres et bijoux",
    "Cosmética e beleza": "Cosmétiques et beauté",
    "Bebés e crianças": "Bébés et enfants",
    "Brinquedos e jogos": "Jouets et jeux",
    "Livros e material escolar": "Livres et fournitures scolaires",
    "Instrumentos musicais": "Instruments de musique",
    "Alimentação e bebidas": "Alimentation et boissons",
    "Produtos artesanais": "Produits artisanaux",
    "Arte e antiguidades": "Art et antiquités",
    "Equipamentos desportivos": "Équipements sportifs",
    "Produtos usados": "Produits d’occasion",
    "Outros produtos": "Autres produits",
    "Hotéis": "Hôtels",
    "Apart-hotéis": "Appart’hôtels",
    "Pensões e residenciais": "Pensions et résidences",
    "Hostels": "Auberges de jeunesse",
    "Quartos para hóspedes": "Chambres d’hôtes",
    "Casas de férias": "Maisons de vacances",
    "Moradias turísticas": "Villas touristiques",
    "Apartamentos turísticos": "Appartements touristiques",
    "Alojamento rural": "Hébergement rural",
    "Alojamento de longa duração": "Hébergement de longue durée",
    "Espaços de campismo": "Terrains de camping",
    "Outras hospedagens": "Autres hébergements",
    "Eletricistas": "Électriciens",
    "Canalizadores e picheleiros": "Plombiers",
    "Pedreiros e alvenaria": "Maçons",
    "Pintores": "Peintres",
    "Carpinteiros e marceneiros": "Charpentiers et menuisiers",
    "Serralheiros e soldadores": "Serruriers et soudeurs",
    "Técnicos de frio e ar condicionado": "Techniciens frigoristes et climatisation",
    "Mecânicos e eletricistas auto": "Mécaniciens et électriciens automobiles",
    "Arquitetos": "Architectes",
    "Engenheiros": "Ingénieurs",
    "Topógrafos": "Topographes",
    "Advogados e solicitadores": "Avocats et juristes",
    "Contabilistas": "Comptables",
    "Consultores": "Consultants",
    "Designers e web developers": "Designers et développeurs web",
    "Fotógrafos e videógrafos": "Photographes et vidéastes",
    "Tradutores": "Traducteurs",
    "Professores e explicadores": "Enseignants et répétiteurs",
    "Cabeleireiros e barbeiros": "Coiffeurs et barbiers",
    "Esteticistas": "Esthéticiennes",
    "Cozinheiros e catering": "Cuisiniers et traiteurs",
    "Jardineiros": "Jardiniers",
    "Limpeza doméstica": "Ménage à domicile",
    "Outros profissionais": "Autres professionnels",
      "Comércio e lojas": "Commerce et boutiques",
    "Supermercados e minimercados": "Supermarchés et supérettes",
    "Restaurantes": "Restaurants",
    "Cafés e bares": "Cafés et bars",
    "Hotéis e alojamento": "Hôtels et hébergement",
    "Agências de viagens": "Agences de voyages",
    "Imobiliárias": "Agences immobilières",
    "Oficinas e centros auto": "Garages et centres auto",
    "Construção civil": "Bâtiment et travaux publics",
    "Transportes e logística": "Transport et logistique",
    "Agricultura e pesca": "Agriculture et pêche",
    "Indústria e produção": "Industrie et production",
    "Tecnologia e informática": "Technologie et informatique",
    "Marketing e comunicação": "Marketing et communication",
    "Saúde e bem-estar": "Santé et bien-être",
    "Educação e formação": "Éducation et formation",
    "Serviços financeiros": "Services financiers",
    "Associações e organizações": "Associations et organisations",
    "Distribuidores e fornecedores": "Distributeurs et fournisseurs",
    "Outras empresas": "Autres entreprises",
    "Limpeza doméstica e empresarial": "Nettoyage résidentiel et professionnel",
    "Manutenção e reparações": "Maintenance et réparations",
    "Construção e remodelação": "Construction et rénovation",
    "Canalização e eletricidade": "Plomberie et électricité",
    "Pintura e decoração": "Peinture et décoration",
    "Mudanças e transporte de carga": "Déménagement et transport de marchandises",
    "Transporte de passageiros": "Transport de passagers",
    "Táxi e transfer": "Taxi et transferts",
    "Aluguer de equipamentos": "Location de matériel",
    "Assistência informática": "Assistance informatique",
    "Reparação de telemóveis e computadores": "Réparation de téléphones et d’ordinateurs",
    "Instalação de câmaras e redes": "Installation de caméras et de réseaux",
    "Marketing e publicidade": "Marketing et publicité",
    "Design e criação de conteúdos": "Design et création de contenu",
    "Contabilidade e apoio administrativo": "Comptabilité et assistance administrative",
    "Consultoria empresarial": "Conseil aux entreprises",
    "Serviços jurídicos": "Services juridiques",
    "Aulas e explicações": "Cours et soutien scolaire",
    "Formação profissional": "Formation professionnelle",
    "Cuidados ao domicílio": "Soins à domicile",
    "Beleza e estética": "Beauté et esthétique",
    "Organização de eventos": "Organisation d’événements",
    "Catering e festas": "Traiteur et fêtes",
    "Jardinagem e paisagismo": "Jardinage et aménagement paysager",
    "Lavandaria e engomadoria": "Blanchisserie et repassage",
    "Entregas e estafetas": "Livraison et coursiers",
    "Outros serviços": "Autres services",
    "Turismo e Experiências": "Tourisme et expériences",
    "Passeios e excursões": "Visites et excursions",
    "Visitas guiadas": "Visites guidées",
    "Tours culturais e históricos": "Circuits culturels et historiques",
    "Trilhos e caminhadas": "Sentiers et randonnées",
    "Excursões à natureza": "Excursions dans la nature",
    "Atividades marítimas": "Activités nautiques",
    "Passeios de barco": "Excursions en bateau",
    "Pesca desportiva": "Pêche sportive",
    "Mergulho e snorkeling": "Plongée et snorkeling",
    "Surf e desportos aquáticos": "Surf et sports nautiques",
    "Aluguer de caiaques": "Location de kayaks",
    "Experiências gastronómicas": "Expériences gastronomiques",
    "Experiências culturais": "Expériences culturelles",
    "Observação da natureza": "Observation de la nature",
    "Transferes turísticos": "Transferts touristiques",
    "Outras experiências": "Autres expériences",
    "Agricultura e Pecuária": "Agriculture et élevage",
    "Produtos agrícolas": "Produits agricoles",
    "Frutas e legumes": "Fruits et légumes",
    "Sementes e plantas": "Graines et plantes",
    "Animais de criação": "Animaux d’élevage",
    "Gado bovino": "Bovins",
    "Caprinos e ovinos": "Caprins et ovins",
    "Aves e criação": "Volailles et élevage",
    "Rações e alimentação animal": "Aliments pour animaux",
    "Equipamentos agrícolas": "Équipements agricoles",
    "Tratores e alfaias": "Tracteurs et matériel agricole",
    "Serviços agrícolas": "Services agricoles",
    "Pesca e produtos do mar": "Pêche et produits de la mer",
    "Outros produtos e serviços rurais": "Autres produits et services ruraux",
    "Máquinas e Equipamentos": "Machines et équipements",
    "Máquinas industriais": "Machines industrielles",
    "Equipamentos de construção": "Équipements de construction",
    "Máquinas agrícolas": "Machines agricoles",
    "Ferramentas profissionais": "Outils professionnels",
    "Equipamentos de oficina": "Équipements d’atelier",
    "Equipamentos de restauração": "Équipements de restauration",
    "Equipamentos de escritório": "Équipements de bureau",
    "Equipamentos informáticos": "Équipements informatiques",
    "Geradores e energia": "Groupes électrogènes et énergie",
    "Equipamentos de frio": "Équipements frigorifiques",
    "Equipamentos médicos": "Équipements médicaux",
    "Aluguer de máquinas": "Location de machines",
    "Outras máquinas e equipamentos": "Autres machines et équipements",
    "Desporto e Lazer": "Sport et loisirs",
    "Bicicletas": "Vélos",
    "Equipamentos de ginásio": "Équipements de fitness",
    "Material desportivo": "Matériel sportif",
    "Pesca e campismo": "Pêche et camping",
    "Atividades ao ar livre": "Activités de plein air",
    "Música e entretenimento": "Musique et divertissement",
    "Jogos e colecionismo": "Jeux et objets de collection",
    "Aulas e clubes desportivos": "Cours et clubs sportifs",
    "Aluguer de equipamentos de lazer": "Location d’équipements de loisirs",
    "Outros desportos e lazer": "Autres sports et loisirs",
    "Emprego": "Emploi",
    "Ofertas de trabalho": "Offres d’emploi",
    "Procura de emprego": "Recherche d’emploi",
    "Trabalho temporário": "Travail temporaire",
    "Estágios": "Stages",
    "Formação e bolsas": "Formations et bourses",
    "Parcerias comerciais": "Partenariats commerciaux",
    "Representações e distribuição": "Représentation et distribution",
    "Franchising": "Franchise",
    "Investimentos e projetos": "Investissements et projets",
    "Negócios à venda": "Entreprises à vendre",
    "Sociedades e participações": "Sociétés et participations",
    "Voluntariado": "Bénévolat",
    "Outras oportunidades": "Autres opportunités",
  },
  es: {
    "Campanha de lançamento: até 50 anúncios gratuitos · 3 meses · Após campanha: 1.500 CVE":"Campaña de lanzamiento: hasta 50 anuncios gratis · 3 meses · Después de los 3 meses gratis: 1.500 CVE",
    "Minha Conta":"Mi cuenta","Os Meus Anúncios":"Mis anuncios","Página Profissional":"Página profesional","Início":"Inicio","Publicar Anúncio":"Publicar anuncio","Procuro & Ofereço":"Busco y ofrezco","Encomendas & Rotas":"Envíos y rutas","Administração":"Administración",
    "Ver opções anteriores":"Ver opciones anteriores","Ver mais opções":"Ver más opciones","Mais recentes":"Más recientes","Preço mais baixo":"Precio más bajo","Preço mais alto":"Precio más alto","✦ DESTAQUE PREMIUM":"✦ DESTACADO PREMIUM","EM DESTAQUE":"DESTACADO","Alternativa relacionada":"Resultado relacionado","Preço sob consulta":"Precio a consultar",
    "Experimente alterar as palavras, aumentar o intervalo de preço ou retirar alguns filtros. Os resultados de Procuro & Ofereço, quando existirem, aparecem separadamente acima.": "Pruebe a cambiar las palabras, ampliar el rango de precios o quitar algunos filtros. Los resultados de Busco y Ofrezco, si los hay, aparecerán por separado arriba.",
    "Os anúncios aprovados aparecerão aqui. Entretanto, pode explorar Procuro & Ofereço para encontrar oportunidades.": "Los anuncios aprobados aparecerán aquí. Mientras tanto, explore Busco y Ofrezco para encontrar oportunidades.",
    "Olá! Tenho interesse no anúncio ": "¡Hola! Estoy interesado/a en el anuncio ",
    "publicado no CaboVerde Conecta. Categoria:": "publicado en CaboVerde Conecta. Categoría:",
    "Localização:": "Ubicación:",
    "Preço anunciado:": "Precio anunciado:",
    "Gostaria de saber se ainda está disponível e obter mais informações. Obrigado(a)!": "Me gustaría saber si todavía está disponible y obtener más información. ¡Gracias!","Imagem (URL HTTPS)":"Imagen (URL HTTPS)","Descrição":"Descripción","Guardar alterações":"Guardar cambios","Cancelar":"Cancelar","Pagamento:":"Pago:","Anúncio:":"Anuncio:","Melhorias pedidas pela equipa:":"Mejoras solicitadas por el equipo:","✦ O seu anúncio foi selecionado para Destaque Premium":"✦ Tu anuncio ha sido seleccionado para Destacado Premium","Este destaque foi oferecido gratuitamente pela equipa durante a campanha.":"El equipo ofreció este destacado gratuitamente durante la campaña.","✦ Atualizar para Destaque Premium · +1.000 CVE / 30 dias":"✦ Mejorar a Destacado Premium · +1.000 CVE / 30 días","Mais visibilidade na página inicial, etiqueta exclusiva e moldura dourada. O destaque só começa após confirmação do pagamento.":"Más visibilidad en la página principal, una etiqueta exclusiva y un marco dorado. El destacado comienza tras confirmar el pago.","Destaque ativo até ":"Destacado activo hasta ","Pedido registado — ":"Solicitud registrada — "," · aguarda pagamento e confirmação":" · pendiente de pago y confirmación","Copiar código":"Copiar código","Banco para transferência":"Banco para transferencia","A registar pedido…":"Registrando solicitud…","Atualizar para Premium · 1.000 CVE":"Mejorar a Premium · 1.000 CVE","A carregar fotografias…":"Cargando fotografías…","Sem fotografia":"Sin fotografía","A carregar…":"Cargando…","A verificar a sua sessão…":"Verificando su sesión…","A carregar Procuro & Ofereço…":"Cargando Busco y Ofrezco…","SELEÇÃO EXCLUSIVA":"SELECCIÓN EXCLUSIVA","Destaques Premium":"Destacados Premium","Oportunidades selecionadas com visibilidade especial no CaboVerde Conecta":"Oportunidades seleccionadas con visibilidad especial en CaboVerde Conecta","Conhecer empresa / profissional →":"Conocer la empresa / el profesional →","VER ANÚNCIOS COMPLETOS":"VER ANUNCIO COMPLETO","ENTRAR EM CONTACTO - WHATSAPP":"CONTACTAR POR WHATSAPP","Entrar em contacto com o anunciante pelo WhatsApp":"Contactar con el anunciante por WhatsApp","WhatsApp indisponível":"WhatsApp no disponible","Anunciante sem WhatsApp indicado":"El anunciante no ha indicado WhatsApp","A carregar a página profissional…":"Cargando la página profesional…","Navegação principal":"Navegación principal","Partilhar":"Compartir",
    "A verificar sessão...":"Verificando sesión...","Sessão iniciada":"Sesión iniciada","Não autenticado":"No has iniciado sesión","A carregar notificações…":"Cargando notificaciones…",
    "O mercado digital de Cabo Verde":"El mercado digital de Cabo Verde",
    "BREVEMENTE":"PRÓXIMAMENTE",
    "Uma plataforma premium de alojamento está a chegar a Cabo Verde.":"Una plataforma premium de alojamiento llega pronto a Cabo Verde.",
    "Apenas 7% de comissão sobre o faturamento mensal do seu alojamento.":"Solo un 7 % de comisión sobre la facturación mensual de su alojamiento.",
    "Proprietários de alojamento: preparem-se para conhecer uma nova oportunidade.":"Propietarios de alojamientos: prepárense para descubrir una nueva oportunidad.","A plataforma de anúncios de Cabo Verde":"La plataforma de anuncios de Cabo Verde",
    "Imóveis, viaturas, produtos, serviços e oportunidades — tudo num só lugar.":"Inmuebles, vehículos, productos, servicios y oportunidades — todo en un solo lugar.",
    "Campanha de lançamento":"Campaña de lanzamiento","50 anúncios gratuitos · 3 meses":"50 anuncios gratis · 3 meses","vagas gratuitas restantes":"plazas gratuitas restantes",
    "Garanta uma das 50 vagas de lançamento e publique o seu anúncio gratuitamente durante 3 meses.":"Asegura una de las primeras 50 plazas y publica tu anuncio gratis durante 3 meses.",
    "Vagas já utilizadas":"Plazas utilizadas","0 vagas":"0 plazas","50 vagas":"50 plazas","% preenchido":"% completado",
    "anúncio(s) publicado(s) neste momento":"anuncio(s) publicado(s) actualmente","Após os 3 meses gratuitos:":"Después de los 3 meses gratis:","por anúncio":"por anuncio",
    "Todas as categorias":"Todas las categorías","Todas as subcategorias":"Todas las subcategorías","Todas as ilhas":"Todas las islas","Todos os concelhos":"Todos los municipios",
    "Categoria":"Categoría","Subcategoria":"Subcategoría","Ilha":"Isla","Concelho":"Municipio","Preço mínimo":"Precio mínimo","Preço máximo":"Precio máximo","Ordenar anúncios":"Ordenar anuncios",
    "Entre na sua conta para consultar os anúncios associados ao seu perfil em qualquer dispositivo.":"Inicia sesión para consultar los anuncios asociados a tu perfil desde cualquier dispositivo.",
    "A verificar sessão segura...":"Verificando sesión segura...","Consulte estados, edite publicações e acompanhe os seus destaques.":"Consulta estados, edita publicaciones y sigue tus anuncios destacados.",
    "SUBMISSÃO DE ANÚNCIO":"PUBLICACIÓN DE ANUNCIOS",
    "Publique com apenas quatro elementos: nome, pelo menos uma fotografia, localização e contacto. Os anúncios gratuitos são publicados automaticamente; a equipa poderá analisá-los depois e pedir melhorias. O pagamento dos anúncios pagos continua sujeito a confirmação.":"Publica con solo cuatro elementos esenciales: título, al menos una foto, ubicación y contacto. Los anuncios gratuitos se publican automáticamente; nuestro equipo puede revisarlos después y solicitar mejoras. Los anuncios de pago se publican tras confirmar el pago.",
    "Anúncio submetido com sucesso!":"¡Anuncio enviado correctamente!",
    "O anúncio fica visível imediatamente e recebe a indicação «Novo anúncio» durante 24 horas. A equipa poderá analisá-lo depois e, se precisar de melhorias, notificará o proprietário.":"Tu anuncio será visible inmediatamente y tendrá la etiqueta «Anuncio nuevo» durante 24 horas. Nuestro equipo podrá revisarlo después y avisarte si necesita mejoras.",
    "O anúncio será publicado depois da confirmação do pagamento e da validação dos quatro elementos essenciais.":"El anuncio se publicará después de confirmar el pago y validar los cuatro datos esenciales.",
    "Continuar":"Continuar",
    "1. Dados Principais e Localização":"1. Datos principales y ubicación",
    "Título do anúncio (ex.: Moradia T2 no Tarrafal)":"Título del anuncio (p. ej., casa de 2 dormitorios en Tarrafal)",
    "＋ Outra categoria — escrever":"＋ Otra categoría — escribir",
    "− Usar uma categoria da lista":"− Usar una categoría de la lista",
    "+ Não encontrou a categoria? Adicionar outra":"+ ¿No encuentras la categoría? Añadir otra",
    "Escreva a nova categoria (ex.: Instrumentos náuticos)":"Escribe la nueva categoría (p. ej., equipos náuticos)",
    "− Usar uma subcategoria da lista":"− Usar una subcategoría de la lista",
    "+ Não encontrou o produto ou serviço? Adicionar outro":"+ ¿No encuentras el producto o servicio? Añadir otro",
    "Descreva o produto, subproduto ou serviço":"Describe el producto, subproducto o servicio",
    "Escreva o produto, subproduto ou serviço":"Escribe el producto, subproducto o servicio",
    "Preço ou valor (opcional — deixe em branco para preço sob consulta)":"Precio o valor (opcional — déjalo en blanco si es a consultar)",
    "Usaremos automaticamente o email da sua conta para gerir o anúncio. Não precisa de o preencher novamente.":"Usaremos automáticamente el correo de tu cuenta para gestionar el anuncio. No necesitas introducirlo de nuevo.",
    "URL da imagem (enquadrada em 4:3 com ampliação ao clicar)":"URL de la imagen (formato 4:3, ampliar al hacer clic)",
    "Descreva o imóvel, viatura, produto, serviço ou oportunidade...":"Describe el inmueble, vehículo, producto, servicio u oportunidad...",
    "2. Fotografias":"2. Fotografías",
    "É necessária pelo menos uma fotografia. Vídeos são opcionais.":"Se requiere al menos una fotografía. Los vídeos son opcionales.",
    "A carregar gestor de fotografias…":"Cargando el gestor de fotografías…",
    "3. Tipo de anúncio e preço":"3. Tipo de anuncio y precio",
    "Os primeiros 50 anúncios Normais são gratuitos durante 3 meses a partir da publicação. Após esse período, a renovação custa 1.500 CVE por anúncio.":"Los primeros 50 anuncios Estándar son gratis durante 3 meses desde su publicación. Después, la renovación cuesta 1.500 CVE por anuncio.",
    "Durante a campanha, os destaques Premium são atribuídos gratuitamente pela administração a anúncios selecionados.":"Durante la campaña, la administración ofrece destacados Premium gratuitos a anuncios seleccionados.",
    "Depois de esgotadas as 50 vagas gratuitas, cada anúncio Normal custa 1.500 CVE por 30 dias. O anúncio Premium custa 2.500 CVE por 30 dias.":"Cuando se agoten las 50 plazas gratuitas, el anuncio Estándar costará 1.500 CVE por 30 días y el Premium 2.500 CVE por 30 días.",
    "Anúncio Normal — 1.500 CVE":"Anuncio Estándar — 1.500 CVE",
    "Publicação durante 30 dias":"Publicado durante 30 días",
    "Anúncio Premium — 2.500 CVE":"Anuncio Premium — 2.500 CVE",
    "Mais visibilidade e destaque durante 30 dias":"Más visibilidad y protagonismo durante 30 días",
    "Depois de submeter, aceda a Minha Conta para gerar o código CVC e efetuar a transferência. A publicação fica pendente até à confirmação do pagamento e moderação.":"Después de enviar, ve a Mi cuenta para generar el código CVC y realizar la transferencia. La publicación queda pendiente hasta confirmar el pago y la moderación.",
    "Pré-visualização do anúncio":"Vista previa del anuncio",
    "Veja como os dados principais ficarão antes de publicar.":"Mira cómo se verán los datos principales antes de publicar.",
    "Ocultar pré-visualização":"Ocultar vista previa",
    "Ver pré-visualização":"Ver vista previa",
    "Preço a indicar":"Precio por indicar",
    "ficheiro(s) selecionado(s)":"archivo(s) seleccionado(s)",
    "Pré-visualização privada · ainda não publicado":"Vista previa privada · aún no publicado",
    "A publicar anúncio… Não feche esta página":"Publicando anuncio… No cierres esta página",
    "Limpar filtros":"Limpiar filtros",
    "Categorias do Marketplace":"Categorías del mercado",
    "anúncio(s) no Marketplace":"anuncio(s) en el mercado",
    "Nenhum anúncio do Marketplace corresponde aos filtros":"Ningún anuncio coincide con estos filtros",
    "Ainda não existem anúncios publicados":"Todavía no hay anuncios publicados",
    "Ver todos os anúncios":"Ver todos los anuncios",
    "Ver detalhes do anúncio":"Ver detalles del anuncio",
    "Ler mais": "Leer más",
    "Ler menos": "Leer menos",
    "Contactar via WhatsApp":"Contactar por WhatsApp",
    "Ligar":"Llamar",
    "Novo anúncio":"Anuncio nuevo",
    "ÁREA DO ANUNCIANTE": "ÁREA DEL ANUNCIANTE",
    "A carregar autenticação segura…": "Cargando inicio de sesión seguro…",
    "A carregar pagamentos…": "Cargando pagos…",
    "Total": "Total",
    "Pendentes": "Pendientes",
    "Publicados": "Publicados",
    "Suspensos / rejeitados": "Suspendidos / rechazados",
    "GESTÃO DO ANUNCIANTE": "GESTIÓN DE ANUNCIOS",
    "anúncio(s)": "anuncio(s)",
    "Entre para consultar os seus anúncios": "Inicia sesión para consultar tus anuncios",
    "Crie uma conta e confirme o email. Os anúncios ficam associados à sua identidade autenticada.": "Crea una cuenta y confirma tu correo electrónico. Los anuncios quedan asociados a tu cuenta verificada.",
    "Nenhum anúncio associado a esta conta": "No hay anuncios asociados a esta cuenta",
    "Quando submeter anúncios, poderá acompanhar aqui os estados de análise e publicação.": "Cuando envíes anuncios, podrás seguir aquí su revisión y publicación.",
    "Sem imagem enviada": "No se ha enviado ninguna imagen",
    "aguarda pagamento e confirmação": "pendiente de pago y confirmación",
    "Voltar a publicar": "Volver a publicar",
    "Cancelar edição": "Cancelar edición",
    "Editar anúncio": "Editar anuncio",
    "Editar dados do anúncio": "Editar datos del anuncio",
    "Título": "Título",
    "Concelho / localidade": "Municipio / localidad",
    "Preço / valor": "Precio / valor",
    "Telefone": "Teléfono",
    "DETALHES DO ANÚNCIO": "DETALLES DEL ANUNCIO",
    "Fechar ×": "Cerrar ×",
    "Link direto deste anúncio:": "Enlace directo a este anuncio:",
    "Copiar link": "Copiar enlace",
    "Link do anúncio copiado.": "Enlace del anuncio copiado.",
    "Ligar ao anunciante": "Llamar al anunciante",
    "Contacte diretamente o anunciante e confirme os detalhes antes de qualquer negócio.": "Contacta directamente con el anunciante y confirma los detalles antes de realizar cualquier operación.",
    "Denunciar anúncio": "Denunciar anuncio",
    "Entre na sua conta para denunciar um anúncio.": "Inicia sesión para denunciar un anuncio.",
    "Qual é o problema?": "¿Cuál es el problema?",
    "Suspeita de fraude": "Sospecha de fraude",
    "Informação falsa": "Información falsa",
    "Conteúdo inadequado": "Contenido inapropiado",
    "Anúncio duplicado": "Anuncio duplicado",
    "Outro motivo": "Otro motivo",
    "Detalhes adicionais (opcional)": "Detalles adicionales (opcional)",
    "A enviar…": "Enviando…",
    "Enviar denúncia": "Enviar denuncia",
    "Já enviou uma denúncia para este anúncio.": "Ya has denunciado este anuncio.",
    "Limite de 5 denúncias em 24 horas atingido. Tente novamente mais tarde.": "Se alcanzó el límite de 5 denuncias en 24 horas. Inténtalo más tarde.",
    "Não foi possível enviar. Tente novamente.": "No se pudo enviar. Inténtalo de nuevo.",
    "Denúncia enviada. Obrigado por ajudar a comunidade.": "Denuncia enviada. Gracias por ayudar a la comunidad.",
    "ESPALHE A CONEXÃO": "COMPARTE LA CONEXIÓN",
    "Partilhar CaboVerde Conecta": "Compartir CaboVerde Conecta",
    "Progresso das vagas gratuitas utilizadas": "Progreso de las plazas gratuitas utilizadas",
    "Convide amigos, familiares e empresas a conhecer o ponto de encontro entre quem procura e quem oferece em Cabo Verde.": "Invita a amigos, familiares y empresas a conocer el punto de encuentro entre quienes buscan y quienes ofrecen en Cabo Verde.",
    "Copiar endereço": "Copiar dirección del sitio",
    "Mais opções no telemóvel ↗": "Más opciones en el móvil ↗",
    "Endereço copiado. Já pode colar no Instagram, YouTube ou onde desejar.": "Dirección copiada. Ya puedes pegarla en Instagram, YouTube o donde quieras.",
    "Política de Privacidade": "Política de privacidad",
    "Feito para ligar Cabo Verde.": "Hecho para conectar Cabo Verde.",
    "Todos os direitos reservados.": "Todos los derechos reservados.",
    "A sua conta está autenticada": "Tu cuenta está conectada",
    "Ainda não iniciou sessão": "No has iniciado sesión",
    "Fotografia": "Foto",
    "WhatsApp (ex.: 2389361197)": "WhatsApp (p. ej., 2389361197)",
    "Telefone (+238 936 11 97)": "Teléfono (+238 936 11 97)",
    "Símbolo CaboVerde Conecta": "Símbolo de CaboVerde Conecta",
    "Olá! Preciso de ajuda com o CaboVerde Conecta.": "¡Hola! Necesito ayuda con CaboVerde Conecta.",
    "Instagram CaboVerde Conecta, abre numa nova janela": "Instagram de CaboVerde Conecta, se abre en una nueva ventana",
    "CONTACTOS": "CONTACTO",
    "Apoio a utilizadores e anunciantes": "Atención a usuarios y anunciantes",
    "INFORMAÇÃO": "INFORMACIÓN",
    "A sua confiança e a proteção dos seus dados são importantes para nós.": "Tu confianza y la protección de tus datos son importantes para nosotros.",
    "DIVULGUE A PLATAFORMA": "COMPARTE LA PLATAFORMA",
    "Ajude mais pessoas a encontrar produtos, imóveis, viaturas, profissionais e serviços em Cabo Verde.": "Ayuda a más personas a encontrar productos, inmuebles, vehículos, profesionales y servicios en Cabo Verde.",
    "O ponto de encontro entre quem procura e quem oferece em Cabo Verde.": "El punto de encuentro entre quienes buscan y quienes ofrecen en Cabo Verde.",
    "Esta política explica, de forma clara, como o CaboVerde Conecta recolhe, utiliza, conserva e protege informações quando visita a plataforma, cria uma conta, publica um anúncio ou entra em contacto connosco.": "Esta política explica cómo CaboVerde Conecta recopila, utiliza, conserva y protege la información cuando visitas la plataforma, creas una cuenta, publicas un anuncio o te pones en contacto con nosotros.",
    "1. Que informações podemos recolher": "1. Qué información podemos recopilar",
    "Podemos tratar dados de conta e autenticação (como nome, endereço de email e dados necessários para iniciar sessão, incluindo através do Google); dados fornecidos nos anúncios (título, descrição, localização, fotografias, preço e contactos que o anunciante decida divulgar); mensagens enviadas ao suporte; denúncias de anúncios; e informação técnica básica necessária para segurança, funcionamento e diagnóstico da plataforma.": "Podemos tratar datos de cuenta y autenticación (como nombre, dirección de correo electrónico y datos necesarios para iniciar sesión, incluso mediante Google); datos incluidos en los anuncios (título, descripción, ubicación, fotografías, precio y contactos que el anunciante decida publicar); mensajes enviados al soporte; denuncias de anuncios; e información técnica básica necesaria para la seguridad, el funcionamiento y el diagnóstico de la plataforma.",
    "2. Para que utilizamos os dados": "2. Para qué utilizamos los datos",
    "Utilizamos os dados para criar e gerir contas, apresentar e administrar anúncios, permitir o contacto direto entre interessados e anunciantes, prestar apoio, gerir denúncias e prevenir fraude ou abuso, verificar pagamentos relacionados com anúncios e manter a segurança e o funcionamento do serviço.": "Utilizamos los datos para crear y gestionar cuentas, mostrar y administrar anuncios, permitir el contacto directo entre personas interesadas y anunciantes, prestar asistencia, gestionar denuncias, prevenir fraudes o abusos, verificar pagos relacionados con anuncios y mantener la seguridad y el funcionamiento del servicio.",
    "3. Anúncios e partilha de informação": "3. Anuncios y uso compartido de información",
    "Os dados incluídos num anúncio publicado — incluindo fotografias, localização e contactos escolhidos pelo anunciante — podem ficar visíveis publicamente. O CaboVerde Conecta não deve ser utilizado para publicar dados pessoais de terceiros sem autorização. Quando contacta um anunciante, a comunicação pode continuar diretamente por telefone ou WhatsApp, sujeito também às políticas desses serviços.": "Los datos incluidos en un anuncio publicado —incluidas fotografías, ubicación y contactos elegidos por el anunciante— pueden ser visibles públicamente. CaboVerde Conecta no debe utilizarse para publicar datos personales de terceros sin autorización. Cuando contactas con un anunciante, la comunicación puede continuar directamente por teléfono o WhatsApp y también estará sujeta a las políticas de esos servicios.",
    "4. Prestadores de serviços": "4. Proveedores de servicios",
    "A plataforma utiliza prestadores tecnológicos para alojamento, base de dados, autenticação e operação do site, incluindo serviços da Supabase e da Vercel. Se escolher iniciar sessão com Google, a autenticação também envolve a Google. Estes prestadores tratam informação na medida necessária à prestação dos respetivos serviços, de acordo com os seus próprios termos e políticas.": "La plataforma utiliza proveedores tecnológicos para alojamiento, bases de datos, autenticación y funcionamiento del sitio, incluidos los servicios de Supabase y Vercel. Si eliges iniciar sesión con Google, Google también participa en la autenticación. Estos proveedores tratan la información necesaria para prestar sus servicios, de acuerdo con sus propios términos y políticas.",
    "5. Conservação e segurança": "5. Conservación y seguridad",
    "Conservamos os dados pelo período necessário para prestar o serviço, cumprir obrigações aplicáveis, resolver disputas e proteger a plataforma. Aplicamos medidas técnicas e organizativas razoáveis para proteger a informação, mas nenhum serviço online pode garantir segurança absoluta.": "Conservamos los datos durante el tiempo necesario para prestar el servicio, cumplir las obligaciones aplicables, resolver disputas y proteger la plataforma. Aplicamos medidas técnicas y organizativas razonables para proteger la información, pero ningún servicio en línea puede garantizar una seguridad absoluta.",
    "6. Os seus direitos e escolhas": "6. Tus derechos y opciones",
    "Pode solicitar acesso, correção ou eliminação dos seus dados pessoais, bem como colocar questões sobre a sua utilização, através dos contactos indicados abaixo. Alguns dados poderão ter de ser conservados quando exista uma obrigação legal ou necessidade legítima de segurança, prevenção de fraude ou resolução de litígios. Pode também optar por não divulgar dados pessoais nos campos públicos dos anúncios.": "Puedes solicitar acceso, rectificación o eliminación de tus datos personales y plantear preguntas sobre su uso a través de los contactos indicados abajo. Algunos datos podrán conservarse cuando exista una obligación legal o una necesidad legítima de seguridad, prevención del fraude o resolución de litigios. También puedes optar por no divulgar datos personales en los campos públicos de los anuncios.",
    "7. Cookies e tecnologias semelhantes": "7. Cookies y tecnologías similares",
    "A plataforma e os seus prestadores podem utilizar armazenamento local, cookies ou tecnologias semelhantes estritamente necessários à autenticação, segurança, preferências e funcionamento do serviço. As definições do navegador permitem gerir ou bloquear cookies, embora algumas funcionalidades possam deixar de funcionar corretamente.": "La plataforma y sus proveedores pueden utilizar almacenamiento local, cookies o tecnologías similares estrictamente necesarias para la autenticación, la seguridad, las preferencias y el funcionamiento del servicio. La configuración del navegador permite gestionar o bloquear las cookies, aunque algunas funciones podrían dejar de funcionar correctamente.",
    "8. Alterações a esta política": "8. Cambios en esta política",
    "Podemos atualizar esta política para refletir alterações no serviço ou nas obrigações aplicáveis. A versão em vigor será disponibilizada nesta página, com a respetiva data de atualização.": "Podemos actualizar esta política para reflejar cambios en el servicio o en las obligaciones aplicables. La versión vigente estará disponible en esta página con su fecha de actualización.",
    "9. Contactos": "9. Contacto",
    "Para questões ou pedidos relacionados com privacidade e dados pessoais, contacte-nos por": "Para preguntas o solicitudes relacionadas con la privacidad y los datos personales, contáctanos en",
    "Esta política é uma informação geral sobre o funcionamento da plataforma e deve ser revista para refletir a entidade jurídica responsável e os requisitos legais aplicáveis em Cabo Verde antes de ser considerada aconselhamento jurídico.": "Esta política ofrece información general sobre el funcionamiento de la plataforma. Debe revisarse para reflejar la entidad jurídica responsable y los requisitos legales aplicables en Cabo Verde antes de considerarse asesoramiento jurídico.",
    "Imóveis":"Inmuebles","Viaturas":"Vehículos","Produtos":"Productos","Hospedagem":"Alojamiento","Profissionais":"Profesionales","Empresas":"Empresas","Serviços":"Servicios","Oportunidades":"Oportunidades","Outros":"Otros",

    "Alternativa relacionada: outros produtos do mar, como mariscos.": "Alternativa relacionada: otros productos del mar, como mariscos.",
    "Alternativa relacionada: outros veículos disponíveis.": "Alternativa relacionada: otros vehículos disponibles.",
    "Alternativa relacionada: outros tipos de imóveis e alojamento.": "Alternativa relacionada: otros tipos de inmuebles y alojamiento.",
    "Alternativa relacionada com a sua pesquisa.": "Alternativa relacionada con tu búsqueda.",
    "Os resultados exatos aparecem primeiro; as alternativas estão identificadas.": "Los resultados exactos aparecen primero; las alternativas están claramente identificadas.",
    "Instagram e YouTube: copie o endereço e cole na descrição, biografia, publicação ou mensagem. A disponibilidade das opções depende da aplicação e do dispositivo.": "Instagram y YouTube: copia la dirección y pégala en una descripción, biografía, publicación o mensaje. Las opciones disponibles dependen de la aplicación y del dispositivo.",
    "Toque em Fechar para regressar ao anúncio": "Pulsa Cerrar para volver al anuncio",
    "Deslize para a esquerda ou direita, ou use os controlos, para percorrer as fotografias": "Desliza a la izquierda o a la derecha, o utiliza los controles para recorrer las fotos",
    "Esc para fechar": "Pulsa Esc para cerrar",
    "Última atualização:": "Última actualización:",
    "Fechar partilha": "Cerrar uso compartido",
    "Fechar política de privacidade": "Cerrar la política de privacidad",
    "Conheça o CaboVerde Conecta — encontre e divulgue produtos, imóveis, viaturas, profissionais e serviços em Cabo Verde: https://www.caboverdeconecta.com": "Descubre CaboVerde Conecta — encuentra y promociona productos, inmuebles, vehículos, profesionales y servicios en Cabo Verde: https://www.caboverdeconecta.com",
    "Conheça o CaboVerde Conecta!": "¡Descubre CaboVerde Conecta!",
    "Visite https://www.caboverdeconecta.com — o ponto de encontro entre quem procura e quem oferece em Cabo Verde.": "Visita https://www.caboverdeconecta.com — el punto de encuentro entre quienes buscan y quienes ofrecen en Cabo Verde.",
    "Conheça o CaboVerde Conecta": "Descubre CaboVerde Conecta",
    "Texto e endereço copiados para partilhar.": "Texto y dirección del sitio copiados para compartir.",
    "Copie o endereço do site:": "Copia la dirección del sitio web:",
    "Copie para partilhar:": "Copia para compartir:",
    " publicado no CaboVerde Conecta. Gostaria de obter mais informações. Obrigado(a)!": " publicado en CaboVerde Conecta. Me gustaría recibir más información. ¡Gracias!",
    "Fotografia anterior": "Foto anterior",
    "Ver fotografia ": "Ver foto ",
    "Fotografia seguinte": "Foto siguiente",
    "Abrir fotografia ": "Abrir foto ",
    "Fechar galeria": "Cerrar galería",
    "Apresentação CaboVerde Conecta": "Presentación de CaboVerde Conecta",
    "Progresso da campanha de lançamento": "Progreso de la campaña de lanzamiento",
    "Anúncios em Destaque": "Anuncios destacados",
    "Carrossel de anúncios Premium": "Carrusel de anuncios Premium",
      "Casas": "Casas",
    "Moradias": "Viviendas",
    "Prédios": "Edificios",
    "Edifícios completos": "Edificios completos",
    "Apartamentos": "Apartamentos",
    "Estúdios e Kitnets": "Estudios",
    "Quartos": "Habitaciones",
    "Terrenos para construção": "Terrenos edificables",
    "Terrenos agrícolas": "Terrenos agrícolas",
    "Quintas e propriedades rurais": "Fincas y propiedades rurales",
    "Lojas": "Tiendas",
    "Espaços comerciais": "Locales comerciales",
    "Escritórios": "Oficinas",
    "Armazéns e depósitos": "Almacenes y depósitos",
    "Garagens e estacionamentos": "Garajes y aparcamientos",
    "Imóveis industriais": "Inmuebles industriales",
    "Imóveis em construção": "Inmuebles en construcción",
    "Imóveis para reabilitação": "Inmuebles para rehabilitar",
    "Ruínas": "Ruinas",
    "Arrendamento": "Alquiler",
    "Compra e venda": "Compra y venta",
    "Imóveis para investimento": "Inmuebles de inversión",
    "Outros imóveis": "Otros inmuebles",
    "Carros ligeiros": "Coches",
    "Motas e scooters": "Motos y scooters",
    "Ciclomotores": "Ciclomotores",
    "Carrinhas e comerciais": "Furgonetas y vehículos comerciales",
    "Pick-ups": "Pick-ups",
    "Jipes e todo-o-terreno": "Todoterrenos y 4x4",
    "Camiões e pesados": "Camiones y vehículos pesados",
    "Autocarros e minibus": "Autobuses y minibuses",
    "Táxis e transporte coletivo": "Taxis y transporte colectivo",
    "Veículos agrícolas": "Vehículos agrícolas",
    "Reboques e atrelados": "Remolques",
    "Barcos e embarcações": "Barcos y embarcaciones",
    "Motores náuticos": "Motores náuticos",
    "Peças e acessórios": "Piezas y accesorios",
    "Pneus e jantes": "Neumáticos y llantas",
    "Baterias": "Baterías",
    "Carros para peças": "Coches para piezas",
    "Aluguer de viaturas": "Alquiler de vehículos",
    "Outras viaturas": "Otros vehículos",
    "Telemóveis e smartphones": "Teléfonos móviles y smartphones",
    "Computadores e tablets": "Ordenadores y tabletas",
    "Televisores e áudio": "Televisores y audio",
    "Fotografia e vídeo": "Fotografía y vídeo",
    "Eletrodomésticos": "Electrodomésticos",
    "Móveis e decoração": "Muebles y decoración",
    "Casa e jardim": "Hogar y jardín",
    "Materiais de construção": "Materiales de construcción",
    "Roupa e calçado": "Ropa y calzado",
    "Bolsas e acessórios": "Bolsos y accesorios",
    "Relógios e joalharia": "Relojes y joyería",
    "Cosmética e beleza": "Cosmética y belleza",
    "Bebés e crianças": "Bebés y niños",
    "Brinquedos e jogos": "Juguetes y juegos",
    "Livros e material escolar": "Libros y material escolar",
    "Instrumentos musicais": "Instrumentos musicales",
    "Alimentação e bebidas": "Alimentación y bebidas",
    "Produtos artesanais": "Productos artesanales",
    "Arte e antiguidades": "Arte y antigüedades",
    "Equipamentos desportivos": "Equipamiento deportivo",
    "Produtos usados": "Productos de segunda mano",
    "Outros produtos": "Otros productos",
    "Hotéis": "Hoteles",
    "Apart-hotéis": "Apartahoteles",
    "Pensões e residenciais": "Pensiones y residencias",
    "Hostels": "Hostales",
    "Quartos para hóspedes": "Habitaciones para huéspedes",
    "Casas de férias": "Casas vacacionales",
    "Moradias turísticas": "Villas turísticas",
    "Apartamentos turísticos": "Apartamentos turísticos",
    "Alojamento rural": "Alojamiento rural",
    "Alojamento de longa duração": "Alojamiento de larga duración",
    "Espaços de campismo": "Zonas de acampada",
    "Outras hospedagens": "Otros alojamientos",
    "Eletricistas": "Electricistas",
    "Canalizadores e picheleiros": "Fontaneros",
    "Pedreiros e alvenaria": "Albañiles",
    "Pintores": "Pintores",
    "Carpinteiros e marceneiros": "Carpinteros y ebanistas",
    "Serralheiros e soldadores": "Cerrajeros y soldadores",
    "Técnicos de frio e ar condicionado": "Técnicos de refrigeración y aire acondicionado",
    "Mecânicos e eletricistas auto": "Mecánicos y electricistas de automoción",
    "Arquitetos": "Arquitectos",
    "Engenheiros": "Ingenieros",
    "Topógrafos": "Topógrafos",
    "Advogados e solicitadores": "Abogados y procuradores",
    "Contabilistas": "Contables",
    "Consultores": "Consultores",
    "Designers e web developers": "Diseñadores y desarrolladores web",
    "Fotógrafos e videógrafos": "Fotógrafos y videógrafos",
    "Tradutores": "Traductores",
    "Professores e explicadores": "Profesores y tutores",
    "Cabeleireiros e barbeiros": "Peluqueros y barberos",
    "Esteticistas": "Esteticistas",
    "Cozinheiros e catering": "Cocineros y catering",
    "Jardineiros": "Jardineros",
    "Limpeza doméstica": "Limpieza doméstica",
    "Outros profissionais": "Otros profesionales",
      "Comércio e lojas": "Comercio y tiendas",
    "Supermercados e minimercados": "Supermercados y minimercados",
    "Restaurantes": "Restaurantes",
    "Cafés e bares": "Cafeterías y bares",
    "Hotéis e alojamento": "Hoteles y alojamiento",
    "Agências de viagens": "Agencias de viajes",
    "Imobiliárias": "Inmobiliarias",
    "Oficinas e centros auto": "Talleres y centros de automoción",
    "Construção civil": "Construcción",
    "Transportes e logística": "Transporte y logística",
    "Agricultura e pesca": "Agricultura y pesca",
    "Indústria e produção": "Industria y producción",
    "Tecnologia e informática": "Tecnología e informática",
    "Marketing e comunicação": "Marketing y comunicación",
    "Saúde e bem-estar": "Salud y bienestar",
    "Educação e formação": "Educación y formación",
    "Serviços financeiros": "Servicios financieros",
    "Associações e organizações": "Asociaciones y organizaciones",
    "Distribuidores e fornecedores": "Distribuidores y proveedores",
    "Outras empresas": "Otras empresas",
    "Limpeza doméstica e empresarial": "Limpieza doméstica y comercial",
    "Manutenção e reparações": "Mantenimiento y reparaciones",
    "Construção e remodelação": "Construcción y reformas",
    "Canalização e eletricidade": "Fontanería y electricidad",
    "Pintura e decoração": "Pintura y decoración",
    "Mudanças e transporte de carga": "Mudanzas y transporte de mercancías",
    "Transporte de passageiros": "Transporte de pasajeros",
    "Táxi e transfer": "Taxi y traslados",
    "Aluguer de equipamentos": "Alquiler de equipos",
    "Assistência informática": "Asistencia informática",
    "Reparação de telemóveis e computadores": "Reparación de móviles y ordenadores",
    "Instalação de câmaras e redes": "Instalación de cámaras y redes",
    "Marketing e publicidade": "Marketing y publicidad",
    "Design e criação de conteúdos": "Diseño y creación de contenidos",
    "Contabilidade e apoio administrativo": "Contabilidad y apoyo administrativo",
    "Consultoria empresarial": "Consultoría empresarial",
    "Serviços jurídicos": "Servicios jurídicos",
    "Aulas e explicações": "Clases y tutorías",
    "Formação profissional": "Formación profesional",
    "Cuidados ao domicílio": "Cuidados a domicilio",
    "Beleza e estética": "Belleza y estética",
    "Organização de eventos": "Organización de eventos",
    "Catering e festas": "Catering y celebraciones",
    "Jardinagem e paisagismo": "Jardinería y paisajismo",
    "Lavandaria e engomadoria": "Lavandería y planchado",
    "Entregas e estafetas": "Reparto y mensajería",
    "Outros serviços": "Otros servicios",
    "Turismo e Experiências": "Turismo y experiencias",
    "Passeios e excursões": "Paseos y excursiones",
    "Visitas guiadas": "Visitas guiadas",
    "Tours culturais e históricos": "Rutas culturales e históricas",
    "Trilhos e caminhadas": "Senderos y caminatas",
    "Excursões à natureza": "Excursiones por la naturaleza",
    "Atividades marítimas": "Actividades marítimas",
    "Passeios de barco": "Paseos en barco",
    "Pesca desportiva": "Pesca deportiva",
    "Mergulho e snorkeling": "Buceo y esnórquel",
    "Surf e desportos aquáticos": "Surf y deportes acuáticos",
    "Aluguer de caiaques": "Alquiler de kayaks",
    "Experiências gastronómicas": "Experiencias gastronómicas",
    "Experiências culturais": "Experiencias culturales",
    "Observação da natureza": "Observación de la naturaleza",
    "Transferes turísticos": "Traslados turísticos",
    "Outras experiências": "Otras experiencias",
    "Agricultura e Pecuária": "Agricultura y ganadería",
    "Produtos agrícolas": "Productos agrícolas",
    "Frutas e legumes": "Frutas y verduras",
    "Sementes e plantas": "Semillas y plantas",
    "Animais de criação": "Animales de granja",
    "Gado bovino": "Ganado bovino",
    "Caprinos e ovinos": "Caprinos y ovinos",
    "Aves e criação": "Aves y cría",
    "Rações e alimentação animal": "Piensos y alimentación animal",
    "Equipamentos agrícolas": "Equipos agrícolas",
    "Tratores e alfaias": "Tractores y aperos agrícolas",
    "Serviços agrícolas": "Servicios agrícolas",
    "Pesca e produtos do mar": "Pesca y productos del mar",
    "Outros produtos e serviços rurais": "Otros productos y servicios rurales",
    "Máquinas e Equipamentos": "Maquinaria y equipos",
    "Máquinas industriais": "Maquinaria industrial",
    "Equipamentos de construção": "Equipos de construcción",
    "Máquinas agrícolas": "Maquinaria agrícola",
    "Ferramentas profissionais": "Herramientas profesionales",
    "Equipamentos de oficina": "Equipos de taller",
    "Equipamentos de restauração": "Equipos de hostelería",
    "Equipamentos de escritório": "Equipos de oficina",
    "Equipamentos informáticos": "Equipos informáticos",
    "Geradores e energia": "Generadores y energía",
    "Equipamentos de frio": "Equipos de refrigeración",
    "Equipamentos médicos": "Equipos médicos",
    "Aluguer de máquinas": "Alquiler de maquinaria",
    "Outras máquinas e equipamentos": "Otra maquinaria y equipos",
    "Desporto e Lazer": "Deporte y ocio",
    "Bicicletas": "Bicicletas",
    "Equipamentos de ginásio": "Equipos de gimnasio",
    "Material desportivo": "Material deportivo",
    "Pesca e campismo": "Pesca y camping",
    "Atividades ao ar livre": "Actividades al aire libre",
    "Música e entretenimento": "Música y entretenimiento",
    "Jogos e colecionismo": "Juegos y coleccionismo",
    "Aulas e clubes desportivos": "Clases y clubes deportivos",
    "Aluguer de equipamentos de lazer": "Alquiler de equipos de ocio",
    "Outros desportos e lazer": "Otros deportes y ocio",
    "Emprego": "Empleo",
    "Ofertas de trabalho": "Ofertas de empleo",
    "Procura de emprego": "Búsqueda de empleo",
    "Trabalho temporário": "Trabajo temporal",
    "Estágios": "Prácticas",
    "Formação e bolsas": "Formación y becas",
    "Parcerias comerciais": "Alianzas comerciales",
    "Representações e distribuição": "Representación y distribución",
    "Franchising": "Franquicias",
    "Investimentos e projetos": "Inversiones y proyectos",
    "Negócios à venda": "Negocios en venta",
    "Sociedades e participações": "Sociedades y participaciones",
    "Voluntariado": "Voluntariado",
    "Outras oportunidades": "Otras oportunidades",
  }
};
const shareLinkStyle: React.CSSProperties = { display: "flex", alignItems: "center", justifyContent: "center", minHeight: 46, padding: ".7rem .75rem", border: "1px solid rgba(181,195,216,.24)", borderRadius: 10, color: "#E6EEF8", background: "rgba(255,255,255,.055)", textDecoration: "none", textAlign: "center", fontSize: ".88rem", fontWeight: 750 };
const AuthPanel = React.lazy(() => import("./components/AuthPanel"));
const ListingMediaPicker = React.lazy(() => import("./components/ListingMediaPicker"));
const ListingMediaManager = React.lazy(() => import("./components/ListingMediaManager"));
const AdminListingMediaManager = React.lazy(() => import("./components/AdminListingMediaManager"));
const ProcuroOfereco = React.lazy(() => import("./components/ProcuroOfereco"));
const CandidateCareerPortal = React.lazy(() => import("./components/CandidateCareerPortal"));
const EmployerRecruiterPortal = React.lazy(() => import("./components/EmployerRecruiterPortal"));
const UnifiedProcurementSearch = React.lazy(() => import("./components/UnifiedProcurementSearch"));
const ProcuroHomeHighlights = React.lazy(() => import("./components/ProcuroHomeHighlights"));
const HomeSearchSpotlight = React.lazy(() => import("./components/HomeSearchSpotlight"));
const IslandShowcase = React.lazy(() => import("./components/IslandShowcase"));
const OpportunityShowcase = React.lazy(() => import("./components/OpportunityShowcase"));
const ProcuroAdminPanel = React.lazy(() => import("./components/ProcuroAdminPanel"));
const StoreModerationPanel = React.lazy(() => import("./components/StoreModerationPanel"));
const NotificationCenter = React.lazy(() => import("./components/NotificationCenter"));
const MonetizationPanel = React.lazy(() => import("./components/MonetizationPanel"));
const ListingPaymentsPanel = React.lazy(() => import("./components/ListingPaymentsPanel"));
const FinancePanel = React.lazy(() => import("./components/FinancePanel"));
const ListingReportsPanel = React.lazy(() => import("./components/ListingReportsPanel"));
const ConectaEncomendasRotas = React.lazy(() => import("./components/ConectaEncomendasRotas"));


import {
  type Listing,
  type ListingStatus,
  type PaymentStatus,
  type PaymentMethod,
} from "./data/listingRepository";
import { countListingsByStatus, getPreviewListingsByEmail } from "./data/listingManagement";
import { applyListingEdit, validateListingEdit, type EditableListingFields } from "./data/listingEditPolicy";
import AdminErrorBoundary from "./components/AdminErrorBoundary";

import { getSearchMatch, getRelatedSearchReason } from "./lib/smartSearch";

interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
}

const CATEGORIES: Record<string, string[]> = {
  Alojamentos: [
    "Hotéis", "Apart-hotéis", "Pensões e residenciais", "Hostels", "Quartos para hóspedes",
    "Casas de férias", "Moradias turísticas", "Apartamentos turísticos", "Alojamento rural",
    "Alojamento de longa duração", "Espaços de campismo", "Outras hospedagens"
  ],
  Restaurantes: [
    "Restaurantes", "Cafés", "Snack-bars", "Pastelarias", "Pizzarias", "Churrasqueiras",
    "Catering", "Comida tradicional", "Take-away", "Bares e esplanadas", "Outros espaços de restauração"
  ],
  Transportes: [
    "Táxis", "Transfers", "Rent-a-car", "Aluguer de viaturas", "Transporte coletivo",
    "Transporte marítimo", "Transporte de mercadorias", "Logística e entregas", "Transporte turístico",
    "Outros serviços de transporte"
  ],
  Construção: [
    "Construção civil", "Empreiteiros", "Obras e remodelações", "Materiais de construção",
    "Arquitetura", "Engenharia", "Pedreiros", "Eletricistas", "Canalizadores", "Carpintaria",
    "Serralharia", "Pintura", "Aluguer de equipamentos", "Outros serviços de construção"
  ],
  Imóveis: [
    "Casas", "Moradias", "Prédios", "Edifícios completos", "Apartamentos", "Estúdios e Kitnets",
    "Quartos", "Terrenos para construção", "Terrenos agrícolas", "Quintas e propriedades rurais",
    "Lojas", "Espaços comerciais", "Escritórios", "Armazéns e depósitos", "Garagens e estacionamentos",
    "Imóveis industriais", "Imóveis em construção", "Imóveis para reabilitação", "Ruínas",
    "Arrendamento", "Compra e venda", "Imóveis para investimento", "Outros imóveis"
  ],
  Viaturas: [
    "Carros ligeiros", "Motas e scooters", "Ciclomotores", "Carrinhas e comerciais", "Pick-ups",
    "Jipes e todo-o-terreno", "Camiões e pesados", "Autocarros e minibus", "Táxis e transporte coletivo",
    "Veículos agrícolas", "Reboques e atrelados", "Barcos e embarcações", "Motores náuticos",
    "Peças e acessórios", "Pneus e jantes", "Baterias", "Carros para peças", "Aluguer de viaturas",
    "Outras viaturas"
  ],
  Produtos: [
    "Telemóveis e smartphones", "Computadores e tablets", "Televisores e áudio", "Fotografia e vídeo",
    "Eletrodomésticos", "Móveis e decoração", "Casa e jardim", "Materiais de construção",
    "Roupa e calçado", "Bolsas e acessórios", "Relógios e joalharia", "Cosmética e beleza",
    "Bebés e crianças", "Brinquedos e jogos", "Livros e material escolar", "Instrumentos musicais",
    "Alimentação e bebidas", "Produtos artesanais", "Arte e antiguidades", "Equipamentos desportivos",
    "Peças e acessórios", "Produtos usados", "Outros produtos"
  ],
  Hospedagem: [
    "Hotéis", "Apart-hotéis", "Pensões e residenciais", "Hostels", "Quartos para hóspedes",
    "Casas de férias", "Moradias turísticas", "Apartamentos turísticos", "Alojamento rural",
    "Alojamento de longa duração", "Espaços de campismo", "Outras hospedagens"
  ],
  Profissionais: [
    "Eletricistas", "Canalizadores e picheleiros", "Pedreiros e alvenaria", "Pintores",
    "Carpinteiros e marceneiros", "Serralheiros e soldadores", "Técnicos de frio e ar condicionado",
    "Mecânicos e eletricistas auto", "Arquitetos", "Engenheiros", "Topógrafos",
    "Advogados e solicitadores", "Contabilistas", "Consultores", "Designers e web developers",
    "Fotógrafos e videógrafos", "Tradutores", "Professores e explicadores", "Cabeleireiros e barbeiros",
    "Esteticistas", "Cozinheiros e catering", "Jardineiros", "Limpeza doméstica", "Outros profissionais"
  ],
  Empresas: [
    "Comércio e lojas", "Supermercados e minimercados", "Restaurantes", "Cafés e bares",
    "Hotéis e alojamento", "Agências de viagens", "Imobiliárias", "Oficinas e centros auto",
    "Construção civil", "Transportes e logística", "Agricultura e pesca", "Indústria e produção",
    "Tecnologia e informática", "Marketing e comunicação", "Saúde e bem-estar", "Educação e formação",
    "Serviços financeiros", "Associações e organizações", "Distribuidores e fornecedores", "Outras empresas"
  ],
  Serviços: [
    "Limpeza doméstica e empresarial", "Manutenção e reparações", "Construção e remodelação",
    "Canalização e eletricidade", "Pintura e decoração", "Mudanças e transporte de carga",
    "Transporte de passageiros", "Táxi e transfer", "Aluguer de equipamentos", "Assistência informática",
    "Reparação de telemóveis e computadores", "Instalação de câmaras e redes", "Marketing e publicidade",
    "Design e criação de conteúdos", "Contabilidade e apoio administrativo", "Consultoria empresarial",
    "Serviços jurídicos", "Aulas e explicações", "Formação profissional", "Cuidados ao domicílio",
    "Beleza e estética", "Organização de eventos", "Catering e festas", "Jardinagem e paisagismo",
    "Lavandaria e engomadoria", "Entregas e estafetas", "Outros serviços"
  ],
  "Turismo e Experiências": [
    "Passeios e excursões", "Visitas guiadas", "Tours culturais e históricos", "Trilhos e caminhadas",
    "Excursões à natureza", "Atividades marítimas", "Passeios de barco", "Pesca desportiva",
    "Mergulho e snorkeling", "Surf e desportos aquáticos", "Aluguer de caiaques",
    "Aluguer de equipamentos", "Experiências gastronómicas", "Experiências culturais",
    "Observação da natureza", "Transferes turísticos", "Outras experiências"
  ],
  "Agricultura e Pecuária": [
    "Produtos agrícolas", "Frutas e legumes", "Sementes e plantas", "Animais de criação",
    "Gado bovino", "Caprinos e ovinos", "Aves e criação", "Rações e alimentação animal",
    "Equipamentos agrícolas", "Tratores e alfaias", "Terrenos agrícolas", "Serviços agrícolas",
    "Pesca e produtos do mar", "Outros produtos e serviços rurais"
  ],
  "Máquinas e Equipamentos": [
    "Máquinas industriais", "Equipamentos de construção", "Máquinas agrícolas",
    "Ferramentas profissionais", "Equipamentos de oficina", "Equipamentos de restauração",
    "Equipamentos de escritório", "Equipamentos informáticos", "Geradores e energia",
    "Equipamentos de frio", "Equipamentos médicos", "Aluguer de máquinas",
    "Peças e acessórios", "Outras máquinas e equipamentos"
  ],
  "Desporto e Lazer": [
    "Bicicletas", "Equipamentos de ginásio", "Material desportivo", "Pesca e campismo",
    "Atividades ao ar livre", "Música e entretenimento", "Jogos e colecionismo",
    "Aulas e clubes desportivos", "Aluguer de equipamentos de lazer", "Outros desportos e lazer"
  ],
  "Oportunidades": [
    "Emprego", "Ofertas de trabalho", "Procura de emprego", "Trabalho temporário",
    "Estágios", "Formação e bolsas", "Parcerias comerciais", "Representações e distribuição",
    "Franchising", "Investimentos e projetos", "Negócios à venda", "Sociedades e participações",
    "Voluntariado", "Outras oportunidades"
  ],
};

const LOCATIONS: Record<string, string[]> = {
  Santiago: ["Praia", "Tarrafal", "Assomada", "São Domingos", "Calheta de São Miguel"],
  "São Vicente": ["Mindelo", "Baía das Gatas", "São Pedro"],
  Sal: ["Espargos", "Santa Maria"],
  "Boa Vista": ["Sal Rei", "Rabil"],
  "Santo Antão": ["Porto Novo", "Ribeira Grande", "Paul"],
  "São Nicolau": ["Ribeira Brava", "Tarrafal de São Nicolau"],
  Fogo: ["São Filipe", "Mosteiros", "Santa Catarina do Fogo"],
  Maio: ["Vila do Maio"],
  Brava: ["Nova Sintra"],
};

const INITIAL_LISTINGS: Listing[] = [];

function mapDatabaseListing(row: Record<string, unknown>): Listing {
  return {
    id: String(row.id),
    title: String(row.title ?? ""),
    category: String(row.category ?? ""),
    subcategory: String(row.subcategory ?? ""),
    island: String(row.island ?? ""),
    municipality: String(row.municipality ?? ""),
    price: String(row.price ?? ""),
    description: String(row.description ?? ""),
    whatsapp: String(row.whatsapp ?? ""),
    phone: String(row.phone ?? ""),
    image: String(row.image_url ?? ""),
    ownerEmail: String(row.owner_email ?? ""),
    ownerAccountId: String(row.owner_id ?? ""),
    listingStatus: row.listing_status as ListingStatus,
    isFeatured: row.is_featured === true && (!row.featured_until || new Date(String(row.featured_until)).getTime() > Date.now()),
    isVerified: row.is_verified === true,
    paymentStatus: (row.payment_status ?? "pending") as PaymentStatus,
    paymentMethod: (row.payment_method ?? "free_launch") as PaymentMethod,
    proofRef: row.proof_ref ? String(row.proof_ref) : undefined,
    slotNumber: typeof row.slot_number === "number" ? row.slot_number : undefined,
    moderationNote: row.moderation_note ? String(row.moderation_note) : "",
    createdAt: String(row.created_at ?? ""),
  };
}


const QUICK_PROMPTS = [
  "Quero vender ou divulgar algo",
  "Procuro um produto ou serviço",
  "Como evitar burlas e anúncios falsos?",
];

type ListingGalleryProps = {
  title: string;
  images: { id: string; url: string }[];
  fallbackImage: string;
  onOpen: (src: string, images: { id: string; url: string }[], index: number) => void;
  language?: SiteLanguage;
};

function ListingGallery({ title, images, fallbackImage, onOpen, language = "pt" }: ListingGalleryProps) {
  const t = (key: string) => SITE_TRANSLATIONS[language]?.[key] ?? key;
  const slides = images.length ? images : (fallbackImage ? [{ id: "cover", url: fallbackImage }] : []);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [title, slides.length]);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (!slides.length) {
    return <div style={{ ...imageFrameStyle, display: "grid", placeItems: "center", color: "#8FA2BD" }}>{(language === "en" ? "No photo" : language === "fr" ? "Aucune photo" : language === "es" ? "Sin fotografía" : "Sem fotografia")}</div>;
  }

  const move = (direction: number) => {
    setActiveIndex((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <div style={{ ...imageFrameStyle, position: "relative" }}>
      <img
        key={slides[activeIndex].id}
        src={slides[activeIndex].url}
        alt={title + " — " + t("Fotografia") + " " + (activeIndex + 1)}
        onClick={() => onOpen(slides[activeIndex].url, slides, activeIndex)}
        style={{ ...cardImageStyle, animation: "conecta-gallery-fade .55s ease both" }}
      />
      {slides.length > 1 && (
        <>
          <button type="button" aria-label={t("Fotografia anterior")} onClick={() => move(-1)} style={{ position: "absolute", left: 6, top: "50%", transform: "translateY(-50%)", width: 20, height: 20, minHeight: 0, padding: 0, borderRadius: "50%", border: "1px solid rgba(255,255,255,.3)", background: "rgba(7,11,24,.48)", color: "#fff", fontSize: 14, lineHeight: 1, cursor: "pointer", display: "grid", placeItems: "center" }}>‹</button>
          <button type="button" aria-label={t("Fotografia seguinte")} onClick={() => move(1)} style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)", width: 20, height: 20, minHeight: 0, padding: 0, borderRadius: "50%", border: "1px solid rgba(255,255,255,.3)", background: "rgba(7,11,24,.48)", color: "#fff", fontSize: 14, lineHeight: 1, cursor: "pointer", display: "grid", placeItems: "center" }}>›</button>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 6, display: "flex", justifyContent: "center", alignItems: "center", gap: 4 }}>
            {slides.map((slide, index) => (
              <button key={slide.id} type="button" aria-label={t("Ver fotografia ") + (index + 1)} onClick={() => setActiveIndex(index)} style={{ width: index === activeIndex ? 10 : 3, height: 3, minHeight: 0, padding: 0, border: 0, borderRadius: 99, background: index === activeIndex ? "#fff" : "rgba(255,255,255,.58)", cursor: "pointer", transition: "all .2s ease" }} />
            ))}
          </div>
          <span style={{ position: "absolute", top: 6, right: 6, padding: "2px 5px", borderRadius: 99, background: "rgba(7,11,24,.72)", color: "#fff", fontSize: 11, fontWeight: 650 }}>{activeIndex + 1}/{slides.length}</span>
        </>
      )}
      <style>{`@keyframes conecta-gallery-fade { from { opacity: .55; transform: scale(1.015); } to { opacity: 1; transform: scale(1); } }`}</style>
    </div>
  );
}

function ListingDescription({ description, language = "pt" }: { description: string; language?: SiteLanguage }) {
  const t = (portuguese: string) => SITE_TRANSLATIONS[language][portuguese] || portuguese;
  const [expanded, setExpanded] = useState(false);
  const isLong = description.trim().length > 150;
  return (
    <div style={{ margin: "0.15rem 0 0.35rem" }}>
      <p style={{ margin: 0, fontSize: "0.86rem", color: "#B5C3D8", lineHeight: 1.5, ...(isLong && !expanded ? { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 3, overflow: "hidden" } : {}) }}>
        {description}
      </p>
      {isLong && (
        <button type="button" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded} style={{ marginTop: 5, padding: 0, border: 0, background: "transparent", color: "#7DB4FF", fontSize: "0.82rem", fontWeight: 700, cursor: "pointer" }}>
          {expanded ? t("Ler menos") : t("Ler mais")}
        </button>
      )}
    </div>
  );
}

export default function App() {
  useEffect(() => { document.getElementById('homepage-seo-content')?.remove(); }, []);
  const [tab, setTab] = useState<"home" | "publish" | "account" | "admin" | "requests" | "professional" | "careers" | "employers" | "guide" | "stores" | "companies" | "presence">(() => new URLSearchParams(window.location.search).has("cv") ? "careers" : "home");
  const [language, setLanguage] = useState<SiteLanguage>(() => {
    try {
      const saved = window.localStorage.getItem("cv-conecta-language");
      return saved === "en" || saved === "fr" || saved === "es" ? saved : "pt";
    } catch { return "pt"; }
  });
  const t = (portuguese: string) => SITE_TRANSLATIONS[language][portuguese] || portuguese;
  useEffect(() => {
    try { window.localStorage.setItem("cv-conecta-language", language); } catch { /* storage may be unavailable */ }
    document.documentElement.lang = language;
  }, [language]);
  useEffect(() => {
    const seo = {
      pt: {
        title: "CaboVerde Conecta | O mercado digital de Cabo Verde",
        description: "Encontre e divulgue imóveis, viaturas, produtos, profissionais, empresas, serviços e oportunidades em Cabo Verde. Tudo num só lugar.",
        ogDescription: "Imóveis, viaturas, produtos, profissionais, empresas, serviços e oportunidades — tudo num só lugar.",
        locale: "pt_CV"
      },
      en: {
        title: "CaboVerde Conecta | Cabo Verde's digital marketplace",
        description: "Find and promote properties, vehicles, products, professionals, businesses, services and opportunities in Cabo Verde. All in one place.",
        ogDescription: "Properties, vehicles, products, professionals, businesses, services and opportunities — all in one place.",
        locale: "en_GB"
      },
      fr: {
        title: "CaboVerde Conecta | Le marché numérique du Cap-Vert",
        description: "Trouvez et publiez des annonces immobilières, des véhicules, des produits, des professionnels, des entreprises, des services et des opportunités au Cap-Vert. Tout au même endroit.",
        ogDescription: "Immobilier, véhicules, produits, professionnels, entreprises, services et opportunités — tout au même endroit.",
        locale: "fr_FR"
      },
      es: {
        title: "CaboVerde Conecta | El mercado digital de Cabo Verde",
        description: "Encuentra y publica inmuebles, vehículos, productos, profesionales, empresas, servicios y oportunidades en Cabo Verde. Todo en un solo lugar.",
        ogDescription: "Inmuebles, vehículos, productos, profesionales, empresas, servicios y oportunidades — todo en un solo lugar.",
        locale: "es_ES"
      }
    }[language];
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", seo.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", seo.ogDescription);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", seo.locale);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", seo.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", seo.description);
  }, [language]);
  const mobileNavRef = useRef<HTMLElement | null>(null);
  const [procurementFocus, setProcurementFocus] = useState<{ requestId: string; offerId?: string } | null>(null);
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [featuredPromotions, setFeaturedPromotions] = useState<Array<{ id: string; listing_id: string; owner_id: string; amount_cve: number; duration_days: number; status: string; bank?: "BCA" | "BCN" | null; payment_code?: string | null; payment_reference: string | null; admin_note: string | null; created_at: string; featured_until: string | null }>>([]);
  const [featuredPromotionBusy, setFeaturedPromotionBusy] = useState<string | null>(null);
  const [featuredActionFeedback, setFeaturedActionFeedback] = useState<{ listingId: string; message: string } | null>(null);
  const [verificationBusy, setVerificationBusy] = useState<string | null>(null);
  const [verificationFeedback, setVerificationFeedback] = useState<{ listingId: string; message: string } | null>(null);
  const [featuredBank, setFeaturedBank] = useState<"BCA" | "BCN">("BCA");
  const [featuredSchemaAvailable, setFeaturedSchemaAvailable] = useState(false);
  const [auditLogs, setAuditLogs] = useState<string[]>([]);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [canAdmin, setCanAdmin] = useState(false);
  const [accountEmail, setAccountEmail] = useState("");
  const [editingListingId, setEditingListingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<EditableListingFields | null>(null);
  const [editFeedback, setEditFeedback] = useState("");
  const [mediaFiles, setMediaFiles] = useState<File[]>([]);
  const [mediaByListing, setMediaByListing] = useState<Record<string, { id: string; url: string; type: "image" | "video"; sort: number }[]>>({});
  const [professionalPageSlugs, setProfessionalPageSlugs] = useState<Record<string, string>>({});
  const [presenceCompany, setPresenceCompany] = useState("");
  const [presenceContact, setPresenceContact] = useState("");
  const [presencePhone, setPresencePhone] = useState("");
  const [presenceIsland, setPresenceIsland] = useState("");
  const [presenceType, setPresenceType] = useState<"Página Premium" | "Site próprio" | "Página Premium + Site próprio">("Página Premium");
  const [presenceNeeds, setPresenceNeeds] = useState("");

  useEffect(() => {
    let active = true;
    let receivedAuthEvent = false;
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      // INITIAL_SESSION is only the first snapshot; do not let an early empty
      // snapshot suppress the persisted-session lookup below.
      if (event !== "INITIAL_SESSION") receivedAuthEvent = true;
      if (!active) return;
      setAuthUser(session?.user ?? null);
      setAuthLoading(false);
    });

    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active || receivedAuthEvent) return;
      if (error) console.error("Falha ao recuperar sessão:", error.message);
      setAuthUser(data.session?.user ?? null);
      setAuthLoading(false);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    setAccountEmail(authUser?.email ?? "");
    setOwnerEmail(authUser?.email ?? "");
    setCanAdmin(false);
    let active = true;
    async function loadSharedListings() {
      // Always load the public view so published ads remain visible to every visitor,
      // including authenticated users. The base table is loaded as an additional
      // source only for signed-in users, preserving their private/pending records.
      const publicQuery = supabase
        .from("public_listings")
        .select("*")
        .order("created_at", { ascending: false });
      const privateQuery = authUser
        ? supabase.from("listings").select("*").order("created_at", { ascending: false })
        : Promise.resolve({ data: [], error: null });
      const [publicResult, privateResult] = await Promise.all([publicQuery, privateQuery]);
      if (!active) return;
      if (publicResult.error) {
        console.error("Falha ao carregar anúncios públicos do servidor:", publicResult.error.message);
        return;
      }
      if (privateResult.error) {
        console.warn("Não foi possível carregar anúncios privados da conta; os anúncios públicos continuam disponíveis:", privateResult.error.message);
      }
      const mergedRows = new Map<string, Record<string, unknown>>();
      for (const row of publicResult.data ?? []) {
        mergedRows.set(String(row.id), row as Record<string, unknown>);
      }
      // Private/base-table rows take precedence for owner-only fields and moderation details.
      for (const row of privateResult.data ?? []) {
        mergedRows.set(String(row.id), row as Record<string, unknown>);
      }
      const loadedListings = Array.from(mergedRows.values())
        .map((row) => mapDatabaseListing(row))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      setListings(loadedListings);
      const routeMatch = window.location.pathname.match(/^\/anuncio\/([^/]+)\/?$/);
      if (routeMatch) {
        let routeId = "";
        try { routeId = decodeURIComponent(routeMatch[1]); } catch { routeId = routeMatch[1]; }
        const routeListing = loadedListings.find((item) => item.id === routeId && item.listingStatus === "published");
        if (routeListing) setSelectedListing(routeListing);
      }
      if (authUser) {
        const { error: featuredColumnError } = await supabase.from("listings").select("is_featured").limit(1);
        if (active) setFeaturedSchemaAvailable(!featuredColumnError);
      }
      if (loadedListings.length) {
        const { data: mediaRows } = await supabase.from("listing_media").select("id, listing_id, media_url, media_type, sort_order").in("listing_id", loadedListings.map((item) => item.id));
        if (active && mediaRows) {
          const grouped: typeof mediaByListing = {};
          for (const media of mediaRows) {
            const key = String(media.listing_id);
            (grouped[key] ||= []).push({ id: String(media.id), url: String(media.media_url), type: media.media_type as "image" | "video", sort: Number(media.sort_order) });
          }
          setMediaByListing(grouped);
        }
      }
    }
    async function loadAccountRole() {
      if (!authUser) return;
      const { data, error } = await supabase
        .from("profiles")
        .select("role, account_state")
        .eq("id", authUser.id)
        .maybeSingle();
      if (!active || error || !data) return;
      setCanAdmin(data.account_state === "active" && ["master", "moderator"].includes(data.role));
    }
    loadSharedListings();
    loadAccountRole();
    return () => { active = false; };
  }, [authUser]);

  useEffect(() => {
    let active = true;
    const refreshPublicListings = async () => {
      const { data, error } = await supabase
        .from("public_listings")
        .select("*")
        .order("created_at", { ascending: false });
      if (!active || error || !data) {
        if (error) console.warn("Falha ao atualizar oportunidades públicas em tempo real:", error.message);
        return;
      }
      const published = data
        .map((row) => mapDatabaseListing(row as Record<string, unknown>))
        .filter((item) => item.listingStatus === "published");
      setListings((current) => {
        const merged = new Map<string, Listing>();
        for (const item of published) merged.set(item.id, item);
        if (authUser) {
          for (const item of current) {
            if (item.listingStatus !== "published") merged.set(item.id, item);
          }
        }
        return Array.from(merged.values()).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      });
    };
    const channel = supabase
      .channel("cabo-verde-conecta-info-listings")
      .on("postgres_changes", { event: "*", schema: "public", table: "listings" }, () => {
        void refreshPublicListings();
      })
      .subscribe();
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void refreshPublicListings();
    };
    const fallbackTimer = window.setInterval(refreshWhenVisible, 120000);
    document.addEventListener("visibilitychange", refreshWhenVisible);
    window.addEventListener("focus", refreshWhenVisible);
    return () => {
      active = false;
      window.clearInterval(fallbackTimer);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
      window.removeEventListener("focus", refreshWhenVisible);
      void supabase.removeChannel(channel);
    };
  }, [authUser]);

  useEffect(() => {
    let active = true;
    async function loadProfessionalPageLinks() {
      const { data, error } = await supabase.from("professional_pages").select("owner_id, slug").eq("status", "active");
      if (!active || error || !data) return;
      setProfessionalPageSlugs(Object.fromEntries(data.map((page) => [String(page.owner_id), String(page.slug)])));
    }
    void loadProfessionalPageLinks();
    return () => { active = false; };
  }, []);

  const [marketplaceCategoryOptions, setMarketplaceCategoryOptions] = useState<{ category_name: string; subcategory_name: string | null }[]>([]);

  const accountListings = useMemo(
    () => authUser ? getPreviewListingsByEmail(listings, authUser.email ?? "") : [],
    [listings, authUser]
  );
  const accountListingCounts = useMemo(
    () => countListingsByStatus(accountListings),
    [accountListings]
  );

  useEffect(() => {
    let active = true;
    async function loadFeaturedPromotions() {
      if (!authUser) { setFeaturedPromotions([]); return; }
      const { data, error } = await supabase.from("listing_featured_promotions").select("id, listing_id, owner_id, amount_cve, duration_days, status, bank, payment_code, payment_reference, admin_note, created_at, featured_until").order("created_at", { ascending: false });
      if (!active) return;
      if (error) { console.error("Falha ao carregar pedidos de destaque:", error.message); return; }
      setFeaturedPromotions((data ?? []) as typeof featuredPromotions);
    }
    void loadFeaturedPromotions();
    return () => { active = false; };
  }, [authUser, canAdmin]);

  const availableCategories = useMemo(
    () => Array.from(new Set([
      ...Object.keys(CATEGORIES),
      ...marketplaceCategoryOptions.map((item) => item.category_name),
    ])).sort((a, b) => a.localeCompare(b, "pt")),
    [marketplaceCategoryOptions]
  );

  function getCategorySubcategories(categoryName: string): string[] {
    return Array.from(new Set([
      ...(CATEGORIES[categoryName] || []),
      ...marketplaceCategoryOptions
        .filter((item) => item.category_name === categoryName && item.subcategory_name)
        .map((item) => item.subcategory_name as string),
    ])).sort((a, b) => a.localeCompare(b, "pt"));
  }

  useEffect(() => {
    let active = true;
    async function loadMarketplaceCategories() {
      const { data, error } = await supabase
        .from("marketplace_categories")
        .select("category_name, subcategory_name")
        .eq("is_active", true);
      if (!active) return;
      if (error) {
        console.error("Não foi possível carregar as categorias aprovadas:", error.message);
        return;
      }
      setMarketplaceCategoryOptions((data ?? []) as { category_name: string; subcategory_name: string | null }[]);
    }
    loadMarketplaceCategories();
    return () => { active = false; };
  }, []);

  // Filtros públicos (apenas anúncios publicados)
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [island, setIsland] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [lightbox, setLightbox] = useState<{ src: string; title: string; images: { id: string; url: string }[]; index: number } | null>(null);
  const lightboxTouchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const openListingDetails = (listing: Listing) => {
    setSelectedListing(listing);
    const url = `/anuncio/${encodeURIComponent(listing.id)}`;
    if (window.location.pathname !== url) window.history.pushState({ listingId: listing.id }, "", url);
  };
  const closeListingDetails = () => {
    setSelectedListing(null);
    if (window.location.pathname.startsWith("/anuncio/")) window.history.pushState({}, "", "/");
  };
  useEffect(() => {
    const syncListingRoute = () => {
      const match = window.location.pathname.match(/^\/anuncio\/([^/]+)\/?$/);
      if (!match) { setSelectedListing(null); return; }
      let id = "";
      try { id = decodeURIComponent(match[1]); } catch { id = match[1]; }
      setSelectedListing((current) => current?.id === id ? current : listings.find((item) => item.id === id && item.listingStatus === "published") ?? null);
    };
    window.addEventListener("popstate", syncListingRoute);
    syncListingRoute();
    return () => window.removeEventListener("popstate", syncListingRoute);
  }, [listings]);
  useEffect(() => {
    if (selectedListing) {
      document.getElementById("server-rendered-listing")?.remove();
    }
  }, [selectedListing]);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("fraude");
  const [reportDetails, setReportDetails] = useState("");
  const [reportFeedback, setReportFeedback] = useState("");
  const [reportBusy, setReportBusy] = useState(false);
  const [clockNow, setClockNow] = useState(Date.now());
  useEffect(() => { const timer = window.setInterval(() => setClockNow(Date.now()), 60_000); return () => window.clearInterval(timer); }, []);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight" && lightbox.images.length > 1) {
        setLightbox((current) => current ? { ...current, index: (current.index + 1) % current.images.length, src: current.images[(current.index + 1) % current.images.length].url } : null);
      }
      if (event.key === "ArrowLeft" && lightbox.images.length > 1) {
        setLightbox((current) => current ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length, src: current.images[(current.index - 1 + current.images.length) % current.images.length].url } : null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox?.images.length, Boolean(lightbox)]);

  // Formulário de publicação
  const [title, setTitle] = useState("");
  const [pubCategory, setPubCategory] = useState("Imóveis");
  const [pubSubcategory, setPubSubcategory] = useState("Moradias");
  const [customCategory, setCustomCategory] = useState("");
  const [customSubcategory, setCustomSubcategory] = useState("");
  const [useCustomCategory, setUseCustomCategory] = useState(false);
  const [useCustomSubcategory, setUseCustomSubcategory] = useState(false);
  const [pubIsland, setPubIsland] = useState("Santiago");
  const [pubMunicipality, setPubMunicipality] = useState("Tarrafal");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [phone, setPhone] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("free_launch");
  const [publicationPlan, setPublicationPlan] = useState<"normal" | "premium">("normal");
  const [proofRef, setProofRef] = useState("");
  const [feedback, setFeedback] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [publicationPreviewOpen, setPublicationPreviewOpen] = useState(false);

  // Assistente flutuante
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatMessagesEndRef = useRef<HTMLDivElement | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: "Olá! 👋 Bem-vindo ao CaboVerde Conecta. Sou o assistente virtual e estou aqui para ajudar a divulgar os seus anúncios e serviços, esclarecer dúvidas sobre a campanha de lançamento e explicar como encontrar ou contactar anunciantes. Como posso ajudar hoje?",
    },
  ]);

  useEffect(() => {
    if (chatOpen) chatMessagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, chatLoading, chatOpen]);

  const totalFreeSlots = 50;
  // Ativar apenas depois de validar e publicar o fluxo de cobrança.
  const paidListingsEnabled = true;
  const [usedFreeSlots, setUsedFreeSlots] = useState(0);
  const [campaignStatusLoaded, setCampaignStatusLoaded] = useState(false);
  const freeSlotsRemaining = Math.max(0, totalFreeSlots - usedFreeSlots);
  const canClaimFreeSlot = campaignStatusLoaded && freeSlotsRemaining > 0;

  useEffect(() => {
    setPaymentMethod(canClaimFreeSlot ? "free_launch" : "bank_transfer");
  }, [canClaimFreeSlot]);

  useEffect(() => {
    let active = true;
    async function loadCampaignStatus() {
      const { data, error } = await supabase.rpc("get_launch_campaign_status");
      if (!active) return;
      if (error) {
        console.error("Falha ao consultar as vagas da campanha:", error.message);
        return;
      }
      setUsedFreeSlots(Number(data?.used ?? 0));
      setCampaignStatusLoaded(true);
    }
    loadCampaignStatus();
    return () => { active = false; };
  }, [listings]);

  const publicListings = useMemo(() => {
    const parsePrice = (value: string) => {
      const digits = value.replace(/[^0-9]/g, "");
      return digits ? Number(digits) : null;
    };
    const min = minPrice.trim() ? parsePrice(minPrice) : null;
    const max = maxPrice.trim() ? parsePrice(maxPrice) : null;
    const normalizeListingText = (value: string) =>
      value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLocaleLowerCase("pt-PT");
    const isOpportunityCategory = (value: string) => {
      const normalized = normalizeListingText(value);
      return normalized.includes("oportun") || normalized === "emprego";
    };
    const matchesPrimaryCategory = (ad: Listing, selected: string) => {
      const main = normalizeListingText(ad.category);
      const sub = normalizeListingText(ad.subcategory);
      if (selected === "Alojamentos") return ["alojamentos", "hospedagem"].includes(main) || (main === "empresas" && (sub.includes("hotel") || sub.includes("alojamento")));
      if (selected === "Restaurantes") return main === "restaurantes" || (main === "empresas" && (sub.includes("restaurante") || sub.includes("cafe") || sub.includes("bar"))) || (main === "servicos" && sub.includes("catering"));
      if (selected === "Transportes") return main === "transportes" || (main === "empresas" && sub.includes("transporte")) || (main === "servicos" && (sub.includes("transporte") || sub.includes("taxi") || sub.includes("entrega") || sub.includes("mudanca"))) || (main === "viaturas" && (sub.includes("taxi") || sub.includes("aluguer")));
      if (selected === "Construção") return main === "construcao" || (main === "empresas" && sub.includes("construcao")) || (main === "servicos" && (sub.includes("construcao") || sub.includes("canalizacao") || sub.includes("pintura"))) || (main === "profissionais" && (sub.includes("pedreiro") || sub.includes("eletricista") || sub.includes("canalizador") || sub.includes("carpinteiro") || sub.includes("serralheiro") || sub.includes("arquiteto") || sub.includes("engenheiro"))) || (main === "produtos" && sub.includes("material de construcao")) || (main.includes("maquinas") && sub.includes("construcao"));
      return main === normalizeListingText(selected);
    };
    const filtered = listings.filter((ad) => {
      if (normalizeListingText(ad.listingStatus) !== "published") return false;
      if (category === "Oportunidades" ? !isOpportunityCategory(ad.category) : category && !matchesPrimaryCategory(ad, category)) return false;
      if (subcategory && normalizeListingText(ad.subcategory) !== normalizeListingText(subcategory)) return false;
      if (island && ad.island !== island) return false;
      if (municipality && ad.municipality !== municipality) return false;
      if (query.trim()) {
        const match = getSearchMatch(query, [ad.title, ad.description, ad.category, ad.subcategory, ad.island, ad.municipality]);
        if (match === "none") return false;
      }
      const numericPrice = parsePrice(ad.price);
      if (min !== null && (numericPrice === null || numericPrice < min)) return false;
      if (max !== null && (numericPrice === null || numericPrice > max)) return false;
      return true;
    });
    filtered.sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      if (query.trim()) {
        const aMatch = getSearchMatch(query, [a.title, a.description, a.category, a.subcategory]);
        const bMatch = getSearchMatch(query, [b.title, b.description, b.category, b.subcategory]);
        if (aMatch !== bMatch) return aMatch === "exact" ? -1 : 1;
      }
      if (sortOrder === "low" || sortOrder === "high") {
        const pa = parsePrice(a.price), pb = parsePrice(b.price);
        if (pa === null && pb === null) return 0;
        if (pa === null) return 1;
        if (pb === null) return -1;
        return sortOrder === "low" ? pa - pb : pb - pa;
      }
      return String(b.createdAt).localeCompare(String(a.createdAt));
    });
    return filtered;
  }, [listings, category, subcategory, island, municipality, query, minPrice, maxPrice, sortOrder]);

  async function requestFeaturedPromotion(item: Listing) {
    if (!authUser || item.ownerAccountId !== authUser.id || item.listingStatus !== "published") {
      setEditFeedback("Entre na sua conta e escolha um anúncio seu que esteja publicado.");
      return;
    }
    const alreadyOpen = featuredPromotions.some((promotion) => promotion.listing_id === item.id && ["pending_payment", "active"].includes(promotion.status));
    if (alreadyOpen || item.isFeatured) { setEditFeedback("Este anúncio já tem um pedido pendente ou um destaque ativo."); return; }
    setFeaturedPromotionBusy(item.id);
    const { error } = await supabase.rpc("request_listing_featured_promotion", { p_listing_id: item.id, p_bank: featuredBank });
    setFeaturedPromotionBusy(null);
    if (error) { setEditFeedback("Não foi possível solicitar o destaque: " + error.message); return; }
    const { data, error: reloadError } = await supabase.from("listing_featured_promotions").select("id, listing_id, owner_id, amount_cve, duration_days, status, bank, payment_code, payment_reference, admin_note, created_at, featured_until").order("created_at", { ascending: false });
    if (!reloadError) setFeaturedPromotions((data ?? []) as typeof featuredPromotions);
    setEditFeedback("Pedido registado. Valor: 1.000 CVE para atualizar o anúncio para Premium durante 30 dias. O destaque só será ativado após confirmação manual do pagamento pela equipa.");
  }

  async function reviewFeaturedPromotion(promotionId: string, decision: "confirm" | "reject") {
    if (!authUser || !canAdmin) return;
    let paymentReference: string | null = null;
    if (decision === "confirm") {
      if (!window.confirm("Confirma que recebeu e verificou o pagamento deste pedido de " + (featuredPromotions.find((entry) => entry.id === promotionId)?.amount_cve ?? 0).toLocaleString("pt-PT") + " CVE?")) return;
      paymentReference = window.prompt("Referência do pagamento/comprovativo (opcional):")?.trim().slice(0, 200) || null;
    } else if (!window.confirm("Tem a certeza de que pretende rejeitar este pedido de destaque?")) return;
    const promotion = featuredPromotions.find((entry) => entry.id === promotionId);
    setFeaturedPromotionBusy(promotionId);
    const { error } = await supabase.rpc("review_listing_featured_promotion", { p_promotion_id: promotionId, p_decision: decision, p_payment_reference: paymentReference, p_admin_note: null, p_bank: featuredPromotions.find((entry) => entry.id === promotionId)?.bank ?? null });
    setFeaturedPromotionBusy(null);
    if (error) { setFeedback("Não foi possível rever o pedido: " + error.message); return; }
    const { data, error: reloadError } = await supabase.from("listing_featured_promotions").select("id, listing_id, owner_id, amount_cve, duration_days, status, bank, payment_code, payment_reference, admin_note, created_at, featured_until").order("created_at", { ascending: false });
    if (!reloadError) setFeaturedPromotions((data ?? []) as typeof featuredPromotions);
    if (decision === "confirm" && promotion) {
      const { data: listingData } = await supabase.from("listings").select("*").eq("id", promotion.listing_id).maybeSingle();
      if (listingData) setListings((previous) => previous.map((item) => item.id === promotion.listing_id ? mapDatabaseListing(listingData as Record<string, unknown>) : item));
    }
    setFeedback(decision === "confirm" ? "Pagamento confirmado. O destaque foi ativado por 30 dias." : "Pedido de destaque rejeitado.");
  }

  function addAudit(entry: string) {
    setAuditLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${entry}`, ...prev]);
  }

  async function sendChatMessage(customText?: string) {
    const content = (customText ?? chatInput).trim();
    if (!content || chatLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: content,
    };
    const history = [...messages.filter((message) => message.id !== "welcome"), userMsg]
      .slice(-8)
      .map((message) => ({
        role: message.sender === "user" ? "user" as const : "assistant" as const,
        content: message.text,
      }));

    setMessages((previous) => [...previous, userMsg]);
    setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: AbortSignal.timeout(30_000),
      });
      const result = await response.json().catch(() => ({})) as { reply?: string; error?: string };
      if (!response.ok || typeof result.reply !== "string" || !result.reply.trim()) {
        throw new Error(result.error || "Não foi possível obter uma resposta neste momento.");
      }
      setMessages((previous) => [...previous, {
        id: `a-${Date.now()}`,
        sender: "assistant",
        text: result.reply!.trim(),
      }]);
    } catch (error) {
      const message = error instanceof Error && error.name === "TimeoutError"
        ? "A resposta está a demorar mais do que o esperado. Verifique a ligação e tente novamente."
        : error instanceof Error && error.message
          ? error.message
          : "O assistente está temporariamente indisponível. Verifique a ligação e tente novamente.";
      setMessages((previous) => [...previous, {
        id: `a-${Date.now()}`,
        sender: "assistant",
        text: message,
      }]);
    } finally {
      setChatLoading(false);
    }
  }

  async function handlePublishSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;
    setFeedback("");
    setSubmissionSuccess(false);
    if (!authUser) {
      setFeedback("Para publicar um anúncio, entre na sua conta ou crie uma conta em Minha Conta.");
      setTab("account");
      return;
    }

    if (!title.trim() || title.trim().length > 100) {
      setFeedback("Indique o nome do anúncio (máximo de 100 caracteres).");
      return;
    }
    if (price.trim().length > 60) {
      setFeedback("O preço ou valor não pode ultrapassar 60 caracteres.");
      return;
    }
    if (!pubIsland || !LOCATIONS[pubIsland]?.includes(pubMunicipality)) {
      setFeedback("Selecione uma ilha e um concelho válidos.");
      return;
    }
    const cleanWhatsApp = whatsapp.replace(/\D/g, "");
    const cleanPhone = phone.replace(/\D/g, "");
    if (!cleanWhatsApp && !cleanPhone) {
      setFeedback("Indique pelo menos um contacto: WhatsApp ou telefone.");
      return;
    }
    if ((cleanWhatsApp && (cleanWhatsApp.length < 7 || cleanWhatsApp.length > 15)) ||
        (cleanPhone && (cleanPhone.length < 7 || cleanPhone.length > 15))) {
      setFeedback("Os contactos devem conter entre 7 e 15 dígitos, incluindo o indicativo do país quando aplicável.");
      return;
    }
    if (description.trim().length > 3000) {
      setFeedback("A descrição não pode ultrapassar 3.000 caracteres.");
      return;
    }
    if (imageUrl.trim()) {
      try {
        const parsedImageUrl = new URL(imageUrl.trim());
        if (parsedImageUrl.protocol !== "https:") throw new Error("HTTPS required");
      } catch {
        setFeedback("A fotografia deve utilizar um endereço HTTPS válido.");
        return;
      }
    }
    if (!mediaFiles.some((file) => file.type.startsWith("image/")) && !imageUrl.trim()) {
      setFeedback("Adicione pelo menos uma fotografia do anúncio.");
      return;
    }

    if (paymentMethod === "bank_transfer" && !paidListingsEnabled) {
      setFeedback("As 50 vagas gratuitas já foram preenchidas. Os pagamentos ainda não estão ativos; não faça transferências. Neste momento não é possível submeter novos anúncios pagos.");
      return;
    }
    if (paymentMethod === "free_launch" && !canClaimFreeSlot) {
      setFeedback("As 50 vagas gratuitas já foram preenchidas. Atualize a página para consultar a modalidade de pagamento.");
      return;
    }
    if (paymentMethod === "bank_transfer" && canClaimFreeSlot) {
      setFeedback("Ainda existem vagas gratuitas disponíveis. A publicação deve utilizar a campanha gratuita.");
      return;
    }

    setIsSubmitting(true);
    const submitArgs = {
      p_title: title.trim(),
      p_category: (useCustomCategory ? customCategory.trim() : pubCategory) || "Outros",
      p_subcategory: (useCustomCategory || useCustomSubcategory ? customSubcategory.trim() : pubSubcategory) || "Geral",
      p_island: pubIsland,
      p_municipality: pubMunicipality,
      p_price: price.trim() || "Preço sob consulta",
      p_description: description.trim(),
      p_whatsapp: cleanWhatsApp,
      p_phone: cleanPhone,
      p_image_url: imageUrl.trim(),
    };
    const { data, error } = paymentMethod === "free_launch"
      ? await supabase.rpc("submit_listing", submitArgs)
      : await supabase.rpc("submit_paid_listing", { ...submitArgs, p_is_featured: publicationPlan === "premium" });

    if (error) {
      const message = error.message.includes("CAMPAIGN_FULL_PAYMENT_NOT_AVAILABLE")
        ? "As 50 vagas gratuitas já foram preenchidas. Atualize a página para continuar com o pagamento."
        : error.message.includes("FREE_CAMPAIGN_STILL_AVAILABLE")
          ? "Ainda existem vagas gratuitas. A campanha deve ser aplicada automaticamente."
          : "Não foi possível enviar o anúncio ao servidor: " + error.message;
      setFeedback(message);
      setIsSubmitting(false);
      return;
    }

    const newAd = mapDatabaseListing(data as Record<string, unknown>);
    const uploadedMedia: { url: string; type: "image" | "video"; sort: number }[] = [];
    for (const [index, file] of mediaFiles.entries()) {
      const safeName = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]/g, "-").slice(-90);
      const objectPath = `${authUser.id}/${newAd.id}/${crypto.randomUUID()}-${safeName}`;
      const { error: uploadError } = await supabase.storage.from("listing-media").upload(objectPath, file, { cacheControl: "3600", upsert: false, contentType: file.type });
      if (uploadError) {
        setFeedback(`O anúncio foi criado como pendente, mas o carregamento de ficheiros falhou: ${uploadError.message}. Pode tentar adicionar os ficheiros novamente em Minha Conta.`);
        setListings((prev) => [newAd, ...prev]);
        setIsSubmitting(false);
        return;
      }
      const { data: publicData } = supabase.storage.from("listing-media").getPublicUrl(objectPath);
      uploadedMedia.push({ url: publicData.publicUrl, type: file.type.startsWith("video/") ? "video" : "image", sort: index });
    }
    if (uploadedMedia.length) {
      const rows = uploadedMedia.map((media) => ({ listing_id: newAd.id, owner_id: authUser.id, media_url: media.url, media_type: media.type, sort_order: media.sort }));
      const { error: mediaInsertError } = await supabase.from("listing_media").insert(rows);
      if (mediaInsertError) {
        setFeedback(`O anúncio foi criado, mas não foi possível associar a galeria: ${mediaInsertError.message}. Contacte o suporte antes de repetir a publicação.`);
        setListings((prev) => [newAd, ...prev]);
        setIsSubmitting(false);
        return;
      }
      setMediaByListing((prev) => ({ ...prev, [newAd.id]: uploadedMedia.map((media, index) => ({ id: `pending-${index}`, ...media })) }));
      const firstImage = uploadedMedia.find((media) => media.type === "image");
      if (firstImage) {
        await supabase.from("listings").update({ image_url: firstImage.url }).eq("id", newAd.id).eq("owner_id", authUser.id);
        newAd.image = firstImage.url;
      }
    }
    const { data: refreshedListing } = await supabase.from("listings").select("*").eq("id", newAd.id).maybeSingle();
    const finalAd = refreshedListing ? mapDatabaseListing(refreshedListing as Record<string, unknown>) : newAd;
    setListings((prev) => [finalAd, ...prev]);
    if (paymentMethod === "free_launch") {
      setUsedFreeSlots((current) => Math.max(current, newAd.slotNumber ?? current));
      addAudit(`Anúncio ${newAd.id} enviado ao servidor e recebeu a vaga gratuita #${newAd.slotNumber}.`);
    } else {
      addAudit(`Anúncio ${newAd.id} submetido com pagamento por transferência pendente de validação.`);
    }
    setTitle("");
    setPublicationPlan("normal");
    setPrice("");
    setDescription("");
    setProofRef("");
    setCustomCategory("");
    setCustomSubcategory("");
    setUseCustomCategory(false);
    setUseCustomSubcategory(false);
    setMediaFiles([]);
    setFeedback(finalAd.listingStatus === "published" ? "Anúncio publicado automaticamente! A equipa poderá analisá-lo e pedir melhorias, se necessário." : "Anúncio recebido. Será publicado assim que a fotografia estiver carregada e o pagamento confirmado.");
    setIsSubmitting(false);
    setSubmissionSuccess(true);
  }

  function beginListingEdit(item: Listing) {
    setEditingListingId(item.id);
    setEditDraft({
      title: item.title,
      category: item.category,
      subcategory: item.subcategory,
      island: item.island,
      municipality: item.municipality,
      price: item.price,
      description: item.description,
      whatsapp: item.whatsapp,
      phone: item.phone,
      image: item.image,
    });
    setEditFeedback("");
  }

  async function saveListingEdit(e: React.FormEvent, item: Listing) {
    e.preventDefault();
    if (!editDraft || !authUser) return;
    if (item.ownerAccountId !== authUser.id) {
      setEditFeedback("Não foi possível confirmar a propriedade deste anúncio.");
      return;
    }
    if (item.listingStatus === "rejected") {
      setEditFeedback("Anúncios rejeitados não podem ser editados.");
      return;
    }
    const result = validateListingEdit(editDraft);
    if (result.ok === false) {
      setEditFeedback(result.errors.join(" "));
      return;
    }
    const { error } = await supabase.from("listings").update({
      title: result.value.title,
      category: result.value.category,
      subcategory: result.value.subcategory,
      island: result.value.island,
      municipality: result.value.municipality,
      price: result.value.price,
      description: result.value.description,
      whatsapp: result.value.whatsapp,
      phone: result.value.phone,
      image_url: result.value.image,
    }).eq("id", item.id).eq("owner_id", authUser.id);
    if (error) {
      setEditFeedback("Não foi possível guardar as alterações: " + error.message);
      return;
    }
    setListings((prev) => prev.map((current) =>
      current.id === item.id ? applyListingEdit(current, result.value) : current
    ));
    addAudit(`Anúncio ${item.id} atualizado no servidor; estados de pagamento e publicação preservados.`);
    setEditingListingId(null);
    setEditDraft(null);
    setEditFeedback("Alterações guardadas no servidor.");
  }

  async function updatePaymentAndListing(
    id: string,
    nextPayment: PaymentStatus,
    nextListing: ListingStatus,
    moderationNote?: string
  ) {
    if (!authUser) {
      setFeedback("A sessão expirou. Entre novamente para administrar anúncios.");
      return;
    }
    if (!canAdmin) {
      setFeedback("A sua sessão não tem autorização administrativa. Atualize a página e entre novamente.");
      return;
    }
    setFeedback("A processar aprovação do anúncio…");
    const { data, error } = await supabase.from("listings").update({
      payment_status: nextPayment,
      listing_status: nextListing,
      ...(moderationNote ? { moderation_note: moderationNote } : {}),
    }).eq("id", id).select("id, payment_status, listing_status, moderation_note").maybeSingle();
    if (error) {
      setFeedback("Não foi possível aprovar/publicar: " + error.message);
      return;
    }
    if (!data) {
      setFeedback("Nenhum registo foi atualizado. Verifique as permissões de administrador e atualize a página.");
      return;
    }
    setListings((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, paymentStatus: data.payment_status as PaymentStatus, listingStatus: data.listing_status as ListingStatus, moderationNote: data.moderation_note ? String(data.moderation_note) : item.moderationNote }
          : item
      )
    );
    const action = `payment=${data.payment_status}; listing=${data.listing_status}`;
    const { error: auditError } = await supabase.from("audit_logs").insert({
      actor_id: authUser.id,
      listing_id: id,
      action: "listing_moderation",
      details: { payment_status: data.payment_status, listing_status: data.listing_status, moderation_note: moderationNote || null },
    });
    addAudit(`Ação administrativa confirmada no servidor em ${id}: ${action}.`);
    setFeedback(auditError
      ? "Anúncio aprovado e publicado. Aviso: não foi possível registar a auditoria: " + auditError.message
      : nextListing === "published"
        ? "Aprovação concluída: anúncio publicado com sucesso."
        : "Estado do anúncio atualizado com sucesso.");
  }

  function suspendListing(item: Listing) {
    const reason = window.prompt("Indique ao anunciante o que deve melhorar antes de voltar a publicar:");
    if (!reason?.trim()) return;
    void updatePaymentAndListing(item.id, item.paymentStatus, "suspended", reason.trim().slice(0, 1000));
  }

  async function republishListing(item: Listing) {
    if (!authUser || item.ownerAccountId !== authUser.id || item.listingStatus !== "suspended") return;
    const { error } = await supabase.from("listings").update({ listing_status: "published" }).eq("id", item.id).eq("owner_id", authUser.id);
    if (error) { setEditFeedback("Não foi possível voltar a publicar. Confirme fotografia, localização e contacto: " + error.message); return; }
    setListings((previous) => previous.map((current) => current.id === item.id ? { ...current, listingStatus: "published" } : current));
    setEditFeedback("O anúncio voltou a estar publicado.");
  }

  async function toggleListingFeatured(item: Listing) {
    if (!authUser) {
      setFeaturedActionFeedback({ listingId: item.id, message: "A sua sessão expirou. Entre novamente para destacar anúncios." });
      return;
    }
    if (!canAdmin) {
      setFeaturedActionFeedback({ listingId: item.id, message: "A sua conta não está a ser reconhecida como administradora. Atualize a página e entre novamente." });
      return;
    }
    if (!featuredSchemaAvailable) {
      setFeaturedActionFeedback({ listingId: item.id, message: "As colunas de destaque não foram reconhecidas. Atualize a página; se o problema continuar, contacte o suporte." });
      return;
    }
    if (item.listingStatus !== "published") {
      setFeaturedActionFeedback({ listingId: item.id, message: "Só é possível destacar anúncios publicados." });
      return;
    }

    const nextFeatured = !item.isFeatured;
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    setFeaturedPromotionBusy(item.id);
    setFeaturedActionFeedback({ listingId: item.id, message: nextFeatured ? "Pedido recebido: a ativar o destaque premium…" : "Pedido recebido: a remover o destaque premium…" });
    try {
      const { data, error } = await supabase
        .from("listings")
        .update({ is_featured: nextFeatured, featured_until: nextFeatured ? expiresAt : null, ...(nextFeatured ? { expires_at: expiresAt } : {}) })
        .eq("id", item.id)
        .select("id, is_featured")
        .maybeSingle();

      if (error || !data) {
        setFeaturedActionFeedback({ listingId: item.id, message: "Não foi possível atualizar o destaque: " + (error?.message || "nenhum registo foi atualizado. Verifique as permissões e a sessão.") });
        return;
      }

      setListings((previous) => previous.map((current) =>
        current.id === item.id ? { ...current, isFeatured: data.is_featured === true } : current
      ));
      const action = nextFeatured ? "recebeu destaque premium" : "perdeu o destaque premium";
      addAudit(`Anúncio ${item.id} ${action} por ${authUser.email || "administrador"}.`);
      setFeaturedActionFeedback({ listingId: item.id, message: nextFeatured ? "Destaque premium ativado durante 30 dias." : "Destaque premium removido." });
    } catch (error) {
      setFeaturedActionFeedback({ listingId: item.id, message: "Ocorreu um erro inesperado ao atualizar o destaque: " + (error instanceof Error ? error.message : String(error)) });
    } finally {
      setFeaturedPromotionBusy(null);
    }
  }

  async function toggleListingVerification(item: Listing) {
    if (!authUser || !canAdmin || item.listingStatus !== "published") return;
    const nextVerified = !item.isVerified;
    setVerificationBusy(item.id);
    setVerificationFeedback({ listingId: item.id, message: nextVerified ? "A registar verificação…" : "A retirar selo…" });
    try {
      const { data, error } = await supabase.rpc("set_listing_verified", {
        p_listing_id: item.id,
        p_verified: nextVerified,
      });
      if (error) throw error;
      setListings((previous) => previous.map((current) =>
        current.id === item.id ? { ...current, isVerified: data === true } : current
      ));
      addAudit(`Selo de verificação ${nextVerified ? "atribuído" : "retirado"} ao anúncio ${item.id} por ${authUser.email || "administrador"}.`);
      setVerificationFeedback({ listingId: item.id, message: nextVerified ? "Selo Anúncio Verificado atribuído." : "Selo de verificação retirado." });
    } catch (error) {
      setVerificationFeedback({ listingId: item.id, message: "Não foi possível atualizar o selo: " + (error instanceof Error ? error.message : String(error)) });
    } finally {
      setVerificationBusy(null);
    }
  }

  async function deleteListingAsAdmin(item: Listing) {
    if (!authUser || !canAdmin) return;
    const confirmed = window.confirm(
      `Tem a certeza de que pretende eliminar definitivamente o anúncio “${item.title}”? O anúncio e as respetivas fotografias/vídeos serão removidos. Esta ação não pode ser desfeita.`
    );
    if (!confirmed) return;

    const { data: mediaRows, error: mediaReadError } = await supabase
      .from("listing_media")
      .select("media_url")
      .eq("listing_id", item.id);
    if (mediaReadError) {
      setFeedback("Não foi possível preparar a eliminação dos ficheiros do anúncio: " + mediaReadError.message);
      return;
    }

    const objectPaths = (mediaRows ?? []).flatMap((row) => {
      const marker = "/listing-media/";
      const url = String(row.media_url ?? "");
      const index = url.indexOf(marker);
      if (index < 0) return [];
      const path = url.slice(index + marker.length).split("?")[0];
      try { return [decodeURIComponent(path)]; } catch { return [path]; }
    });
    if (objectPaths.length) {
      const { error: storageError } = await supabase.storage.from("listing-media").remove(objectPaths);
      if (storageError) {
        setFeedback("Não foi possível remover as fotografias/vídeos. O anúncio foi mantido: " + storageError.message);
        return;
      }
    }

    const { error } = await supabase.from("listings").delete().eq("id", item.id);
    if (error) {
      setFeedback("Não foi possível eliminar o anúncio: " + error.message);
      return;
    }

    setListings((previous) => previous.filter((listing) => listing.id !== item.id));
    setMediaByListing((previous) => {
      const next = { ...previous };
      delete next[item.id];
      return next;
    });
    const { error: auditError } = await supabase.from("audit_logs").insert({
      actor_id: authUser.id,
      listing_id: item.id,
      action: "listing_deleted",
      details: { title: item.title, owner_email: item.ownerEmail },
    });
    addAudit(`Anúncio ${item.id} eliminado pelo administrador, incluindo os respetivos ficheiros multimédia.`);
    if (auditError) console.error("Não foi possível gravar a auditoria da eliminação:", auditError.message);
  }

  if (window.location.pathname === "/encomendas-rotas") return <React.Suspense fallback={<div style={{padding:40}}>{t("A carregar…")}</div>}>{authLoading ? <div role="status" style={{padding:40,color:"#B5C3D8"}}>{t("A verificar a sua sessão…")}</div> : <ConectaEncomendasRotas language={language} user={authUser} isAdmin={canAdmin} onAuthClick={() => { window.history.pushState({}, "", "/"); setTab("account"); }} />}</React.Suspense>;

  const previewCategory = useCustomCategory ? customCategory.trim() : pubCategory;
  const previewSubcategory = useCustomCategory || useCustomSubcategory ? customSubcategory.trim() : pubSubcategory;
  const previewTitle = title.trim() || "O título do seu anúncio aparecerá aqui";
  const previewDescription = description.trim() || "A descrição que escrever será apresentada nesta área.";
  const previewContacts = [whatsapp.trim() && "WhatsApp", phone.trim() && "Telefone"].filter(Boolean).join(" · ") || "Adicione um contacto";

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#070B18",
        color: "#F8FAFC",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <header
        style={{
          backgroundColor: "#10182A",
          borderBottom: "1px solid rgba(181,195,216,0.16)",
          padding: "0.95rem 1.25rem",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.85rem",
            flexWrap: "wrap",
          }}
        >
          <div className="site-brand" style={{ display: "flex", alignItems: "center", gap: "0.85rem", minWidth: 0 }}>
            <img
              src="/logo-principal.svg"
              alt={t("Símbolo CaboVerde Conecta")}
              width="88"
              height="88"
              style={{ width: "clamp(64px, 12vw, 88px)", height: "clamp(64px, 12vw, 88px)", objectFit: "contain", flex: "0 0 auto" }}
            />
            <div style={{ display: "grid", gap: ".28rem", minWidth: 0 }}>
              <strong className="site-brand-title">
                <span>CABO</span><span style={{ color: "#38D6A0" }}>VERDE</span> <span style={{ color: "#FFD43B" }}>CONECTA</span>
              </strong>
              <div className="site-brand-campaign" style={{ fontSize: "0.82rem", color: "#38D6A0", fontWeight: 600 }}>
                {t("Campanha de lançamento: até 50 anúncios gratuitos · 3 meses · Após campanha: 1.500 CVE")}
              </div>
            </div>
          </div>

          <div className="mobile-nav-shell">
            <button type="button" className="mobile-nav-arrow" aria-label={t("Ver opções anteriores")} onClick={() => mobileNavRef.current?.scrollBy({ left: -190, behavior: "smooth" })}>‹</button>
            <nav ref={mobileNavRef} className="mobile-nav-marquee" aria-label={t("Navegação principal")}>
            <div className="mobile-nav-marquee-track">
              {[
                { key: "account", label: t("Minha Conta") },
                ...(authUser ? [{ key: "myListings", label: t("Os Meus Anúncios") }] : []),
                { key: "home", label: t("Início") },
                { key: "stores", label: t("Loja Conecta") },
                { key: "companies", label: t("Empresas") },
                { key: "presence", label: t("Página Premium / Site") },
                { key: "guide", label: t("INFO · Turismo & Guia") },
                { key: "publish", label: t("Publicar Anúncio") },
                { key: "requests", label: t("Procuro & Ofereço") },
                { key: "careers", label: t("Talentos & Carreiras") },
                { key: "employers", label: t("Empresas & Recrutadores") },
                { key: "travel", label: t("Encomendas & Rotas") },
                ...(canAdmin ? [{ key: "admin", label: t("Administração") }] : []),
              ].map((item) => {
                const active = tab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    className="main-nav-button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      if (item.key === "travel") {
                        window.location.href = "/encomendas-rotas";
                      } else if (item.key === "myListings") {
                        setTab("account");
                        window.setTimeout(() => document.getElementById("my-listings")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
                      } else {
                        setTab(item.key as typeof tab);
                      }
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            </nav>
            <button type="button" className="mobile-nav-arrow" aria-label={t("Ver mais opções")} onClick={() => mobileNavRef.current?.scrollBy({ left: 190, behavior: "smooth" })}>›</button>
          </div>
          <style>{`
            .mobile-nav-marquee-track { display: contents; }
            @media (max-width: 700px) {
              header nav.mobile-nav-marquee {
                display: block !important;
                width: 100%;
                overflow: hidden;
                white-space: nowrap;
                padding: .18rem 0 .35rem;
                -webkit-mask-image: linear-gradient(90deg, transparent, #000 2%, #000 98%, transparent);
                mask-image: linear-gradient(90deg, transparent, #000 2%, #000 98%, transparent);
              }
              .mobile-nav-marquee-track {
                display: flex !important;
                flex-wrap: nowrap !important;
                width: max-content !important;
                align-items: center;
                gap: .45rem;
                animation: conecta-nav-single-pass 10s linear infinite alternate;
                will-change: transform;
              }
              .mobile-nav-marquee-track > button {
                flex: 0 0 auto !important;
                width: auto !important;
                white-space: nowrap !important;
              }
              header nav.mobile-nav-marquee:hover .mobile-nav-marquee-track {
                animation-play-state: paused;
              }
              @keyframes conecta-nav-single-pass {
                from { transform: translateX(0); }
                to { transform: translateX(calc(-100% + 100vw)); }
              }
            }
            .site-brand-title > span:nth-child(2) { color: #38D6A0 !important; }
          `}</style>
          <div className="header-utility-group" style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: ".5rem", flex: "0 0 auto", minWidth: 0, position: "relative", zIndex: 50 }}>
            <label style={{ display: "inline-flex", alignItems: "center", gap: ".25rem", color: "#B9C7D9", fontSize: ".72rem", fontWeight: 750, whiteSpace: "nowrap" }}>
              <span aria-hidden="true">🌐</span>
              <select aria-label="Idioma / Language / Langue / Idioma" value={language} onChange={(event) => setLanguage(event.target.value as SiteLanguage)} style={{ minHeight: 34, width: 66, padding: ".3rem .35rem", border: "1px solid rgba(181,195,216,.25)", borderRadius: 8, background: "#17243A", color: "#F8FAFC", fontSize: ".76rem", fontWeight: 800 }}>
                <option value="pt">PT</option><option value="en">EN</option><option value="fr">FR</option><option value="es">ES</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              aria-label={t("Partilhar CaboVerde Conecta")}
              title={t("Partilhar CaboVerde Conecta")}
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: ".3rem", flex: "0 0 auto", minHeight: 34, padding: ".34rem .52rem", border: "1px solid rgba(181,195,216,.22)", borderRadius: 9, background: "rgba(255,255,255,.035)", color: "#B9C7D9", fontSize: ".74rem", fontWeight: 650, cursor: "pointer", whiteSpace: "nowrap" }}
            >
              <span aria-hidden="true" style={{ fontSize: ".9rem", lineHeight: 1 }}>↗</span>
              <span>{t("Partilhar")}</span>
            </button>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: ".35rem", flex: "0 0 auto", minWidth: "max-content", flexWrap: "nowrap" }}>
            <div
              role="status"
              aria-live="polite"
              title={authUser ? t("A sua conta está autenticada") : t("Ainda não iniciou sessão")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.22rem",
                padding: "0.24rem 0.38rem",
                width: "auto",
                minWidth: 0,
                maxWidth: "none",
                flex: "0 0 auto",
                borderRadius: 999,
                border: authUser ? "1px solid rgba(56,214,160,.42)" : "1px solid rgba(181,195,216,.2)",
                background: authUser ? "rgba(16,185,129,.12)" : "rgba(21,31,51,.72)",
                color: authUser ? "#6EE7B7" : "#B5C3D8",
                fontSize: "0.58rem",
                fontWeight: 700,
                whiteSpace: "nowrap",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 7,
                  height: 7,
                  flex: "0 0 7px",
                  borderRadius: "50%",
                  background: authLoading ? "#94A3B8" : authUser ? "#34D399" : "#94A3B8",
                  boxShadow: authUser && !authLoading ? "0 0 0 3px rgba(52,211,153,.14)" : "none",
                }}
              />
              {authLoading ? t("A verificar sessão...") : authUser ? (
                <span style={{ display: "inline-block", flex: "0 0 38px", width: 38, whiteSpace: "normal", wordBreak: "normal", overflowWrap: "normal", lineHeight: 1.08, textAlign: "center", fontSize: "1em", letterSpacing: "-0.025em" }}>
                  {t("Sessão iniciada")}
                </span>
              ) : (
                <span style={{ display: "inline-block", flex: "0 0 54px", width: 54, whiteSpace: "normal", wordBreak: "normal", overflowWrap: "normal", lineHeight: 1.08, textAlign: "center", fontSize: "1em", letterSpacing: "-0.025em" }}>
                  {t("Não")}<br />{t("autenticado")}
                </span>
              )}
            </div>
            <React.Suspense fallback={<span role="status" style={{ color: "#AFC0D6", fontSize: ".78rem" }}>{t("A carregar notificações…")}</span>}><NotificationCenter language={language} userId={authUser?.id ?? null} onNavigate={(nextTab) => setTab(nextTab)} /></React.Suspense>
            </div>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "1.85rem 1.25rem 5rem" }}>
        {tab === "home" && (
          <>
            <section
              aria-label={t("Apresentação CaboVerde Conecta")}
              style={{
                textAlign: "center",
                maxWidth: 1040,
                margin: "0 auto 1.8rem",
                padding: "1.1rem 0.5rem 0.25rem",
              }}
            >
              <div className="mobile-marketplace-tagline" style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem", marginBottom: "0.9rem", color: "#38D6A0", fontSize: "0.76rem", fontWeight: 800, letterSpacing: "0.19em", textTransform: "uppercase" }}>
                <span style={{ width: 28, height: 2, background: "#38D6A0", borderRadius: 99 }} />
                {t("O mercado digital de Cabo Verde")}
                <span style={{ width: 28, height: 2, background: "#38D6A0", borderRadius: 99 }} />
              </div>
              <h1 className="site-brand-title" style={{ margin: "0", color: "#F8FAFC", fontSize: "clamp(2.7rem, 8vw, 5.65rem)", lineHeight: 0.98, letterSpacing: "-0.065em", fontWeight: 900, textTransform: "uppercase" }}>
                <span style={{ display: "inline-block" }}>CABO</span><span style={{ display: "inline-block", color: "#38D6A0" }}>VERDE</span>{" "}
                <span style={{ display: "inline-block", color: "#FFD43B" }}>CONECTA</span>
              </h1>
              <div style={{ width: 76, height: 4, margin: "1.05rem auto 0.95rem", borderRadius: 99, background: "#38D6A0" }} />
              <h2 style={{ margin: "0 auto 0.65rem", maxWidth: 850, color: "#F8FAFC", fontSize: "clamp(1.05rem, 2.5vw, 1.65rem)", lineHeight: 1.25, letterSpacing: "0.035em", fontWeight: 800, textTransform: "uppercase" }}>
                {t("A plataforma de anúncios de Cabo Verde")}
              </h2>
              <p style={{ margin: "0 auto", maxWidth: 760, color: "#B5C3D8", fontSize: "clamp(0.9rem, 1.6vw, 1.02rem)", lineHeight: 1.65 }}>
                {t("Imóveis, viaturas, produtos, serviços e oportunidades — tudo num só lugar.")}
              </p>
            </section>

            <NationalSectorHub onExplore={(selectedCategory) => {
              setCategory(selectedCategory);
              setSubcategory("");
              setQuery("");
              document.getElementById("public-listings-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }} />

            <React.Suspense fallback={<div style={{ minHeight: 260 }} />}>
              <HomeSearchSpotlight
                query={query}
                setQuery={setQuery}
                category={category}
                setCategory={setCategory}
                island={island}
                setIsland={setIsland}
                categories={availableCategories}
                islands={Object.keys(LOCATIONS)}
                language={language}
              />
            </React.Suspense>

            <React.Suspense fallback={<div style={{ minHeight: 180 }} />}>
              <IslandShowcase
                language={language}
                locations={LOCATIONS}
                listings={listings}
                activeIsland={island}
                activeMunicipality={municipality}
                onSelectIsland={(nextIsland) => {
                  setIsland(nextIsland);
                  setMunicipality("");
                }}
                onSelectMunicipality={(nextMunicipality) => {
                  setMunicipality(nextMunicipality);
                  document.getElementById("public-listings-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              />
            </React.Suspense>

            <React.Suspense fallback={<div style={{ minHeight: 180 }} />}>
              <OpportunityShowcase
                listings={listings}
                language={language}
                onSelectProcurement={(requestId) => {
                  setProcurementFocus({ requestId });
                  setTab("requests");
                }}
                onSelectOpportunity={(nextSubcategory) => {
                  setCategory("Oportunidades");
                  setSubcategory(nextSubcategory);
                  setQuery("");
                  setIsland("");
                  setMunicipality("");
                  setMinPrice("");
                  setMaxPrice("");
                  document.getElementById("public-listings-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              />
            </React.Suspense>

            <section
              aria-label={t("Progresso da campanha de lançamento")}
              style={{
                margin: "0 auto 1.5rem",
                padding: "clamp(1.05rem, 3vw, 1.55rem)",
                borderRadius: 18,
                border: "1px solid rgba(96,165,250,0.28)",
                background: "linear-gradient(125deg, #10182A 0%, #14233D 58%, #102A35 100%)",
                boxShadow: "0 18px 42px rgba(0,0,0,0.22)",
                overflow: "hidden",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.7rem", flexWrap: "wrap", marginBottom: "1.15rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "#38D6A0", fontSize: "0.75rem", fontWeight: 850, letterSpacing: "0.13em", textTransform: "uppercase" }}>
                  <span style={{ width: 8, height: 8, borderRadius: 99, background: "#38D6A0", boxShadow: "0 0 12px rgba(56,214,160,.65)" }} />
                  {t("Campanha de lançamento")}
                </div>
                <span style={{ padding: "0.38rem 0.72rem", borderRadius: 999, border: "1px solid rgba(56,214,160,.3)", background: "rgba(56,214,160,.09)", color: "#8EF0C8", fontSize: "0.76rem", fontWeight: 750 }}>
                  {t("50 anúncios gratuitos · 3 meses")}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.25rem", flexWrap: "wrap" }}>
                <div style={{ flex: "1 1 220px", minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "0.65rem", flexWrap: "wrap" }}>
                    <strong style={{ color: "#F8FAFC", fontSize: "clamp(3rem, 8vw, 4.5rem)", lineHeight: 0.95, letterSpacing: "-0.07em", fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>
                      {campaignStatusLoaded ? freeSlotsRemaining : "…"}
                    </strong>
                    <span style={{ color: "#8EF0C8", fontSize: "clamp(1rem, 2.4vw, 1.25rem)", fontWeight: 800 }}>{t("vagas gratuitas restantes")}</span>
                  </div>
                  <p style={{ margin: "0.55rem 0 0", color: "#B5C3D8", fontSize: "0.86rem", lineHeight: 1.55 }}>
                    {t("Garanta uma das 50 vagas de lançamento e publique o seu anúncio gratuitamente durante 3 meses.")}
                  </p>
                </div>

                <div style={{ flex: "1 1 270px", minWidth: 0, maxWidth: 440, width: "100%", padding: "1rem", borderRadius: 14, border: "1px solid rgba(181,195,216,0.14)", background: "rgba(7,11,24,.34)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.6rem", marginBottom: "0.7rem" }}>
                    <span style={{ color: "#DCE7F5", fontSize: "0.84rem", fontWeight: 700 }}>{t("Vagas já utilizadas")}</span>
                    <strong style={{ color: "#F8FAFC", fontSize: "1.05rem", fontWeight: 850, fontVariantNumeric: "tabular-nums" }}>{campaignStatusLoaded ? usedFreeSlots : "…"} <span style={{ color: "#8FA2BD", fontSize: "0.82rem", fontWeight: 600 }}>/ {totalFreeSlots}</span></strong>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={t("Progresso das vagas gratuitas utilizadas")}
                    aria-valuemin={0}
                    aria-valuemax={totalFreeSlots}
                    aria-valuenow={Math.min(totalFreeSlots, usedFreeSlots)}
                    style={{ height: 11, borderRadius: 99, overflow: "hidden", background: "rgba(181,195,216,.15)", boxShadow: "inset 0 1px 3px rgba(0,0,0,.25)" }}
                  >
                    <div style={{ width: Math.min(100, (campaignStatusLoaded ? usedFreeSlots : 0) / totalFreeSlots * 100) + "%", height: "100%", borderRadius: 99, background: "linear-gradient(90deg, #38D6A0 0%, #60A5FA 100%)", transition: "width .55s ease" }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", marginTop: "0.55rem", color: "#8FA2BD", fontSize: "0.72rem" }}>
                    <span>{t("0 vagas")}</span>
                    <span>{campaignStatusLoaded ? Math.round(Math.min(100, (usedFreeSlots / totalFreeSlots) * 100)) + t("% preenchido") : "A verificar…"}</span>
                    <span>{t("50 vagas")}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.65rem", flexWrap: "wrap", borderTop: "1px solid rgba(181,195,216,0.13)", marginTop: "1.05rem", paddingTop: "0.85rem" }}>
                <span style={{ color: "#B5C3D8", fontSize: "0.78rem" }}>
                  <strong style={{ color: "#F8FAFC" }}>{listings.filter((item) => item.listingStatus === "published").length}</strong> {t("anúncio(s) publicado(s) neste momento")}
                </span>
                <span style={{ color: "#9FB0C8", fontSize: "0.78rem" }}>{t("Após os 3 meses gratuitos:")} <strong style={{ color: "#F8FAFC" }}>1.500 CVE</strong> por anúncio</span>
              </div>
            </section>

            <section aria-label="Presença digital para empresas" style={{ margin: "0 auto 1.5rem", padding: "clamp(1.15rem, 3vw, 1.8rem)", borderRadius: 18, border: "1px solid rgba(56,214,160,.32)", background: "linear-gradient(120deg,#10182A 0%,#14233D 60%,#102A35 100%)", boxShadow: "0 16px 38px rgba(0,0,0,.2)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "1.2rem", alignItems: "center" }}>
              <div>
                <span style={{ color: "#8EF0C8", fontSize: ".74rem", fontWeight: 850, letterSpacing: ".13em", textTransform: "uppercase" }}>PARA EMPRESAS E PROFISSIONAIS</span>
                <h2 style={{ margin: ".45rem 0", color: "#F8FAFC", fontSize: "clamp(1.35rem,3vw,2rem)", lineHeight: 1.15, letterSpacing: "-.035em" }}>O seu negócio merece uma presença profissional na internet.</h2>
                <p style={{ margin: 0, maxWidth: 720, color: "#D1DDEC", fontSize: ".92rem", lineHeight: 1.6 }}>Tenha uma Página Premium no CaboVerde Conecta por 2.000 CVE/mês ou peça um orçamento para criar um site próprio à medida da sua empresa.</p>
              </div>
              <div style={{ display: "grid", gap: ".6rem" }}>
                <button type="button" onClick={() => setTab("presence")} style={{ ...primaryBtnStyle, minHeight: 48, background: "#38D6A0", color: "#071525" }}>Conhecer as opções →</button>
                <span style={{ color: "#AFC0D6", fontSize: ".75rem", textAlign: "center" }}>Página profissional ou site personalizado</span>
              </div>
            </section>

            <React.Suspense fallback={<div style={{ minHeight: 80 }} />}><ProcuroHomeHighlights language={language} onOpen={(requestId) => { setProcurementFocus(requestId ? { requestId } : null); setTab("requests"); }} /></React.Suspense>

            <div
              className="listing-search-filters"
              style={{
                backgroundColor: "#10182A",
                border: "1px solid rgba(181,195,216,0.16)",
                borderRadius: 14,
                padding: "1rem",
                marginBottom: "1.5rem",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                gap: "0.65rem",
              }}
            >
              <select
                className="filter-wide"
                aria-label={t("Categoria")}
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setSubcategory("");
                }}
                style={inputStyle}
              >
                <option value="">{t("Todas as categorias")}</option>
                {Array.from(new Set([...availableCategories, ...listings.map((item) => item.category).filter(Boolean)])).map((c) => (
                  <option key={c} value={c}>
                    {t(c)}
                  </option>
                ))}
              </select>
              <select
                className="filter-wide"
                aria-label={t("Subcategoria")}
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                disabled={!category}
                style={inputStyle}
              >
                <option value="">{t("Todas as subcategorias")}</option>
                {(category ? Array.from(new Set([...getCategorySubcategories(category), ...listings.filter((item) => item.category === category).map((item) => item.subcategory).filter(Boolean)])) : []).map((sub) => (
                  <option key={sub} value={sub}>
                    {t(sub)}
                  </option>
                ))}
              </select>
              <select
                className="filter-half"
                aria-label={t("Ilha")}
                value={island}
                onChange={(e) => {
                  setIsland(e.target.value);
                  setMunicipality("");
                }}
                style={inputStyle}
              >
                <option value="">{t("Todas as ilhas")}</option>
                {Object.keys(LOCATIONS).map((isl) => (
                  <option key={isl} value={isl}>
                    {isl}
                  </option>
                ))}
              </select>
              <select
                className="filter-half"
                aria-label={t("Concelho")}
                value={municipality}
                onChange={(e) => setMunicipality(e.target.value)}
                disabled={!island}
                style={inputStyle}
              >
                <option value="">{t("Todos os concelhos")}</option>
                {(island ? LOCATIONS[island] || [] : []).map((mun) => (
                  <option key={mun} value={mun}>
                    {mun}
                  </option>
                ))}
              </select>
              <input className="filter-half" type="number" min="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder={t("Preço mínimo")} aria-label={t("Preço mínimo")} style={{ ...inputStyle, minWidth: 120 }} />
              <input className="filter-half" type="number" min="0" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder={t("Preço máximo")} aria-label={t("Preço máximo")} style={{ ...inputStyle, minWidth: 120 }} />
              <select className="filter-half" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} aria-label={t("Ordenar anúncios")} style={inputStyle}>
                <option value="newest">{t("Mais recentes")}</option>
                <option value="low">{t("Preço mais baixo")}</option>
                <option value="high">{t("Preço mais alto")}</option>
              </select>
              <button
                className="filter-half filter-clear"
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("");
                  setSubcategory("");
                  setIsland("");
                  setMunicipality("");
                  setMinPrice("");
                  setMaxPrice("");
                  setSortOrder("newest");
                }}
                style={secondaryBtnStyle}
              >
                Limpar filtros
              </button>
            </div>

            {(query.trim() || category || subcategory || island || municipality || minPrice || maxPrice) && (
              <div
                role="group"
                aria-label={t("Filtros aplicados")}
                style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", margin: "-0.75rem 0 1rem", padding: "0.15rem 0" }}
              >
                <span style={{ color: "#B5C3D8", fontSize: "0.78rem", fontWeight: 700, marginRight: "0.15rem" }}>{t("Filtros aplicados:")}</span>
                {[
                  ...(query.trim() ? [{ key: "query", label: t("Pesquisa:") + " " + query, clear: () => setQuery("") }] : []),
                  ...(category ? [{ key: "category", label: t(category), clear: () => { setCategory(""); setSubcategory(""); } }] : []),
                  ...(subcategory ? [{ key: "subcategory", label: t(subcategory), clear: () => setSubcategory("") }] : []),
                  ...(island ? [{ key: "island", label: island, clear: () => { setIsland(""); setMunicipality(""); } }] : []),
                  ...(municipality ? [{ key: "municipality", label: municipality, clear: () => setMunicipality("") }] : []),
                  ...(minPrice ? [{ key: "minPrice", label: t("Mínimo:") + " " + minPrice + " CVE", clear: () => setMinPrice("") }] : []),
                  ...(maxPrice ? [{ key: "maxPrice", label: t("Máximo:") + " " + maxPrice + " CVE", clear: () => setMaxPrice("") }] : []),
                ].map((filter) => (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={filter.clear}
                    aria-label={t("Remover filtro:") + " " + filter.label}
                    title={t("Remover filtro")}
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", border: "1px solid rgba(96,165,250,.38)", borderRadius: 999, padding: "0.38rem 0.68rem", background: "rgba(37,99,235,.16)", color: "#E6F0FF", fontSize: "0.78rem", fontWeight: 650, cursor: "pointer" }}
                  >
                    <span>{filter.label}</span>
                    <span aria-hidden="true" style={{ color: "#93C5FD", fontSize: "1rem", lineHeight: 1 }}>×</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("");
                    setSubcategory("");
                    setIsland("");
                    setMunicipality("");
                    setMinPrice("");
                    setMaxPrice("");
                    setSortOrder("newest");
                  }}
                  style={{ border: "none", background: "transparent", color: "#93C5FD", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer", padding: "0.35rem 0.45rem", textDecoration: "underline", textUnderlineOffset: 3 }}
                >
                  {t("Limpar todos")}
                </button>
              </div>
            )}

            <div className="marketplace-category-rail" aria-label={t("Categorias do Marketplace")}>
              {availableCategories.map((cat) => {
                const selected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(selected ? "" : cat);
                      setSubcategory("");
                    }}
                    style={{
                      padding: "0.46rem 0.9rem",
                      borderRadius: 999,
                      border: selected
                        ? "1px solid #3478F6"
                        : "1px solid rgba(181,195,216,0.18)",
                      backgroundColor: selected ? "#2563EB" : "#151F33",
                      color: "#F8FAFC",
                      cursor: "pointer",
                      fontSize: "0.85rem",
                      fontWeight: 500,
                    }}
                  >
                    {t(cat)}
                  </button>
                );
              })}
            </div>

            <div id="public-listings-results" style={{ margin: "-0.85rem 0 1rem", color: "#9FB0C8", fontSize: "0.84rem", scrollMarginTop: 24 }} aria-live="polite">
              {publicListings.length} {t("anúncio(s) no Marketplace")}
              {query.trim() && publicListings.some((ad) => getSearchMatch(query, [ad.title, ad.description, ad.category, ad.subcategory, ad.island, ad.municipality]) === "related") && <span style={{ display: "block", marginTop: ".4rem", color: "#FDE68A", lineHeight: 1.5 }}>{t(getRelatedSearchReason(query))} {t("Os resultados exatos aparecem primeiro; as alternativas estão identificadas.")}</span>}
            </div>
            <React.Suspense fallback={<div style={{ minHeight: 40 }} />}><UnifiedProcurementSearch language={language} query={query} onOpenProcurement={(target) => { setProcurementFocus(target ?? null); setTab("requests"); }} /></React.Suspense>
            {publicListings.length === 0 ? (
              <div style={{ ...panelStyle, textAlign: "center", color: "#B5C3D8", padding: "2rem 1.25rem", border: "1px solid rgba(96,165,250,0.25)" }}>
                <div style={{ width: 54, height: 54, margin: "0 auto 0.9rem", borderRadius: 16, display: "grid", placeItems: "center", background: "rgba(96,165,250,0.12)", border: "1px solid rgba(96,165,250,0.22)", fontSize: 24 }}>⌕</div>
                <strong style={{ color: "#F8FAFC", fontSize: "1.05rem" }}>{t(query || category || subcategory || island || municipality || minPrice || maxPrice ? "Nenhum anúncio do Marketplace corresponde aos filtros" : "Ainda não existem anúncios publicados")}</strong>
                <p style={{ margin: "0.55rem auto 1rem", fontSize: "0.9rem", lineHeight: 1.6, maxWidth: 480 }}>
                  {query || category || subcategory || island || municipality || minPrice || maxPrice ? t("Experimente alterar as palavras, aumentar o intervalo de preço ou retirar alguns filtros. Os resultados de Procuro & Ofereço, quando existirem, aparecem separadamente acima.") : t("Os anúncios aprovados aparecerão aqui. Entretanto, pode explorar Procuro & Ofereço para encontrar oportunidades.")}
                </p>
                {(query || category || subcategory || island || municipality || minPrice || maxPrice) && <button type="button" onClick={() => { setQuery(""); setCategory(""); setSubcategory(""); setIsland(""); setMunicipality(""); setMinPrice(""); setMaxPrice(""); setSortOrder("newest"); }} style={secondaryBtnStyle}>{t("Ver todos os anúncios")}</button>}
              </div>
            ) : (
              <>
              {publicListings.some((ad) => ad.isFeatured) && (
                <section className="premium-showcase" aria-label={t("Anúncios em Destaque")}>
                  <div className="premium-showcase-top">
                    <div>
                      <span className="premium-kicker"><span aria-hidden="true">✦</span> {t("SELEÇÃO EXCLUSIVA")}</span>
                      <h2 className="premium-showcase-title">{t("Destaques Premium")}</h2>
                      <p className="premium-showcase-subtitle">{t("Oportunidades selecionadas com visibilidade especial no CaboVerde Conecta")}</p>
                    </div>
                    <span className="premium-showcase-mark">{t("✦ DESTAQUE PREMIUM")}</span>
                  </div>
                  {(() => {
                    const premiumListings = publicListings.filter((ad) => ad.isFeatured);
                    const carouselListings = premiumListings.length > 1 ? [...premiumListings, ...premiumListings] : premiumListings;
                    return (
                      <div className="premium-carousel" aria-label={t("Carrossel de anúncios Premium")}>
                        <div className={premiumListings.length > 1 ? "premium-showcase-track is-moving" : "premium-showcase-track"}>
                          {carouselListings.map((ad, index) => (
                      <article key={ad.id + "-" + index} className="premium-showcase-card" aria-hidden={index >= premiumListings.length}>
                        <div className="premium-showcase-media">
                          <ListingGallery
                            title={ad.title}
                            images={(mediaByListing[ad.id] || []).filter((media) => media.type === "image").sort((x, y) => x.sort - y.sort)}
                            fallbackImage={ad.image}
                            language={language}
                            onOpen={(src, images, index) => setLightbox({ src, title: ad.title, images, index })}
                          />
                          <span className="premium-image-ribbon">{t("✦ DESTAQUE PREMIUM")}</span>
                        </div>
                        <div className="premium-showcase-content">
                          <span className="premium-category">{t(ad.category)}</span>
                          {ad.isVerified && <span title="A equipa do CaboVerde Conecta verificou os elementos indicados neste anúncio." style={{ display: "inline-flex", alignItems: "center", gap: ".3rem", marginTop: ".4rem", padding: ".3rem .58rem", borderRadius: 999, background: "rgba(16,185,129,.14)", border: "1px solid rgba(52,211,153,.55)", color: "#6EE7B7", fontSize: ".72rem", fontWeight: 850, width: "fit-content" }}>✓ {t("ANÚNCIO VERIFICADO")}</span>}
                          <h3><a href={`/anuncio/${encodeURIComponent(ad.id)}`} onClick={(event) => { if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); openListingDetails(ad); }} style={{ color: "inherit", textDecoration: "none" }}>{ad.title}</a></h3>
                          <span className="premium-location">⌖ {ad.municipality}{ad.island ? ", " + ad.island : ""}</span>
                          <strong className="premium-price">{ad.price || t("Preço sob consulta")}</strong>
                          <div className="premium-card-actions">
                          <button type="button" onClick={() => openListingDetails(ad)} className="premium-details-button">{t("VER ANÚNCIOS COMPLETOS")} <span aria-hidden="true">→</span></button>
                          {ad.whatsapp ? <a className="premium-whatsapp-button" href={`https://wa.me/${ad.whatsapp.replace(/\\D/g, "")}?text=${encodeURIComponent(t("Olá! Tenho interesse no anúncio ") + ad.title + t(" publicado no CaboVerde Conecta. Gostaria de obter mais informações. Obrigado(a)!") + "\n\nConheça também o nosso site: https://www.caboverdeconecta.com")}`} target="_blank" rel="noopener noreferrer" aria-label={t("Entrar em contacto com o anunciante pelo WhatsApp")}>{t("ENTRAR EM CONTACTO - WHATSAPP")}</a> : <span className="premium-whatsapp-disabled" aria-label={t("Anunciante sem WhatsApp indicado")}>{t("WhatsApp indisponível")}</span>}
                        </div>
                        </div>
                      </article>
                          ))}
                        </div>
                      </div>
                    );
                  })()}
                </section>
              )}
              <div
                className="listing-card-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(275px, 1fr))",
                  gap: "1.2rem",
                }}
              >
              {publicListings.map((ad) => (
                <article key={ad.id} className={`listing-card${ad.isFeatured ? " listing-card-featured" : ""}`} style={cardStyle}>
                  <ListingGallery
                    title={ad.title}
                    images={(mediaByListing[ad.id] || []).filter((media) => media.type === "image").sort((a, b) => a.sort - b.sort)}
                    fallbackImage={ad.image}
                    language={language}
                    onOpen={(src, images, index) => setLightbox({ src, title: ad.title, images, index })}
                  />
                  <div className="listing-card-content" style={{ padding: "1.1rem", display: "flex", flexDirection: "column", gap: "0.65rem", flex: 1 }}>
                    <div className="listing-card-categories" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <span style={{ padding: "0.32rem 0.65rem", borderRadius: 999, background: "rgba(96,165,250,0.14)", border: "1px solid rgba(96,165,250,0.28)", color: "#BFDBFE", fontSize: "0.76rem", fontWeight: 750 }}>{t(ad.category)}</span>
                      {ad.isFeatured && <span className="listing-featured-badge"><span aria-hidden="true">✦</span> {t("EM DESTAQUE")}</span>}
                      {ad.isVerified && <span title="A equipa do CaboVerde Conecta verificou os elementos indicados neste anúncio." style={{ display: "inline-flex", alignItems: "center", gap: ".3rem", padding: ".3rem .58rem", borderRadius: 999, background: "rgba(16,185,129,.14)", border: "1px solid rgba(52,211,153,.55)", color: "#6EE7B7", fontSize: ".72rem", fontWeight: 850, whiteSpace: "nowrap" }}><span aria-hidden="true">✓</span> {t("ANÚNCIO VERIFICADO")}</span>}
                      {query.trim() && getSearchMatch(query, [ad.title, ad.description, ad.category, ad.subcategory, ad.island, ad.municipality]) === "related" && <span title={t(getRelatedSearchReason(query))} style={{ padding: ".3rem .58rem", borderRadius: 999, background: "rgba(251,191,36,.12)", border: "1px solid rgba(251,191,36,.38)", color: "#FDE68A", fontSize: ".7rem", fontWeight: 800 }}>{t("Alternativa relacionada")}</span>}
                      {clockNow - new Date(ad.createdAt).getTime() < 86_400_000 && clockNow >= new Date(ad.createdAt).getTime() && <span style={{ padding: ".28rem .6rem", borderRadius: 999, background: "#FACC15", color: "#172033", fontSize: ".7rem", fontWeight: 900 }} >{t("Novo anúncio")}</span>}
                      {ad.subcategory && <span style={{ color: "#9FB0C8", fontSize: "0.76rem" }}>{t(ad.subcategory)}</span>}
                    </div>
                    <TranslatedListingContent listingId={ad.id} title={ad.title} description={ad.description} language={language} compact onOpen={() => openListingDetails(ad)} />
                    <div className="listing-card-location" style={{ display: "flex", alignItems: "center", gap: 6, color: "#B5C3D8", fontSize: "0.84rem" }}><span aria-hidden="true">📍</span><span>{ad.municipality}{ad.island ? ", " + ad.island : ""}</span></div>
                    <div className="listing-card-price" style={{ padding: "0.7rem 0.85rem", borderRadius: 11, background: "linear-gradient(135deg, rgba(56,214,160,0.12), rgba(96,165,250,0.08))", border: "1px solid rgba(56,214,160,0.2)" }}>
                      <strong style={{ color: "#5EEAD4", fontSize: "1.2rem", lineHeight: 1.3 }}>{ad.price || t("Preço sob consulta")}</strong>
                    </div>

                    <button type="button" onClick={() => openListingDetails(ad)} style={{ ...secondaryBtnStyle, width: "100%", marginTop: "0.15rem", borderColor: "rgba(96,165,250,0.4)", color: "#BFDBFE" }}>{t("Ver detalhes do anúncio")} <span aria-hidden="true">→</span></button>
                    {(mediaByListing[ad.id] || []).some((media) => media.type === "video") && (
                      <div style={{ display: "flex", gap: 6, overflowX: "auto" }}>
                        {(mediaByListing[ad.id] || []).filter((media) => media.type === "video").map((media) => (
                          <video key={media.id} src={media.url} controls style={{ width: 110, height: 76, objectFit: "cover", borderRadius: 7 }} />
                        ))}
                      </div>
                    )}
                      <div style={{ display: "flex", gap: "0.5rem", marginTop: "auto", paddingTop: "0.55rem" }}>
                      {ad.whatsapp && (
                        <a
                          href={`https://api.whatsapp.com/send?phone=${ad.whatsapp.replace(/\D/g, "")}&text=${encodeURIComponent(
                            `${t("Olá! Tenho interesse no anúncio ")}"${ad.title}" ${t("publicado no CaboVerde Conecta. Categoria:")} ${t(ad.category)}. ${t("Localização:")} ${ad.municipality}, ${ad.island}. ${ad.price ? `${t("Preço anunciado:")} ${ad.price}. ` : ""}${t("Gostaria de saber se ainda está disponível e obter mais informações. Obrigado(a)!")}\n\nConheça também o nosso site: https://www.caboverdeconecta.com`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={whatsappBtnStyle}
                        >
                          {t("Contactar via WhatsApp")}
                        </a>
                      )}
                      {ad.phone && (
                        <a href={`tel:${ad.phone.replace(/\D/g, "")}`} style={callLinkStyle}>
                          {t("Ligar")}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
              </div>
              </>
            )}
          </>
        )}

        {tab === "stores" && <StoreDirectory language={language} />}
        {tab === "companies" && <CompanyDirectory onPublish={() => setTab("publish")} />}

        {tab === "requests" && (
          <React.Suspense fallback={<div role="status" style={{ color: "#AFC0D6", padding: "1rem" }}>{t("A carregar Procuro & Ofereço…")}</div>}><ProcuroOfereco language={language} user={authUser} canAdmin={canAdmin} onAuthClick={() => setTab("account")} focusTarget={procurementFocus} /></React.Suspense>
        )}


        {tab === "careers" && (
          <React.Suspense fallback={<div role="status" style={{ color: "#AFC0D6", padding: "1rem" }}>A carregar Talentos & Carreiras…</div>}>
            <CandidateCareerPortal user={authUser} onAuthClick={() => setTab("account")} />
          </React.Suspense>
        )}

        {tab === "employers" && (
          <React.Suspense fallback={<div role="status" style={{ color: "#AFC0D6", padding: "1rem" }}>A carregar Empresas & Recrutadores…</div>}>
            <EmployerRecruiterPortal user={authUser} onAuthClick={() => setTab("account")} />
          </React.Suspense>
        )}

        {tab === "guide" && (
          <TourismGuide
            listings={listings}
            onOpenListing={openListingDetails}
            language={language}
            onExplore={(selectedCategory) => {
              setCategory(selectedCategory);
              setSubcategory("");
              setQuery("");
              setIsland("");
              setMunicipality("");
              setMinPrice("");
              setMaxPrice("");
              setTab("home");
              window.setTimeout(() => {
                document.getElementById("public-listings-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 180);
            }}
            onPublish={() => setTab("publish")}
          />
        )}

        {tab === "presence" && (
          <section style={{ ...panelStyle, display: "grid", gap: "1.15rem" }}>
            <div style={{ maxWidth: 820 }}>
              <span style={eyebrowStyle("#38D6A0")}>PRESENÇA DIGITAL PARA NEGÓCIOS</span>
              <h1 style={{ margin: ".35rem 0 .55rem", color: "#F8FAFC", fontSize: "clamp(1.8rem,4vw,2.55rem)", lineHeight: 1.1, letterSpacing: "-.045em" }}>O seu negócio merece ser encontrado.</h1>
              <p style={{ margin: 0, color: "#C6D4E5", lineHeight: 1.65 }}>Apresente a sua empresa, os seus produtos e serviços com uma presença digital profissional. Escolha uma página integrada no CaboVerde Conecta ou solicite um site independente, desenvolvido de acordo com as suas necessidades.</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: ".85rem" }}>
              <article style={{ border: "1px solid rgba(56,214,160,.45)", borderRadius: 15, padding: "1.1rem", background: "linear-gradient(145deg,#12283A,#10182A)", display: "grid", alignContent: "start", gap: ".7rem" }}>
                <span style={{ color: "#8EF0C8", fontSize: ".73rem", fontWeight: 850, letterSpacing: ".1em" }}>PLANO MENSAL</span>
                <h2 style={{ margin: 0, color: "#F8FAFC", fontSize: "1.3rem" }}>Página Premium</h2>
                <div style={{ color: "#F8FAFC", fontSize: "2rem", fontWeight: 900, letterSpacing: "-.05em" }}>2.000 CVE <span style={{ color: "#AFC0D6", fontSize: ".83rem", fontWeight: 650, letterSpacing: 0 }}>/ mês</span></div>
                <p style={{ margin: 0, color: "#C6D4E5", fontSize: ".86rem", lineHeight: 1.55 }}>Uma página profissional dentro do CaboVerde Conecta, com estrutura comum para todas as empresas.</p>
                <ul style={{ margin: 0, paddingLeft: "1.15rem", color: "#DCE7F5", fontSize: ".86rem", lineHeight: 1.85 }}>
                  <li>Nome, logótipo e apresentação</li><li>Categoria e produtos ou serviços</li><li>Galeria de fotografias</li><li>Telefone, WhatsApp e localização</li><li>Horário e redes sociais</li><li>Botão direto para contacto</li><li>Design adaptado a telemóveis</li>
                </ul>
                <button type="button" onClick={() => { setPresenceType("Página Premium"); document.getElementById("presence-request")?.scrollIntoView({behavior:"smooth",block:"start"}); }} style={{ ...primaryBtnStyle, background: "#38D6A0", color: "#071525", marginTop: ".25rem" }}>Quero uma Página Premium</button>
              </article>

              <article style={{ border: "1px solid rgba(96,165,250,.4)", borderRadius: 15, padding: "1.1rem", background: "linear-gradient(145deg,#17243B,#10182A)", display: "grid", alignContent: "start", gap: ".7rem" }}>
                <span style={{ color: "#93C5FD", fontSize: ".73rem", fontWeight: 850, letterSpacing: ".1em" }}>PROJETO PERSONALIZADO</span>
                <h2 style={{ margin: 0, color: "#F8FAFC", fontSize: "1.3rem" }}>Site próprio</h2>
                <div style={{ color: "#F8FAFC", fontSize: "1.65rem", fontWeight: 900, letterSpacing: "-.04em" }}>Orçamento personalizado</div>
                <p style={{ margin: 0, color: "#C6D4E5", fontSize: ".86rem", lineHeight: 1.55 }}>Cada empresa tem necessidades diferentes. Analisamos o projeto e apresentamos uma proposta antes de qualquer contratação.</p>
                <ul style={{ margin: 0, paddingLeft: "1.15rem", color: "#DCE7F5", fontSize: ".86rem", lineHeight: 1.85 }}>
                  <li>Design com identidade da empresa</li><li>Páginas e conteúdos à medida</li><li>Catálogo, portefólio ou serviços</li><li>Formulários e integrações necessárias</li><li>Domínio, alojamento e manutenção definidos na proposta</li><li>Experiência adaptada a telemóveis</li>
                </ul>
                <button type="button" onClick={() => { setPresenceType("Site próprio"); document.getElementById("presence-request")?.scrollIntoView({behavior:"smooth",block:"start"}); }} style={{ ...primaryBtnStyle, background: "#2563EB", marginTop: ".25rem" }}>Solicitar orçamento</button>
              </article>
            </div>

            <div id="presence-request" style={{ border: "1px solid rgba(181,195,216,.2)", borderRadius: 15, padding: "clamp(1rem,3vw,1.4rem)", background: "#0B1425", display: "grid", gap: ".8rem", scrollMarginTop: "1rem" }}>
              <div>
                <h2 style={{ margin: 0, color: "#F8FAFC", fontSize: "1.2rem" }}>Fale-nos do seu negócio</h2>
                <p style={{ margin: ".3rem 0 0", color: "#AFC0D6", fontSize: ".84rem", lineHeight: 1.5 }}>Preencha os dados essenciais. O pedido será preparado para enviar à nossa equipa pelo WhatsApp. Não assume qualquer compromisso.</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: ".65rem" }}>
                <input value={presenceCompany} onChange={(e) => setPresenceCompany(e.target.value)} placeholder="Nome da empresa / negócio" aria-label="Nome da empresa ou negócio" style={inputStyle} />
                <input value={presenceContact} onChange={(e) => setPresenceContact(e.target.value)} placeholder="Nome da pessoa de contacto" aria-label="Nome da pessoa de contacto" style={inputStyle} />
                <input value={presencePhone} onChange={(e) => setPresencePhone(e.target.value)} placeholder="Telefone / WhatsApp" aria-label="Telefone ou WhatsApp" style={inputStyle} />
                <input value={presenceIsland} onChange={(e) => setPresenceIsland(e.target.value)} placeholder="Ilha / concelho" aria-label="Ilha ou concelho" style={inputStyle} />
              </div>
              <label style={{ display: "grid", gap: ".35rem", color: "#DCE7F5", fontSize: ".83rem", fontWeight: 700 }}>
                Serviço pretendido
                <select value={presenceType} onChange={(e) => setPresenceType(e.target.value as typeof presenceType)} style={inputStyle}>
                  <option value="Página Premium">Página Premium — 2.000 CVE/mês</option>
                  <option value="Site próprio">Site próprio — solicitar orçamento</option>
                  <option value="Página Premium + Site próprio">Página Premium + Site próprio</option>
                </select>
              </label>
              <textarea value={presenceNeeds} onChange={(e) => setPresenceNeeds(e.target.value)} rows={3} placeholder="Conte-nos brevemente o que pretende (opcional)." aria-label="Detalhes do pedido" style={{ ...inputStyle, resize: "vertical" }} />
              <a href={`https://wa.me/2389823835?text=${encodeURIComponent(["Olá! Gostaria de saber mais sobre a presença digital no CaboVerde Conecta.","Empresa/negócio: "+presenceCompany,"Pessoa de contacto: "+presenceContact,"Telefone/WhatsApp: "+presencePhone,"Ilha/concelho: "+presenceIsland,"Serviço pretendido: "+presenceType,"Necessidades: "+presenceNeeds].join("\\n"))}`} target="_blank" rel="noopener noreferrer" aria-disabled={!presenceCompany.trim() || !presenceContact.trim() || !presencePhone.trim()} onClick={(event) => { if (!presenceCompany.trim() || !presenceContact.trim() || !presencePhone.trim()) event.preventDefault(); }} style={{ ...primaryBtnStyle, display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none", minHeight: 48, background: "#16A34A", opacity: !presenceCompany.trim() || !presenceContact.trim() || !presencePhone.trim() ? .55 : 1, pointerEvents: !presenceCompany.trim() || !presenceContact.trim() || !presencePhone.trim() ? "none" : "auto" }}>Enviar pedido pelo WhatsApp ↗</a>
              <span style={{ color: "#8FA2BD", fontSize: ".74rem" }}>Os campos empresa, pessoa de contacto e telefone são necessários para preparar o pedido.</span>
            </div>
          </section>
        )}

        {tab === "publish" && (
          <section style={panelStyle}>
            <div style={{ marginBottom: "1.1rem" }}>
              <span style={eyebrowStyle("#8B5CF6")}>{t("SUBMISSÃO DE ANÚNCIO")}</span>
              <h1 style={{ margin: "0.25rem 0 0.4rem", fontSize: "1.65rem" }}>{t("Publicar Anúncio")}</h1>
              <p style={{ margin: 0, color: "#B5C3D8", fontSize: "0.92rem", lineHeight: 1.5 }}>
                {t("Publique com apenas quatro elementos: nome, pelo menos uma fotografia, localização e contacto. Os anúncios gratuitos são publicados automaticamente; a equipa poderá analisá-los depois e pedir melhorias. O pagamento dos anúncios pagos continua sujeito a confirmação.")}
              </p>
            </div>

            {feedback && <div style={feedbackBoxStyle}>{feedback}</div>}
            {submissionSuccess && (
              <div role="status" aria-live="polite" style={{ position: "relative", overflow: "hidden", margin: "0.8rem 0 1rem", padding: "1.4rem", borderRadius: 16, border: "1px solid rgba(56,214,160,0.65)", background: "linear-gradient(135deg, #102D35 0%, #15233B 55%, #24204A 100%)", boxShadow: "0 16px 38px rgba(0,0,0,0.28)", textAlign: "center" }}>
                <style>{`@keyframes conecta-confetti-fall { 0% { transform: translateY(-12vh) rotate(0deg); opacity: 1; } 85% { opacity: 1; } 100% { transform: translateY(110vh) rotate(720deg); opacity: 0; } } @keyframes conecta-success-pop { 0% { transform: scale(.82); opacity: 0; } 70% { transform: scale(1.04); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }`}</style>
                <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 1000 }}>
                  {Array.from({ length: 42 }, (_, i) => <span key={i} style={{ position: "absolute", top: -18, left: `${(i * 37) % 100}%`, width: i % 3 === 0 ? 9 : 6, height: i % 3 === 0 ? 13 : 8, borderRadius: i % 2 ? "50%" : 2, background: ["#38D6A0", "#60A5FA", "#FBBF24", "#F472B6", "#C4B5FD"][i % 5], animation: `conecta-confetti-fall ${1.7 + (i % 5) * 0.18}s ease-out ${(i % 8) * 0.045}s forwards` }} />)}
                </div>
                <div style={{ position: "relative", zIndex: 1, animation: "conecta-success-pop .45s ease-out both" }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: 5 }}>🎉</div>
                  <strong style={{ display: "block", color: "#F8FAFC", fontSize: "1.18rem", marginBottom: 7 }}>{t("Anúncio submetido com sucesso!")}</strong>
                  <p style={{ margin: "0 auto 0.9rem", maxWidth: 520, color: "#D7E6F4", lineHeight: 1.55, fontSize: "0.92rem" }}>{paymentMethod === "free_launch" ? t("O anúncio fica visível imediatamente e recebe a indicação «Novo anúncio» durante 24 horas. A equipa poderá analisá-lo depois e, se precisar de melhorias, notificará o proprietário.") : t("O anúncio será publicado depois da confirmação do pagamento e da validação dos quatro elementos essenciais.")}</p>
                  <button type="button" onClick={() => setSubmissionSuccess(false)} style={{ ...secondaryBtnStyle, borderColor: "rgba(56,214,160,0.55)" }}>{t("Continuar")}</button>
                </div>
              </div>
            )}

            <form onSubmit={handlePublishSubmit} style={{ display: "grid", gap: "0.9rem" }}>
              <div style={subCardStyle}>
                <strong style={{ fontSize: "0.92rem", color: "#F8FAFC" }}>{t("1. Dados Principais e Localização")}</strong>
                <input
                  type="text"
                  required
                  minLength={1}
                  maxLength={100}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t("Título do anúncio (ex.: Moradia T2 no Tarrafal)")}
                  style={inputStyle}
                />
                <div style={{ display: "flex", justifyContent: "flex-end", color: "#94A3B8", fontSize: ".74rem", marginTop: "-.55rem" }}>
                  {title.length}/100 caracteres
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "0.65rem" }}>
                  <select
                    value={pubCategory}
                    disabled={useCustomCategory}
                    onChange={(e) => {
                      const nextCat = e.target.value;
                      if (nextCat === "__custom_category__") {
                        setUseCustomCategory(true);
                        setUseCustomSubcategory(false);
                        setCustomCategory("");
                        setCustomSubcategory("");
                        return;
                      }
                      setUseCustomCategory(false);
                      setCustomCategory("");
                      setPubCategory(nextCat);
                      setPubSubcategory(getCategorySubcategories(nextCat)[0] || "Geral");
                      setUseCustomSubcategory(false);
                      setCustomSubcategory("");
                    }}
                    style={{ ...inputStyle, opacity: 1 }}
                  >
                    {availableCategories.map((c) => (
                      <option key={c} value={c}>{t(c)}</option>
                    ))}
                    <option value="__custom_category__">{t("＋ Outra categoria — escrever")}</option>
                  </select>
                  <button type="button" onClick={() => { setUseCustomCategory((v) => !v); setUseCustomSubcategory(false); setCustomCategory(""); setCustomSubcategory(""); }} style={{ ...inputStyle, cursor: "pointer", color: "#BFDBFE", border: "1px dashed #60A5FA", background: "rgba(37,99,235,0.10)", textAlign: "left", fontWeight: 650 }}>
                    {t(useCustomCategory ? "− Usar uma categoria da lista" : "+ Não encontrou a categoria? Adicionar outra")}
                  </button>
                  {useCustomCategory && (
                    <input type="text" maxLength={60} value={customCategory} onChange={(e) => setCustomCategory(e.target.value)} placeholder={t("Escreva a nova categoria (ex.: Instrumentos náuticos)")} style={inputStyle} />
                  )}
                  {!useCustomCategory && (
                    <>
                      <select value={pubSubcategory} disabled={useCustomSubcategory} onChange={(e) => setPubSubcategory(e.target.value)} style={{ ...inputStyle, opacity: useCustomSubcategory ? 0.55 : 1 }}>
                        {getCategorySubcategories(pubCategory).map((sub) => <option key={sub} value={sub}>{t(sub)}</option>)}
                      </select>
                      <button type="button" onClick={() => { setUseCustomSubcategory((v) => !v); setCustomSubcategory(""); }} style={{ ...inputStyle, cursor: "pointer", color: "#BFDBFE", border: "1px dashed #60A5FA", background: "rgba(37,99,235,0.10)", textAlign: "left", fontWeight: 650 }}>
                        {t(useCustomSubcategory ? "− Usar uma subcategoria da lista" : "+ Não encontrou o produto ou serviço? Adicionar outro")}
                      </button>
                    </>
                  )}
                  {(useCustomCategory || useCustomSubcategory) && (
                    <input type="text" maxLength={80} value={customSubcategory} onChange={(e) => setCustomSubcategory(e.target.value)} placeholder={t(useCustomCategory ? "Descreva o produto, subproduto ou serviço" : "Escreva o produto, subproduto ou serviço")} style={inputStyle} />
                  )}
                  <select
                    value={pubIsland}
                    onChange={(e) => {
                      const nextIsl = e.target.value;
                      setPubIsland(nextIsl);
                      setPubMunicipality(LOCATIONS[nextIsl]?.[0] || "");
                    }}
                    style={inputStyle}
                  >
                    {Object.keys(LOCATIONS).map((isl) => (
                      <option key={isl} value={isl}>
                        {isl}
                      </option>
                    ))}
                  </select>
                  <select
                    value={pubMunicipality}
                    onChange={(e) => setPubMunicipality(e.target.value)}
                    style={inputStyle}
                  >
                    {(LOCATIONS[pubIsland] || []).map((mun) => (
                      <option key={mun} value={mun}>
                        {mun}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "0.65rem" }}>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder={t("Preço ou valor (opcional — deixe em branco para preço sob consulta)")}
                    style={inputStyle}
                  />
                  <input
                    type="text"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder={t("WhatsApp (ex.: 2389361197)")}
                    style={inputStyle}
                  />
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t("Telefone (+238 936 11 97)")}
                    style={inputStyle}
                  />
                </div>

                <div style={{ color: "#AFC0D6", fontSize: ".78rem" }}>{t("Usaremos automaticamente o email da sua conta para gerir o anúncio. Não precisa de o preencher novamente.")}</div>

                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder={t("URL da imagem (enquadrada em 4:3 com ampliação ao clicar)")}
                  style={inputStyle}
                />

                <textarea
                  rows={4}
                  maxLength={3000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t("Descreva o imóvel, viatura, produto, serviço ou oportunidade...")}
                  style={inputStyle}
                />
                <div style={{ display: "flex", justifyContent: "flex-end", color: "#94A3B8", fontSize: ".74rem", marginTop: "-.55rem" }}>
                  {description.length}/3000 caracteres
                </div>
                {/* The preview is informational; server-side validation remains authoritative. */}
              </div>

              <div style={subCardStyle}>
                <strong style={{ fontSize: "0.92rem", color: "#F8FAFC" }}>{t("2. Fotografias")}</strong>
                <p style={{ margin: 0, color: "#AFC0D6", fontSize: ".78rem" }}>{t("É necessária pelo menos uma fotografia. Vídeos são opcionais.")}</p>
                <React.Suspense fallback={<span style={{ color: "#AFC0D6" }}>{t("A carregar gestor de fotografias…")}</span>}><ListingMediaPicker language={language} files={mediaFiles} onChange={setMediaFiles} /></React.Suspense>
              </div>


              <div style={subCardStyle}>
                <strong style={{ fontSize: "0.92rem", color: "#F8FAFC" }}>{t("3. Tipo de anúncio e preço")}</strong>
                {canClaimFreeSlot ? (
                  <>
                    <div style={{ color: "#86EFAC", fontSize: ".9rem", fontWeight: 750 }}>{t("Os primeiros 50 anúncios Normais são gratuitos durante 3 meses a partir da publicação. Após esse período, a renovação custa 1.500 CVE por anúncio.")}</div>
                    <p style={{ margin: 0, color: "#B5C3D8", fontSize: ".82rem", lineHeight: 1.5 }}>{t("Durante a campanha, os destaques Premium são atribuídos gratuitamente pela administração a anúncios selecionados.")}</p>
                  </>
                ) : (
                  <>
                    <p style={{ margin: 0, color: "#B5C3D8", fontSize: ".82rem" }}>{t("Depois de esgotadas as 50 vagas gratuitas, cada anúncio Normal custa 1.500 CVE por 30 dias. O anúncio Premium custa 2.500 CVE por 30 dias.")}</p>
                    <label style={{ display: "flex", alignItems: "center", gap: ".7rem", border: publicationPlan === "normal" ? "2px solid #60A5FA" : "1px solid rgba(148,163,184,.3)", borderRadius: 11, padding: ".85rem", cursor: "pointer" }}>
                      <input type="radio" name="publicationPlan" value="normal" checked={publicationPlan === "normal"} onChange={() => setPublicationPlan("normal")} />
                      <span style={{ display: "grid", gap: ".15rem" }}><strong style={{ color: "#F8FAFC" }}>{t("Anúncio Normal — 1.500 CVE")}</strong><span style={{ color: "#AFC0D6", fontSize: ".78rem" }}>{t("Publicação durante 30 dias")}</span></span>
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: ".7rem", border: publicationPlan === "premium" ? "2px solid #D6B45A" : "1px solid rgba(148,163,184,.3)", borderRadius: 11, padding: ".85rem", cursor: "pointer" }}>
                      <input type="radio" name="publicationPlan" value="premium" checked={publicationPlan === "premium"} onChange={() => setPublicationPlan("premium")} />
                      <span style={{ display: "grid", gap: ".15rem" }}><strong style={{ color: "#FDE68A" }}>{t("Anúncio Premium — 2.500 CVE")}</strong><span style={{ color: "#AFC0D6", fontSize: ".78rem" }}>{t("Mais visibilidade e destaque durante 30 dias")}</span></span>
                    </label>
                    <p style={{ margin: 0, color: "#FDE68A", fontSize: ".78rem" }}>{t("Depois de submeter, aceda a Minha Conta para gerar o código CVC e efetuar a transferência. A publicação fica pendente até à confirmação do pagamento e moderação.")}</p>
                  </>
                )}
              </div>

              <div style={{ ...subCardStyle, border: "1px solid rgba(96,165,250,.38)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".8rem", flexWrap: "wrap" }}>
                  <div>
                    <strong style={{ color: "#F8FAFC", fontSize: ".95rem" }}>{t("Pré-visualização do anúncio")}</strong>
                    <p style={{ margin: ".25rem 0 0", color: "#AFC0D6", fontSize: ".78rem" }}>{t("Veja como os dados principais ficarão antes de publicar.")}</p>
                  </div>
                  <button type="button" onClick={() => setPublicationPreviewOpen((open) => !open)} style={{ ...secondaryBtnStyle, borderColor: "#60A5FA", color: "#BFDBFE" }}>
                    {t(publicationPreviewOpen ? "Ocultar pré-visualização" : "Ver pré-visualização")}
                  </button>
                </div>
                {publicationPreviewOpen && (
                  <article style={{ border: "1px solid rgba(96,165,250,.5)", borderRadius: 13, overflow: "hidden", background: "linear-gradient(145deg,#111D31,#0B1220)", display: "grid", gap: ".7rem", padding: "1rem" }}>
                    <div style={{ display: "flex", gap: ".4rem", flexWrap: "wrap" }}>
                      <span style={{ ...badgeStyle("#1D4ED8"), fontSize: ".72rem" }}>{previewCategory || "Categoria"}</span>
                      <span style={{ ...badgeStyle("#334155"), fontSize: ".72rem" }}>{previewSubcategory || "Subcategoria"}</span>
                    </div>
                    <h3 style={{ margin: 0, color: "#F8FAFC", fontSize: "1.12rem", lineHeight: 1.35 }}>{previewTitle}</h3>
                    <div style={{ color: "#93C5FD", fontSize: ".82rem", fontWeight: 700 }}>{pubMunicipality}, {pubIsland}</div>
                    <strong style={{ color: "#6EE7B7", fontSize: "1.05rem" }}>{price.trim() || "Preço a indicar"}</strong>
                    <p style={{ margin: 0, color: "#D3DEEC", fontSize: ".86rem", lineHeight: 1.55, whiteSpace: "pre-wrap" }}>{previewDescription}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: ".6rem", flexWrap: "wrap", borderTop: "1px solid rgba(181,195,216,.16)", paddingTop: ".65rem", color: "#AFC0D6", fontSize: ".78rem" }}>
                      <span>{previewContacts}</span>
                      <span>{mediaFiles.length} ficheiro(s) selecionado(s)</span>
                    </div>
                    <span style={{ color: "#FCD34D", fontSize: ".74rem", fontWeight: 750 }}>{t("Pré-visualização privada · ainda não publicado")}</span>
                  </article>
                )}
              </div>

              <button type="submit" disabled={isSubmitting || !campaignStatusLoaded} style={{ ...primaryBtnStyle, opacity: isSubmitting || !campaignStatusLoaded ? 0.72 : 1, cursor: isSubmitting || !campaignStatusLoaded ? "wait" : "pointer", minHeight: 48 }}>
                {t(isSubmitting ? "A publicar anúncio… Não feche esta página" : "Publicar Anúncio")}
              </button>
            </form>
          </section>
        )}

        {tab === "account" && (
          <section style={panelStyle}>
            {authUser && <React.Suspense fallback={<span style={{ color: "#AFC0D6" }}>{t("A carregar pagamentos…")}</span>}><ListingPaymentsPanel language={language} userId={authUser.id} listings={accountListings} canAdmin={false} /></React.Suspense>}
            <span style={eyebrowStyle("#38D6A0")}>{t("ÁREA DO ANUNCIANTE")}</span>
            <h1 style={{ margin: "0.25rem 0 0.4rem", fontSize: "1.65rem" }}>{t("Minha Conta")}</h1>
            <p style={{ margin: "0 0 1.2rem", color: "#B5C3D8", fontSize: "0.92rem" }}>
              {t("Entre na sua conta para consultar os anúncios associados ao seu perfil em qualquer dispositivo.")}
            </p>

            <div style={{ ...subCardStyle, maxWidth: 520, marginBottom: "1rem" }}>
              {authLoading ? (
                <span style={{ color: "#B5C3D8", fontSize: "0.88rem" }}>{t("A verificar sessão segura...")}</span>
              ) : (
                <React.Suspense fallback={<span style={{ color: "#AFC0D6" }}>{t("A carregar autenticação segura…")}</span>}><AuthPanel language={language} user={authUser} onSignedIn={(user) => { setAuthUser(user); setAccountEmail(user.email ?? ""); }} onSignedOut={() => { setAuthUser(null); setAccountEmail(""); setListings([]); }} /></React.Suspense>
              )}
            </div>

            {authUser && accountEmail.trim() && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))", gap: "0.65rem", marginBottom: "1rem" }}>
                {[
                  { label: "Total", value: accountListings.length, color: "#60A5FA" },
                  { label: "Pendentes", value: accountListingCounts.pending, color: "#FBBF24" },
                  { label: "Publicados", value: accountListingCounts.published, color: "#38D6A0" },
                  { label: "Suspensos / rejeitados", value: accountListingCounts.suspended + accountListingCounts.rejected, color: "#F87171" },
                ].map((item) => (
                  <div key={item.label} style={{ ...subCardStyle, gap: "0.2rem", padding: "0.75rem" }}>
                    <span style={{ color: "#B5C3D8", fontSize: "0.76rem" }}>{item.label}</span>
                    <strong style={{ color: item.color, fontSize: "1.35rem" }}>{item.value}</strong>
                  </div>
                ))}
              </div>
            )}

            {authUser && (
              <div id="my-listings" style={{ display: "grid", gap: "0.65rem", scrollMarginTop: "1.25rem", marginBottom: "0.85rem" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", flexWrap: "wrap" }}>
                  <div>
                    <span style={eyebrowStyle("#60A5FA")}>{t("GESTÃO DO ANUNCIANTE")}</span>
                    <h2 style={{ margin: "0.2rem 0 0", fontSize: "1.35rem", color: "#F8FAFC" }}>{t("Os Meus Anúncios")}</h2>
                    <p style={{ margin: "0.25rem 0 0", color: "#B5C3D8", fontSize: ".86rem" }}>{t("Consulte estados, edite publicações e acompanhe os seus destaques.")}</p>
                  </div>
                  <span style={{ ...badgeStyle("#1D4ED8"), fontSize: ".82rem", padding: ".45rem .7rem" }}>{accountListings.length} anúncio(s)</span>
                </div>
              </div>
            )}
            <div style={{ display: "grid", gap: "0.85rem" }}>
              {editFeedback && <div style={feedbackBoxStyle}>{editFeedback}</div>}
              {!authUser ? (
                <div style={subCardStyle}>
                  <strong>{t("Entre para consultar os seus anúncios")}</strong>
                  <span style={{ color: "#B5C3D8", fontSize: "0.88rem" }}>
                    {t("Crie uma conta e confirme o email. Os anúncios ficam associados à sua identidade autenticada.")}
                  </span>
                </div>
              ) : accountListings.length === 0 ? (
                <div style={subCardStyle}>
                  <strong>{t("Nenhum anúncio associado a esta conta")}</strong>
                  <span style={{ color: "#B5C3D8", fontSize: "0.88rem" }}>
                    {t("Quando submeter anúncios, poderá acompanhar aqui os estados de análise e publicação.")}
                  </span>
                </div>
              ) : (
                accountListings.map((item) => (
                  <div key={item.id} style={{ ...rowCardStyle, display: "grid", alignItems: "stretch" }}>
                    <div style={{ display: "flex", gap: "0.9rem", alignItems: "center", flexWrap: "wrap" }}>
                      <div style={{ width: 96, aspectRatio: "4 / 3", borderRadius: 10, overflow: "hidden", backgroundColor: "#10182A" }}>
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            onClick={() => setLightbox({ src: item.image, title: item.title, images: [{ id: "cover", url: item.image }], index: 0 })}
                            style={{ width: "100%", height: "100%", objectFit: "cover", cursor: "zoom-in", display: "block" }}
                          />
                        ) : (
                          <div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", color: "#B5C3D8", fontSize: "0.72rem" }}>
                            {t("Sem imagem enviada")}
                          </div>
                        )}
                      </div>
                      <div style={{ flex: 1, minWidth: 190 }}>
                        <strong style={{ fontSize: "1rem" }}>{item.title}</strong>
                        <div style={{ fontSize: "0.84rem", color: "#B5C3D8", marginTop: "0.2rem" }}>
                          {item.category} ({item.subcategory}) · {item.municipality}, {item.island} ·{" "}
                          <span style={{ color: "#38D6A0", fontWeight: 600 }}>{item.price}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", fontSize: "0.8rem" }}>
                      <span style={badgeStyle("#1D4ED8")}>{t("Pagamento:")} {t(item.paymentStatus)}</span>
                      <span style={badgeStyle("#6D28D9")}>{t("Anúncio:")} {t(item.listingStatus)}</span>
                    </div>

                    {item.listingStatus === "suspended" && item.moderationNote && <div style={{ color: "#FDE68A", fontSize: ".82rem" }}>{t("Melhorias pedidas pela equipa:")} {item.moderationNote}</div>}
                    {canClaimFreeSlot && item.isFeatured && item.listingStatus === "published" && authUser && item.ownerAccountId === authUser.id && (
                      <div style={{ ...subCardStyle, border: "1px solid rgba(212,175,55,.5)", gap: ".35rem" }}>
                        <strong style={{ color: "#FDE68A" }}>{t("✦ O seu anúncio foi selecionado para Destaque Premium")}</strong>
                        <span style={{ color: "#B5C3D8", fontSize: ".82rem" }}>{t("Este destaque foi oferecido gratuitamente pela equipa durante a campanha.")}</span>
                      </div>
                    )}
                    {!canClaimFreeSlot && item.listingStatus === "published" && authUser && item.ownerAccountId === authUser.id && (() => {
                      const promotion = featuredPromotions.find((entry) => entry.listing_id === item.id && (entry.status === "pending_payment" || (entry.status === "active" && Boolean(entry.featured_until) && new Date(entry.featured_until as string).getTime() > Date.now())));
                      return <div style={{ ...subCardStyle, border: "1px solid rgba(212,175,55,.45)", gap: ".45rem" }}>
                        <strong style={{ color: "#FDE68A" }}>{t("✦ Atualizar para Destaque Premium · +1.000 CVE / 30 dias")}</strong>
                        <span style={{ color: "#B5C3D8", fontSize: ".82rem" }}>{t("Mais visibilidade na página inicial, etiqueta exclusiva e moldura dourada. O destaque só começa após confirmação do pagamento.")}</span>
                        {promotion ? <><span style={{ color: promotion.status === "active" ? "#86EFAC" : "#FCD34D", fontWeight: 750, fontSize: ".82rem" }}>{promotion.status === "active" ? t("Destaque ativo até ") + new Date(promotion.featured_until || "").toLocaleDateString("pt-PT") : t("Pedido registado — ") + promotion.amount_cve.toLocaleString("pt-PT") + " CVE · " + (promotion.bank || "BCA") + t(" · aguarda pagamento e confirmação")}</span>{promotion.status === "pending_payment" && promotion.payment_code && <div style={{ display: "flex", alignItems: "center", gap: ".55rem", flexWrap: "wrap" }}><strong style={{ color: "#FDE68A", letterSpacing: ".08em", fontSize: "1.15rem" }}>{promotion.payment_code}</strong><button type="button" onClick={() => void navigator.clipboard?.writeText(promotion.payment_code || "")} style={secondaryBtnStyle}>{t("Copiar código")}</button></div>}</> : <><label style={{ color: "#CBD5E1", fontSize: ".8rem" }}>{t("Banco para transferência")} <select value={featuredBank} onChange={(event) => setFeaturedBank(event.target.value as "BCA" | "BCN")} style={inputStyle}><option value="BCA">BCA</option><option value="BCN">BCN</option></select></label><button type="button" disabled={featuredPromotionBusy === item.id || item.isFeatured} onClick={() => void requestFeaturedPromotion(item)} style={{ ...actionBtnStyle("#9A7416"), color: "#FFF7D6", border: "1px solid rgba(253,230,138,.55)" }}>{featuredPromotionBusy === item.id ? t("A registar pedido…") : t("Atualizar para Premium · 1.000 CVE")}</button></>}
                      </div>;
                    })()}
                    {item.listingStatus === "suspended" && <button type="button" onClick={() => void republishListing(item)} style={actionBtnStyle("#15803D")} >{t("Voltar a publicar")}</button>}
                    {item.listingStatus !== "rejected" && (
                      <div>
                        <button
                          type="button"
                          style={secondaryBtnStyle}
                          onClick={() => editingListingId === item.id ? (setEditingListingId(null), setEditDraft(null), setEditFeedback("")) : beginListingEdit(item)}
                        >
                          {t(editingListingId === item.id ? "Cancelar edição" : "Editar anúncio")}
                        </button>
                      </div>
                    )}

                    {authUser && item.ownerAccountId === authUser.id && (
                      <React.Suspense fallback={<span style={{ color: "#AFC0D6" }}>{t("A carregar fotografias…")}</span>}><ListingMediaManager language={language} listingId={item.id} ownerId={authUser.id} currentCover={item.image} listingStatus={item.listingStatus} onCoverChange={(url) => setListings((prev) => prev.map((current) => current.id === item.id ? { ...current, image: url } : current))} /></React.Suspense>
                    )}

                    {editingListingId === item.id && editDraft && (
                      <form onSubmit={(e) => saveListingEdit(e, item)} style={{ display: "grid", gap: "0.7rem", borderTop: "1px solid rgba(181,195,216,0.16)", paddingTop: "1rem" }}>
                        <strong >{t("Editar dados do anúncio")}</strong>
                        <label style={{ display: "grid", gap: "0.3rem", color: "#B5C3D8", fontSize: "0.82rem" }}>
                          Título
                          <input required minLength={1} maxLength={100} value={editDraft.title} onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })} style={inputStyle} />
                        </label>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.65rem" }}>
                          <label style={{ display: "grid", gap: "0.3rem", color: "#B5C3D8", fontSize: "0.82rem" }}>
                            Categoria
                            <select value={editDraft.category} onChange={(e) => setEditDraft({ ...editDraft, category: e.target.value, subcategory: getCategorySubcategories(e.target.value)[0] || "" })} style={inputStyle}>
                              {Array.from(new Set([...availableCategories, editDraft.category])).map((value) => <option key={value} value={value}>{value}</option>)}
                            </select>
                          </label>
                          <label style={{ display: "grid", gap: "0.3rem", color: "#B5C3D8", fontSize: "0.82rem" }}>
                            Subcategoria
                            <select value={editDraft.subcategory} onChange={(e) => setEditDraft({ ...editDraft, subcategory: e.target.value })} style={inputStyle}>
                              {Array.from(new Set([...getCategorySubcategories(editDraft.category), editDraft.subcategory].filter(Boolean))).map((value) => <option key={value} value={value}>{value}</option>)}
                            </select>
                          </label>
                          <label style={{ display: "grid", gap: "0.3rem", color: "#B5C3D8", fontSize: "0.82rem" }}>
                            Ilha
                            <select value={editDraft.island} onChange={(e) => setEditDraft({ ...editDraft, island: e.target.value, municipality: LOCATIONS[e.target.value]?.[0] || "" })} style={inputStyle}>
                              {Object.keys(LOCATIONS).map((value) => <option key={value} value={value}>{value}</option>)}
                            </select>
                          </label>
                          <label style={{ display: "grid", gap: "0.3rem", color: "#B5C3D8", fontSize: "0.82rem" }}>
                            Concelho / localidade
                            <select value={editDraft.municipality} onChange={(e) => setEditDraft({ ...editDraft, municipality: e.target.value })} style={inputStyle}>
                              {(LOCATIONS[editDraft.island] || []).map((value) => <option key={value} value={value}>{value}</option>)}
                            </select>
                          </label>
                          <label style={{ display: "grid", gap: "0.3rem", color: "#B5C3D8", fontSize: "0.82rem" }}>
                            Preço / valor
                            <input maxLength={60} value={editDraft.price} onChange={(e) => setEditDraft({ ...editDraft, price: e.target.value })} style={inputStyle} />
                          </label>
                          <label style={{ display: "grid", gap: "0.3rem", color: "#B5C3D8", fontSize: "0.82rem" }}>
                            WhatsApp
                            <input value={editDraft.whatsapp} onChange={(e) => setEditDraft({ ...editDraft, whatsapp: e.target.value })} style={inputStyle} />
                          </label>
                          <label style={{ display: "grid", gap: "0.3rem", color: "#B5C3D8", fontSize: "0.82rem" }}>
                            Telefone
                            <input value={editDraft.phone} onChange={(e) => setEditDraft({ ...editDraft, phone: e.target.value })} style={inputStyle} />
                          </label>
                          <label style={{ display: "grid", gap: "0.3rem", color: "#B5C3D8", fontSize: "0.82rem" }}>
                            {t("Imagem (URL HTTPS)")}
                            <input type="url" value={editDraft.image} onChange={(e) => setEditDraft({ ...editDraft, image: e.target.value })} style={inputStyle} />
                          </label>
                        </div>
                        <label style={{ display: "grid", gap: "0.3rem", color: "#B5C3D8", fontSize: "0.82rem" }}>
                          {t("Descrição")}
                          <textarea rows={4} maxLength={3000} value={editDraft.description} onChange={(e) => setEditDraft({ ...editDraft, description: e.target.value })} style={{ ...inputStyle, resize: "vertical" }} />
                        </label>
                        {editFeedback && <div style={feedbackBoxStyle}>{editFeedback}</div>}
                        <div style={{ display: "flex", gap: "0.55rem", flexWrap: "wrap" }}>
                          <button type="submit" style={primaryBtnStyle}>{t("Guardar alterações")}</button>
                          <button type="button" style={secondaryBtnStyle} onClick={() => { setEditingListingId(null); setEditDraft(null); setEditFeedback(""); }}>{t("Cancelar")}</button>
                        </div>
                      </form>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {tab === "admin" && (
          <section style={panelStyle}>
            <AdminErrorBoundary title="O painel administrativo encontrou um erro ao carregar.">
            <React.Suspense fallback={<div style={{ minHeight: 60 }} />}><FinancePanel canAdmin={canAdmin} /></React.Suspense>
            <React.Suspense fallback={<div style={{ minHeight: 60 }} />}><MonetizationPanel canAdmin={canAdmin} /></React.Suspense>
            <React.Suspense fallback={<div style={{ minHeight: 60 }} />}><ListingPaymentsPanel userId={authUser?.id ?? null} listings={accountListings} canAdmin={canAdmin} onPaymentReviewed={(listingId) => {
              void supabase.from("listings").select("*").eq("id", listingId).maybeSingle().then(({ data, error }) => {
                if (error) { console.error("Falha ao atualizar o anúncio após rever pagamento:", error.message); return; }
                if (data) setListings((prev) => prev.map((item) => item.id === listingId ? mapDatabaseListing(data as Record<string, unknown>) : item));
              });
            }} /></React.Suspense>
            <React.Suspense fallback={<div style={{ minHeight: 40 }} />}><ListingReportsPanel canAdmin={canAdmin} /></React.Suspense>
            <React.Suspense fallback={<div style={{ minHeight: 60 }} />}><ProcuroAdminPanel canAdmin={canAdmin} /></React.Suspense>
            <React.Suspense fallback={<div style={{ minHeight: 60 }} />}><StoreModerationPanel canAdmin={canAdmin} adminId={authUser?.id ?? null} /></React.Suspense>
            <span style={eyebrowStyle("#EC4899")}>GOVERNANÇA E MODERAÇÃO</span>
            <h1 style={{ margin: "0.25rem 0 0.4rem", fontSize: "1.65rem" }}>
              Painel Administrativo
            </h1>
            <p style={{ margin: "0 0 1.2rem", color: "#B5C3D8", fontSize: "0.92rem" }}>
              Painel ligado à base de dados partilhada. As ações de moderação são validadas pelo servidor e registadas na auditoria.
            </p>
            {feedback && <div role="status" aria-live="polite" style={{ ...feedbackBoxStyle, marginBottom: "1rem" }}>{feedback}</div>}

            <div style={{ display: "grid", gap: "0.9rem", marginBottom: "1.5rem" }}>
              <section style={{ ...subCardStyle, border: "1px solid rgba(212,175,55,.42)" }}>
                <strong style={{ color: "#FDE68A", fontSize: "1.05rem" }}>Pedidos de Destaque Premium</strong>
                <span style={{ color: "#B5C3D8", fontSize: ".82rem" }}>Atualização de anúncio Normal para Premium: 1.000 CVE adicionais por 30 dias. Durante a campanha, a administração pode oferecer Premium gratuitamente a anúncios selecionados. Confirme apenas pagamentos efetivamente recebidos e verificados.</span>
                {featuredPromotions.filter((promotion) => promotion.status === "pending_payment").length === 0 ? <span style={{ color: "#94A3B8", fontSize: ".85rem" }}>Não existem pedidos pendentes de pagamento.</span> : featuredPromotions.filter((promotion) => promotion.status === "pending_payment").map((promotion) => {
                  const promotedListing = listings.find((entry) => entry.id === promotion.listing_id);
                  return <div key={promotion.id} style={{ ...rowCardStyle, display: "grid", gap: ".55rem" }}>
                    <strong>{promotedListing?.title || "Anúncio " + promotion.listing_id}</strong>
                    <span style={{ color: "#B5C3D8", fontSize: ".82rem" }}>Anunciante: {promotedListing?.ownerEmail || promotion.owner_id} · {promotion.amount_cve.toLocaleString("pt-PT")} CVE · {promotion.duration_days} dias · {promotion.bank || "Banco por selecionar"} · Pedido em {new Date(promotion.created_at).toLocaleString("pt-PT")}</span><strong style={{ color: "#FDE68A", letterSpacing: ".08em" }}>Referência CVC: {promotion.payment_code || "Não disponível"}</strong>
                    <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                      <button type="button" disabled={featuredPromotionBusy === promotion.id} onClick={() => void reviewFeaturedPromotion(promotion.id, "confirm")} style={actionBtnStyle("#15803D")}>{featuredPromotionBusy === promotion.id ? "A processar…" : "Confirmar pagamento e ativar"}</button>
                      <button type="button" disabled={featuredPromotionBusy === promotion.id} onClick={() => void reviewFeaturedPromotion(promotion.id, "reject")} style={actionBtnStyle("#991B1B")}>Rejeitar pedido</button>
                    </div>
                  </div>;
                })}
              </section>
              {listings.map((item) => (
                <div key={item.id} style={subCardStyle}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                    <div>
                      <strong style={{ fontSize: "1rem" }}>
                        {item.id} — {item.title}
                      </strong>
                      <div style={{ fontSize: "0.83rem", color: "#B5C3D8", marginTop: "0.15rem" }}>
                        Anunciante: {item.ownerEmail} · Método: {item.paymentMethod} · Ref: {item.proofRef || "—"}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", fontSize: "0.78rem" }}>
                      <span style={badgeStyle("#1D4ED8")}>Pagamento: {item.paymentStatus}</span>
                      <span style={badgeStyle("#6D28D9")}>Anúncio: {item.listingStatus}</span>
                    </div>
                  </div>
                  {canAdmin && authUser && item.listingStatus === "published" && (
                    <React.Suspense fallback={<span style={{ color: "#AFC0D6", fontSize: 12 }}>A carregar gestão de fotografias…</span>}>
                      <AdminListingMediaManager
                        listingId={item.id}
                        ownerId={item.ownerAccountId}
                        adminId={authUser.id}
                        currentCover={item.image}
                        onCoverChange={(url) => setListings((prev) => prev.map((current) => current.id === item.id ? { ...current, image: url } : current))}
                      />
                    </React.Suspense>
                  )}
                  {item.moderationNote && item.listingStatus === "suspended" && <div style={{ color: "#FDE68A", fontSize: ".82rem" }}>Motivo da suspensão: {item.moderationNote}</div>}

                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.25rem" }}>
                    <button
                      type="button"
                      disabled={item.listingStatus !== "published" || verificationBusy === item.id}
                      onClick={() => void toggleListingVerification(item)}
                      title="Atribua o selo apenas depois de confirmar os dados do anúncio."
                      style={{ ...actionBtnStyle("#0F766E"), opacity: item.listingStatus !== "published" || verificationBusy === item.id ? 0.55 : 1 }}
                    >
                      {verificationBusy === item.id ? "A processar…" : item.isVerified ? "Retirar selo de verificado" : "Marcar como verificado"}
                    </button>
                    {verificationFeedback?.listingId === item.id && <div role="status" aria-live="polite" style={{ flexBasis: "100%", padding: ".65rem .8rem", borderRadius: 8, border: "1px solid rgba(45,212,191,.35)", background: "rgba(13,148,136,.12)", color: "#99F6E4", fontSize: ".84rem" }}>{verificationFeedback.message}</div>}
                    <button
                      type="button"
                      disabled={!featuredSchemaAvailable || item.listingStatus !== "published" || featuredPromotionBusy === item.id}
                      title={!featuredSchemaAvailable ? "As colunas de destaque não foram reconhecidas." : item.listingStatus !== "published" ? "Só anúncios publicados podem ser destacados." : undefined}
                      onClick={() => void toggleListingFeatured(item)}
                      style={{ ...actionBtnStyle("#B8860B"), opacity: !featuredSchemaAvailable || item.listingStatus !== "published" || featuredPromotionBusy === item.id ? 0.55 : 1, cursor: !featuredSchemaAvailable || item.listingStatus !== "published" || featuredPromotionBusy === item.id ? "not-allowed" : "pointer" }}
                    >
                      {featuredPromotionBusy === item.id ? "A processar…" : item.isFeatured ? "Retirar destaque premium" : "Destacar anúncio"}
                    </button>
                    {featuredActionFeedback?.listingId === item.id && <div role="status" aria-live="polite" style={{ flexBasis: "100%", padding: "0.65rem 0.8rem", borderRadius: 8, border: "1px solid rgba(253,230,138,.45)", background: "rgba(120,85,10,.18)", color: "#FDE68A", fontSize: ".84rem", lineHeight: 1.45 }}>{featuredActionFeedback.message}</div>}
                    {!featuredSchemaAvailable && <span style={{ flexBasis: "100%", color: "#FCA5A5", fontSize: ".8rem" }}>Destaque indisponível: as colunas de destaque não foram reconhecidas.</span>}
                    {item.listingStatus !== "published" && <span style={{ flexBasis: "100%", color: "#FCA5A5", fontSize: ".8rem" }}>Este anúncio não está publicado; só anúncios publicados podem receber destaque.</span>}
                    <button
                      type="button"
                      onClick={() => updatePaymentAndListing(item.id, "confirmed", "published")}
                      style={actionBtnStyle("#16A34A")}
                    >
                      Confirmar Pagamento e Publicar
                    </button>
                    <button
                      type="button"
                      onClick={() => updatePaymentAndListing(item.id, "confirmed", "pending")}
                      style={actionBtnStyle("#2563EB")}
                    >
                      Só Confirmar Pagamento
                    </button>
                    <button
                      type="button"
                      onClick={() => { const reason = window.prompt("Indique o que o anunciante deve melhorar:"); if (reason?.trim()) void updatePaymentAndListing(item.id, item.paymentStatus, "suspended", reason.trim().slice(0, 1000)); }}
                      style={actionBtnStyle("#D97706")}
                    >
                      Suspender
                    </button>
                    <button
                      type="button"
                      onClick={() => updatePaymentAndListing(item.id, "rejected", "rejected")}
                      style={actionBtnStyle("#DC2626")}
                    >
                      Rejeitar
                    </button>
                    <button
                      type="button"
                      onClick={() => void deleteListingAsAdmin(item)}
                      style={actionBtnStyle("#991B1B")}
                    >
                      Autorizar eliminação
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={subCardStyle}>
              <strong style={{ fontSize: "0.98rem" }}>Registo de Auditoria</strong>
              <ul style={{ margin: "0.35rem 0 0", paddingLeft: "1.15rem", fontSize: "0.85rem", color: "#B5C3D8", lineHeight: 1.55 }}>
                {auditLogs.map((log, idx) => (
                  <li key={idx}>{log}</li>
                ))}
              </ul>
            </div>
            </AdminErrorBoundary>
          </section>
        )}
      </main>

      <footer
        style={{
          marginTop: "2.5rem",
          padding: "2.5rem 1.25rem 1.15rem",
          background: "linear-gradient(180deg, #10182A 0%, #080E1B 100%)",
          borderTop: "1px solid rgba(181,195,216,0.2)",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(0,1.2fr) repeat(3,minmax(0,1fr))", gap: "2rem", alignItems: "start" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", minWidth: 0 }}>
            <img
              src="/logo-principal.svg"
              alt={t("Símbolo CaboVerde Conecta")}
              width="92"
              height="92"
              loading="lazy"
              style={{ width: 92, height: 92, objectFit: "contain", flex: "0 0 auto" }}
            />
            <div style={{ minWidth: 0 }}>
              <strong style={{ display: "block", color: "#F8FAFC", fontSize: "1.12rem", letterSpacing: "-.025em", margin: "0.15rem 0 .45rem" }}>CaboVerde Conecta</strong>
              <p style={{ margin: 0, color: "#AFC0D5", fontSize: ".88rem", lineHeight: 1.65 }}>{t("O ponto de encontro entre quem procura e quem oferece em Cabo Verde.")}</p>
            </div>
          </div>
          <div style={{ display: "grid", alignContent: "start", gap: ".7rem" }}>
            <strong style={{ color: "#F8FAFC", fontSize: ".9rem", letterSpacing: ".04em" }}>{t("CONTACTOS")}</strong>
            <a href="mailto:jnivaldoliveira@gmail.com" style={{ color: "#D7E6F4", textDecoration: "none", fontSize: ".9rem", lineHeight: 1.5, overflowWrap: "anywhere" }}>✉ jnivaldoliveira@gmail.com</a>
            <a href={`https://wa.me/2389823835?text=${encodeURIComponent(t("Olá! Preciso de ajuda com o CaboVerde Conecta."))}`} target="_blank" rel="noopener noreferrer" style={{ color: "#8EF0C8", textDecoration: "none", fontSize: ".9rem", lineHeight: 1.5 }}>WhatsApp · +238 982 38 35 ↗</a>
            <a href="https://www.instagram.com/caboverdeconecta/" target="_blank" rel="noopener noreferrer" aria-label={t("Instagram CaboVerde Conecta, abre numa nova janela")} style={{ display: "inline-flex", alignItems: "center", gap: ".65rem", width: "fit-content", color: "#F8FAFC", textDecoration: "none", fontSize: ".92rem", lineHeight: 1.5, fontWeight: 750, transition: "transform .18s ease, opacity .18s ease" }} onMouseEnter={(event) => { event.currentTarget.style.transform = "translateY(-2px)"; event.currentTarget.style.opacity = ".92"; }} onMouseLeave={(event) => { event.currentTarget.style.transform = "translateY(0)"; event.currentTarget.style.opacity = "1"; }}><span aria-hidden="true" style={{ display: "inline-grid", placeItems: "center", width: 34, height: 34, borderRadius: 10, background: "linear-gradient(45deg,#FCAF45 0%,#F77737 25%,#E1306C 55%,#C13584 75%,#833AB4 100%)", color: "#FFFFFF", boxShadow: "0 4px 12px rgba(225,48,108,.28)" }}><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></span><span>@caboverdeconecta</span><span aria-hidden="true" style={{ color: "#F9A8D4", fontSize: ".85rem" }}>↗</span></a>
            <span style={{ color: "#8192AA", fontSize: ".8rem" }}>{t("Apoio a utilizadores e anunciantes")}</span>
          </div>
          <div style={{ display: "grid", alignContent: "start", gap: ".7rem" }}>
            <strong style={{ color: "#F8FAFC", fontSize: ".9rem", letterSpacing: ".04em" }}>{t("INFORMAÇÃO")}</strong>
            <button type="button" onClick={() => setPrivacyOpen(true)} style={{ justifySelf: "start", border: 0, padding: 0, background: "transparent", color: "#D7E6F4", textDecoration: "none", fontSize: ".9rem", cursor: "pointer", textAlign: "left" }}>{t("Política de Privacidade")}</button>
            <span style={{ color: "#8192AA", fontSize: ".82rem", lineHeight: 1.55 }}>{t("A sua confiança e a proteção dos seus dados são importantes para nós.")}</span>
          </div>
          <div style={{ display: "grid", alignContent: "start", gap: ".7rem" }}>
            <strong style={{ color: "#F8FAFC", fontSize: ".9rem", letterSpacing: ".04em" }}>{t("DIVULGUE A PLATAFORMA")}</strong>
            <button type="button" onClick={() => setShareOpen(true)} style={{ justifySelf: "start", display: "inline-flex", alignItems: "center", gap: ".55rem", border: "1px solid rgba(142,240,200,.5)", borderRadius: 10, padding: ".68rem .9rem", background: "linear-gradient(120deg,#0D8060,#145A50)", color: "#FFFFFF", fontSize: ".9rem", fontWeight: 800, cursor: "pointer", boxShadow: "0 8px 22px rgba(0,0,0,.2)" }}>{t("Partilhar CaboVerde Conecta")}</button>
            <span style={{ color: "#8192AA", fontSize: ".82rem", lineHeight: 1.55 }}>{t("Ajude mais pessoas a encontrar produtos, imóveis, viaturas, profissionais e serviços em Cabo Verde.")}</span>
          </div>
        </div>
        <div style={{ maxWidth: 1200, margin: "2rem auto 0", paddingTop: "1rem", borderTop: "1px solid rgba(181,195,216,0.12)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".75rem", flexWrap: "wrap", color: "#8192AA", fontSize: ".76rem" }}>
          <span>© {new Date().getFullYear()} CaboVerde Conecta. {t("Todos os direitos reservados.")}</span>
          <span >{t("Feito para ligar Cabo Verde.")}</span>
        </div>
      </footer>

      {shareOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="share-title" onClick={() => setShareOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 125, display: "grid", placeItems: "center", background: "rgba(3,6,15,.88)", backdropFilter: "blur(8px)", padding: "1rem" }}>
          <section onClick={(event) => event.stopPropagation()} style={{ width: "min(540px,100%)", padding: "clamp(1.1rem,3vw,1.7rem)", background: "#10182A", border: "1px solid rgba(142,240,200,.28)", borderRadius: 18, boxShadow: "0 28px 75px rgba(0,0,0,.5)", color: "#D7E6F4" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: ".6rem" }}>
              <div><span style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 800, letterSpacing: ".1em" }} >{t("ESPALHE A CONEXÃO")}</span><h2 id="share-title" style={{ color: "#F8FAFC", margin: ".25rem 0 0", fontSize: "1.45rem" }} >{t("Partilhar CaboVerde Conecta")}</h2></div>
              <button type="button" onClick={() => setShareOpen(false)} aria-label={t("Fechar partilha")} style={{ ...secondaryBtnStyle, width: "auto", padding: ".5rem .75rem" }} >{t("Fechar ×")}</button>
            </div>
            <p style={{ color: "#AFC0D5", lineHeight: 1.55, fontSize: ".9rem" }} >{t("Convide amigos, familiares e empresas a conhecer o ponto de encontro entre quem procura e quem oferece em Cabo Verde.")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: ".65rem", marginTop: "1rem" }}>
              <a href={`https://wa.me/?text=${encodeURIComponent(t("Conheça o CaboVerde Conecta — encontre e divulgue produtos, imóveis, viaturas, profissionais e serviços em Cabo Verde: https://www.caboverdeconecta.com"))}`} target="_blank" rel="noopener noreferrer" style={{ ...shareLinkStyle }}>WhatsApp ↗</a>
              <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.caboverdeconecta.com" target="_blank" rel="noopener noreferrer" style={{ ...shareLinkStyle }}>Facebook ↗</a>
              <a href={`https://t.me/share/url?url=${encodeURIComponent("https://www.caboverdeconecta.com")}&text=${encodeURIComponent(t("Conheça o CaboVerde Conecta!"))}`} target="_blank" rel="noopener noreferrer" style={{ ...shareLinkStyle }}>Telegram ↗</a>
              <a href={`mailto:?subject=${encodeURIComponent(t("Conheça o CaboVerde Conecta"))}&body=${encodeURIComponent(t("Visite https://www.caboverdeconecta.com — o ponto de encontro entre quem procura e quem oferece em Cabo Verde."))}`} style={{ ...shareLinkStyle }}>E-mail ↗</a>
              <button type="button" onClick={() => { const url = "https://www.caboverdeconecta.com"; if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(() => window.alert(t("Endereço copiado. Já pode colar no Instagram, YouTube ou onde desejar."))); else window.prompt(t("Copie o endereço do site:"), url); }} style={{ ...shareLinkStyle, cursor: "pointer" }} >{t("Copiar endereço")}</button>
              <button type="button" onClick={() => { const url = "https://www.caboverdeconecta.com"; const text = t("Conheça o CaboVerde Conecta — encontre e divulgue produtos, imóveis, viaturas, profissionais e serviços em Cabo Verde: https://www.caboverdeconecta.com").replace(": https://www.caboverdeconecta.com", ""); if (navigator.share) navigator.share({ title: "CaboVerde Conecta", text, url }).catch(() => {}); else if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text + " " + url).then(() => window.alert(t("Texto e endereço copiados para partilhar."))); else window.prompt(t("Copie para partilhar:"), text + " " + url); }} style={{ ...shareLinkStyle, cursor: "pointer", background: "linear-gradient(120deg,#0D8060,#145A50)", color: "#FFFFFF" }} >{t("Mais opções no telemóvel ↗")}</button>
            </div>
            <p style={{ margin: ".9rem 0 0", color: "#8192AA", fontSize: ".78rem", lineHeight: 1.5 }}>{t("Instagram e YouTube: copie o endereço e cole na descrição, biografia, publicação ou mensagem. A disponibilidade das opções depende da aplicação e do dispositivo.")}</p>
          </section>
        </div>
      )}

      {privacyOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="privacy-title" onClick={() => setPrivacyOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 120, background: "rgba(3,6,15,.88)", backdropFilter: "blur(8px)", overflowY: "auto", padding: "1rem" }}>
          <section onClick={(event) => event.stopPropagation()} style={{ width: "min(820px,100%)", margin: "2rem auto", padding: "clamp(1rem,3vw,2rem)", background: "#10182A", border: "1px solid rgba(181,195,216,.22)", borderRadius: 18, boxShadow: "0 28px 75px rgba(0,0,0,.5)", color: "#D7E6F4", lineHeight: 1.7 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: "1rem" }}>
              <div><span style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 800, letterSpacing: ".1em" }}>CABOVERDE CONECTA</span><h2 id="privacy-title" style={{ color: "#F8FAFC", margin: ".2rem 0 0", fontSize: "1.55rem" }} >{t("Política de Privacidade")}</h2></div>
              <button type="button" onClick={() => setPrivacyOpen(false)} aria-label={t("Fechar política de privacidade")} style={{ ...secondaryBtnStyle, width: "auto", padding: ".55rem .8rem" }}>{t("Fechar ×")}</button>
            </div>
            <p style={{ color: "#AFC0D5", fontSize: ".82rem" }}>{t("Última atualização:")} {new Intl.DateTimeFormat(language === "en" ? "en-GB" : language === "fr" ? "fr-FR" : language === "es" ? "es-ES" : "pt-CV", { day: "numeric", month: "long", year: "numeric" }).format(new Date(2026, 10, 28))}</p>
            <p>{t("Esta política explica, de forma clara, como o CaboVerde Conecta recolhe, utiliza, conserva e protege informações quando visita a plataforma, cria uma conta, publica um anúncio ou entra em contacto connosco.")}</p>
            <h3 style={{ color: "#F8FAFC" }}>{t("1. Que informações podemos recolher")}</h3>
            <p>{t("Podemos tratar dados de conta e autenticação (como nome, endereço de email e dados necessários para iniciar sessão, incluindo através do Google); dados fornecidos nos anúncios (título, descrição, localização, fotografias, preço e contactos que o anunciante decida divulgar); mensagens enviadas ao suporte; denúncias de anúncios; e informação técnica básica necessária para segurança, funcionamento e diagnóstico da plataforma.")}</p>
            <h3 style={{ color: "#F8FAFC" }}>{t("2. Para que utilizamos os dados")}</h3>
            <p>{t("Utilizamos os dados para criar e gerir contas, apresentar e administrar anúncios, permitir o contacto direto entre interessados e anunciantes, prestar apoio, gerir denúncias e prevenir fraude ou abuso, verificar pagamentos relacionados com anúncios e manter a segurança e o funcionamento do serviço.")}</p>
            <h3 style={{ color: "#F8FAFC" }}>{t("3. Anúncios e partilha de informação")}</h3>
            <p>{t("Os dados incluídos num anúncio publicado — incluindo fotografias, localização e contactos escolhidos pelo anunciante — podem ficar visíveis publicamente. O CaboVerde Conecta não deve ser utilizado para publicar dados pessoais de terceiros sem autorização. Quando contacta um anunciante, a comunicação pode continuar diretamente por telefone ou WhatsApp, sujeito também às políticas desses serviços.")}</p>
            <h3 style={{ color: "#F8FAFC" }}>{t("4. Prestadores de serviços")}</h3>
            <p>{t("A plataforma utiliza prestadores tecnológicos para alojamento, base de dados, autenticação e operação do site, incluindo serviços da Supabase e da Vercel. Se escolher iniciar sessão com Google, a autenticação também envolve a Google. Estes prestadores tratam informação na medida necessária à prestação dos respetivos serviços, de acordo com os seus próprios termos e políticas.")}</p>
            <h3 style={{ color: "#F8FAFC" }}>{t("5. Conservação e segurança")}</h3>
            <p>{t("Conservamos os dados pelo período necessário para prestar o serviço, cumprir obrigações aplicáveis, resolver disputas e proteger a plataforma. Aplicamos medidas técnicas e organizativas razoáveis para proteger a informação, mas nenhum serviço online pode garantir segurança absoluta.")}</p>
            <h3 style={{ color: "#F8FAFC" }}>{t("6. Os seus direitos e escolhas")}</h3>
            <p>{t("Pode solicitar acesso, correção ou eliminação dos seus dados pessoais, bem como colocar questões sobre a sua utilização, através dos contactos indicados abaixo. Alguns dados poderão ter de ser conservados quando exista uma obrigação legal ou necessidade legítima de segurança, prevenção de fraude ou resolução de litígios. Pode também optar por não divulgar dados pessoais nos campos públicos dos anúncios.")}</p>
            <h3 style={{ color: "#F8FAFC" }}>{t("7. Cookies e tecnologias semelhantes")}</h3>
            <p>{t("A plataforma e os seus prestadores podem utilizar armazenamento local, cookies ou tecnologias semelhantes estritamente necessários à autenticação, segurança, preferências e funcionamento do serviço. As definições do navegador permitem gerir ou bloquear cookies, embora algumas funcionalidades possam deixar de funcionar corretamente.")}</p>
            <h3 style={{ color: "#F8FAFC" }}>{t("8. Alterações a esta política")}</h3>
            <p>{t("Podemos atualizar esta política para refletir alterações no serviço ou nas obrigações aplicáveis. A versão em vigor será disponibilizada nesta página, com a respetiva data de atualização.")}</p>
            <h3 style={{ color: "#F8FAFC" }}>{t("9. Contactos")}</h3>
            <p>{t("Para questões ou pedidos relacionados com privacidade e dados pessoais, contacte-nos por")} <a href="mailto:jnivaldoliveira@gmail.com" style={{ color: "#8EF0C8" }}>jnivaldoliveira@gmail.com</a> ou pelo WhatsApp <a href="https://wa.me/2389823835" target="_blank" rel="noopener noreferrer" style={{ color: "#8EF0C8" }}>+238 982 38 35</a>.</p>
            <p style={{ color: "#8192AA", fontSize: ".8rem", borderTop: "1px solid rgba(181,195,216,.12)", paddingTop: ".8rem" }}>{t("Esta política é uma informação geral sobre o funcionamento da plataforma e deve ser revista para refletir a entidade jurídica responsável e os requisitos legais aplicáveis em Cabo Verde antes de ser considerada aconselhamento jurídico.")}</p>
          </section>
        </div>
      )}

      {/* Assistente temporariamente oculto; a implementação será preservada para uma revisão posterior. */}
      {selectedListing && (
        <div role="dialog" aria-modal="true" aria-label={t("DETALHES DO ANÚNCIO") + ": " + selectedListing.title} onClick={closeListingDetails} style={{ position: "fixed", inset: 0, zIndex: 90, background: "rgba(3,6,15,.88)", backdropFilter: "blur(8px)", overflowY: "auto", padding: "1rem" }}>
          <section onClick={(e) => e.stopPropagation()} style={{ width: "min(920px,100%)", margin: "2rem auto", background: "#10182A", border: "1px solid rgba(181,195,216,.22)", borderRadius: 20, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,.5)" }}>
            <div style={{ padding: "1rem 1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, borderBottom: "1px solid rgba(181,195,216,.14)" }}><span style={{ color: "#93C5FD", fontWeight: 750, fontSize: ".8rem" }} >{t("DETALHES DO ANÚNCIO")}</span><button type="button" onClick={closeListingDetails} style={secondaryBtnStyle}>Fechar ×</button></div>
            <div style={{ padding: "1.1rem", display: "grid", gap: "1rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}><span style={{ ...badgeStyle("#1D4ED8"), fontSize: ".8rem" }}>{t(selectedListing.category)}</span>{selectedListing.subcategory && <span style={{ ...badgeStyle("#334155"), fontSize: ".8rem" }}>{t(selectedListing.subcategory)}</span>}{clockNow - new Date(selectedListing.createdAt).getTime() < 86_400_000 && clockNow >= new Date(selectedListing.createdAt).getTime() && <span style={{ ...badgeStyle("#FACC15"), color: "#172033", fontSize: ".8rem" }}>{t("Novo anúncio")}</span>}</div>
              
              <div style={{ color: "#B5C3D8" }}>📍 {selectedListing.municipality}{selectedListing.island ? ", " + selectedListing.island : ""}</div>
              <div style={{ padding: "1rem", borderRadius: 14, background: "linear-gradient(135deg,rgba(56,214,160,.13),rgba(96,165,250,.1))", border: "1px solid rgba(56,214,160,.25)" }}><strong style={{ color: "#5EEAD4", fontSize: "1.5rem" }}>{selectedListing.price || t("Preço sob consulta")}</strong></div>
              <ListingGallery title={selectedListing.title} images={(mediaByListing[selectedListing.id] || []).filter(m => m.type === "image").sort((a,b)=>a.sort-b.sort)} fallbackImage={selectedListing.image} language={language} onOpen={(src,images,index)=>setLightbox({src,title:selectedListing.title,images,index})}/>
              <TranslatedListingContent listingId={selectedListing.id} title={selectedListing.title} description={selectedListing.description} language={language} />
              {(mediaByListing[selectedListing.id] || []).filter(m=>m.type==="video").map(m=><video key={m.id} src={m.url} controls style={{ width: "100%", maxHeight: 400, borderRadius: 12, background: "#070B18" }}/>)}
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", padding: ".55rem .7rem", border: "1px solid rgba(96,165,250,.28)", borderRadius: 10, background: "rgba(30,64,175,.12)" }}>
                <span style={{ color: "#BFDBFE", fontSize: ".82rem", fontWeight: 650 }} >{t("Link direto deste anúncio:")}</span>
                <a href={`https://www.caboverdeconecta.com/anuncio/${encodeURIComponent(selectedListing.id)}`} target="_blank" rel="noopener noreferrer" style={{ color: "#7DD3FC", fontSize: ".82rem", overflowWrap: "anywhere" }}>www.caboverdeconecta.com/anuncio/{selectedListing.id}</a>
                <button type="button" onClick={() => { void navigator.clipboard?.writeText(`https://www.caboverdeconecta.com/anuncio/${encodeURIComponent(selectedListing.id)}`); setFeedback(t("Link do anúncio copiado.")); }} style={{ ...secondaryBtnStyle, padding: ".4rem .65rem", fontSize: ".78rem" }} >{t("Copiar link")}</button>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", paddingTop: ".3rem" }}>
                {selectedListing.whatsapp && <a href={`https://api.whatsapp.com/send?phone=${selectedListing.whatsapp.replace(/\\D/g,"")}&text=${encodeURIComponent(t("Olá! Tenho interesse no anúncio ")+selectedListing.title+t(" publicado no CaboVerde Conecta. Gostaria de obter mais informações. Obrigado(a)!") + "\n\nConheça também o nosso site: https://www.caboverdeconecta.com")}`} target="_blank" rel="noopener noreferrer" style={{ ...whatsappBtnStyle, padding: ".85rem", minWidth: 220 }}>{t("Contactar via WhatsApp")}</a>}
                {selectedListing.phone && <a href={`tel:${selectedListing.phone.replace(/\\D/g,"")}`} style={{ ...callLinkStyle, padding: ".85rem" }} >{t("Ligar ao anunciante")}</a>}
              </div>
              <p style={{ margin: 0, color: "#94A3B8", fontSize: ".82rem" }} >{t("Contacte diretamente o anunciante e confirme os detalhes antes de qualquer negócio.")}</p>
              {selectedListing.ownerAccountId !== authUser?.id && <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8, flexWrap: "wrap", borderTop: "1px solid rgba(148,163,184,.14)", paddingTop: ".65rem" }}>
                {reportFeedback && <span role="status" style={{ color: reportFeedback.startsWith("Denúncia enviada") ? "#86EFAC" : "#FCA5A5", fontSize: ".78rem" }}>{reportFeedback}</span>}
                <button type="button" onClick={() => { if (!authUser) { setFeedback("Entre na sua conta para denunciar um anúncio."); setSelectedListing(null); setTab("account"); return; } setReportFeedback(""); setReportOpen((value) => !value); }} style={{ border: 0, padding: ".25rem .35rem", background: "transparent", color: "#94A3B8", textDecoration: "underline", fontSize: ".78rem", cursor: "pointer" }} >{t("Denunciar anúncio")}</button>
              </div>}
              {reportOpen && <form onSubmit={async (event) => { event.preventDefault(); if (!authUser || reportBusy) return; setReportBusy(true); setReportFeedback(""); const { error } = await supabase.rpc("submit_listing_report", { p_listing_id: selectedListing.id, p_reason: reportReason, p_details: reportDetails.trim() || null }); setReportBusy(false); if (error) setReportFeedback(error.message.includes("Já enviou") ? t("Já enviou uma denúncia para este anúncio.") : error.message.includes("Limite de 5 denúncias") ? t("Limite de 5 denúncias em 24 horas atingido. Tente novamente mais tarde.") : t("Não foi possível enviar. Tente novamente.")); else { setReportFeedback(t("Denúncia enviada. Obrigado por ajudar a comunidade.")); setReportOpen(false); setReportDetails(""); } }} style={{ display: "grid", gap: ".55rem", padding: ".75rem", borderRadius: 10, border: "1px solid rgba(148,163,184,.2)", background: "rgba(7,11,24,.48)" }}>
                <strong style={{ color: "#E2E8F0", fontSize: ".82rem" }} >{t("Qual é o problema?")}</strong>
                <select required value={reportReason} onChange={(event) => setReportReason(event.target.value)} style={{ ...inputStyle, padding: ".55rem .65rem", fontSize: ".82rem" }}><option value="fraude">{t("Suspeita de fraude")}</option><option value="informacao_falsa">{t("Informação falsa")}</option><option value="conteudo_inadequado">{t("Conteúdo inadequado")}</option><option value="anuncio_duplicado">{t("Anúncio duplicado")}</option><option value="outro">{t("Outro motivo")}</option></select>
                <textarea rows={2} maxLength={1000} value={reportDetails} onChange={(event) => setReportDetails(event.target.value)} placeholder={t("Detalhes adicionais (opcional)")} style={{ ...inputStyle, resize: "vertical", fontSize: ".82rem" }} />
                <div style={{ display: "flex", justifyContent: "flex-end", gap: 7 }}><button type="button" onClick={() => setReportOpen(false)} style={{ ...secondaryBtnStyle, padding: ".45rem .7rem", fontSize: ".78rem" }} >{t("Cancelar")}</button><button type="submit" disabled={reportBusy} style={{ ...primaryBtnStyle, padding: ".45rem .7rem", fontSize: ".78rem" }}>{t(reportBusy ? "A enviar…" : "Enviar denúncia")}</button></div>
              </form>}
            </div>
          </section>
        </div>
      )}
      <style>{`
        @keyframes conecta-whatsapp-pulse {
          0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, .34), 0 10px 28px rgba(0,0,0,.28); }
          70% { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0), 0 10px 28px rgba(0,0,0,.28); }
          100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0), 0 10px 28px rgba(0,0,0,.28); }
        }
        .conecta-floating-whatsapp {
          position: fixed; right: max(18px, env(safe-area-inset-right));
          bottom: max(22px, env(safe-area-inset-bottom)); z-index: 80;
          width: 62px; height: 62px; display: grid; place-items: center;
          border-radius: 50%; background: #25D366; color: #fff;
          border: 3px solid rgba(255,255,255,.96); text-decoration: none;
          animation: conecta-whatsapp-pulse 2.4s infinite;
          transition: transform .18s ease, filter .18s ease;
        }
        .conecta-floating-whatsapp:hover { transform: translateY(-3px) scale(1.04); filter: brightness(1.04); }
        .conecta-floating-whatsapp:focus-visible { outline: 3px solid #0F172A; outline-offset: 4px; }
        .conecta-floating-whatsapp svg { width: 31px; height: 31px; display: block; }
        @media (max-width: 600px) {
          .conecta-floating-whatsapp { width: 60px; height: 60px; right: 16px; bottom: max(20px, env(safe-area-inset-bottom)); }
        }
        @media (prefers-reduced-motion: reduce) { .conecta-floating-whatsapp { animation: none; transition: none; } }
      `}</style>
      <a className="conecta-floating-whatsapp"
        href="https://wa.me/2389823835?text=Ol%C3%A1!%20Entrei%20em%20contacto%20atrav%C3%A9s%20do%20CaboVerde%20Conecta.%20Gostaria%20de%20obter%20mais%20informa%C3%A7%C3%B5es."
        target="_blank" rel="noopener noreferrer"
        aria-label="Fale connosco pelo WhatsApp: +238 982 38 35"
        title="Fale connosco pelo WhatsApp">
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 3.2A12.1 12.1 0 0 0 5.6 21.5L4 28l6.7-1.7A12.1 12.1 0 1 0 16 3.2Z" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round"/>
          <path d="M12.1 10.2c-.3-.7-.7-.7-1-.7h-.8c-.3 0-.8.1-1.2.6-.4.5-1.5 1.5-1.5 3.7s1.5 4.3 1.7 4.6c.2.3 2.9 4.6 7.1 6.2 3.5 1.4 4.2 1.1 5 .9.8-.1 2.6-1.1 2.9-2.1.4-1 .4-1.9.3-2.1-.1-.2-.4-.3-.8-.5l-2.6-1.2c-.4-.2-.7-.2-1 .2-.3.4-1.1 1.4-1.4 1.7-.3.3-.5.3-.9.1-.4-.2-1.8-.7-3.4-2.1-1.3-1.1-2.1-2.5-2.4-2.9-.2-.4 0-.6.2-.8l.7-.8c.2-.3.3-.5.5-.8.1-.3 0-.6 0-.8l-1.2-2.9Z" fill="currentColor"/>
        </svg>
      </a>
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(3,6,15,0.96)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            zIndex: 100,
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: "relative", width: "min(1100px, 100%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.85rem" }}
          >
            <button type="button" aria-label={t("Fechar galeria")} onClick={() => setLightbox(null)} style={{ position: "fixed", top: "max(12px, env(safe-area-inset-top))", right: "max(12px, env(safe-area-inset-right))", minWidth: 88, height: 44, padding: "0 13px", borderRadius: 999, border: "1px solid rgba(255,255,255,.42)", background: "rgba(21,31,51,.96)", color: "#fff", fontSize: 15, fontWeight: 750, cursor: "pointer", zIndex: 110, boxShadow: "0 4px 18px rgba(0,0,0,.35)" }}>{t("Fechar ×")}</button>
            <div
              onTouchStart={(event) => {
                const touch = event.touches[0];
                if (touch) lightboxTouchStartRef.current = { x: touch.clientX, y: touch.clientY };
              }}
              onTouchEnd={(event) => {
                const start = lightboxTouchStartRef.current;
                lightboxTouchStartRef.current = null;
                const touch = event.changedTouches[0];
                if (!start || !touch || lightbox.images.length < 2) return;
                const deltaX = touch.clientX - start.x;
                const deltaY = touch.clientY - start.y;
                if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;
                const direction = deltaX < 0 ? 1 : -1;
                setLightbox((current) => {
                  if (!current || current.images.length < 2) return current;
                  const index = (current.index + direction + current.images.length) % current.images.length;
                  return { ...current, index, src: current.images[index].url };
                });
              }}
              style={{ position: "relative", width: "100%", minHeight: "min(68vh, 680px)", display: "flex", alignItems: "center", justifyContent: "center", touchAction: "pan-y" }}
            >
              <img
                key={lightbox.src}
                src={lightbox.src}
                alt={lightbox.title + " — " + t("Fotografia") + " " + (lightbox.index + 1)}
                style={{ maxWidth: "100%", width: "auto", maxHeight: "min(76vh, 760px)", objectFit: "contain", borderRadius: 10, boxShadow: "0 24px 80px rgba(0,0,0,.55)", animation: "conecta-gallery-fade .28s ease both" }}
              />
              {lightbox.images.length > 1 && (
                <>
                  <button type="button" aria-label={t("Fotografia anterior")} onClick={() => setLightbox((current) => current ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length, src: current.images[(current.index - 1 + current.images.length) % current.images.length].url } : null)} style={{ position: "absolute", left: 6, top: "50%", transform: "translateY(-50%)", width: 28, height: 28, minHeight: 28, padding: 0, borderRadius: "50%", border: "1px solid rgba(255,255,255,.28)", background: "rgba(7,11,24,.42)", color: "#fff", fontSize: 19, lineHeight: 1, cursor: "pointer" }}>‹</button>
                  <button type="button" aria-label={t("Fotografia seguinte")} onClick={() => setLightbox((current) => current ? { ...current, index: (current.index + 1) % current.images.length, src: current.images[(current.index + 1) % current.images.length].url } : null)} style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)", width: 28, height: 28, minHeight: 28, padding: 0, borderRadius: "50%", border: "1px solid rgba(255,255,255,.28)", background: "rgba(7,11,24,.42)", color: "#fff", fontSize: 19, lineHeight: 1, cursor: "pointer" }}>›</button>
                </>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.8rem", flexWrap: "wrap", color: "#F8FAFC", textAlign: "center" }}>
              <strong style={{ fontSize: "0.96rem" }}>{lightbox.title}</strong>
              {lightbox.images.length > 1 && <span style={{ padding: "0.35rem 0.7rem", borderRadius: 999, background: "rgba(255,255,255,.12)", color: "#D7E6F4", fontSize: "0.82rem", fontWeight: 700 }}>{lightbox.index + 1} de {lightbox.images.length}</span>}
            </div>
            {lightbox.images.length > 1 && (
              <div style={{ display: "flex", justifyContent: "center", gap: 7, maxWidth: "100%", overflowX: "auto", padding: "0.25rem 0.1rem 0.45rem" }}>
                {lightbox.images.map((photo, index) => (
                  <button key={photo.id} type="button" aria-label={t("Abrir fotografia ") + (index + 1)} onClick={() => setLightbox((current) => current ? { ...current, index, src: photo.url } : null)} style={{ flex: "0 0 auto", width: 62, height: 48, padding: 0, overflow: "hidden", borderRadius: 7, border: index === lightbox.index ? "2px solid #60A5FA" : "1px solid rgba(255,255,255,.22)", opacity: index === lightbox.index ? 1 : .62, background: "transparent", cursor: "pointer" }}>
                    <img src={photo.url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </button>
                ))}
              </div>
            )}
            <span style={{ color: "#9FB0C8", fontSize: "0.76rem" }}>{lightbox.images.length > 1 ? t("Deslize para a esquerda ou direita, ou use os controlos, para percorrer as fotografias") : t("Toque em Fechar para regressar ao anúncio")} · {t("Esc para fechar")}</span>
          </div>
        </div>
      )}
    </div>
  );
}

const panelStyle: React.CSSProperties = {
  backgroundColor: "#10182A",
  border: "1px solid rgba(181,195,216,0.16)",
  borderRadius: 16,
  padding: "1.35rem",
};

const subCardStyle: React.CSSProperties = {
  backgroundColor: "#151F33",
  border: "1px solid rgba(181,195,216,0.15)",
  borderRadius: 12,
  padding: "1rem",
  display: "grid",
  gap: "0.65rem",
};

const rowCardStyle: React.CSSProperties = {
  backgroundColor: "#151F33",
  border: "1px solid rgba(181,195,216,0.15)",
  borderRadius: 12,
  padding: "0.95rem",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "0.85rem",
  flexWrap: "wrap",
};

const cardStyle: React.CSSProperties = {
  backgroundColor: "#151F33",
  border: "1px solid rgba(181,195,216,0.16)",
  borderRadius: 14,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
};

const imageFrameStyle: React.CSSProperties = {
  width: "100%",
  aspectRatio: "4 / 3",
  maxHeight: 205,
  overflow: "hidden",
  backgroundColor: "#10182A",
};

const cardImageStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  maxHeight: 205,
  objectFit: "cover",
  display: "block",
  cursor: "zoom-in",
};

const inputStyle: React.CSSProperties = {
  padding: "0.64rem 0.82rem",
  borderRadius: 10,
  border: "1px solid rgba(181,195,216,0.2)",
  backgroundColor: "#151F33",
  color: "#F8FAFC",
  fontSize: "0.88rem",
};

const secondaryBtnStyle: React.CSSProperties = {
  padding: "0.64rem 0.9rem",
  borderRadius: 10,
  border: "1px solid rgba(181,195,216,0.2)",
  backgroundColor: "#151F33",
  color: "#F8FAFC",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: "0.86rem",
};

const primaryBtnStyle: React.CSSProperties = {
  padding: "0.78rem 1.15rem",
  borderRadius: 10,
  border: "none",
  backgroundColor: "#2563EB",
  color: "#F8FAFC",
  fontWeight: 700,
  fontSize: "0.92rem",
  cursor: "pointer",
};

const whatsappBtnStyle: React.CSSProperties = {
  flex: 1,
  textAlign: "center",
  padding: "0.56rem 0.75rem",
  borderRadius: 10,
  backgroundColor: "#16A34A",
  color: "#F8FAFC",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: "0.85rem",
};

const callLinkStyle: React.CSSProperties = {
  padding: "0.56rem 0.75rem",
  borderRadius: 10,
  border: "1px solid rgba(181,195,216,0.22)",
  backgroundColor: "#10182A",
  color: "#F8FAFC",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: "0.85rem",
};

const feedbackBoxStyle: React.CSSProperties = {
  backgroundColor: "#151F33",
  border: "1px solid #38D6A0",
  borderRadius: 10,
  padding: "0.85rem 1rem",
  marginBottom: "1rem",
  color: "#F8FAFC",
  fontSize: "0.88rem",
  lineHeight: 1.45,
};

function eyebrowStyle(color: string): React.CSSProperties {
  return {
    display: "inline-block",
    fontSize: "0.73rem",
    fontWeight: 700,
    letterSpacing: "0.06em",
    color,
  };
}

function badgeStyle(bg: string): React.CSSProperties {
  return {
    padding: "0.3rem 0.68rem",
    borderRadius: 999,
    backgroundColor: bg,
    color: "#F8FAFC",
    fontWeight: 600,
  };
}

function actionBtnStyle(bg: string): React.CSSProperties {
  return {
    padding: "0.5rem 0.85rem",
    borderRadius: 8,
    border: "none",
    backgroundColor: bg,
    color: "#F8FAFC",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.82rem",
  };
}
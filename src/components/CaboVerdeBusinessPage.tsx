import React from "react";
import ProfessionalDirectoryShowcase from "./ProfessionalDirectoryShowcase";
import ExchangeRatePanel from "./ExchangeRatePanel";

type SiteLanguage = "pt" | "en" | "fr" | "es";

const COPY: Record<SiteLanguage, Record<string, string>> = {
  pt: {},
  en: {
    "EMPRESAS · MARCAS · PRODUTOS · SERVIÇOS": "BUSINESSES · BRANDS · PRODUCTS · SERVICES",
    "Cabo Verde tem empresas que o mundo precisa conhecer.": "Cabo Verde has businesses the world deserves to discover.",
    "Uma montra empresarial para apresentar marcas, promover produtos e criar oportunidades dentro e fora de Cabo Verde.": "A business showcase to present brands, promote products and create opportunities in Cabo Verde and beyond.",
    "Descobrir empresas": "Discover businesses",
    "Apresentar a minha empresa": "Showcase my business",
    "Uma presença profissional. Mais confiança. Mais visibilidade.": "A professional presence. More trust. More visibility.",
    "Transformamos a presença digital das empresas numa apresentação clara, apelativa e preparada para novos mercados.": "We turn businesses’ digital presence into a clear, compelling presentation prepared for new markets.",
    "Perfil empresarial": "Business profile",
    "Conte a história da sua empresa, mostre a sua atividade e facilite o contacto com clientes e parceiros.": "Tell your company story, show what you do and make it easy for customers and partners to reach you.",
    "Produtos e serviços": "Products and services",
    "Apresente o que vende, com fotografias, informação comercial e formas simples de contacto.": "Show what you sell with photography, commercial information and simple ways to get in touch.",
    "Campanhas e destaques": "Campaigns and highlights",
    "Dê maior visibilidade a lançamentos, novidades e ofertas através de espaços promocionais.": "Give launches, news and offers greater visibility through promotional placements.",
    "Uma plataforma para diferentes dimensões de negócio": "A platform for businesses of every size",
    "Pequenas empresas": "Small businesses",
    "Uma presença digital profissional sem precisar de uma equipa de marketing.": "A professional digital presence without needing a marketing team.",
    "Marcas nacionais": "National brands",
    "Mais espaço para campanhas, produtos e comunicação com o mercado.": "More room for campaigns, products and communication with the market.",
    "Instituições e grandes empresas": "Institutions and large companies",
    "Oportunidades de patrocínio, campanhas institucionais e presença de marca.": "Sponsorship opportunities, institutional campaigns and brand presence.",
    "Visibilidade que pode atravessar fronteiras": "Visibility that can cross borders",
    "Pensado para ligar empresas cabo-verdianas à população residente, à diáspora, a visitantes, investidores e parceiros internacionais.": "Designed to connect Cape Verdean businesses with residents, the diaspora, visitors, investors and international partners.",
    "Português, inglês, francês e espanhol": "Portuguese, English, French and Spanish",
    "Conteúdos preparados para diferentes públicos": "Content prepared for different audiences",
    "Contactos diretos e chamadas para ação": "Direct contacts and clear calls to action",
    "Espaços para campanhas e patrocínios": "Campaign and sponsorship placements",
    "A sua empresa merece uma apresentação à altura.": "Your business deserves a presentation that does it justice.",
    "Comece por criar a sua página empresarial. A equipa poderá ajudar a preparar a apresentação e os conteúdos promocionais.": "Start by creating your business page. Our team can help prepare your presentation and promotional content.",
    "Criar página empresarial": "Create business page",
    "Explorar o marketplace": "Explore the marketplace",
    "Informação útil": "Useful information",
    "Indicadores cambiais": "Exchange indicators",
    "Dados sujeitos à disponibilidade das fontes.": "Data subject to source availability.",
    "A plataforma está a receber as primeiras empresas.": "The platform is welcoming its first businesses.",
    "CABO VERDE BUSINESS": "CABO VERDE BUSINESS",
    "A montra empresarial de Cabo Verde para o mundo.": "Cabo Verde’s business showcase to the world."
  },
  fr: {
    "EMPRESAS · MARCAS · PRODUTOS · SERVIÇOS": "ENTREPRISES · MARQUES · PRODUITS · SERVICES",
    "Cabo Verde tem empresas que o mundo precisa conhecer.": "Le Cap-Vert a des entreprises que le monde mérite de découvrir.",
    "Uma montra empresarial para apresentar marcas, promover produtos e criar oportunidades dentro e fora de Cabo Verde.": "Une vitrine commerciale pour présenter des marques, promouvoir des produits et créer des opportunités au Cap-Vert et au-delà.",
    "Descobrir empresas": "Découvrir les entreprises",
    "Apresentar a minha empresa": "Présenter mon entreprise",
    "Uma presença profissional. Mais confiança. Mais visibilidade.": "Une présence professionnelle. Plus de confiance. Plus de visibilité.",
    "Transformamos a presença digital das empresas numa apresentação clara, apelativa e preparada para novos mercados.": "Nous transformons la présence numérique des entreprises en une présentation claire et attrayante, prête pour de nouveaux marchés.",
    "Perfil empresarial": "Profil d’entreprise",
    "Conte a história da sua empresa, mostre a sua atividade e facilite o contacto com clientes e parceiros.": "Racontez l’histoire de votre entreprise, présentez votre activité et facilitez le contact avec vos clients et partenaires.",
    "Produtos e serviços": "Produits et services",
    "Apresente o que vende, com fotografias, informação comercial e formas simples de contacto.": "Présentez vos produits avec des photos, des informations commerciales et des moyens simples de contact.",
    "Campanhas e destaques": "Campagnes et mises en avant",
    "Dê maior visibilidade a lançamentos, novidades e ofertas através de espaços promocionais.": "Donnez plus de visibilité aux lancements, nouveautés et offres grâce aux espaces promotionnels.",
    "Uma plataforma para diferentes dimensões de negócio": "Une plateforme pour toutes les tailles d’entreprise",
    "Pequenas empresas": "Petites entreprises",
    "Uma presença digital profissional sem precisar de uma equipa de marketing.": "Une présence numérique professionnelle sans équipe marketing.",
    "Marcas nacionais": "Marques nationales",
    "Mais espaço para campanhas, produtos e comunicação com o mercado.": "Plus d’espace pour les campagnes, les produits et la communication avec le marché.",
    "Instituições e grandes empresas": "Institutions et grandes entreprises",
    "Oportunidades de patrocínio, campanhas institucionais e presença de marca.": "Opportunités de parrainage, campagnes institutionnelles et visibilité de marque.",
    "Visibilidade que pode atravessar fronteiras": "Une visibilité sans frontières",
    "Pensado para ligar empresas cabo-verdianas à população residente, à diáspora, a visitantes, investidores e parceiros internacionais.": "Conçu pour connecter les entreprises capverdiennes aux résidents, à la diaspora, aux visiteurs, aux investisseurs et aux partenaires internationaux.",
    "Português, inglês, francês e espanhol": "Portugais, anglais, français et espagnol",
    "Conteúdos preparados para diferentes públicos": "Des contenus adaptés à différents publics",
    "Contactos diretos e chamadas para ação": "Contacts directs et appels à l’action",
    "Espaços para campanhas e patrocínios": "Espaces de campagne et de parrainage",
    "A sua empresa merece uma apresentação à altura.": "Votre entreprise mérite une présentation à sa hauteur.",
    "Comece por criar a sua página empresarial. A equipa poderá ajudar a preparar a apresentação e os conteúdos promocionais.": "Commencez par créer votre page d’entreprise. Notre équipe peut vous aider à préparer votre présentation et vos contenus promotionnels.",
    "Criar página empresarial": "Créer une page d’entreprise",
    "Explorar o marketplace": "Explorer la marketplace",
    "Informação útil": "Informations utiles",
    "Indicadores cambiais": "Indicateurs de change",
    "Dados sujeitos à disponibilidade das fontes.": "Données soumises à la disponibilité des sources.",
    "A plataforma está a receber as primeiras empresas.": "La plateforme accueille ses premières entreprises.",
    "CABO VERDE BUSINESS": "CABO VERDE BUSINESS",
    "A montra empresarial de Cabo Verde para o mundo.": "La vitrine des entreprises du Cap-Vert pour le monde."
  },
  es: {
    "EMPRESAS · MARCAS · PRODUTOS · SERVIÇOS": "EMPRESAS · MARCAS · PRODUCTOS · SERVICIOS",
    "Cabo Verde tem empresas que o mundo precisa conhecer.": "Cabo Verde tiene empresas que el mundo merece descubrir.",
    "Uma montra empresarial para apresentar marcas, promover produtos e criar oportunidades dentro e fora de Cabo Verde.": "Un escaparate empresarial para presentar marcas, promocionar productos y crear oportunidades en Cabo Verde y más allá.",
    "Descobrir empresas": "Descubrir empresas",
    "Apresentar a minha empresa": "Presentar mi empresa",
    "Uma presença profissional. Mais confiança. Mais visibilidade.": "Una presencia profesional. Más confianza. Más visibilidad.",
    "Transformamos a presença digital das empresas numa apresentação clara, apelativa e preparada para novos mercados.": "Convertimos la presencia digital de las empresas en una presentación clara y atractiva, preparada para nuevos mercados.",
    "Perfil empresarial": "Perfil empresarial",
    "Conte a história da sua empresa, mostre a sua atividade e facilite o contacto com clientes e parceiros.": "Cuente la historia de su empresa, muestre su actividad y facilite el contacto con clientes y socios.",
    "Produtos e serviços": "Productos y servicios",
    "Apresente o que vende, com fotografias, informação comercial e formas simples de contacto.": "Presente lo que vende con fotografías, información comercial y formas sencillas de contacto.",
    "Campanhas e destaques": "Campañas y destacados",
    "Dê maior visibilidade a lançamentos, novidades e ofertas através de espaços promocionais.": "Dé más visibilidad a lanzamientos, novedades y ofertas mediante espacios promocionales.",
    "Uma plataforma para diferentes dimensões de negócio": "Una plataforma para empresas de todos los tamaños",
    "Pequenas empresas": "Pequeñas empresas",
    "Uma presença digital profissional sem precisar de uma equipa de marketing.": "Una presencia digital profesional sin necesitar un equipo de marketing.",
    "Marcas nacionais": "Marcas nacionales",
    "Mais espaço para campanhas, produtos e comunicação com o mercado.": "Más espacio para campañas, productos y comunicación con el mercado.",
    "Instituições e grandes empresas": "Instituciones y grandes empresas",
    "Oportunidades de patrocínio, campanhas institucionais e presença de marca.": "Oportunidades de patrocinio, campañas institucionales y presencia de marca.",
    "Visibilidade que pode atravessar fronteiras": "Visibilidad que cruza fronteras",
    "Pensado para ligar empresas cabo-verdianas à população residente, à diáspora, a visitantes, investidores e parceiros internacionais.": "Diseñado para conectar empresas caboverdianas con residentes, la diáspora, visitantes, inversores y socios internacionales.",
    "Português, inglês, francês e espanhol": "Portugués, inglés, francés y español",
    "Conteúdos preparados para diferentes públicos": "Contenidos preparados para distintos públicos",
    "Contactos diretos e chamadas para ação": "Contactos directos y llamadas a la acción",
    "Espaços para campanhas e patrocínios": "Espacios para campañas y patrocinios",
    "A sua empresa merece uma apresentação à altura.": "Su empresa merece una presentación a la altura.",
    "Comece por criar a sua página empresarial. A equipa poderá ajudar a preparar a apresentação e os conteúdos promocionais.": "Empiece creando su página empresarial. El equipo puede ayudar a preparar su presentación y contenidos promocionales.",
    "Criar página empresarial": "Crear página empresarial",
    "Explorar o marketplace": "Explorar el marketplace",
    "Informação útil": "Información útil",
    "Indicadores cambiais": "Indicadores de cambio",
    "Dados sujeitos à disponibilidade das fontes.": "Datos sujetos a la disponibilidad de las fuentes.",
    "A plataforma está a receber as primeiras empresas.": "La plataforma está recibiendo sus primeras empresas.",
    "CABO VERDE BUSINESS": "CABO VERDE BUSINESS",
    "A montra empresarial de Cabo Verde para o mundo.": "El escaparate empresarial de Cabo Verde para el mundo."
  }
};

const photos = {
  hero: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85",
  products: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=82",
  services: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=82",
  campaigns: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=82"
};

export default function CaboVerdeBusinessPage({ language = "pt" }: { language?: SiteLanguage }) {
  const tr = (value: string) => language === "pt" ? value : COPY[language][value] || value;
  const ink = "#10243B";
  const gold = "#D6A64F";
  const sectionTitle: React.CSSProperties = { color: ink, fontSize: "clamp(1.7rem,3.3vw,2.5rem)", lineHeight: 1.12, letterSpacing: "-.035em", margin: "0 0 .8rem", fontWeight: 850 };
  const body: React.CSSProperties = { color: "#526174", fontSize: "1rem", lineHeight: 1.7, margin: 0 };
  const action: React.CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 48, padding: ".85rem 1.2rem", borderRadius: 10, background: gold, color: ink, textDecoration: "none", fontWeight: 850, border: "1px solid #C29136" };
  const secondary: React.CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 48, padding: ".85rem 1.2rem", borderRadius: 10, background: "rgba(255,255,255,.08)", color: "#fff", textDecoration: "none", fontWeight: 750, border: "1px solid rgba(255,255,255,.34)" };

  return (
    <div style={{ minHeight: "100vh", background: "#F4F6F8", color: ink, fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <style>{`
        .cvb-header-inner { max-width: 1240px; margin: 0 auto; padding: 12px 24px; min-height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; }
        .cvb-header-nav { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; }
        .cvb-header-nav a { display: inline-flex; align-items: center; justify-content: center; min-height: 38px; max-width: 100%; padding: 8px 12px; border: 1px solid rgba(220,232,244,.22); border-radius: 999px; background: rgba(255,255,255,.045); color: #E8EFF6; text-decoration: none; text-align: center; font-size: .78rem; line-height: 1.2; font-weight: 650; letter-spacing: .005em; overflow-wrap: normal; word-break: normal; transition: background .18s ease, border-color .18s ease, color .18s ease; }
        .cvb-header-nav a:hover, .cvb-header-nav a:focus-visible { background: rgba(214,166,79,.13); border-color: rgba(226,185,103,.72); color: #fff; outline: 2px solid transparent; }
        @media (max-width: 760px) {
          .cvb-header-inner { align-items: flex-start; flex-direction: column; gap: 12px; padding: 14px 18px; }
          .cvb-header-inner > a:first-child { text-align: left; }
          .cvb-header-inner > a:last-child { width: auto; max-width: 100%; box-sizing: border-box; align-self: flex-start; }
          .cvb-header-nav { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; width: 100%; max-width: 520px; }
          .cvb-header-nav a { min-height: 38px; box-sizing: border-box; padding: 7px 9px; font-size: .73rem; border-radius: 9px; }
        }
        @media (max-width: 360px) {
          .cvb-header-nav { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .cvb-header-nav a { min-height: 40px; padding: 7px 6px; font-size: .7rem; }
        }
      `}</style>
      <header style={{ position: "sticky", top: 0, zIndex: 30, background: "rgba(12,29,49,.96)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
        <div className="cvb-header-inner">
          <a href="/" style={{ color: "#fff", textDecoration: "none", display: "grid", gap: 2 }}>
            <strong style={{ fontSize: "1.18rem", letterSpacing: ".055em", fontWeight: 900 }}>{tr("CABO VERDE BUSINESS")}</strong>
            <span style={{ color: "#D5DFE9", fontSize: ".68rem", letterSpacing: ".11em", fontWeight: 700 }}>{tr("A montra empresarial de Cabo Verde para o mundo.")}</span>
          </a>
          <nav className="cvb-header-nav" aria-label="Navegação principal">
            <a href="#empresas">{tr("Descobrir empresas")}</a>
            <a href="#vantagens">{tr("Produtos e serviços")}</a>
            <a href="#internacional">{tr("Visibilidade que pode atravessar fronteiras")}</a>
            <a href="/mercado">{tr("Explorar o marketplace")}</a>
          </nav>
          <a href="/profissional" style={action}>{tr("Apresentar a minha empresa")}</a>
        </div>
      </header>

      <main style={{ maxWidth: 1240, margin: "0 auto", padding: "0 24px 48px", width: "100%" }}>
        <section style={{ margin: "24px 0 54px", minHeight: "min(650px,72vh)", borderRadius: 24, overflow: "hidden", position: "relative", display: "flex", alignItems: "center", background: "#10243B" }}>
          <img src={photos.hero} alt="" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: .48 }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,rgba(8,24,42,.97) 0%,rgba(8,24,42,.84) 48%,rgba(8,24,42,.32) 100%)" }} />
          <div style={{ position: "relative", maxWidth: 790, padding: "clamp(28px,6vw,76px)", color: "#fff" }}>
            <span style={{ color: "#F0C66F", fontSize: ".75rem", letterSpacing: ".17em", fontWeight: 900 }}>{tr("EMPRESAS · MARCAS · PRODUTOS · SERVIÇOS")}</span>
            <h1 style={{ fontSize: "clamp(2.6rem,6.2vw,5.2rem)", letterSpacing: "-.055em", lineHeight: .99, margin: "22px 0", fontWeight: 900, maxWidth: 760 }}>{tr("Cabo Verde tem empresas que o mundo precisa conhecer.")}</h1>
            <p style={{ color: "#DCE6EF", fontSize: "clamp(1rem,1.7vw,1.2rem)", lineHeight: 1.7, maxWidth: 670, margin: "0 0 28px" }}>{tr("Uma montra empresarial para apresentar marcas, promover produtos e criar oportunidades dentro e fora de Cabo Verde.")}</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#empresas" style={action}>{tr("Descobrir empresas")} <span aria-hidden="true" style={{ marginLeft: 9 }}>→</span></a>
              <a href="/profissional" style={secondary}>{tr("Apresentar a minha empresa")}</a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 34, color: "#D3DFEA", fontSize: ".8rem", fontWeight: 650 }}>
              <span>✦ {tr("Português, inglês, francês e espanhol")}</span>
              <span>✦ {tr("Contactos diretos e chamadas para ação")}</span>
            </div>
          </div>
        </section>

        <section id="empresas" style={{ scrollMarginTop: 100, marginBottom: 60 }}>
          <div style={{ maxWidth: 760, marginBottom: 24 }}>
            <span style={{ color: "#A97927", fontSize: ".74rem", letterSpacing: ".15em", fontWeight: 900 }}>{tr("EMPRESAS · MARCAS · PROFISSIONAIS")}</span>
            <h2 style={sectionTitle}>{tr("Uma presença profissional. Mais confiança. Mais visibilidade.")}</h2>
            <p style={body}>{tr("Transformamos a presença digital das empresas numa apresentação clara, apelativa e preparada para novos mercados.")}</p>
          </div>
          <ProfessionalDirectoryShowcase language={language} />
        </section>

        <section id="vantagens" style={{ scrollMarginTop: 100, margin: "0 0 68px" }}>
          <div style={{ maxWidth: 760, marginBottom: 24 }}>
            <span style={{ color: "#A97927", fontSize: ".74rem", letterSpacing: ".15em", fontWeight: 900 }}>O QUE A SUA MARCA PODE MOSTRAR</span>
            <h2 style={sectionTitle}>{tr("Uma plataforma para diferentes dimensões de negócio")}</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: 18 }}>
            {[
              { title: tr("Perfil empresarial"), text: tr("Conte a história da sua empresa, mostre a sua atividade e facilite o contacto com clientes e parceiros."), image: photos.hero, tag: "01" },
              { title: tr("Produtos e serviços"), text: tr("Apresente o que vende, com fotografias, informação comercial e formas simples de contacto."), image: photos.products, tag: "02" },
              { title: tr("Campanhas e destaques"), text: tr("Dê maior visibilidade a lançamentos, novidades e ofertas através de espaços promocionais."), image: photos.campaigns, tag: "03" }
            ].map((item) => (
              <article key={item.tag} style={{ borderRadius: 17, overflow: "hidden", background: "#fff", border: "1px solid #DCE3EA", boxShadow: "0 12px 32px rgba(16,36,59,.07)" }}>
                <div style={{ height: 190, position: "relative", background: "#DCE3EA" }}>
                  <img src={item.image} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span style={{ position: "absolute", left: 15, top: 15, padding: ".4rem .65rem", borderRadius: 7, background: ink, color: "#fff", fontWeight: 850, fontSize: ".76rem" }}>{item.tag}</span>
                </div>
                <div style={{ padding: 22 }}>
                  <h3 style={{ margin: "0 0 9px", color: ink, fontSize: "1.25rem", letterSpacing: "-.02em" }}>{item.title}</h3>
                  <p style={{ ...body, fontSize: ".94rem" }}>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="internacional" style={{ scrollMarginTop: 100, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,360px),1fr))", gap: 34, alignItems: "center", margin: "0 0 68px", padding: "clamp(24px,5vw,52px)", borderRadius: 22, background: "#E8EEF3", border: "1px solid #D5DEE7" }}>
          <div>
            <span style={{ color: "#A97927", fontSize: ".74rem", letterSpacing: ".15em", fontWeight: 900 }}>CABO VERDE · DIÁSPORA · MERCADOS INTERNACIONAIS</span>
            <h2 style={sectionTitle}>{tr("Visibilidade que pode atravessar fronteiras")}</h2>
            <p style={body}>{tr("Pensado para ligar empresas cabo-verdianas à população residente, à diáspora, a visitantes, investidores e parceiros internacionais.")}</p>
          </div>
          <div style={{ display: "grid", gap: 13 }}>
            {[
              tr("Português, inglês, francês e espanhol"),
              tr("Conteúdos preparados para diferentes públicos"),
              tr("Contactos diretos e chamadas para ação"),
              tr("Espaços para campanhas e patrocínios")
            ].map((item) => <div key={item} style={{ display: "flex", gap: 12, alignItems: "center", padding: 15, borderRadius: 11, background: "#fff", border: "1px solid #D6DFE7", color: "#203B55", fontWeight: 750 }}><span style={{ color: "#A97927", fontSize: "1.1rem" }}>✓</span>{item}</div>)}
          </div>
        </section>

        <section style={{ margin: "0 0 58px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: 16 }}>
          {[
            { title: tr("Pequenas empresas"), text: tr("Uma presença digital profissional sem precisar de uma equipa de marketing.") },
            { title: tr("Marcas nacionais"), text: tr("Mais espaço para campanhas, produtos e comunicação com o mercado.") },
            { title: tr("Instituições e grandes empresas"), text: tr("Oportunidades de patrocínio, campanhas institucionais e presença de marca.") }
          ].map((item) => <article key={item.title} style={{ padding: 22, borderRadius: 15, background: "#fff", border: "1px solid #DCE3EA" }}><h3 style={{ margin: "0 0 8px", color: ink, fontSize: "1.12rem" }}>{item.title}</h3><p style={{ ...body, fontSize: ".92rem" }}>{item.text}</p></article>)}
        </section>

        <section style={{ padding: "clamp(28px,5vw,54px)", borderRadius: 22, background: "linear-gradient(120deg,#10243B,#1B3D5C)", color: "#fff", marginBottom: 34, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <div style={{ maxWidth: 720 }}>
            <span style={{ color: "#F0C66F", fontWeight: 850, letterSpacing: ".14em", fontSize: ".72rem" }}>PARA EMPRESAS E INSTITUIÇÕES</span>
            <h2 style={{ fontSize: "clamp(1.8rem,3.7vw,2.8rem)", lineHeight: 1.08, letterSpacing: "-.035em", margin: "10px 0 12px", fontWeight: 900 }}>{tr("A sua empresa merece uma apresentação à altura.")}</h2>
            <p style={{ color: "#D7E3ED", lineHeight: 1.7, margin: 0 }}>{tr("Comece por criar a sua página empresarial. A equipa poderá ajudar a preparar a apresentação e os conteúdos promocionais.")}</p>
          </div>
          <a href="/profissional" style={{ ...action, whiteSpace: "nowrap" }}>{tr("Criar página empresarial")} <span aria-hidden="true" style={{ marginLeft: 8 }}>↗</span></a>
        </section>

        <section style={{ marginBottom: 30, padding: 20, borderRadius: 15, background: "#fff", border: "1px solid #DCE3EA" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 10 }}>
            <div><h2 style={{ margin: 0, color: ink, fontSize: "1.15rem" }}>{tr("Informação útil")}</h2><p style={{ ...body, fontSize: ".84rem" }}>{tr("Indicadores cambiais")} · {tr("Dados sujeitos à disponibilidade das fontes.")}</p></div>
            <span style={{ color: "#A97927", fontWeight: 800, fontSize: ".78rem" }}>CVE · USD · EUR</span>
          </div>
          <ExchangeRatePanel />
        </section>

        <footer style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", borderTop: "1px solid #D7E0E8", padding: "24px 2px 8px", color: "#657487", fontSize: ".82rem" }}>
          <strong style={{ color: ink }}>CABO VERDE BUSINESS</strong>
          <span>© {new Date().getFullYear()} · Empresas, marcas e oportunidades de Cabo Verde.</span>
          <a href="/mercado" style={{ color: "#31516F", fontWeight: 750, textDecoration: "none" }}>{tr("Explorar o marketplace")}</a>
        </footer>
      </main>
    </div>
  );
}

import React, { useEffect, useMemo, useRef, useState } from "react";

type Lang = "pt" | "en" | "fr" | "es";
type Category = { name: string; kind: "bills" | "travel" | "public" | "protection" | "daily" | "logistics"; description: string };
type Service = { id: string; category: string; title: string; description: string; icon: string; priority?: boolean; url?: string; provider?: string; image?: string };
const categories: Category[] = [
  { name: "Contas e pagamentos", kind: "bills", description: "Água, eletricidade e telecomunicações" },
  { name: "Viagens e bilhetes", kind: "travel", description: "Avião, barco e mobilidade" },
  { name: "Serviços públicos", kind: "public", description: "Documentos, pedidos e serviços do Estado" },
  { name: "Banca e proteção", kind: "protection", description: "Banca, seguros e pagamentos" },
  { name: "Compras e quotidiano", kind: "daily", description: "Compras, saúde e formação" },
  { name: "Encomendas e rastreamento", kind: "logistics", description: "Acompanhar encomendas nacionais e internacionais" }
];
const services: Service[] = [
  { id: "water", category: "Contas e pagamentos", title: "Água", description: "Consultar e pagar faturas de água através de um canal de pagamento disponível.", icon: "💧", priority: true, url: "https://www.pagali.cv", provider: "PagaLi — plataforma de pagamentos" },
  { id: "electricity", category: "Contas e pagamentos", title: "Eletricidade", description: "Consultar e pagar faturas de eletricidade através de um canal de pagamento disponível.", icon: "⚡", priority: true, url: "https://www.pagali.cv", provider: "PagaLi — plataforma de pagamentos" },
  { id: "mobile", category: "Contas e pagamentos", title: "Telemóvel e carregamentos", description: "Carregar saldo, consultar serviços e gerir operações móveis Unitel T+.", icon: "📱", priority: true, url: "https://myunitelweb.uniteltmais.cv/Home", provider: "Unitel T+ — My Unitel Web" },
  { id: "internet", category: "Contas e pagamentos", title: "Internet e telefone", description: "Faturas e serviços de telecomunicações.", icon: "🌐" },
  { id: "air", category: "Viagens e bilhetes", title: "Bilhetes de avião", description: "Pesquisar voos e comprar bilhetes diretamente no site da companhia aérea.", icon: "✈️", priority: true, url: "https://www.caboverdeairlines.com/", provider: "Cabo Verde Airlines" },
  { id: "ferry", category: "Viagens e bilhetes", title: "Bilhetes de barco", description: "Consultar ligações marítimas e comprar passagens entre ilhas.", icon: "⛴️", priority: true, url: "https://cvinterilhas.ferrycloud.com/B2C-FerryCloud/", provider: "CV Interilhas", image: "https://cvinterilhas.cv/_next/image?q=75&url=https%3A%2F%2Fcvinterilhas.cv%2Fmultimedia%2Fcvinterilhas%2Faf70eee4-48d9-4d43-8f0f-e83022d292c5.png&w=3840" },
  { id: "bus", category: "Viagens e bilhetes", title: "Transportes terrestres", description: "Informação sobre transportes rodoviários e mobilidade.", icon: "🚌" },
  { id: "events", category: "Viagens e bilhetes", title: "Eventos e espetáculos", description: "Bilhetes para concertos, festivais, cultura e desporto.", icon: "🎟️" },
  { id: "government", category: "Serviços públicos", title: "Portal do Estado", description: "Acesso a serviços públicos, formulários, pedidos digitais e acompanhamento de processos.", icon: "🏛️", priority: true, url: "https://www.gov.cv/", provider: "GOV.CV — Portal Único", image: "https://www.gov.cv/o/portal-unico-theme/images/ebcv/fingerprint.svg" },
  { id: "taxes", category: "Serviços públicos", title: "Impostos e taxas", description: "Informação sobre obrigações fiscais e canais oficiais de pagamento.", icon: "🧾" },
  { id: "documents", category: "Serviços públicos", title: "Documentos e certidões", description: "Encontrar serviços de registo, certidões e documentação.", icon: "📄" },
  { id: "insurance", category: "Banca e proteção", title: "Seguros", description: "Consultar seguradoras, produtos e canais de contratação.", icon: "🛡️" },
  { id: "banking", category: "Banca e proteção", title: "Banca e pagamentos", description: "Acesso aos canais digitais das instituições financeiras.", icon: "🏦" },
  { id: "shopping", category: "Compras e quotidiano", title: "Compras online", description: "Descobrir lojas, catálogos e serviços de entrega.", icon: "🛍️" },
  { id: "health", category: "Compras e quotidiano", title: "Saúde e farmácias", description: "Encontrar canais digitais de clínicas, farmácias e laboratórios.", icon: "➕" },
  { id: "education", category: "Compras e quotidiano", title: "Formação e cursos", description: "Inscrições, cursos, formação profissional e aprendizagem online.", icon: "🎓" },
  { id: "atlantic", category: "Encomendas e rastreamento", title: "Atlantic Shipping", description: "Pesquisar diretamente o estado da carga ou encomenda através do número de rastreio na plataforma web.", icon: "📦", priority: true, url: "https://agenda.atlanticshipping.info/search", provider: "Atlantic Shipping — pesquisa de cargas na plataforma web" },
  { id: "correios", category: "Encomendas e rastreamento", title: "Correios de Cabo Verde", description: "Rastrear objetos postais nacionais e internacionais enviados através dos Correios.", icon: "📮", priority: true, url: "https://correios.cv/ferramentas/tracking", provider: "Correios de Cabo Verde" },
  { id: "fedex", category: "Encomendas e rastreamento", title: "FedEx", description: "Consultar o estado de expedições internacionais através do número de rastreio.", icon: "🚚", priority: true, url: "https://www.fedex.com/pt-cv/tracking.html", provider: "FedEx Cabo Verde" },
  { id: "ups", category: "Encomendas e rastreamento", title: "UPS / Praia Express", description: "Rastrear envios UPS. A Praia Express é o prestador autorizado local indicado pela UPS em Cabo Verde.", icon: "📦", priority: true, url: "https://www.ups.com/track", provider: "UPS — agente autorizado Praia Express" },
  { id: "dhl", category: "Encomendas e rastreamento", title: "DHL Express", description: "Acompanhar expedições internacionais com o número de guia DHL.", icon: "✈️", priority: true, url: "https://www.dhl.com/global-en/home/tracking.html", provider: "DHL Express" }
];
const copy = {
  pt: { eyebrow: "UM PORTAL. MUITOS SERVIÇOS.", title: "SERVIÇOS CONECTA", subtitle: "Resolva necessidades do dia a dia num único ponto de acesso.", search: "Que serviço procura?", all: "Todos", priority: "ACESSO RÁPIDO", categories: "EXPLORAR POR CATEGORIA", soon: "Em preparação", soonText: "Estamos a validar fornecedores e canais oficiais. Nesta fase, os pagamentos são realizados diretamente nos canais dos fornecedores, nunca nesta página.", selected: "Aceder ao serviço", status: "Estado", statusText: "Estamos a preparar a ligação a um canal oficial.", official: "Abrir canal oficial", external: "Vai sair do CaboVerde Conecta e entrar no canal oficial do fornecedor.", verified: "Canal de acesso identificado", safe: "Segurança em primeiro lugar", safeText: "Confirme sempre que está no site oficial antes de introduzir dados pessoais ou bancários. O CaboVerde Conecta não solicita palavras-passe nem dados de cartões nesta página.", empty: "Não encontrámos serviços com essa pesquisa.", footer: "Mais serviços serão adicionados à medida que os canais oficiais forem validados.", explore: "Explorar categoria" },
  en: { eyebrow: "ONE PORTAL. MANY SERVICES.", title: "CONNECT SERVICES", subtitle: "Handle everyday needs from one central access point.", search: "Which service are you looking for?", all: "All", priority: "QUICK ACCESS", categories: "EXPLORE BY CATEGORY", soon: "Coming soon", soonText: "We are validating providers and official channels. At this stage, payments are made directly through providers, never on this page.", selected: "Access this service", status: "Status", statusText: "We are preparing a connection to an official channel.", official: "Open official channel", external: "You will leave CaboVerde Conecta and open the provider's official channel.", verified: "Access channel identified", safe: "Security first", safeText: "Always confirm that you are on the official website before entering personal or banking details. CaboVerde Conecta never asks for passwords or card details here.", empty: "No services match your search.", footer: "More services will be added as official channels are validated.", explore: "Explore category" },
  fr: { eyebrow: "UN PORTAIL. DE NOMBREUX SERVICES.", title: "SERVICES CONECTA", subtitle: "Accédez aux services du quotidien depuis un seul endroit.", search: "Quel service recherchez-vous ?", all: "Tous", priority: "ACCÈS RAPIDE", categories: "EXPLORER PAR CATÉGORIE", soon: "Bientôt disponible", soonText: "Nous vérifions les fournisseurs et les canaux officiels. Les paiements sont effectués directement auprès des fournisseurs, jamais sur cette page.", selected: "Accéder au service", status: "État", statusText: "La connexion à un canal officiel est en préparation.", official: "Ouvrir le canal officiel", external: "Vous allez quitter CaboVerde Conecta et ouvrir le canal officiel du fournisseur.", verified: "Canal d’accès identifié", safe: "La sécurité avant tout", safeText: "Vérifiez toujours que vous êtes sur le site officiel avant de saisir des données personnelles ou bancaires.", empty: "Aucun service ne correspond à votre recherche.", footer: "D'autres services seront ajoutés après validation des canaux officiels.", explore: "Explorer la catégorie" },
  es: { eyebrow: "UN PORTAL. MUCHOS SERVICIOS.", title: "SERVICIOS CONECTA", subtitle: "Resuelve tus necesidades diarias desde un único punto de acceso.", search: "¿Qué servicio buscas?", all: "Todos", priority: "ACCESO RÁPIDO", categories: "EXPLORAR POR CATEGORÍA", soon: "Próximamente", soonText: "Estamos verificando proveedores y canales oficiales. Los pagos se realizan directamente en los canales del proveedor, nunca en esta página.", selected: "Acceder al servicio", status: "Estado", statusText: "Estamos preparando la conexión con un canal oficial.", official: "Abrir canal oficial", external: "Saldrás de CaboVerde Conecta y abrirás el canal oficial del proveedor.", verified: "Canal de acceso identificado", safe: "La seguridad es lo primero", safeText: "Confirma siempre que estás en el sitio oficial antes de introducir datos personales o bancarios.", empty: "No encontramos servicios para esa búsqueda.", footer: "Añadiremos más servicios a medida que validemos los canales oficiales.", explore: "Explorar categoría" }
};
type ArtKind = Category["kind"];
const categoryPhotos: Record<ArtKind, string> = {
  bills: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1100&q=85",
  travel: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1100&q=85",
  public: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85",
  protection: "https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=1100&q=85",
  daily: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1100&q=85",
  logistics: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1100&q=85"
};
const servicePhotos: Record<string, string> = {
  water: "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1100&q=85",
  electricity: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1100&q=85",
  mobile: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1100&q=85",
  internet: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=85",
  air: "https://images.unsplash.com/photo-1504198322253-cfa87a0ff25f?auto=format&fit=crop&w=1100&q=85",
  bus: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1100&q=85",
  events: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1100&q=85",
  taxes: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1100&q=85",
  documents: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1100&q=85",
  insurance: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1100&q=85",
  banking: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1100&q=85",
  shopping: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1100&q=85",
  health: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85",
  education: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85",
  atlantic: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1100&q=85",
  correios: "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1100&q=85",
  fedex: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1100&q=85",
  ups: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1100&q=85",
  dhl: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1100&q=85"
};
function directTrackingLabel(service: Service) { return service.category === "Encomendas e rastreamento" ? "Pesquisar número de rastreio ↗" : "Aceder diretamente ↗"; }
function serviceArt(service: Service) {
  if (service.image) return service.image;
  return servicePhotos[service.id] || categoryPhotos.daily;
}
function CategoryArt({ kind }: { kind: ArtKind }) {
  return <div role="img" aria-label="Fotografia representativa da categoria" style={{ width: "100%", height: "100%", backgroundImage: `linear-gradient(90deg,rgba(7,18,34,.12),rgba(7,18,34,.02)),url(${categoryPhotos[kind]})`, backgroundSize: "cover", backgroundPosition: "center", transition: "transform .35s ease" }} />;
}
export default function ServicesHub({ language = "pt" }: { language?: Lang }) {
  const t = copy[language] || copy.pt;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [selected, setSelected] = useState<string | null>(null);
  const resultsRef = useRef<HTMLElement | null>(null);
  const detailRef = useRef<HTMLElement | null>(null);
  useEffect(() => { if (selected && detailRef.current) detailRef.current.scrollIntoView({ behavior: "smooth", block: "center" }); }, [selected]);
  const filtered = useMemo(() => services.filter((service) => (category === "Todos" || service.category === category) && (service.title + " " + service.description + " " + service.category).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())), [query, category]);
  const selectedService = services.find((service) => service.id === selected);
  const cardStyle: React.CSSProperties = { background: "linear-gradient(145deg,#17243a,#111c2e)", border: "1px solid rgba(148,163,184,.24)", borderRadius: 16, color: "#F8FAFC", textAlign: "left", cursor: "pointer", padding: "1rem", minHeight: 148, display: "flex", flexDirection: "column", gap: ".65rem", transition: "border-color .18s, transform .18s" };
  return <div style={{ maxWidth: 1080, margin: "0 auto", color: "#F8FAFC" }}>
    <section style={{ borderRadius: 22, padding: "clamp(1.35rem,4vw,2.4rem)", background: "linear-gradient(115deg,#102746 0%,#17375c 58%,#1d4565 100%)", border: "1px solid rgba(56,214,160,.32)", boxShadow: "0 18px 44px rgba(0,0,0,.2)", marginBottom: "1.5rem" }}>
      <div style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 900, letterSpacing: ".16em", marginBottom: ".75rem" }}>{t.eyebrow}</div>
      <h1 style={{ margin: 0, fontSize: "clamp(1.8rem,5vw,3rem)", lineHeight: 1.05, fontWeight: 900, letterSpacing: "-.04em" }}>{t.title}</h1>
      <p style={{ color: "#D5E2F0", maxWidth: 650, lineHeight: 1.65, margin: ".8rem 0 1.2rem" }}>{t.subtitle}</p>
      <label style={{ display: "flex", alignItems: "center", gap: ".7rem", maxWidth: 650, background: "#fff", borderRadius: 12, padding: ".15rem .9rem", color: "#64748B" }}>
        <span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} aria-label={t.search} style={{ flex: 1, minWidth: 0, border: 0, outline: 0, padding: ".85rem 0", fontSize: "1rem", color: "#0F172A", background: "transparent" }} />
      </label>
    </section>
    <section style={{ marginBottom: "1.7rem" }}>
      <div style={{ color: "#38D6A0", fontSize: ".7rem", letterSpacing: ".15em", fontWeight: 900, marginBottom: ".8rem" }}>{t.categories}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,195px),1fr))", gap: ".85rem" }}>
        {categories.map((item) => <button key={item.name} type="button" onClick={() => { setCategory(item.name); setSelected(null); requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })); }} aria-pressed={category === item.name} style={{ padding: 0, overflow: "hidden", borderRadius: 17, border: category === item.name ? "2px solid #38D6A0" : "1px solid rgba(148,163,184,.28)", background: "#14243A", color: "#F8FAFC", textAlign: "left", cursor: "pointer", boxShadow: category === item.name ? "0 0 0 3px rgba(56,214,160,.12)" : "0 10px 25px rgba(0,0,0,.12)" }}>
          <div style={{ height: 112, overflow: "hidden" }}><CategoryArt kind={item.kind} /></div>
          <div style={{ padding: ".85rem .9rem .95rem" }}><strong style={{ display: "block", fontSize: ".92rem", marginBottom: ".3rem" }}>{item.name}</strong><span style={{ color: "#B8C7D9", fontSize: ".76rem", lineHeight: 1.45, display: "block" }}>{item.description}</span></div>
        </button>)}
      </div>
    </section>
    <section style={{ marginBottom: "1.5rem" }}>
      <div style={{ color: "#FFD43B", fontSize: ".7rem", letterSpacing: ".15em", fontWeight: 900, marginBottom: ".8rem" }}>{t.priority}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: ".8rem" }}>
        {(category === "Todos" ? services.filter((service) => service.priority) : services.filter((service) => service.priority && service.category === category)).map((service) => { const directAccess = Boolean(service.url); const content = <><div style={{ width: "100%", height: 88, overflow: "hidden", background: "#fff", display: "grid", placeItems: "center" }}><img src={serviceArt(service)} alt={service.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: service.image && service.id === "government" ? "contain" : "cover", padding: service.image && service.id === "government" ? 10 : 0 }} /></div><div style={{ display: "flex", alignItems: "center", gap: ".55rem", padding: "0 .85rem .8rem", flexWrap: "wrap" }}><span aria-hidden="true" style={{ fontSize: "1.25rem" }}>{service.icon}</span><strong style={{ flex: 1, minWidth: "min(100%,120px)" }}>{service.title}</strong><span style={{ width: "100%", color: "#AFC0D6", fontSize: ".76rem" }}>{directTrackingLabel(service)}</span></div></>; return directAccess ? <a key={service.id} href={service.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${service.category === "Encomendas e rastreamento" ? "pesquisa de rastreio" : "serviço"}: ${service.title}`} style={{ ...cardStyle, minHeight: 176, padding: 0, overflow: "hidden", borderColor: "rgba(255,212,59,.32)", gap: ".5rem", textDecoration: "none" }}>{content}</a> : <button key={service.id} type="button" onClick={() => setSelected(service.id)} style={{ ...cardStyle, minHeight: 176, padding: 0, overflow: "hidden", borderColor: "rgba(255,212,59,.32)", gap: ".5rem" }}>{content}</button>; })}
      </div>
    </section>
    <section ref={resultsRef} aria-live="polite" style={{ marginBottom: "1.5rem", padding: category === "Todos" ? 0 : "1.15rem", borderRadius: 20, border: category === "Todos" ? "0" : "1px solid rgba(56,214,160,.38)", background: category === "Todos" ? "transparent" : "linear-gradient(145deg,rgba(23,43,67,.98),rgba(17,30,48,.98))", boxShadow: category === "Todos" ? "none" : "0 18px 40px rgba(0,0,0,.18)", scrollMarginTop: "24px" }}>
      {category !== "Todos" && <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: "1rem" }}><div><div style={{ color: "#38D6A0", fontSize: ".68rem", letterSpacing: ".15em", fontWeight: 900, marginBottom: ".35rem" }}>CATEGORIA SELECIONADA</div><h2 style={{ margin: 0, color: "#F8FAFC", fontSize: "clamp(1.2rem,3vw,1.65rem)", fontWeight: 900 }}>{category}</h2><p style={{ color: "#B8C7D9", margin: ".35rem 0 0", fontSize: ".88rem" }}>{categories.find((item) => item.name === category)?.description}</p></div><button type="button" onClick={() => { setCategory("Todos"); setSelected(null); }} style={{ border: "1px solid rgba(148,163,184,.35)", borderRadius: 10, background: "rgba(255,255,255,.05)", color: "#E2E8F0", padding: ".6rem .8rem", cursor: "pointer", fontWeight: 700 }}>Ver todas</button></div>}
      <div style={{ color: "#38D6A0", fontSize: ".7rem", letterSpacing: ".15em", fontWeight: 900, marginBottom: ".8rem" }}>{category === "Todos" ? "TODOS OS SERVIÇOS" : "SERVIÇOS DISPONÍVEIS NESTA CATEGORIA"}</div>
      {filtered.length === 0 ? <p style={{ color: "#AFC0D6", padding: "1rem", border: "1px dashed rgba(148,163,184,.3)", borderRadius: 14 }}>{t.empty}</p> : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,235px),1fr))", gap: ".8rem" }}>
        {filtered.map((service) => { const directAccess = Boolean(service.url); const content = <><div style={{ height: 88, margin: "-1rem -1rem .15rem", borderRadius: "16px 16px 0 0", overflow: "hidden", background: "#fff" }}><img src={serviceArt(service)} alt={service.provider || service.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: service.image && service.id === "government" ? "contain" : "cover", padding: service.image && service.id === "government" ? 10 : 0 }} /></div><strong style={{ fontSize: "1rem" }}>{service.title}</strong><span style={{ color: "#B8C7D9", fontSize: ".84rem", lineHeight: 1.5 }}>{service.description}</span><span style={{ color: service.url ? "#8FF0C9" : "#FFD43B", fontSize: ".73rem", fontWeight: 800, marginTop: "auto" }}>{directTrackingLabel(service)}</span></>; return directAccess ? <a key={service.id} href={service.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${service.category === "Encomendas e rastreamento" ? "pesquisa de rastreio" : "serviço"}: ${service.title}`} style={{ ...cardStyle, textDecoration: "none" }}>{content}</a> : <button key={service.id} type="button" onClick={() => setSelected(service.id)} style={cardStyle}>{content}</button>; })}
      </div>}
    </section>
    {selectedService && <section ref={detailRef} aria-live="polite" style={{ border: "1px solid rgba(56,214,160,.35)", background: "#14243A", borderRadius: 16, padding: "1.2rem", marginBottom: "1.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ width: 76, height: 64, flex: "0 0 76px", borderRadius: 12, overflow: "hidden", background: "#fff", display: "grid", placeItems: "center" }}><img src={serviceArt(selectedService)} alt={selectedService.provider || selectedService.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: selectedService.image && selectedService.id === "government" ? "contain" : "cover", padding: selectedService.image && selectedService.id === "government" ? 10 : 0 }} /></div><div><div style={{ color: "#38D6A0", fontSize: ".7rem", fontWeight: 900, letterSpacing: ".13em" }}>{t.selected}</div><h2 style={{ margin: ".4rem 0", fontSize: "1.35rem" }}>{selectedService.title}</h2><p style={{ color: "#C5D3E2", margin: 0, lineHeight: 1.6 }}>{selectedService.description}</p></div></div>
        <button type="button" onClick={() => setSelected(null)} aria-label="Fechar detalhes" style={{ border: "1px solid rgba(148,163,184,.3)", borderRadius: 9, background: "transparent", color: "#fff", padding: ".45rem .65rem", cursor: "pointer" }}>✕</button>
      </div>
      {selectedService.url ? <div style={{ marginTop: "1rem", padding: "1rem", borderRadius: 12, background: "rgba(56,214,160,.08)", border: "1px solid rgba(56,214,160,.28)" }}><strong style={{ color: "#8FF0C9" }}>✓ {t.verified}: {selectedService.provider}</strong><p style={{ color: "#D5E2F0", margin: ".45rem 0 .9rem", fontSize: ".88rem", lineHeight: 1.55 }}>{t.external}</p><a href={selectedService.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: ".5rem", borderRadius: 10, padding: ".78rem 1.05rem", background: "#38D6A0", color: "#082F2A", fontWeight: 900, textDecoration: "none" }}>{t.official} ↗</a></div> : <div style={{ marginTop: "1rem", padding: ".85rem", borderRadius: 12, background: "rgba(255,212,59,.08)", border: "1px solid rgba(255,212,59,.25)" }}><strong style={{ color: "#FFD43B" }}>{t.status}: {t.soon}</strong><p style={{ color: "#D5E2F0", margin: ".4rem 0 0", fontSize: ".88rem", lineHeight: 1.55 }}>{t.statusText}</p></div>}
    </section>}
    <section style={{ borderRadius: 16, border: "1px solid rgba(148,163,184,.24)", background: "#111c2e", padding: "1rem 1.1rem", marginBottom: ".8rem" }}>
      <strong style={{ color: "#8FF0C9" }}>🔒 {t.safe}</strong><p style={{ color: "#B8C7D9", lineHeight: 1.6, margin: ".45rem 0 0", fontSize: ".88rem" }}>{t.safeText}</p>
    </section>
    <p style={{ textAlign: "center", color: "#8FA3BA", fontSize: ".82rem", padding: ".7rem 0 1.5rem" }}>{t.footer}</p>
    <div style={{ borderRadius: 14, background: "rgba(56,214,160,.08)", padding: ".9rem 1rem", color: "#C5D3E2", fontSize: ".85rem", lineHeight: 1.55 }}>{t.soonText}</div>
  </div>;
}

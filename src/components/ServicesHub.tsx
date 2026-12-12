import React, { useMemo, useState } from "react";

type Lang = "pt" | "en" | "fr" | "es";
type Service = { id: string; category: string; title: string; description: string; icon: string; priority?: boolean; };
const services: Service[] = [
  { id: "water", category: "Contas e pagamentos", title: "Água", description: "Consultar e pagar faturas de abastecimento de água.", icon: "💧", priority: true },
  { id: "electricity", category: "Contas e pagamentos", title: "Eletricidade", description: "Aceder aos canais de pagamento de energia elétrica.", icon: "⚡", priority: true },
  { id: "mobile", category: "Contas e pagamentos", title: "Telemóvel e carregamentos", description: "Carregamentos, saldo, pacotes e serviços móveis.", icon: "📱", priority: true },
  { id: "internet", category: "Contas e pagamentos", title: "Internet e telefone", description: "Faturas e serviços de telecomunicações.", icon: "🌐" },
  { id: "air", category: "Viagens e bilhetes", title: "Bilhetes de avião", description: "Pesquisar voos e comprar passagens nacionais e internacionais.", icon: "✈️", priority: true },
  { id: "ferry", category: "Viagens e bilhetes", title: "Bilhetes de barco", description: "Consultar ligações marítimas e adquirir passagens entre ilhas.", icon: "⛴️", priority: true },
  { id: "bus", category: "Viagens e bilhetes", title: "Transportes terrestres", description: "Informação e bilhetes para transportes rodoviários.", icon: "🚌" },
  { id: "events", category: "Viagens e bilhetes", title: "Eventos e espetáculos", description: "Bilhetes para concertos, festivais, cultura e desporto.", icon: "🎟️" },
  { id: "government", category: "Serviços públicos", title: "Portal do Estado", description: "Acesso a serviços públicos, formulários e pedidos digitais.", icon: "🏛️", priority: true },
  { id: "taxes", category: "Serviços públicos", title: "Impostos e taxas", description: "Informação sobre obrigações fiscais e canais oficiais de pagamento.", icon: "🧾" },
  { id: "documents", category: "Serviços públicos", title: "Documentos e certidões", description: "Encontrar serviços de registo, certidões e documentação.", icon: "📄" },
  { id: "insurance", category: "Banca e proteção", title: "Seguros", description: "Consultar seguradoras, produtos e canais de contratação.", icon: "🛡️" },
  { id: "banking", category: "Banca e proteção", title: "Banca e pagamentos", description: "Acesso aos canais digitais das instituições financeiras.", icon: "🏦" },
  { id: "shopping", category: "Compras e quotidiano", title: "Compras online", description: "Descobrir lojas, catálogos e serviços de entrega.", icon: "🛍️" },
  { id: "health", category: "Compras e quotidiano", title: "Saúde e farmácias", description: "Encontrar canais digitais de clínicas, farmácias e laboratórios.", icon: "➕" },
  { id: "education", category: "Compras e quotidiano", title: "Formação e cursos", description: "Inscrições, cursos, formação profissional e aprendizagem online.", icon: "🎓" }
];
const copy = {
  pt: { eyebrow: "UM PORTAL. MUITOS SERVIÇOS.", title: "SERVIÇOS CONECTA", subtitle: "Resolva necessidades do dia a dia num único ponto de acesso.", search: "Que serviço procura?", all: "Todos", priority: "MAIS PROCURADOS", categories: "EXPLORAR POR CATEGORIA", soon: "Parcerias em preparação", soonText: "Estamos a validar os fornecedores e os canais oficiais. Nesta fase, nenhum pagamento é processado pelo CaboVerde Conecta.", selected: "Sobre este serviço", status: "Disponibilidade", statusText: "A integração com fornecedores está em preparação.", safe: "Segurança em primeiro lugar", safeText: "Não introduza dados bancários nem palavras-passe nesta página. Os pagamentos só serão disponibilizados através de parceiros autorizados e canais oficiais verificados.", empty: "Não encontrámos serviços com essa pesquisa.", footer: "Mais serviços serão adicionados à medida que as parcerias forem confirmadas." },
  en: { eyebrow: "ONE PORTAL. MANY SERVICES.", title: "CONNECT SERVICES", subtitle: "Handle everyday needs from one central access point.", search: "Which service are you looking for?", all: "All", priority: "POPULAR SERVICES", categories: "EXPLORE BY CATEGORY", soon: "Partnerships in preparation", soonText: "We are validating providers and official channels. At this stage, CaboVerde Conecta does not process payments.", selected: "About this service", status: "Availability", statusText: "Provider integration is being prepared.", safe: "Security first", safeText: "Do not enter bank details or passwords on this page. Payments will only be offered through authorized partners and verified official channels.", empty: "No services match your search.", footer: "More services will be added as partnerships are confirmed." },
  fr: { eyebrow: "UN PORTAIL. DE NOMBREUX SERVICES.", title: "SERVICES CONECTA", subtitle: "Accédez aux services du quotidien depuis un seul endroit.", search: "Quel service recherchez-vous ?", all: "Tous", priority: "LES PLUS RECHERCHÉS", categories: "EXPLORER PAR CATÉGORIE", soon: "Partenariats en préparation", soonText: "Nous vérifions les fournisseurs et les canaux officiels. Aucun paiement n'est traité par CaboVerde Conecta à ce stade.", selected: "À propos de ce service", status: "Disponibilité", statusText: "L'intégration des fournisseurs est en préparation.", safe: "La sécurité avant tout", safeText: "Ne saisissez pas de données bancaires ni de mots de passe ici. Les paiements seront proposés uniquement par des partenaires autorisés et des canaux officiels vérifiés.", empty: "Aucun service ne correspond à votre recherche.", footer: "D'autres services seront ajoutés au fur et à mesure de la confirmation des partenariats." },
  es: { eyebrow: "UN PORTAL. MUCHOS SERVICIOS.", title: "SERVICIOS CONECTA", subtitle: "Resuelve tus necesidades diarias desde un único punto de acceso.", search: "¿Qué servicio buscas?", all: "Todos", priority: "MÁS SOLICITADOS", categories: "EXPLORAR POR CATEGORÍA", soon: "Alianzas en preparación", soonText: "Estamos verificando proveedores y canales oficiales. En esta fase, CaboVerde Conecta no procesa pagos.", selected: "Sobre este servicio", status: "Disponibilidad", statusText: "La integración con proveedores está en preparación.", safe: "La seguridad es lo primero", safeText: "No introduzcas datos bancarios ni contraseñas en esta página. Los pagos solo estarán disponibles mediante socios autorizados y canales oficiales verificados.", empty: "No encontramos servicios para esa búsqueda.", footer: "Añadiremos más servicios a medida que se confirmen las alianzas." }
};
const categories = ["Contas e pagamentos", "Viagens e bilhetes", "Serviços públicos", "Banca e proteção", "Compras e quotidiano"];

export default function ServicesHub({ language = "pt" }: { language?: Lang }) {
  const t = copy[language] || copy.pt;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = useMemo(() => services.filter((service) => (category === "Todos" || service.category === category) && (service.title + " " + service.description + " " + service.category).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())), [query, category]);
  const selectedService = services.find((service) => service.id === selected);
  const cardStyle: React.CSSProperties = { background: "linear-gradient(145deg,#17243a,#111c2e)", border: "1px solid rgba(148,163,184,.24)", borderRadius: 16, color: "#F8FAFC", textAlign: "left", cursor: "pointer", padding: "1rem", minHeight: 148, display: "flex", flexDirection: "column", gap: ".65rem", transition: "border-color .18s, transform .18s" };
  return <div style={{ maxWidth: 1080, margin: "0 auto", color: "#F8FAFC" }}>
    <section style={{ borderRadius: 22, padding: "clamp(1.35rem,4vw,2.4rem)", background: "linear-gradient(115deg,#102746 0%,#17375c 58%,#1d4565 100%)", border: "1px solid rgba(56,214,160,.32)", boxShadow: "0 18px 44px rgba(0,0,0,.2)", marginBottom: "1.5rem" }}>
      <div style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 900, letterSpacing: ".16em", marginBottom: ".75rem" }}>{t.eyebrow}</div>
      <h1 style={{ margin: 0, fontSize: "clamp(1.8rem,5vw,3rem)", lineHeight: 1.05, fontWeight: 900, letterSpacing: "-.04em" }}>{t.title}</h1>
      <p style={{ color: "#D5E2F0", maxWidth: 650, lineHeight: 1.65, margin: ".8rem 0 1.2rem" }}>{t.subtitle}</p>
      <label style={{ display: "flex", alignItems: "center", gap: ".7rem", maxWidth: 650, background: "#fff", borderRadius: 12, padding: ".15rem .9rem", color: "#64748B" }}>
        <span aria-hidden="true">⌕</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} aria-label={t.search} style={{ flex: 1, minWidth: 0, border: 0, outline: 0, padding: ".85rem 0", fontSize: "1rem", color: "#0F172A", background: "transparent" }} />
      </label>
    </section>
    <section style={{ marginBottom: "1.5rem" }}>
      <div style={{ color: "#38D6A0", fontSize: ".7rem", letterSpacing: ".15em", fontWeight: 900, marginBottom: ".8rem" }}>{t.categories}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: ".55rem" }}>
        {[ "Todos", ...categories ].map((name) => <button key={name} type="button" onClick={() => setCategory(name)} aria-pressed={category === name} style={{ borderRadius: 999, padding: ".62rem .95rem", border: category === name ? "1px solid #38D6A0" : "1px solid rgba(148,163,184,.32)", background: category === name ? "rgba(56,214,160,.15)" : "#152238", color: category === name ? "#8FF0C9" : "#D5E2F0", fontWeight: 750, cursor: "pointer" }}>{name === "Todos" ? t.all : name}</button>)}
      </div>
    </section>
    {category === "Todos" && !query && <section style={{ marginBottom: "1.5rem" }}>
      <div style={{ color: "#FFD43B", fontSize: ".7rem", letterSpacing: ".15em", fontWeight: 900, marginBottom: ".8rem" }}>{t.priority}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: ".8rem" }}>
        {services.filter((service) => service.priority).map((service) => <button key={service.id} type="button" onClick={() => setSelected(service.id)} style={{ ...cardStyle, minHeight: 126, borderColor: "rgba(255,212,59,.32)" }}><span style={{ fontSize: "1.8rem" }}>{service.icon}</span><strong>{service.title}</strong><span style={{ color: "#AFC0D6", fontSize: ".8rem" }}>{service.category}</span></button>)}
      </div>
    </section>}
    <section style={{ marginBottom: "1.5rem" }}>
      <div style={{ color: "#38D6A0", fontSize: ".7rem", letterSpacing: ".15em", fontWeight: 900, marginBottom: ".8rem" }}>{category === "Todos" ? "TODOS OS SERVIÇOS" : category.toLocaleUpperCase()}</div>
      {filtered.length === 0 ? <p style={{ color: "#AFC0D6", padding: "1rem", border: "1px dashed rgba(148,163,184,.3)", borderRadius: 14 }}>{t.empty}</p> : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,235px),1fr))", gap: ".8rem" }}>
        {filtered.map((service) => <button key={service.id} type="button" onClick={() => setSelected(service.id)} style={cardStyle}><span style={{ fontSize: "1.8rem" }}>{service.icon}</span><strong style={{ fontSize: "1rem" }}>{service.title}</strong><span style={{ color: "#B8C7D9", fontSize: ".84rem", lineHeight: 1.5 }}>{service.description}</span><span style={{ color: "#FFD43B", fontSize: ".73rem", fontWeight: 800, marginTop: "auto" }}>{t.soon} →</span></button>)}
      </div>}
    </section>
    {selectedService && <section aria-live="polite" style={{ border: "1px solid rgba(56,214,160,.35)", background: "#14243A", borderRadius: 16, padding: "1.2rem", marginBottom: "1.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 12 }}>
        <div><div style={{ color: "#38D6A0", fontSize: ".7rem", fontWeight: 900, letterSpacing: ".13em" }}>{t.selected}</div><h2 style={{ margin: ".4rem 0", fontSize: "1.35rem" }}>{selectedService.icon} {selectedService.title}</h2><p style={{ color: "#C5D3E2", margin: 0, lineHeight: 1.6 }}>{selectedService.description}</p></div>
        <button type="button" onClick={() => setSelected(null)} aria-label="Fechar detalhes" style={{ border: "1px solid rgba(148,163,184,.3)", borderRadius: 9, background: "transparent", color: "#fff", padding: ".45rem .65rem", cursor: "pointer" }}>✕</button>
      </div>
      <div style={{ marginTop: "1rem", padding: ".85rem", borderRadius: 12, background: "rgba(255,212,59,.08)", border: "1px solid rgba(255,212,59,.25)" }}><strong style={{ color: "#FFD43B" }}>{t.status}: {t.soon}</strong><p style={{ color: "#D5E2F0", margin: ".4rem 0 0", fontSize: ".88rem", lineHeight: 1.55 }}>{t.statusText}</p></div>
    </section>}
    <section style={{ borderRadius: 16, border: "1px solid rgba(148,163,184,.24)", background: "#111c2e", padding: "1rem 1.1rem", marginBottom: ".8rem" }}>
      <strong style={{ color: "#8FF0C9" }}>🔒 {t.safe}</strong><p style={{ color: "#B8C7D9", lineHeight: 1.6, margin: ".45rem 0 0", fontSize: ".88rem" }}>{t.safeText}</p>
    </section>
    <p style={{ textAlign: "center", color: "#8FA3BA", fontSize: ".82rem", padding: ".7rem 0 1.5rem" }}>{t.footer}</p>
    <div style={{ borderRadius: 14, background: "rgba(56,214,160,.08)", padding: ".9rem 1rem", color: "#C5D3E2", fontSize: ".85rem", lineHeight: 1.55 }}>{t.soonText}</div>
  </div>;
}

import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";

type ProfessionalPage = {
  id: string;
  business_name: string;
  slug: string;
  description: string | null;
  island: string;
  municipality: string;
  services: string[] | null;
  gallery_urls: string[] | null;
  whatsapp: string | null;
};

type SiteLanguage = "pt" | "en" | "fr" | "es";
const UI_TRANSLATIONS: Record<Exclude<SiteLanguage,"pt">, Record<string,string>> = {
  "en": {
    "Empresas e profissionais em destaque": "Featured businesses and professionals",
    "CONHEÇA QUEM PRESTA SERVIÇOS EM CABO VERDE": "DISCOVER SERVICE PROVIDERS IN CABO VERDE",
    "Empresas e Profissionais em Destaque": "Featured Businesses and Professionals",
    "Descubra empresas, especialistas e os serviços que oferecem.": "Discover businesses, specialists and the services they offer.",
    "Criar página profissional ↗": "Create professional page ↗",
    "A carregar empresas e profissionais…": "Loading businesses and professionals…",
    "Pesquisar por nome, serviço ou localidade": "Search by name, service or location",
    "Todas as ilhas": "All islands",
    "Nenhum profissional corresponde à pesquisa.": "No professional matches this search.",
    "Limpar pesquisa": "Clear search",
    "A mostrar {shown} de {total} profissionais": "Showing {shown} of {total} professionals",
    "A montra está pronta para receber os primeiros profissionais.": "The directory is ready to welcome its first professionals.",
    "Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.": "Create a professional page to showcase your activity, photos, services and contact details.",
    "Criar a minha página": "Create my page",
    "Conheça os serviços e a atividade deste profissional.": "Discover this professional’s services and activity.",
    "Fotografia de ": "Photo of ",
    "Ver página profissional →": "View professional page →",
    "Perfil profissional indisponível": "Professional page unavailable",
    "O endereço pode estar incorreto ou a página foi retirada da plataforma.": "The address may be incorrect or the page may have been removed from the platform.",
    "Voltar ao CaboVerde Conecta": "Back to CaboVerde Conecta",
    "Partilhar página": "Share page",
    "PERFIL PROFISSIONAL": "PROFESSIONAL PROFILE",
    "Apresentação profissional.": "Professional introduction.",
    "Fale diretamente com a empresa": "Contact the business directly",
    "Peça informações sobre serviços e disponibilidade.": "Ask about services and availability.",
    "Contactar pelo WhatsApp ↗": "Contact via WhatsApp ↗",
    "Serviços oferecidos": "Services offered",
    "MONTRA DA EMPRESA": "BUSINESS SHOWCASE",
    "Anúncios e oportunidades": "Listings and opportunities",
    "anúncio(s) publicado(s)": "listing(s) published",
    "Esta empresa ainda não tem anúncios publicados.": "This business has no published listings yet.",
    "ANÚNCIO PRINCIPAL": "FEATURED LISTING",
    "Ver anúncio →": "View listing →",
    "Mais anúncios desta empresa": "More listings from this business",
    "Entre na sua conta": "Sign in to your account",
    "Crie uma conta ou entre para construir a sua página profissional.": "Create an account or sign in to build your professional page.",
    "Minha Conta": "My Account",
    "A carregar a sua página profissional…": "Loading your professional page…",
    "PRESENÇA DIGITAL": "DIGITAL PRESENCE",
    "A sua página profissional": "Your professional page",
    "Apresente a sua empresa ou atividade, mostre os seus trabalhos e reúna os seus anúncios num endereço fácil de partilhar.": "Present your business or activity, showcase your work and bring your listings together at an easy-to-share address.",
    "Nome da empresa ou profissional": "Business or professional name",
    "Endereço da página": "Page address",
    "Apresentação": "Introduction",
    "Ilha": "Island",
    "Concelho": "Municipality",
    "WhatsApp (com indicativo)": "WhatsApp (with country code)",
    "Serviços oferecidos (separados por vírgulas)": "Services offered (comma-separated)",
    "Anúncio principal da página": "Featured listing on the page",
    "Escolher automaticamente o anúncio mais recente": "Automatically select the latest listing",
    "Galeria profissional": "Professional gallery",
    "Remover": "Remove",
    "VISTA DO VISITANTE": "VISITOR PREVIEW",
    "Assim será apresentada a sua empresa": "This is how your business will appear",
    "Esta área mostra a apresentação e os serviços que os visitantes verão na sua página pública.": "This area shows the introduction and services visitors will see on your public page.",
    "A sua fotografia principal": "Your main photo",
    "Adicione fotografias na galeria para valorizar o seu trabalho.": "Add photos to the gallery to showcase your work.",
    "A sua apresentação aparecerá aqui. Descreva a sua experiência, os serviços que presta e o que distingue o seu trabalho.": "Your introduction will appear here. Describe your experience, the services you provide and what makes your work stand out.",
    "WhatsApp de contacto configurado": "Contact WhatsApp configured",
    "Pré-visualização baseada nos dados atuais e na última galeria guardada. Guarde as alterações para atualizar a página pública.": "Preview based on current details and the last saved gallery. Save your changes to update the public page.",
    "Pré-visualização em tempo real. A página pública será criada quando selecionar «Criar página profissional».": "Live preview. Your public page will be created when you select “Create professional page”.",
    "Abrir e partilhar a minha página ↗": "Open and share my page ↗"
  },
  "fr": {
    "Empresas e profissionais em destaque": "Entreprises et professionnels à la une",
    "CONHEÇA QUEM PRESTA SERVIÇOS EM CABO VERDE": "DÉCOUVREZ LES PRESTATAIRES DE SERVICES AU CAP-VERT",
    "Empresas e Profissionais em Destaque": "Entreprises et professionnels à la une",
    "Descubra empresas, especialistas e os serviços que oferecem.": "Découvrez les entreprises, les spécialistes et les services qu’ils proposent.",
    "Criar página profissional ↗": "Créer une page professionnelle ↗",
    "A carregar empresas e profissionais…": "Chargement des entreprises et des professionnels…",
    "Pesquisar por nome, serviço ou localidade": "Rechercher par nom, service ou localité",
    "Todas as ilhas": "Toutes les îles",
    "Nenhum profissional corresponde à pesquisa.": "Aucun professionnel ne correspond à cette recherche.",
    "Limpar pesquisa": "Effacer la recherche",
    "A mostrar {shown} de {total} profissionais": "{shown} professionnels sur {total} affichés",
    "A montra está pronta para receber os primeiros profissionais.": "L’annuaire est prêt à accueillir ses premiers professionnels.",
    "Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.": "Créez une page professionnelle pour présenter votre activité, vos photos, vos services et vos coordonnées.",
    "Criar a minha página": "Créer ma page",
    "Conheça os serviços e a atividade deste profissional.": "Découvrez les services et l’activité de ce professionnel.",
    "Fotografia de ": "Photo de ",
    "Ver página profissional →": "Voir la page professionnelle →",
    "Perfil profissional indisponível": "Page professionnelle indisponible",
    "O endereço pode estar incorreto ou a página foi retirada da plataforma.": "L’adresse est peut-être incorrecte ou la page a été retirée de la plateforme.",
    "Voltar ao CaboVerde Conecta": "Retour à CaboVerde Conecta",
    "Partilhar página": "Partager la page",
    "PERFIL PROFISSIONAL": "PROFIL PROFESSIONNEL",
    "Apresentação profissional.": "Présentation professionnelle.",
    "Fale diretamente com a empresa": "Contactez directement l’entreprise",
    "Peça informações sobre serviços e disponibilidade.": "Demandez des informations sur les services et les disponibilités.",
    "Contactar pelo WhatsApp ↗": "Contacter via WhatsApp ↗",
    "Serviços oferecidos": "Services proposés",
    "MONTRA DA EMPRESA": "VITRINE DE L’ENTREPRISE",
    "Anúncios e oportunidades": "Annonces et opportunités",
    "anúncio(s) publicado(s)": "annonce(s) publiée(s)",
    "Esta empresa ainda não tem anúncios publicados.": "Cette entreprise n’a pas encore publié d’annonces.",
    "ANÚNCIO PRINCIPAL": "ANNONCE PRINCIPALE",
    "Ver anúncio →": "Voir l’annonce →",
    "Mais anúncios desta empresa": "Plus d’annonces de cette entreprise",
    "Entre na sua conta": "Connectez-vous à votre compte",
    "Crie uma conta ou entre para construir a sua página profissional.": "Créez un compte ou connectez-vous pour créer votre page professionnelle.",
    "Minha Conta": "Mon compte",
    "A carregar a sua página profissional…": "Chargement de votre page professionnelle…",
    "PRESENÇA DIGITAL": "PRÉSENCE NUMÉRIQUE",
    "A sua página profissional": "Votre page professionnelle",
    "Apresente a sua empresa ou atividade, mostre os seus trabalhos e reúna os seus anúncios num endereço fácil de partilhar.": "Présentez votre entreprise ou votre activité, montrez vos réalisations et rassemblez vos annonces à une adresse facile à partager.",
    "Nome da empresa ou profissional": "Nom de l’entreprise ou du professionnel",
    "Endereço da página": "Adresse de la page",
    "Apresentação": "Présentation",
    "Ilha": "Île",
    "Concelho": "Municipalité",
    "WhatsApp (com indicativo)": "WhatsApp (avec indicatif)",
    "Serviços oferecidos (separados por vírgulas)": "Services proposés (séparés par des virgules)",
    "Anúncio principal da página": "Annonce principale de la page",
    "Escolher automaticamente o anúncio mais recente": "Sélectionner automatiquement l’annonce la plus récente",
    "Galeria profissional": "Galerie professionnelle",
    "Remover": "Supprimer",
    "VISTA DO VISITANTE": "APERÇU VISITEUR",
    "Assim será apresentada a sua empresa": "Voici comment votre entreprise sera présentée",
    "Esta área mostra a apresentação e os serviços que os visitantes verão na sua página pública.": "Cette zone montre la présentation et les services que les visiteurs verront sur votre page publique.",
    "A sua fotografia principal": "Votre photo principale",
    "Adicione fotografias na galeria para valorizar o seu trabalho.": "Ajoutez des photos à la galerie pour valoriser votre travail.",
    "A sua apresentação aparecerá aqui. Descreva a sua experiência, os serviços que presta e o que distingue o seu trabalho.": "Votre présentation apparaîtra ici. Décrivez votre expérience, les services proposés et ce qui distingue votre travail.",
    "WhatsApp de contacto configurado": "WhatsApp de contact configuré",
    "Pré-visualização baseada nos dados atuais e na última galeria guardada. Guarde as alterações para atualizar a página pública.": "Aperçu basé sur les données actuelles et la dernière galerie enregistrée. Enregistrez les modifications pour mettre à jour la page publique.",
    "Pré-visualização em tempo real. A página pública será criada quando selecionar «Criar página profissional».": "Aperçu en temps réel. Votre page publique sera créée lorsque vous sélectionnerez « Créer une page professionnelle ».",
    "Abrir e partilhar a minha página ↗": "Ouvrir et partager ma page ↗"
  },
  "es": {
    "Empresas e profissionais em destaque": "Empresas y profesionales destacados",
    "CONHEÇA QUEM PRESTA SERVIÇOS EM CABO VERDE": "CONOZCA A LOS PROVEEDORES DE SERVICIOS EN CABO VERDE",
    "Empresas e Profissionais em Destaque": "Empresas y profesionales destacados",
    "Descubra empresas, especialistas e os serviços que oferecem.": "Descubra empresas, especialistas y los servicios que ofrecen.",
    "Criar página profissional ↗": "Crear página profesional ↗",
    "A carregar empresas e profissionais…": "Cargando empresas y profesionales…",
    "Pesquisar por nome, serviço ou localidade": "Buscar por nombre, servicio o localidad",
    "Todas as ilhas": "Todas las islas",
    "Nenhum profissional corresponde à pesquisa.": "Ningún profesional coincide con esta búsqueda.",
    "Limpar pesquisa": "Borrar búsqueda",
    "A mostrar {shown} de {total} profissionais": "Mostrando {shown} de {total} profesionales",
    "A montra está pronta para receber os primeiros profissionais.": "El directorio está listo para recibir a sus primeros profesionales.",
    "Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.": "Cree una página profesional para presentar su actividad, fotos, servicios y contacto.",
    "Criar a minha página": "Crear mi página",
    "Conheça os serviços e a atividade deste profissional.": "Conozca los servicios y la actividad de este profesional.",
    "Fotografia de ": "Foto de ",
    "Ver página profissional →": "Ver página profesional →",
    "Perfil profissional indisponível": "Página profesional no disponible",
    "O endereço pode estar incorreto ou a página foi retirada da plataforma.": "La dirección puede ser incorrecta o la página ha sido retirada de la plataforma.",
    "Voltar ao CaboVerde Conecta": "Volver a CaboVerde Conecta",
    "Partilhar página": "Compartir página",
    "PERFIL PROFISSIONAL": "PERFIL PROFESIONAL",
    "Apresentação profissional.": "Presentación profesional.",
    "Fale diretamente com a empresa": "Contacte directamente con la empresa",
    "Peça informações sobre serviços e disponibilidade.": "Solicite información sobre servicios y disponibilidad.",
    "Contactar pelo WhatsApp ↗": "Contactar por WhatsApp ↗",
    "Serviços oferecidos": "Servicios ofrecidos",
    "MONTRA DA EMPRESA": "ESCAPARATE DE LA EMPRESA",
    "Anúncios e oportunidades": "Anuncios y oportunidades",
    "anúncio(s) publicado(s)": "anuncio(s) publicado(s)",
    "Esta empresa ainda não tem anúncios publicados.": "Esta empresa aún no tiene anuncios publicados.",
    "ANÚNCIO PRINCIPAL": "ANUNCIO PRINCIPAL",
    "Ver anúncio →": "Ver anuncio →",
    "Mais anúncios desta empresa": "Más anuncios de esta empresa",
    "Entre na sua conta": "Inicie sesión en su cuenta",
    "Crie uma conta ou entre para construir a sua página profissional.": "Cree una cuenta o inicie sesión para crear su página profesional.",
    "Minha Conta": "Mi cuenta",
    "A carregar a sua página profissional…": "Cargando su página profesional…",
    "PRESENÇA DIGITAL": "PRESENCIA DIGITAL",
    "A sua página profissional": "Su página profesional",
    "Apresente a sua empresa ou atividade, mostre os seus trabalhos e reúna os seus anúncios num endereço fácil de partilhar.": "Presente su empresa o actividad, muestre sus trabajos y reúna sus anuncios en una dirección fácil de compartir.",
    "Nome da empresa ou profissional": "Nombre de la empresa o profesional",
    "Endereço da página": "Dirección de la página",
    "Apresentação": "Presentación",
    "Ilha": "Isla",
    "Concelho": "Municipio",
    "WhatsApp (com indicativo)": "WhatsApp (con prefijo)",
    "Serviços oferecidos (separados por vírgulas)": "Servicios ofrecidos (separados por comas)",
    "Anúncio principal da página": "Anuncio principal de la página",
    "Escolher automaticamente o anúncio mais recente": "Seleccionar automáticamente el anuncio más reciente",
    "Galeria profissional": "Galería profesional",
    "Remover": "Eliminar",
    "VISTA DO VISITANTE": "VISTA DEL VISITANTE",
    "Assim será apresentada a sua empresa": "Así se presentará su empresa",
    "Esta área mostra a apresentação e os serviços que os visitantes verão na sua página pública.": "Esta área muestra la presentación y los servicios que los visitantes verán en su página pública.",
    "A sua fotografia principal": "Su foto principal",
    "Adicione fotografias na galeria para valorizar o seu trabalho.": "Añada fotos a la galería para destacar su trabajo.",
    "A sua apresentação aparecerá aqui. Descreva a sua experiência, os serviços que presta e o que distingue o seu trabalho.": "Su presentación aparecerá aquí. Describa su experiencia, los servicios que ofrece y qué distingue su trabajo.",
    "WhatsApp de contacto configurado": "WhatsApp de contacto configurado",
    "Pré-visualização baseada nos dados atuais e na última galeria guardada. Guarde as alterações para atualizar a página pública.": "Vista previa basada en los datos actuales y la última galería guardada. Guarde los cambios para actualizar la página pública.",
    "Pré-visualização em tempo real. A página pública será criada quando selecionar «Criar página profissional».": "Vista previa en tiempo real. La página pública se creará cuando seleccione «Crear página profesional».",
    "Abrir e partilhar a minha página ↗": "Abrir y compartir mi página ↗"
  }
};

export default function ProfessionalDirectoryShowcase({ language = "pt" }: { language?: SiteLanguage }) {
  const tr = (value: string) => language === "pt" ? value : UI_TRANSLATIONS[language][value] || value;
  const [pages, setPages] = useState<ProfessionalPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [islandFilter, setIslandFilter] = useState("");

  useEffect(() => {
    let active = true;
    async function loadPages() {
      const { data, error } = await supabase
        .from("professional_pages")
        .select("id,business_name,slug,description,island,municipality,services,gallery_urls,whatsapp")
        .eq("status", "active")
        .order("updated_at", { ascending: false })
        .limit(24);
      if (!active) return;
      if (error) console.error("Não foi possível carregar a montra profissional:", error.message);
      setPages((data || []) as ProfessionalPage[]);
      setLoading(false);
    }
    void loadPages();
    return () => { active = false; };
  }, []);

  const availableIslands = useMemo(() => Array.from(new Set(pages.map(page => page.island).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt")), [pages]);
  const filteredPages = useMemo(() => {
    const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt");
    const term = normalize(searchTerm.trim());
    return pages.filter(page => {
      const matchesIsland = !islandFilter || page.island === islandFilter;
      const searchable = [page.business_name, page.description || "", page.island, page.municipality, ...(page.services || [])].join(" ");
      const normalizedSearchable = normalize(searchable);
      return matchesIsland && (!term || normalizedSearchable.includes(term));
    });
  }, [pages, searchTerm, islandFilter]);

  return (
    <section aria-label={tr("Empresas e profissionais em destaque")} style={{ margin: "0 auto 1.7rem", padding: "clamp(1rem,3vw,1.4rem)", border: "1px solid rgba(56,214,160,.28)", borderRadius: 18, background: "linear-gradient(125deg,#10182A 0%,#14233D 62%,#102A35 100%)", boxShadow: "0 14px 34px rgba(0,0,0,.18)" }}>
      <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
        <div>
          <span style={{ color: "#5EEAD4", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".13em" }}>{tr("CONHEÇA QUEM PRESTA SERVIÇOS EM CABO VERDE")}</span>
          <h2 style={{ margin: ".3rem 0", color: "#FACC15", fontSize: "clamp(1.35rem,3vw,1.85rem)" }}>{tr("Empresas e Profissionais em Destaque")}</h2>
          <p style={{ margin: 0, color: "#B5C3D8", fontSize: ".88rem", lineHeight: 1.5 }}>{tr("Descubra empresas, especialistas e os serviços que oferecem.")}</p>
        </div>
        <a href="/profissional" style={{ color: "#A7F3D0", fontWeight: 800, textDecoration: "none", fontSize: ".88rem" }}>{tr("Criar página profissional ↗")}</a>
      </div>
      {loading ? <p role="status" style={{ color: "#B5C3D8" }}>{tr("A carregar empresas e profissionais…")}</p> :
        pages.length === 0 ? (
          <div style={{ border: "1px dashed rgba(148,163,184,.34)", borderRadius: 13, padding: "1.1rem", background: "rgba(7,11,24,.22)" }}>
            <strong style={{ color: "#F8FAFC" }}>{tr("A montra está pronta para receber os primeiros profissionais.")}</strong>
            <p style={{ color: "#B5C3D8", margin: ".4rem 0 .8rem", fontSize: ".88rem" }}>{tr("Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.")}</p>
            <a href="/profissional" style={{ display: "inline-flex", padding: ".65rem .9rem", borderRadius: 9, background: "#2563EB", color: "white", fontWeight: 800, textDecoration: "none" }}>{tr("Criar a minha página")}</a>
          </div>
        ) : (
          <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,245px),1fr))", gap: 10, marginBottom: 14 }}>
            <input
              type="search"
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
              placeholder={tr("Pesquisar por nome, serviço ou localidade")}
              aria-label={tr("Pesquisar por nome, serviço ou localidade")}
              style={{ width: "100%", minWidth: 0, boxSizing: "border-box", padding: ".72rem .85rem", borderRadius: 10, border: "1px solid rgba(148,163,184,.3)", background: "#0B1424", color: "#F8FAFC", fontSize: ".9rem" }}
            />
            <select
              value={islandFilter}
              onChange={event => setIslandFilter(event.target.value)}
              aria-label={tr("Todas as ilhas")}
              style={{ width: "100%", minWidth: 0, boxSizing: "border-box", padding: ".72rem .85rem", borderRadius: 10, border: "1px solid rgba(148,163,184,.3)", background: "#0B1424", color: "#F8FAFC", fontSize: ".9rem" }}
            >
              <option value="">{tr("Todas as ilhas")}</option>
              {availableIslands.map(island => <option key={island} value={island}>{island}</option>)}
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap", margin: "-2px 0 12px" }}>
            <span aria-live="polite" style={{ color: "#CBD5E1", fontSize: ".8rem", fontWeight: 650 }}>
              {tr("A mostrar {shown} de {total} profissionais").replace("{shown}", String(filteredPages.length)).replace("{total}", String(pages.length))}
            </span>
            {(searchTerm || islandFilter) && (
              <button type="button" onClick={() => { setSearchTerm(""); setIslandFilter(""); }} style={{ border: "1px solid rgba(148,163,184,.35)", borderRadius: 8, padding: ".42rem .65rem", background: "rgba(37,99,235,.16)", color: "#BFDBFE", fontWeight: 750, cursor: "pointer", fontSize: ".78rem" }}>
                {tr("Limpar pesquisa")}
              </button>
            )}
          </div>
          {filteredPages.length === 0 ? (
            <div role="status" style={{ padding: "1rem", border: "1px dashed rgba(148,163,184,.3)", borderRadius: 12, color: "#CBD5E1", background: "rgba(7,11,24,.2)" }}>
              <p style={{ margin: "0 0 .7rem" }}>{tr("Nenhum profissional corresponde à pesquisa.")}</p>
              <button type="button" onClick={() => { setSearchTerm(""); setIslandFilter(""); }} style={{ border: "1px solid rgba(148,163,184,.35)", borderRadius: 8, padding: ".5rem .7rem", background: "#172554", color: "#F8FAFC", fontWeight: 700, cursor: "pointer" }}>{tr("Limpar pesquisa")}</button>
            </div>
          ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,245px),1fr))", gap: 12 }}>
            {filteredPages.map(page => (
              <article key={page.id} style={{ display: "flex", flexDirection: "column", minWidth: 0, overflow: "hidden", border: "1px solid rgba(148,163,184,.22)", borderRadius: 13, background: "#0B1424" }}>
                <a href={"/profissional/" + encodeURIComponent(page.slug)} style={{ display: "flex", flex: 1, flexDirection: "column", minWidth: 0, color: "inherit", textDecoration: "none" }}>
                  {page.gallery_urls?.[0] ? <img src={page.gallery_urls[0]} alt={tr("Fotografia de ") + page.business_name} loading="lazy" style={{ width: "100%", height: 145, objectFit: "cover" }} /> : <div style={{ height: 145, display: "grid", placeItems: "center", background: "linear-gradient(135deg,#172554,#0F766E)", color: "#D1FAE5", fontSize: "2.3rem" }}>✦</div>}
                  <div style={{ padding: 13, display: "grid", gap: 7 }}>
                    <strong style={{ color: "#F8FAFC", fontSize: "1rem", overflowWrap: "anywhere" }}>{page.business_name}</strong>
                    <span style={{ color: "#93C5FD", fontSize: ".78rem" }}>📍 {page.municipality}{page.island ? ", " + page.island : ""}</span>
                    <p style={{ color: "#B5C3D8", fontSize: ".84rem", lineHeight: 1.5, margin: 0, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" } as React.CSSProperties}>{page.description || tr("Conheça os serviços e a atividade deste profissional.")}</p>
                    {(page.services || []).length > 0 && <span style={{ color: "#A7F3D0", fontSize: ".77rem", fontWeight: 700 }}>{(page.services || []).slice(0,3).join(" · ")}</span>}
                    <span style={{ color: "#5EEAD4", fontSize: ".82rem", fontWeight: 850, marginTop: 2 }}>{tr("Ver página profissional →")}</span>
                  </div>
                </a>
                {page.whatsapp && page.whatsapp.replace(/\\D/g, "").length >= 7 && (
                  <a href={"https://wa.me/" + page.whatsapp.replace(/\\D/g, "") + "?text=" + encodeURIComponent("Olá! Encontrei a sua página no CaboVerde Conecta e gostaria de saber mais sobre os seus serviços.")}
                    target="_blank" rel="noreferrer"
                    aria-label={tr("Contactar pelo WhatsApp ↗") + " — " + page.business_name}
                    style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 7, margin: "0 12px 12px", padding: ".72rem .85rem", borderRadius: 9, background: "#15803D", color: "#FFFFFF", textDecoration: "none", fontSize: ".82rem", fontWeight: 850 }}>
                    {tr("Contactar pelo WhatsApp ↗")}
                  </a>
                )}
              </article>
            ))}
          </div>
          )}
          </>
        )
      }
    </section>
  );
}

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "pt" | "en" | "fr" | "es";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (portuguese: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const translations: Record<Exclude<Language, "pt">, Record<string, string>> = {
  en: {
    "Minha Conta": "My Account",
    "Os Meus Anúncios": "My Listings",
    "Página Profissional": "Professional Page",
    "Início": "Home",
    "Publicar Anúncio": "Post an Ad",
    "Procuro & Ofereço": "Requests & Offers",
    "Encomendas & Rotas": "Shipments & Routes",
    "Administração": "Administration",
    "Campanha de lançamento: até 50 anúncios gratuitos · Após campanha: 1.500 CVE": "Launch campaign: up to 50 free listings · After the campaign: 1,500 CVE",
    "A verificar sessão...": "Checking session...",
    "Sessão iniciada": "Signed in",
    "Não autenticado": "Not signed in",
    "A carregar notificações…": "Loading notifications…",
    "Partilhar CaboVerde Conecta": "Share CaboVerde Conecta",
    "O mercado digital de Cabo Verde": "Cape Verde's digital marketplace",
    "A plataforma de anúncios de Cabo Verde": "Cape Verde's classifieds platform",
    "Imóveis, viaturas, produtos, serviços e oportunidades — tudo num só lugar.": "Properties, vehicles, products, services and opportunities — all in one place.",
    "Escolha uma ilha e percorra, em fotografias, os seus lugares, cultura, sabores e experiências.": "Choose an island and explore its places, culture, flavours and experiences through photographs.",
  },
  fr: {
    "Minha Conta": "Mon compte",
    "Os Meus Anúncios": "Mes annonces",
    "Página Profissional": "Page professionnelle",
    "Início": "Accueil",
    "Publicar Anúncio": "Publier une annonce",
    "Procuro & Ofereço": "Demandes et offres",
    "Encomendas & Rotas": "Envois et itinéraires",
    "Administração": "Administration",
    "Campanha de lançamento: até 50 anúncios gratuitos · Após campanha: 1.500 CVE": "Offre de lancement : jusqu’à 50 annonces gratuites · Ensuite : 1 500 CVE",
    "A verificar sessão...": "Vérification de la session...",
    "Sessão iniciada": "Session ouverte",
    "Não autenticado": "Non connecté",
    "A carregar notificações…": "Chargement des notifications…",
    "Partilhar CaboVerde Conecta": "Partager CaboVerde Conecta",
    "O mercado digital de Cabo Verde": "La place de marché numérique du Cap-Vert",
    "A plataforma de anúncios de Cabo Verde": "La plateforme de petites annonces du Cap-Vert",
    "Imóveis, viaturas, produtos, serviços e oportunidades — tudo num só lugar.": "Immobilier, véhicules, produits, services et opportunités — tout au même endroit.",
    "Escolha uma ilha e percorra, em fotografias, os seus lugares, cultura, sabores e experiências.": "Choisissez une île et découvrez en images ses lieux, sa culture, ses saveurs et ses expériences.",
  },
  es: {
    "Minha Conta": "Mi cuenta",
    "Os Meus Anúncios": "Mis anuncios",
    "Página Profissional": "Página profesional",
    "Início": "Inicio",
    "Publicar Anúncio": "Publicar anuncio",
    "Procuro & Ofereço": "Busco y ofrezco",
    "Encomendas & Rotas": "Envíos y rutas",
    "Administração": "Administración",
    "Campanha de lançamento: até 50 anúncios gratuitos · Após campanha: 1.500 CVE": "Campaña de lanzamiento: hasta 50 anuncios gratis · Después: 1.500 CVE",
    "A verificar sessão...": "Comprobando sesión...",
    "Sessão iniciada": "Sesión iniciada",
    "Não autenticado": "No has iniciado sesión",
    "A carregar notificações…": "Cargando notificaciones…",
    "Partilhar CaboVerde Conecta": "Compartir CaboVerde Conecta",
    "O mercado digital de Cabo Verde": "El mercado digital de Cabo Verde",
    "A plataforma de anúncios de Cabo Verde": "La plataforma de anuncios de Cabo Verde",
    "Imóveis, viaturas, produtos, serviços e oportunidades — tudo num só lugar.": "Inmuebles, vehículos, productos, servicios y oportunidades: todo en un solo lugar.",
    "Escolha uma ilha e percorra, em fotografias, os seus lugares, cultura, sabores e experiências.": "Elige una isla y descubre en fotografías sus lugares, cultura, sabores y experiencias.",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem("cv-conecta-language");
      return saved === "en" || saved === "fr" || saved === "es" || saved === "pt" ? saved : "pt";
    } catch {
      return "pt";
    }
  });

  useEffect(() => {
    try { window.localStorage.setItem("cv-conecta-language", language); } catch { /* storage may be unavailable */ }
    document.documentElement.lang = language;
  }, [language]);

  const t = (portuguese: string) => language === "pt" ? portuguese : translations[language][portuguese] ?? portuguese;

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage deve ser utilizado dentro de LanguageProvider");
  return context;
}

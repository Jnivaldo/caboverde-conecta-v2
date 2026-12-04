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
    "Encontre no mercado de Cabo Verde": "Discover the Cape Verde marketplace",
    "O que procura hoje?": "What are you looking for today?",
    "Pesquise anúncios, produtos, imóveis, viaturas, profissionais e serviços em todo o país.": "Search listings, products, properties, vehicles, professionals and services across the country.",
    "O que procura?": "What are you looking for?",
    "Ex.: apartamento na Praia, eletricista, Toyota...": "E.g. apartment in Praia, electrician, Toyota...",
    "Pesquisar por categoria": "Search by category",
    "Todas as categorias": "All categories",
    "Pesquisar por ilha": "Search by island",
    "Todas as ilhas": "All islands",
    "Pesquisar": "Search",
    "Categorias populares": "Popular categories",
    "Mais procurados:": "Popular searches:",
    "Imóveis": "Properties",
    "Viaturas": "Vehicles",
    "Profissionais": "Professionals",
    "Serviços": "Services",
    "Produtos": "Products",
    "Hospedagem": "Accommodation",
    "CONHEÇA QUEM PRESTA SERVIÇOS EM CABO VERDE": "MEET SERVICE PROVIDERS IN CAPE VERDE",
    "Empresas e Profissionais em Destaque": "Featured Businesses & Professionals",
    "Descubra empresas, especialistas e os serviços que oferecem.": "Discover businesses, specialists and the services they offer.",
    "Criar página profissional ↗": "Create a professional page ↗",
    "A carregar empresas e profissionais…": "Loading businesses and professionals…",
    "A montra está pronta para receber os primeiros profissionais.": "The directory is ready to welcome its first professionals.",
    "Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.": "Create a professional page to showcase your work, photos, services and contact details.",
    "Criar a minha página": "Create my page",
    "Conheça os serviços e a atividade deste profissional.": "Discover this professional's services and activity.",
    "Ver página profissional →": "View professional page →",
    "Nova palavra-passe": "New password",
    "Mínimo de 8 caracteres": "At least 8 characters",
    "Ocultar palavra-passe": "Hide password",
    "Mostrar palavra-passe": "Show password",
    "Aguarde...": "Please wait...",
    "Guardar nova palavra-passe": "Save new password",
    "Palavra-passe atualizada com sucesso.": "Password updated successfully.",
    "Sessão autenticada": "Authenticated session",
    "Sair da conta": "Sign out",
    "Entrar": "Sign in",
    "Criar conta": "Create account",
    "A ligar ao Google...": "Connecting to Google...",
    "Continuar com Google": "Continue with Google",
    "ou com email": "or with email",
    "Email": "Email",
    "Palavra-passe": "Password",
    "Entrar na minha conta": "Sign in to my account",
    "Esqueci a palavra-passe": "Forgot password?",
    "A confirmação do email é necessária para ativar uma conta nova. A palavra-passe é gerida pelo serviço seguro de autenticação.": "Email confirmation is required to activate a new account. Your password is managed by our secure authentication service.",
  },
  fr: {
    "Encontre no mercado de Cabo Verde": "Découvrez le marché capverdien",
    "O que procura hoje?": "Que recherchez-vous aujourd’hui ?",
    "Pesquise anúncios, produtos, imóveis, viaturas, profissionais e serviços em todo o país.": "Recherchez des annonces, produits, biens immobiliers, véhicules, professionnels et services dans tout le pays.",
    "O que procura?": "Que recherchez-vous ?",
    "Ex.: apartamento na Praia, eletricista, Toyota...": "Ex. : appartement à Praia, électricien, Toyota...",
    "Pesquisar por categoria": "Rechercher par catégorie",
    "Todas as categorias": "Toutes les catégories",
    "Pesquisar por ilha": "Rechercher par île",
    "Todas as ilhas": "Toutes les îles",
    "Pesquisar": "Rechercher",
    "Categorias populares": "Catégories populaires",
    "Mais procurados:": "Les plus recherchés :",
    "Imóveis": "Immobilier",
    "Viaturas": "Véhicules",
    "Profissionais": "Professionnels",
    "Serviços": "Services",
    "Produtos": "Produits",
    "Hospedagem": "Hébergement",
    "CONHEÇA QUEM PRESTA SERVIÇOS EM CABO VERDE": "RENCONTREZ LES PRESTATAIRES AU CAP-VERT",
    "Empresas e Profissionais em Destaque": "Entreprises et professionnels à la une",
    "Descubra empresas, especialistas e os serviços que oferecem.": "Découvrez des entreprises, des spécialistes et leurs services.",
    "Criar página profissional ↗": "Créer une page professionnelle ↗",
    "A carregar empresas e profissionais…": "Chargement des entreprises et professionnels…",
    "A montra está pronta para receber os primeiros profissionais.": "L’annuaire est prêt à accueillir ses premiers professionnels.",
    "Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.": "Créez une page professionnelle pour présenter votre activité, vos photos, vos services et vos coordonnées.",
    "Criar a minha página": "Créer ma page",
    "Conheça os serviços e a atividade deste profissional.": "Découvrez les services et l’activité de ce professionnel.",
    "Ver página profissional →": "Voir la page professionnelle →",
    "Nova palavra-passe": "Nouveau mot de passe",
    "Mínimo de 8 caracteres": "8 caractères minimum",
    "Ocultar palavra-passe": "Masquer le mot de passe",
    "Mostrar palavra-passe": "Afficher le mot de passe",
    "Aguarde...": "Veuillez patienter...",
    "Guardar nova palavra-passe": "Enregistrer le nouveau mot de passe",
    "Palavra-passe atualizada com sucesso.": "Mot de passe mis à jour avec succès.",
    "Sessão autenticada": "Session authentifiée",
    "Sair da conta": "Se déconnecter",
    "Entrar": "Connexion",
    "Criar conta": "Créer un compte",
    "A ligar ao Google...": "Connexion à Google...",
    "Continuar com Google": "Continuer avec Google",
    "ou com email": "ou par e-mail",
    "Email": "E-mail",
    "Palavra-passe": "Mot de passe",
    "Entrar na minha conta": "Se connecter à mon compte",
    "Esqueci a palavra-passe": "Mot de passe oublié ?",
    "A confirmação do email é necessária para ativar uma conta nova. A palavra-passe é gerida pelo serviço seguro de autenticação.": "La confirmation de l’e-mail est nécessaire pour activer un nouveau compte. Votre mot de passe est géré par notre service d’authentification sécurisé.",
  },
  es: {
    "Encontre no mercado de Cabo Verde": "Descubre el mercado de Cabo Verde",
    "O que procura hoje?": "¿Qué buscas hoy?",
    "Pesquise anúncios, produtos, imóveis, viaturas, profissionais e serviços em todo o país.": "Busca anuncios, productos, inmuebles, vehículos, profesionales y servicios en todo el país.",
    "O que procura?": "¿Qué estás buscando?",
    "Ex.: apartamento na Praia, eletricista, Toyota...": "Ej.: apartamento en Praia, electricista, Toyota...",
    "Pesquisar por categoria": "Buscar por categoría",
    "Todas as categorias": "Todas las categorías",
    "Pesquisar por ilha": "Buscar por isla",
    "Todas as ilhas": "Todas las islas",
    "Pesquisar": "Buscar",
    "Categorias populares": "Categorías populares",
    "Mais procurados:": "Más buscados:",
    "Imóveis": "Inmuebles",
    "Viaturas": "Vehículos",
    "Profissionais": "Profesionales",
    "Serviços": "Servicios",
    "Produtos": "Productos",
    "Hospedagem": "Alojamiento",
    "CONHEÇA QUEM PRESTA SERVIÇOS EM CABO VERDE": "CONOCE A LOS PROFESIONALES DE CABO VERDE",
    "Empresas e Profissionais em Destaque": "Empresas y profesionales destacados",
    "Descubra empresas, especialistas e os serviços que oferecem.": "Descubre empresas, especialistas y los servicios que ofrecen.",
    "Criar página profissional ↗": "Crear página profesional ↗",
    "A carregar empresas e profissionais…": "Cargando empresas y profesionales…",
    "A montra está pronta para receber os primeiros profissionais.": "El directorio está listo para recibir a sus primeros profesionales.",
    "Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.": "Crea una página profesional para presentar tu actividad, fotos, servicios y datos de contacto.",
    "Criar a minha página": "Crear mi página",
    "Conheça os serviços e a atividade deste profissional.": "Descubre los servicios y la actividad de este profesional.",
    "Ver página profissional →": "Ver página profesional →",
    "Nova palavra-passe": "Nueva contraseña",
    "Mínimo de 8 caracteres": "Mínimo de 8 caracteres",
    "Ocultar palavra-passe": "Ocultar contraseña",
    "Mostrar palavra-passe": "Mostrar contraseña",
    "Aguarde...": "Espera...",
    "Guardar nova palavra-passe": "Guardar nueva contraseña",
    "Palavra-passe atualizada com sucesso.": "Contraseña actualizada correctamente.",
    "Sessão autenticada": "Sesión autenticada",
    "Sair da conta": "Cerrar sesión",
    "Entrar": "Entrar",
    "Criar conta": "Crear cuenta",
    "A ligar ao Google...": "Conectando con Google...",
    "Continuar com Google": "Continuar con Google",
    "ou com email": "o con correo electrónico",
    "Email": "Correo electrónico",
    "Palavra-passe": "Contraseña",
    "Entrar na minha conta": "Entrar en mi cuenta",
    "Esqueci a palavra-passe": "Olvidé mi contraseña",
    "A confirmação do email é necessária para ativar uma conta nova. A palavra-passe é gerida pelo serviço seguro de autenticação.": "La confirmación del correo electrónico es necesaria para activar una cuenta nueva. Nuestra plataforma segura gestiona tu contraseña.",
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

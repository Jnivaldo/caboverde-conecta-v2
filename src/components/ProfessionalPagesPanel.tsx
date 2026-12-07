import React, { useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { ProfessionalServicesManager } from "./ProfessionalServicesPanel";

type Page = {
  id: string;
  owner_id: string;
  featured_listing_id?: string | null;
  business_name: string;
  slug: string;
  description: string;
  island: string;
  municipality: string;
  whatsapp: string;
  tagline?: string;
  sector?: string;
  logo_url?: string;
  phone?: string;
  business_email?: string;
  website_url?: string;
  social_links?: Record<string, string>;
  services: string[];
  gallery_urls: string[];
  status: "active" | "suspended";
  created_at: string;
  updated_at: string;
};

type PublicListing = {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  island: string;
  municipality: string;
  price: string;
  image_url: string;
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
    "A montra está pronta para receber os primeiros profissionais.": "The directory is ready to welcome its first professionals.",
    "Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.": "Create a professional page to showcase your activity, photos, services and contact details.",
    "Criar a minha página": "Create my page",
    "Conheça os serviços e a atividade deste profissional.": "Discover this professional’s services and activity.",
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
    "Abrir e partilhar a minha página ↗": "Open and share my page ↗",
    "Só aparecem anúncios publicados na sua própria conta. Os restantes continuam visíveis na página.": "Only listings published by your own account appear here. Other listings remain visible on the page.",
    "Página profissional indisponível": "Professional page unavailable",
    "Fotografia de ": "Photo of ",
    "Anúncios publicados": "Published listings",
    "A carregar página profissional…": "Loading professional page…",
    "Esta página foi suspensa pela administração. Pode consultar os dados, mas não pode alterá-los enquanto estiver suspensa.": "This page has been suspended by the administration. You can view the details, but cannot edit them while it is suspended.",
    "Ex.: Oficina Santiago Auto": "E.g. Santiago Auto Workshop",
    "Eletricidade, manutenção, instalações": "Electrical work, maintenance, installations",
    "Galeria profissional · ": "Professional gallery · ",
    " fotografias": " photos",
    "JPG, PNG, WEBP ou AVIF · até 5 MB por fotografia.": "JPG, PNG, WEBP or AVIF · up to 5 MB per photo.",
    " fotografia(s) selecionada(s), aguardam gravação.": " selected photo(s), waiting to be saved.",
    "A guardar…": "Saving…",
    "Guardar alterações": "Save changes",
    "Criar página profissional": "Create professional page",
    "Não foi possível carregar esta página profissional.": "This professional page could not be loaded.",
    "A área profissional ainda não está disponível. Atualize a página ou contacte o suporte.": "The professional area is not available yet. Refresh the page or contact support.",
    "Entre na sua conta para criar a sua página profissional.": "Sign in to create your professional page.",
    "Esta página está suspensa pela administração. Contacte o suporte.": "This page has been suspended by the administration. Contact support.",
    "Indique o nome da empresa ou profissional.": "Enter the business or professional name.",
    "O endereço público precisa de pelo menos 3 caracteres.": "The public address must contain at least 3 characters.",
    "A apresentação não pode ultrapassar 1.800 caracteres.": "The introduction cannot exceed 1,800 characters.",
    "O WhatsApp deve conter entre 7 e 15 dígitos, incluindo indicativo.": "The WhatsApp number must contain 7 to 15 digits, including country code.",
    "A galeria permite no máximo 12 fotografias.": "The gallery allows a maximum of 12 photos.",
    "Não foi possível guardar: ": "Could not save: ",
    "confirme se a página continua ativa.": "check that the page is still active.",
    "Não foi possível criar a página: ": "Could not create the page: ",
    "erro desconhecido": "unknown error",
    "A página foi guardada, mas uma fotografia não foi carregada: ": "The page was saved, but a photo could not be uploaded: ",
    "A página foi guardada, mas não foi possível atualizar a galeria: ": "The page was saved, but the gallery could not be updated: ",
    "Página profissional guardada com sucesso.": "Professional page saved successfully.",
    "Não foi possível remover a fotografia: ": "Could not remove the photo: ",
    "Não foi possível atualizar a galeria: ": "Could not update the gallery: ",
    "Fotografia removida.": "Photo removed.",
    "Ampliar fotografia": "Enlarge photo",
    "Fotografia anterior": "Previous photo",
    "Fotografia seguinte": "Next photo",
    "Mostrar fotografia ": "Show photo ",
    "Galeria de fotografias": "Photo gallery",
    "Fechar galeria": "Close gallery",
    "oficina-santiago-auto": "santiago-auto-workshop",
    "Conte aos visitantes o que faz, a sua experiência e o que distingue o seu trabalho.": "Tell visitors what you do, about your experience and what makes your work stand out.",
    "Até 15 serviços.": "Up to 15 services.",
    "Use apenas imagens JPG, PNG, WEBP ou AVIF até 5 MB cada.": "Use only JPG, PNG, WEBP or AVIF images up to 5 MB each.",
    "Pré-visualização da página profissional": "Professional page preview"
  },
  "fr": {
    "Empresas e profissionais em destaque": "Entreprises et professionnels à la une",
    "CONHEÇA QUEM PRESTA SERVIÇOS EM CABO VERDE": "DÉCOUVREZ LES PRESTATAIRES DE SERVICES AU CAP-VERT",
    "Empresas e Profissionais em Destaque": "Entreprises et professionnels à la une",
    "Descubra empresas, especialistas e os serviços que oferecem.": "Découvrez les entreprises, les spécialistes et les services qu’ils proposent.",
    "Criar página profissional ↗": "Créer une page professionnelle ↗",
    "A carregar empresas e profissionais…": "Chargement des entreprises et des professionnels…",
    "A montra está pronta para receber os primeiros profissionais.": "L’annuaire est prêt à accueillir ses premiers professionnels.",
    "Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.": "Créez une page professionnelle pour présenter votre activité, vos photos, vos services et vos coordonnées.",
    "Criar a minha página": "Créer ma page",
    "Conheça os serviços e a atividade deste profissional.": "Découvrez les services et l’activité de ce professionnel.",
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
    "Abrir e partilhar a minha página ↗": "Ouvrir et partager ma page ↗",
    "Só aparecem anúncios publicados na sua própria conta. Os restantes continuam visíveis na página.": "Seules les annonces publiées depuis votre propre compte apparaissent ici. Les autres annonces restent visibles sur la page.",
    "Página profissional indisponível": "Page professionnelle indisponible",
    "Fotografia de ": "Photo de ",
    "Anúncios publicados": "Annonces publiées",
    "A carregar página profissional…": "Chargement de la page professionnelle…",
    "Esta página foi suspensa pela administração. Pode consultar os dados, mas não pode alterá-los enquanto estiver suspensa.": "Cette page a été suspendue par l’administration. Vous pouvez consulter les informations, mais pas les modifier pendant la suspension.",
    "Ex.: Oficina Santiago Auto": "Ex. : Garage Santiago Auto",
    "Eletricidade, manutenção, instalações": "Électricité, maintenance, installations",
    "Galeria profissional · ": "Galerie professionnelle · ",
    " fotografias": " photos",
    "JPG, PNG, WEBP ou AVIF · até 5 MB por fotografia.": "JPG, PNG, WEBP ou AVIF · jusqu’à 5 Mo par photo.",
    " fotografia(s) selecionada(s), aguardam gravação.": " photo(s) sélectionnée(s), en attente d’enregistrement.",
    "A guardar…": "Enregistrement…",
    "Guardar alterações": "Enregistrer les modifications",
    "Criar página profissional": "Créer une page professionnelle",
    "Não foi possível carregar esta página profissional.": "Impossible de charger cette page professionnelle.",
    "A área profissional ainda não está disponível. Atualize a página ou contacte o suporte.": "L’espace professionnel n’est pas encore disponible. Actualisez la page ou contactez le support.",
    "Entre na sua conta para criar a sua página profissional.": "Connectez-vous pour créer votre page professionnelle.",
    "Esta página está suspensa pela administração. Contacte o suporte.": "Cette page a été suspendue par l’administration. Contactez le support.",
    "Indique o nome da empresa ou profissional.": "Indiquez le nom de l’entreprise ou du professionnel.",
    "O endereço público precisa de pelo menos 3 caracteres.": "L’adresse publique doit comporter au moins 3 caractères.",
    "A apresentação não pode ultrapassar 1.800 caracteres.": "La présentation ne peut pas dépasser 1 800 caractères.",
    "O WhatsApp deve conter entre 7 e 15 dígitos, incluindo indicativo.": "Le numéro WhatsApp doit comporter de 7 à 15 chiffres, indicatif compris.",
    "A galeria permite no máximo 12 fotografias.": "La galerie autorise 12 photos maximum.",
    "Não foi possível guardar: ": "Enregistrement impossible : ",
    "confirme se a página continua ativa.": "vérifiez que la page est toujours active.",
    "Não foi possível criar a página: ": "Création de la page impossible : ",
    "erro desconhecido": "erreur inconnue",
    "A página foi guardada, mas uma fotografia não foi carregada: ": "La page a été enregistrée, mais une photo n’a pas pu être téléversée : ",
    "A página foi guardada, mas não foi possível atualizar a galeria: ": "La page a été enregistrée, mais la galerie n’a pas pu être mise à jour : ",
    "Página profissional guardada com sucesso.": "Page professionnelle enregistrée avec succès.",
    "Não foi possível remover a fotografia: ": "Impossible de supprimer la photo : ",
    "Não foi possível atualizar a galeria: ": "Impossible de mettre à jour la galerie : ",
    "Fotografia removida.": "Photo supprimée.",
    "Ampliar fotografia": "Agrandir la photo",
    "Fotografia anterior": "Photo précédente",
    "Fotografia seguinte": "Photo suivante",
    "Mostrar fotografia ": "Afficher la photo ",
    "Galeria de fotografias": "Galerie de photos",
    "Fechar galeria": "Fermer la galerie",
    "oficina-santiago-auto": "garage-santiago-auto",
    "Conte aos visitantes o que faz, a sua experiência e o que distingue o seu trabalho.": "Présentez votre activité, votre expérience et ce qui distingue votre travail.",
    "Até 15 serviços.": "Jusqu’à 15 services.",
    "Use apenas imagens JPG, PNG, WEBP ou AVIF até 5 MB cada.": "Utilisez uniquement des images JPG, PNG, WEBP ou AVIF de 5 Mo maximum chacune.",
    "Pré-visualização da página profissional": "Aperçu de la page professionnelle"
  },
  "es": {
    "Empresas e profissionais em destaque": "Empresas y profesionales destacados",
    "CONHEÇA QUEM PRESTA SERVIÇOS EM CABO VERDE": "CONOZCA A LOS PROVEEDORES DE SERVICIOS EN CABO VERDE",
    "Empresas e Profissionais em Destaque": "Empresas y profesionales destacados",
    "Descubra empresas, especialistas e os serviços que oferecem.": "Descubra empresas, especialistas y los servicios que ofrecen.",
    "Criar página profissional ↗": "Crear página profesional ↗",
    "A carregar empresas e profissionais…": "Cargando empresas y profesionales…",
    "A montra está pronta para receber os primeiros profissionais.": "El directorio está listo para recibir a sus primeros profesionales.",
    "Crie uma página profissional para apresentar a sua atividade, fotografias, serviços e contacto.": "Cree una página profesional para presentar su actividad, fotos, servicios y contacto.",
    "Criar a minha página": "Crear mi página",
    "Conheça os serviços e a atividade deste profissional.": "Conozca los servicios y la actividad de este profesional.",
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
    "Abrir e partilhar a minha página ↗": "Abrir y compartir mi página ↗",
    "Só aparecem anúncios publicados na sua própria conta. Os restantes continuam visíveis na página.": "Aquí solo aparecen los anuncios publicados desde su propia cuenta. Los demás anuncios siguen visibles en la página.",
    "Página profissional indisponível": "Página profesional no disponible",
    "Fotografia de ": "Foto de ",
    "Anúncios publicados": "Anuncios publicados",
    "A carregar página profissional…": "Cargando página profesional…",
    "Esta página foi suspensa pela administração. Pode consultar os dados, mas não pode alterá-los enquanto estiver suspensa.": "Esta página ha sido suspendida por la administración. Puede consultar los datos, pero no modificarlos mientras esté suspendida.",
    "Ex.: Oficina Santiago Auto": "Ej.: Taller Santiago Auto",
    "Eletricidade, manutenção, instalações": "Electricidad, mantenimiento, instalaciones",
    "Galeria profissional · ": "Galería profesional · ",
    " fotografias": " fotos",
    "JPG, PNG, WEBP ou AVIF · até 5 MB por fotografia.": "JPG, PNG, WEBP o AVIF · hasta 5 MB por foto.",
    " fotografia(s) selecionada(s), aguardam gravação.": " foto(s) seleccionada(s), pendientes de guardar.",
    "A guardar…": "Guardando…",
    "Guardar alterações": "Guardar cambios",
    "Criar página profissional": "Crear página profesional",
    "Não foi possível carregar esta página profissional.": "No se pudo cargar esta página profesional.",
    "A área profissional ainda não está disponível. Atualize a página ou contacte o suporte.": "El área profesional aún no está disponible. Actualice la página o contacte con soporte.",
    "Entre na sua conta para criar a sua página profissional.": "Inicie sesión para crear su página profesional.",
    "Esta página está suspensa pela administração. Contacte o suporte.": "Esta página ha sido suspendida por la administración. Contacte con soporte.",
    "Indique o nome da empresa ou profissional.": "Indique el nombre de la empresa o profesional.",
    "O endereço público precisa de pelo menos 3 caracteres.": "La dirección pública debe tener al menos 3 caracteres.",
    "A apresentação não pode ultrapassar 1.800 caracteres.": "La presentación no puede superar los 1.800 caracteres.",
    "O WhatsApp deve conter entre 7 e 15 dígitos, incluindo indicativo.": "El número de WhatsApp debe contener entre 7 y 15 dígitos, incluido el prefijo.",
    "A galeria permite no máximo 12 fotografias.": "La galería permite un máximo de 12 fotos.",
    "Não foi possível guardar: ": "No se pudo guardar: ",
    "confirme se a página continua ativa.": "compruebe que la página sigue activa.",
    "Não foi possível criar a página: ": "No se pudo crear la página: ",
    "erro desconhecido": "error desconocido",
    "A página foi guardada, mas uma fotografia não foi carregada: ": "La página se guardó, pero no se pudo subir una foto: ",
    "A página foi guardada, mas não foi possível atualizar a galeria: ": "La página se guardó, pero no se pudo actualizar la galería: ",
    "Página profissional guardada com sucesso.": "Página profesional guardada correctamente.",
    "Não foi possível remover a fotografia: ": "No se pudo eliminar la foto: ",
    "Não foi possível atualizar a galeria: ": "No se pudo actualizar la galería: ",
    "Fotografia removida.": "Foto eliminada.",
    "Ampliar fotografia": "Ampliar foto",
    "Fotografia anterior": "Foto anterior",
    "Fotografia seguinte": "Foto siguiente",
    "Mostrar fotografia ": "Mostrar foto ",
    "Galeria de fotografias": "Galería de fotos",
    "Fechar galeria": "Cerrar galería",
    "oficina-santiago-auto": "taller-santiago-auto",
    "Conte aos visitantes o que faz, a sua experiência e o que distingue o seu trabalho.": "Cuente a los visitantes qué hace, cuál es su experiencia y qué distingue su trabajo.",
    "Até 15 serviços.": "Hasta 15 servicios.",
    "Use apenas imagens JPG, PNG, WEBP ou AVIF até 5 MB cada.": "Use solo imágenes JPG, PNG, WEBP o AVIF de hasta 5 MB cada una.",
    "Pré-visualização da página profissional": "Vista previa de la página profesional"
  }
};

const BUSINESS_LABELS: Record<SiteLanguage, Record<string, string>> = {
  pt: {},
  en: {
    "CABO VERDE BUSINESS · ÁREA EMPRESARIAL": "CABO VERDE BUSINESS · BUSINESS AREA",
    "Construa a presença digital da sua empresa": "Build your company's digital presence",
    "Crie uma apresentação profissional, reúna os seus serviços e publicações e facilite o contacto com clientes e parceiros em qualquer mercado.": "Create a professional presentation, bring your services and listings together, and make it easy for customers and partners in any market to contact you.",
    "COMPLETUDE DA PÁGINA": "PAGE COMPLETENESS",
    "A sua página está mais forte quando apresenta informação clara, contactos e boas fotografias.": "Your page is stronger when it includes clear information, contact details and quality photos.",
    "Voltar à montra empresarial": "Back to the business showcase"
  },
  fr: {
    "CABO VERDE BUSINESS · ÁREA EMPRESARIAL": "CABO VERDE BUSINESS · ESPACE ENTREPRISE",
    "Construa a presença digital da sua empresa": "Développez la présence numérique de votre entreprise",
    "Crie uma apresentação profissional, reúna os seus serviços e publicações e facilite o contacto com clientes e parceiros em qualquer mercado.": "Créez une présentation professionnelle, rassemblez vos services et publications et facilitez le contact avec les clients et partenaires sur tous les marchés.",
    "COMPLETUDE DA PÁGINA": "COMPLÉTUDE DE LA PAGE",
    "A sua página está mais forte quando apresenta informação clara, contactos e boas fotografias.": "Votre page est plus efficace avec des informations claires, des coordonnées et de bonnes photos.",
    "Voltar à montra empresarial": "Retour à la vitrine des entreprises"
  },
  es: {
    "CABO VERDE BUSINESS · ÁREA EMPRESARIAL": "CABO VERDE BUSINESS · ÁREA EMPRESARIAL",
    "Construa a presença digital da sua empresa": "Construya la presencia digital de su empresa",
    "Crie uma apresentação profissional, reúna os seus serviços e publicações e facilite o contacto com clientes e parceiros em qualquer mercado.": "Cree una presentación profesional, reúna sus servicios y publicaciones y facilite el contacto con clientes y socios en cualquier mercado.",
    "COMPLETUDE DA PÁGINA": "COMPLETITUD DE LA PÁGINA",
    "A sua página está mais forte quando apresenta informação clara, contactos e boas fotografias.": "Su página gana fuerza cuando presenta información clara, contactos y buenas fotografías.",
    "Voltar à montra empresarial": "Volver al escaparate empresarial"
  }
};

type Props = {
  language?: SiteLanguage;
  user: User | null;
  isAdmin: boolean;
  initialSlug?: string | null;
  onAuthClick: () => void;
};

const islands: Record<string, string[]> = {
  Santiago: ["Praia", "Tarrafal", "Assomada", "São Domingos", "Calheta de São Miguel", "Santa Cruz", "São Lourenço dos Órgãos", "São Salvador do Mundo", "Ribeira Grande de Santiago", "São Miguel", "São Catarina"],
  "São Vicente": ["Mindelo"],
  Sal: ["Espargos", "Santa Maria"],
  "Boa Vista": ["Sal Rei"],
  "Santo Antão": ["Porto Novo", "Ribeira Grande", "Paul"],
  "São Nicolau": ["Ribeira Brava", "Tarrafal de São Nicolau"],
  Fogo: ["São Filipe", "Mosteiros", "Santa Catarina do Fogo"],
  Maio: ["Porto Inglês"],
  Brava: ["Nova Sintra"],
};

const fieldStyle: React.CSSProperties = {
  width: "100%", boxSizing: "border-box", padding: ".82rem .95rem", borderRadius: 10,
  border: "1px solid #CBD5E1", background: "#FFFFFF", color: "#10243B",
  fontSize: ".94rem", minWidth: 0, fontFamily: "inherit", outlineColor: "#52779B",
};

const panelStyle: React.CSSProperties = {
  background: "#FFFFFF", border: "1px solid #DCE4EC",
  borderRadius: 16, padding: "clamp(1rem, 3vw, 1.5rem)", color: "#10243B",
  fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  boxShadow: "0 10px 30px rgba(16,36,59,.06)",
};

function makeSlug(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
}

function objectPath(url: string) {
  const marker = "/object/public/professional-pages/";
  const index = url.indexOf(marker);
  if (index < 0) return "";
  try { return decodeURIComponent(url.slice(index + marker.length).split("?")[0]); }
  catch { return url.slice(index + marker.length).split("?")[0]; }
}

export default function ProfessionalPagesPanel({ user, isAdmin, initialSlug, onAuthClick, language = "pt" }: Props) {
  const tr = (value: string) => BUSINESS_LABELS[language][value] || (language === "pt" ? value : UI_TRANSLATIONS[language][value] || value);
  const publicMode = Boolean(initialSlug);
  const [ownPage, setOwnPage] = useState<Page | null>(null);
  const [publicPage, setPublicPage] = useState<Page | null>(null);
  const [adminPages, setAdminPages] = useState<Page[]>([]);
  const [ads, setAds] = useState<PublicListing[]>([]);
  const [accommodationAds, setAccommodationAds] = useState<PublicListing[]>([]);
  const [ownListings, setOwnListings] = useState<PublicListing[]>([]);
  const [featuredListingId, setFeaturedListingId] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [description, setDescription] = useState("");
  const [island, setIsland] = useState("Santiago");
  const [municipality, setMunicipality] = useState("Praia");
  const [whatsapp, setWhatsapp] = useState("");
  const [servicesText, setServicesText] = useState("");
  const [tagline, setTagline] = useState("");
  const [sector, setSector] = useState("");
  const [phone, setPhone] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [facebookUrl, setFacebookUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [adminMessage, setAdminMessage] = useState("");
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const [activeSection, setActiveSection] = useState<"identity" | "presentation" | "contacts" | "services" | "gallery">("identity");

  useEffect(() => {
    if (!publicMode || (publicPage?.gallery_urls.length || 0) < 2 || lightboxOpen) return;
    const timer = window.setInterval(() => {
      setActivePhotoIndex((current) => (current + 1) % (publicPage?.gallery_urls.length || 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [publicMode, publicPage?.gallery_urls.length, lightboxOpen]);

  const pageUrl = useMemo(() => ownPage ? "/profissional/" + ownPage.slug : "", [ownPage]);
  const completionChecks = [
    businessName.trim().length >= 2,
    makeSlug(slug).length >= 3,
    description.trim().length >= 40,
    Boolean(whatsapp.replace(/\D/g, "")),
    servicesText.split(",").some((item) => item.trim().length > 0),
    Boolean((ownPage?.gallery_urls.length || 0) + files.length),
  ];
  const completionPercent = Math.round(completionChecks.filter(Boolean).length / completionChecks.length * 100);

  async function shareProfessionalPage() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: publicPage?.business_name || "Página profissional", text: "Conheça esta página no CaboVerde Conecta.", url });
        setShareMessage("Partilha iniciada.");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setShareMessage("Link da página copiado. Já pode partilhar.");
      } else {
        window.prompt("Copie o endereço da página profissional:", url);
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") setShareMessage("Não foi possível partilhar automaticamente. Copie o endereço na barra do navegador.");
    }
  }

  function applyPage(page: Page | null) {
    setOwnPage(page);
    setFeaturedListingId(page?.featured_listing_id || "");
    if (!page) return;
    setBusinessName(page.business_name);
    setSlug(page.slug);
    setSlugTouched(true);
    setDescription(page.description || "");
    setIsland(page.island || "Santiago");
    setMunicipality(page.municipality || "Praia");
    setWhatsapp(page.whatsapp || "");
    setTagline(page.tagline || "");
    setSector(page.sector || "");
    setPhone(page.phone || "");
    setBusinessEmail(page.business_email || "");
    setWebsiteUrl(page.website_url || "");
    setInstagramUrl(page.social_links?.instagram || "");
    setFacebookUrl(page.social_links?.facebook || "");
    setLinkedinUrl(page.social_links?.linkedin || "");
    setLogoFile(null);
    setServicesText((page.services || []).join(", "));
  }

  async function loadAdminPages() {
    if (!isAdmin) { setAdminPages([]); return; }
    const { data, error } = await supabase.from("professional_pages").select("*").order("created_at", { ascending: false });
    if (error) { setAdminMessage("Não foi possível carregar as páginas: " + error.message); return; }
    setAdminPages((data || []) as Page[]);
  }

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      if (publicMode && initialSlug) {
        const { data, error } = await supabase.from("professional_pages").select("*").eq("slug", initialSlug).eq("status", "active").maybeSingle();
        if (!active) return;
        if (error) setMessage(tr("Não foi possível carregar esta página profissional."));
        setPublicPage((data || null) as Page | null);
        if (data) {
          const { data: listingRows } = await supabase.from("listings")
            .select("id,title,category,subcategory,island,municipality,price,image_url")
            .eq("owner_id", data.owner_id).eq("listing_status", "published")
            .order("created_at", { ascending: false });
          const { data: pageListingLinks } = await supabase.from("professional_page_listings")
            .select("listing_id").eq("page_id", data.id).order("sort_order", { ascending: true });
          const linkedListingIds = (pageListingLinks || []).map((item: { listing_id: string }) => item.listing_id);
          const linkedAccommodationRows = linkedListingIds.length
            ? (listingRows || []).filter((item: { id: string }) => linkedListingIds.includes(item.id))
            : [];
          if (active) {
            setAccommodationAds(linkedAccommodationRows as PublicListing[]);
            setAds(((listingRows || []).filter((item: { id: string }) => !linkedListingIds.includes(item.id))) as PublicListing[]);
          }
        }
      } else if (user) {
        const { data, error } = await supabase.from("professional_pages").select("*").eq("owner_id", user.id).maybeSingle();
        if (!active) return;
        if (error) setMessage(tr("A área profissional ainda não está disponível. Atualize a página ou contacte o suporte."));
        applyPage((data || null) as Page | null);
        const { data: ownRows } = await supabase.from("listings").select("id,title,category,subcategory,island,municipality,price,image_url").eq("owner_id", user.id).eq("listing_status", "published").order("created_at", { ascending: false });
        if (active) setOwnListings((ownRows || []) as PublicListing[]);
        if (isAdmin) await loadAdminPages();
      } else {
        setOwnListings([]);
        setMessage(tr("Entre na sua conta para criar a sua página profissional."));
      }
      if (active) setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [user?.id, initialSlug, isAdmin]);

  function updateBusinessName(value: string) {
    setBusinessName(value);
    if (!slugTouched) setSlug(makeSlug(value));
  }

  async function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    if (!user) { onAuthClick(); return; }
    if (ownPage?.status === "suspended") { setMessage(tr("Esta página está suspensa pela administração. Contacte o suporte.")); return; }
    const cleanName = businessName.trim();
    const cleanSlug = makeSlug(slug);
    const cleanWhatsApp = whatsapp.replace(/\D/g, "");
    if (cleanName.length < 2) { setMessage(tr("Indique o nome da empresa ou profissional.")); return; }
    if (cleanSlug.length < 3) { setMessage(tr("O endereço público precisa de pelo menos 3 caracteres.")); return; }
    if (description.trim().length > 1800) { setMessage(tr("A apresentação não pode ultrapassar 1.800 caracteres.")); return; }
    if (cleanWhatsApp && (cleanWhatsApp.length < 7 || cleanWhatsApp.length > 15)) { setMessage(tr("O WhatsApp deve conter entre 7 e 15 dígitos, incluindo indicativo.")); return; }
    if (files.length + (ownPage?.gallery_urls.length || 0) > 12) { setMessage(tr("A galeria permite no máximo 12 fotografias.")); return; }

    setBusy(true); setMessage("");
    const values = {
      owner_id: user.id, business_name: cleanName, slug: cleanSlug,
      featured_listing_id: featuredListingId || null,
      description: description.trim(), island, municipality, whatsapp: cleanWhatsApp,
      tagline: tagline.trim(), sector: sector.trim(), phone: phone.replace(/[^+0-9]/g, ""),
      business_email: businessEmail.trim(), website_url: websiteUrl.trim(),
      social_links: { instagram: instagramUrl.trim(), facebook: facebookUrl.trim(), linkedin: linkedinUrl.trim() },
      services: servicesText.split(",").map((item) => item.trim()).filter(Boolean).slice(0, 15),
      status: "active" as const, updated_at: new Date().toISOString(),
    };
    let saved = ownPage;
    if (ownPage) {
      const { data, error } = await supabase.from("professional_pages").update(values).eq("id", ownPage.id).select("*").maybeSingle();
      if (error || !data) { setBusy(false); setMessage(tr("Não foi possível guardar: ") + (error?.message || tr("confirme se a página continua ativa."))); return; }
      saved = data as Page;
    } else {
      const { data, error } = await supabase.from("professional_pages").insert(values).select("*").single();
      if (error || !data) { setBusy(false); setMessage(tr("Não foi possível criar a página: ") + (error?.message || tr("erro desconhecido"))); return; }
      saved = data as Page;
    }

    if (logoFile) {
      const extension = logoFile.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "png";
      const logoPath = user.id + "/" + saved.id + "/logo-" + crypto.randomUUID() + "." + extension;
      const { error: logoError } = await supabase.storage.from("professional-pages").upload(logoPath, logoFile, { cacheControl: "3600", upsert: false, contentType: logoFile.type });
      if (logoError) { setBusy(false); setMessage("A página foi guardada, mas o logótipo não foi carregado: " + logoError.message); applyPage(saved); return; }
      const { data: logoPublic } = supabase.storage.from("professional-pages").getPublicUrl(logoPath);
      const { data: logoSaved, error: logoSaveError } = await supabase.from("professional_pages").update({ logo_url: logoPublic.publicUrl, updated_at: new Date().toISOString() }).eq("id", saved.id).select("*").maybeSingle();
      if (logoSaveError || !logoSaved) { setBusy(false); setMessage("A página foi guardada, mas não foi possível associar o logótipo: " + (logoSaveError?.message || "erro desconhecido")); applyPage(saved); return; }
      saved = logoSaved as Page;
    }
    const uploadedUrls = [...(saved.gallery_urls || [])];
    for (const file of files) {
      const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
      const path = user.id + "/" + saved.id + "/" + crypto.randomUUID() + "." + extension;
      const { error: uploadError } = await supabase.storage.from("professional-pages").upload(path, file, {
        cacheControl: "3600", upsert: false, contentType: file.type,
      });
      if (uploadError) {
        setBusy(false); setMessage(tr("A página foi guardada, mas uma fotografia não foi carregada: ") + uploadError.message);
        applyPage(saved); return;
      }
      const { data: publicUrl } = supabase.storage.from("professional-pages").getPublicUrl(path);
      uploadedUrls.push(publicUrl.publicUrl);
    }
    if (files.length) {
      const { data, error } = await supabase.from("professional_pages")
        .update({ gallery_urls: uploadedUrls, updated_at: new Date().toISOString() })
        .eq("id", saved.id).select("*").maybeSingle();
      if (error || !data) {
        setBusy(false); setMessage(tr("A página foi guardada, mas não foi possível atualizar a galeria: ") + (error?.message || tr("erro desconhecido")));
        applyPage(saved); return;
      }
      saved = data as Page;
    }
    applyPage(saved);
    setFiles([]);
    setLogoFile(null);
    setBusy(false);
    setMessage(tr("Página profissional guardada com sucesso."));
    if (isAdmin) await loadAdminPages();
  }

  async function removePhoto(url: string) {
    if (!user || !ownPage || ownPage.status !== "active" || busy) return;
    if (!window.confirm("Pretende remover esta fotografia da galeria?")) return;
    setBusy(true); setMessage("");
    const path = objectPath(url);
    if (path) {
      const { error } = await supabase.storage.from("professional-pages").remove([path]);
      if (error) { setBusy(false); setMessage(tr("Não foi possível remover a fotografia: ") + error.message); return; }
    }
    const next = ownPage.gallery_urls.filter((item) => item !== url);
    const { data, error } = await supabase.from("professional_pages")
      .update({ gallery_urls: next, updated_at: new Date().toISOString() })
      .eq("id", ownPage.id).select("*").maybeSingle();
    setBusy(false);
    if (error || !data) { setMessage(tr("Não foi possível atualizar a galeria: ") + (error?.message || tr("erro desconhecido"))); return; }
    applyPage(data as Page);
    setMessage(tr("Fotografia removida."));
  }

  async function adminSetStatus(page: Page, status: "active" | "suspended") {
    if (!isAdmin || busy) return;
    const action = status === "suspended" ? "suspender" : "reativar";
    if (!window.confirm("Confirma " + action + " a página de " + page.business_name + "?")) return;
    setBusy(true);
    const { error } = await supabase.from("professional_pages").update({ status, updated_at: new Date().toISOString() }).eq("id", page.id);
    if (error) { setBusy(false); setAdminMessage("Não foi possível atualizar a página: " + error.message); return; }
    await supabase.from("audit_logs").insert({
      actor_id: user?.id, action: status === "suspended" ? "professional_page_suspended" : "professional_page_reactivated",
      details: { page_id: page.id, business_name: page.business_name, owner_id: page.owner_id },
    });
    setBusy(false); setAdminMessage("Estado da página atualizado.");
    await loadAdminPages();
  }

  async function adminDeletePage(page: Page) {
    if (!isAdmin || busy) return;
    if (!window.confirm("Eliminar definitivamente a página de " + page.business_name + " e as " + page.gallery_urls.length + " fotografias da galeria? Os anúncios do proprietário não serão eliminados por esta ação.")) return;
    setBusy(true); setAdminMessage("");
    const paths = page.gallery_urls.map(objectPath).filter(Boolean);
    if (paths.length) {
      const { error } = await supabase.storage.from("professional-pages").remove(paths);
      if (error) { setBusy(false); setAdminMessage("Não foi possível remover as fotografias. A página foi mantida: " + error.message); return; }
    }
    const { error } = await supabase.from("professional_pages").delete().eq("id", page.id);
    if (error) { setBusy(false); setAdminMessage("Não foi possível eliminar a página: " + error.message); return; }
    await supabase.from("audit_logs").insert({
      actor_id: user?.id, action: "professional_page_deleted",
      details: { page_id: page.id, business_name: page.business_name, owner_id: page.owner_id, gallery_count: paths.length },
    });
    setBusy(false); setAdminMessage("Página e fotografias eliminadas. Os anúncios do utilizador foram preservados.");
    await loadAdminPages();
  }

  if (publicMode) {
    if (loading) return <div style={{ ...panelStyle, margin: "2rem auto", maxWidth: 900 }}>{tr("A carregar página profissional…")}</div>;
    if (!publicPage) return <main style={{ ...panelStyle, margin: "2rem auto", maxWidth: 900 }}><h1>{tr("Página profissional indisponível")}</h1><p style={{ color: "#B5C3D8" }}>{tr("O endereço pode estar incorreto ou a página foi retirada da plataforma.")}</p><a href="/" style={{ color: "#93C5FD" }}>{tr("Voltar ao CaboVerde Conecta")}</a></main>;
    return <main style={{ maxWidth: 1100, margin: "2rem auto", padding: "0 1rem 3rem", color: "#F8FAFC", fontFamily: "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <a href="/" style={{ color: "#93C5FD", textDecoration: "none", fontWeight: 700 }}>← CaboVerde Conecta</a>
        <button type="button" onClick={() => void shareProfessionalPage()} style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#172554", color: "#E2E8F0", border: "1px solid #334155", borderRadius: 10, padding: ".65rem .9rem", fontWeight: 750, cursor: "pointer", fontFamily: "inherit" }}>↗ {tr("Partilhar página")}</button>
      </div>
      {shareMessage && <p role="status" style={{ color: "#5EEAD4", fontSize: ".84rem", margin: ".5rem 0 0" }}>{shareMessage}</p>}
      <section style={{ ...panelStyle, marginTop: "1rem", overflow: "hidden", padding: 0 }}>
        {publicPage.gallery_urls.length > 0 && <div style={{ position: "relative", background: "#0B1220" }}>
          <button type="button" onClick={() => setLightboxOpen(true)} aria-label={tr("Ampliar fotografia")} style={{ display: "block", width: "100%", padding: 0, border: 0, background: "transparent", cursor: "zoom-in" }}>
            <img src={publicPage.gallery_urls[activePhotoIndex]} alt={tr("Fotografia de ") + publicPage.business_name + " · " + (activePhotoIndex + 1)} style={{ width: "100%", height: "clamp(210px, 34vw, 360px)", objectFit: "cover", display: "block", transition: "opacity .35s ease" }} />
          </button>
          {publicPage.gallery_urls.length > 1 && <>
            <button type="button" aria-label={tr("Fotografia anterior")} onClick={() => setActivePhotoIndex((activePhotoIndex - 1 + publicPage.gallery_urls.length) % publicPage.gallery_urls.length)} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", border: "1px solid rgba(255,255,255,.55)", borderRadius: 999, width: 42, height: 42, background: "rgba(15,23,42,.72)", color: "white", fontSize: 24, cursor: "pointer" }}>‹</button>
            <button type="button" aria-label={tr("Fotografia seguinte")} onClick={() => setActivePhotoIndex((activePhotoIndex + 1) % publicPage.gallery_urls.length)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", border: "1px solid rgba(255,255,255,.55)", borderRadius: 999, width: 42, height: 42, background: "rgba(15,23,42,.72)", color: "white", fontSize: 24, cursor: "pointer" }}>›</button>
            <div style={{ position: "absolute", left: "50%", bottom: 14, transform: "translateX(-50%)", display: "flex", gap: 7, padding: "7px 10px", borderRadius: 99, background: "rgba(15,23,42,.68)" }}>
              {publicPage.gallery_urls.map((_, index) => <button key={index} type="button" aria-label={tr("Mostrar fotografia ") + (index + 1)} onClick={() => setActivePhotoIndex(index)} style={{ width: index === activePhotoIndex ? 20 : 7, height: 7, border: 0, borderRadius: 99, padding: 0, background: index === activePhotoIndex ? "#FFFFFF" : "rgba(255,255,255,.55)", cursor: "pointer", transition: "all .2s ease" }} />)}
            </div>
          </>}
          <span style={{ position: "absolute", right: 14, top: 14, padding: "6px 10px", borderRadius: 99, background: "rgba(15,23,42,.72)", color: "white", fontSize: ".78rem", fontWeight: 700 }}>{activePhotoIndex + 1} / {publicPage.gallery_urls.length}</span>
        </div>}
        {lightboxOpen && publicPage.gallery_urls.length > 0 && <div role="dialog" aria-modal="true" aria-label={tr("Galeria de fotografias")} onClick={() => setLightboxOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "rgba(2,6,23,.94)" }}>
          <button type="button" aria-label={tr("Fechar galeria")} onClick={() => setLightboxOpen(false)} style={{ position: "absolute", top: 18, right: 20, border: 0, background: "transparent", color: "white", fontSize: 34, cursor: "pointer" }}>×</button>
          {publicPage.gallery_urls.length > 1 && <button type="button" aria-label={tr("Fotografia anterior")} onClick={(event) => { event.stopPropagation(); setActivePhotoIndex((activePhotoIndex - 1 + publicPage.gallery_urls.length) % publicPage.gallery_urls.length); }} style={{ position: "absolute", left: 14, border: 0, borderRadius: 999, width: 46, height: 46, background: "rgba(255,255,255,.14)", color: "white", fontSize: 26, cursor: "pointer" }}>‹</button>}
          <img src={publicPage.gallery_urls[activePhotoIndex]} alt={"Fotografia " + (activePhotoIndex + 1) + " de " + publicPage.business_name} onClick={(event) => event.stopPropagation()} style={{ maxWidth: "min(1100px, 90vw)", maxHeight: "86vh", objectFit: "contain", borderRadius: 12 }} />
          {publicPage.gallery_urls.length > 1 && <button type="button" aria-label={tr("Fotografia seguinte")} onClick={(event) => { event.stopPropagation(); setActivePhotoIndex((activePhotoIndex + 1) % publicPage.gallery_urls.length); }} style={{ position: "absolute", right: 14, border: 0, borderRadius: 999, width: 46, height: 46, background: "rgba(255,255,255,.14)", color: "white", fontSize: 26, cursor: "pointer" }}>›</button>}
        </div>}
        <div style={{ padding: "clamp(1rem,3vw,2rem)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 12 }}>
            {publicPage.logo_url && <img src={publicPage.logo_url} alt={"Logótipo " + publicPage.business_name} style={{ width: 76, height: 76, objectFit: "contain", borderRadius: 14, background: "#fff", padding: 7 }} />}
            <div><span style={{ color: "#38D6A0", fontWeight: 800, fontSize: ".74rem", letterSpacing: ".12em" }}>{tr("PERFIL PROFISSIONAL")}</span>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.55rem)", lineHeight: 1.12, letterSpacing: "-.035em", margin: ".35rem 0" }}>{publicPage.business_name}</h1>
            {publicPage.tagline && <p style={{ color: "#D6A64F", margin: 0, fontWeight: 750 }}>{publicPage.tagline}</p>}</div>
          </div>
          {publicPage.sector && <span style={{ display: "inline-block", color: "#315D86", background: "#EAF1F7", border: "1px solid #D6E1EA", borderRadius: 99, padding: ".35rem .7rem", fontSize: ".82rem", fontWeight: 750 }}>{publicPage.sector}</span>}
          <p style={{ color: "#1E293B", fontSize: "1rem", fontWeight: 500, lineHeight: 1.8, whiteSpace: "pre-wrap", margin: ".9rem 0 1rem" }}>{publicPage.description || tr("Apresentação profissional.")}</p>
          <p style={{ color: "#315D86", marginBottom: 14, fontWeight: 650 }}>📍 {publicPage.municipality}{publicPage.island ? ", " + publicPage.island : ""}</p>
          {(publicPage.phone || publicPage.business_email || publicPage.website_url || Object.values(publicPage.social_links || {}).some(Boolean)) && <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "1rem 0" }}>
            {publicPage.phone && <a href={"tel:" + publicPage.phone} style={{ color: "#DCE6EF", border: "1px solid #CBD5E1", borderRadius: 9, padding: ".55rem .75rem", textDecoration: "none" }}>Telefone: {publicPage.phone}</a>}
            {publicPage.business_email && <a href={"mailto:" + publicPage.business_email} style={{ color: "#DCE6EF", border: "1px solid #CBD5E1", borderRadius: 9, padding: ".55rem .75rem", textDecoration: "none" }}>Email: {publicPage.business_email}</a>}
            {publicPage.website_url && <a href={/^https?:\/\//i.test(publicPage.website_url) ? publicPage.website_url : "https://" + publicPage.website_url} target="_blank" rel="noreferrer" style={{ color: "#DCE6EF", border: "1px solid #CBD5E1", borderRadius: 9, padding: ".55rem .75rem", textDecoration: "none" }}>Website ↗</a>}
            {Object.entries(publicPage.social_links || {}).filter(([,url]) => Boolean(url)).map(([network,url]) => <a key={network} href={/^https?:\/\//i.test(url) ? url : "https://" + url} target="_blank" rel="noreferrer" style={{ color: "#DCE6EF", border: "1px solid #CBD5E1", borderRadius: 9, padding: ".55rem .75rem", textDecoration: "none" }}>{network[0].toUpperCase()+network.slice(1)} ↗</a>)}
          </div>}
          {publicPage.whatsapp && <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap", padding: 14, margin: "1rem 0", border: "1px solid rgba(74,222,128,.48)", borderRadius: 14, background: "rgba(21,128,61,.16)" }}><div><strong style={{ display: "block" }}>{tr("Fale diretamente com a empresa")}</strong><span style={{ color: "#E2E8F0", fontSize: ".9rem", fontWeight: 550 }}>{tr("Peça informações sobre serviços e disponibilidade.")}</span></div><a href={"https://wa.me/" + publicPage.whatsapp + "?text=" + encodeURIComponent("Olá! Encontrei a sua página profissional no CaboVerde Conecta.")} target="_blank" rel="noreferrer" style={{ display: "inline-flex", background: "#15803D", color: "#FFFFFF", border: "1px solid #22C55E", borderRadius: 10, padding: ".8rem 1rem", textDecoration: "none", fontWeight: 850, boxShadow: "0 2px 8px rgba(0,0,0,.22)", whiteSpace: "nowrap" }}>{tr("Contactar pelo WhatsApp ↗")}</a></div>}
          {(publicPage.services.length > 0 || accommodationAds.length > 0) && <div style={{ margin: "1.25rem 0 .25rem" }}>
            <h2 style={{ fontSize: "1.2rem", margin: "0 0 .75rem" }}>{tr("Serviços oferecidos")}</h2>
            {publicPage.services.flatMap((entry) => entry.split(/[;,]/).map((service) => service.trim()).filter(Boolean)).length > 0 && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: accommodationAds.length ? 16 : 0 }}>{publicPage.services.flatMap((entry) => entry.split(/[;,]/).map((service) => service.trim()).filter(Boolean)).map((service, index) => <span key={service + "-" + index} style={{ border: "1px solid #3B82F6", borderRadius: 10, padding: ".58rem .9rem", color: "#FFFFFF", fontSize: ".95rem", fontWeight: 850, background: "#16365C", boxShadow: "0 2px 8px rgba(15,23,42,.18)" }}>{service}</span>)}</div>}
            {accommodationAds.length > 0 && <div>
              <h3 style={{ color: "#F8FAFC", fontSize: "1.05rem", margin: "0 0 12px" }}>{tr("Alojamentos disponíveis")}</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,250px),1fr))", gap: 14 }}>
                {accommodationAds.map(ad => <article key={ad.id} style={{ ...panelStyle, padding: 0, overflow: "hidden", borderColor: "#CBD5E1" }}>
                  {ad.image_url && <img src={ad.image_url} alt={ad.title} loading="lazy" style={{ width: "100%", height: 185, objectFit: "cover", display: "block" }} />}
                  <div style={{ padding: 15 }}>
                    <span style={{ color: "#315D86", fontSize: ".76rem", fontWeight: 800 }}>{ad.category}{ad.subcategory ? " · " + ad.subcategory : ""}</span>
                    <h3 style={{ color: "#10243B", margin: ".4rem 0", fontSize: "1.08rem" }}>{ad.title}</h3>
                    <p style={{ color: "#526174", fontSize: ".86rem", margin: "0 0 .55rem" }}>{ad.municipality}{ad.island ? ", " + ad.island : ""}</p>
                    <strong style={{ color: "#0F766E", fontSize: "1rem" }}>{ad.price}</strong>
                    <p style={{ margin: ".8rem 0 0" }}><a href={"/anuncio/" + encodeURIComponent(ad.id)} style={{ display: "inline-flex", background: "#173B63", color: "#FFFFFF", borderRadius: 9, padding: ".65rem .9rem", textDecoration: "none", fontWeight: 800 }}>{tr("Ver anúncio →")}</a></p>
                  </div>
                </article>)}
              </div>
            </div>}
          </div>}
          <ProfessionalServicesManager page={publicPage} user={null} />
        </div>
      </section>
      
      <section style={{ marginTop: "1.75rem" }}>
        <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
          <div><span style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>{tr("MONTRA DA EMPRESA")}</span><h2 style={{ margin: ".25rem 0 0", fontSize: "clamp(1.35rem,3vw,1.8rem)" }}>{tr("Anúncios e oportunidades")}</h2></div>
          <span style={{ color: "#94A3B8", fontSize: ".86rem" }}>{ads.length} {tr("anúncio(s) publicado(s)")}</span>
        </div>
        {ads.length === 0 ? <div style={{ ...panelStyle, textAlign: "center", padding: 24 }}><p style={{ color: "#B5C3D8", margin: 0 }}>{tr("Esta empresa ainda não tem anúncios publicados.")}</p></div> : (() => {
          const mainAd = ads.find(ad => ad.id === publicPage.featured_listing_id) || ads[0];
          const otherAds = ads.filter(ad => ad.id !== mainAd.id);
          return <>
            <article style={{ ...panelStyle, padding: 0, overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", borderColor: "rgba(56,214,160,.38)" }}>
              {mainAd.image_url ? <img src={mainAd.image_url} alt={mainAd.title} loading="lazy" style={{ width: "100%", height: "100%", minHeight: 230, maxHeight: 360, objectFit: "cover" }} /> : <div style={{ minHeight: 230, background: "linear-gradient(135deg,#172554,#0F766E)", display: "grid", placeItems: "center", color: "#D1FAE5", fontSize: "3rem" }}>✦</div>}
              <div style={{ padding: "clamp(1rem,3vw,1.6rem)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 8 }}>
                <span style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".1em" }}>{tr("ANÚNCIO PRINCIPAL")}</span>
                <span style={{ color: "#93C5FD", fontSize: ".82rem" }}>{mainAd.category}{mainAd.subcategory ? " · " + mainAd.subcategory : ""}</span>
                <h3 style={{ margin: 0, fontSize: "clamp(1.25rem,3vw,1.7rem)" }}>{mainAd.title}</h3>
                <p style={{ color: "#B5C3D8", margin: 0 }}>{mainAd.municipality}{mainAd.island ? ", " + mainAd.island : ""}</p>
                <strong style={{ color: "#5EEAD4", fontSize: "1.1rem" }}>{mainAd.price}</strong>
                <a href={"/anuncio/" + encodeURIComponent(mainAd.id)} style={{ display: "inline-flex", marginTop: 8, background: "#2563EB", color: "white", borderRadius: 9, padding: ".75rem 1rem", textDecoration: "none", fontWeight: 800 }}>{tr("Ver anúncio →")}</a>
              </div>
            </article>
            {otherAds.length > 0 && <div style={{ marginTop: 22 }}><h3 style={{ margin: "0 0 12px", fontSize: "1.15rem" }}>{tr("Mais anúncios desta empresa")}</h3><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 12 }}>{otherAds.map(ad => <article key={ad.id} style={{ ...panelStyle, padding: 0, overflow: "hidden" }}>{ad.image_url && <img src={ad.image_url} alt={ad.title} loading="lazy" style={{ width: "100%", height: 155, objectFit: "cover" }} />}<div style={{ padding: 14 }}><span style={{ color: "#93C5FD", fontSize: ".78rem" }}>{ad.category}{ad.subcategory ? " · " + ad.subcategory : ""}</span><h3 style={{ margin: ".4rem 0" }}>{ad.title}</h3><p style={{ color: "#B5C3D8", fontSize: ".84rem" }}>{ad.municipality}{ad.island ? ", " + ad.island : ""}</p><strong style={{ color: "#5EEAD4" }}>{ad.price}</strong><p style={{ marginBottom: 0 }}><a href={"/anuncio/" + encodeURIComponent(ad.id)} style={{ color: "#93C5FD", fontWeight: 700 }}>{tr("Ver anúncio →")}</a></p></div></article>)}</div></div>}
          </>;
        })()}
      </section>
    </main>;
  }

  if (!user) return <section style={{ ...panelStyle, textAlign: "center" }}><h2>{tr("Entre na sua conta")}</h2><p style={{ color: "#526174" }}>{tr("Crie uma conta ou entre para construir a sua página profissional.")}</p><button type="button" onClick={onAuthClick} style={{ fontFamily: "inherit", background: "#173B63", color: "white", border: 0, borderRadius: 9, padding: ".75rem 1rem", fontWeight: 800 }}>{tr("Minha Conta")}</button></section>;
  if (loading) return <section style={panelStyle}>{tr("A carregar a sua página profissional…")}</section>;

  return <div style={{ display: "grid", gap: "1.2rem", fontFamily: "inherit" }}>
    <section style={panelStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap", marginBottom: 18 }}>
        <div style={{ minWidth: 0, flex: "1 1 360px" }}>
          <span style={{ color: "#A97925", fontSize: ".75rem", fontWeight: 900, letterSpacing: ".14em" }}>{tr("CABO VERDE BUSINESS · ÁREA EMPRESARIAL")}</span>
          <h1 style={{ margin: ".45rem 0 .55rem", fontSize: "clamp(1.65rem,3.4vw,2.35rem)", letterSpacing: "-.035em" }}>{tr("Construa a presença digital da sua empresa")}</h1>
          <p style={{ color: "#526174", lineHeight: 1.65, margin: 0 }}>{tr("Crie uma apresentação profissional, reúna os seus serviços e publicações e facilite o contacto com clientes e parceiros em qualquer mercado.")}</p>
        </div>
        <a href="/" style={{ color: "#315D86", fontWeight: 800, textDecoration: "none", border: "1px solid rgba(231,189,105,.38)", borderRadius: 10, padding: ".7rem .9rem", whiteSpace: "nowrap" }}>{tr("Voltar à montra empresarial")} ↗</a>
      </div>
      <div style={{ border: "1px solid rgba(231,189,105,.28)", borderRadius: 13, padding: 14, background: "linear-gradient(115deg,#F7F9FB,#EDF3F8)", marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", flexWrap: "wrap", marginBottom: 9 }}>
          <span style={{ color: "#A97925", fontSize: ".72rem", fontWeight: 900, letterSpacing: ".12em" }}>{tr("COMPLETUDE DA PÁGINA")}</span>
          <strong style={{ color: "#10243B", fontSize: "1.05rem", fontVariantNumeric: "tabular-nums" }}>{completionPercent}%</strong>
        </div>
        <div role="progressbar" aria-label={tr("COMPLETUDE DA PÁGINA")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={completionPercent} style={{ height: 8, borderRadius: 99, overflow: "hidden", background: "#DCE4EC" }}>
          <div style={{ height: "100%", width: completionPercent + "%", borderRadius: 99, background: "linear-gradient(90deg,#D6A64F,#F6D58E)", transition: "width .2s ease" }} />
        </div>
        <p style={{ color: "#64748B", fontSize: ".82rem", margin: "9px 0 0", lineHeight: 1.5 }}>{tr("A sua página está mais forte quando apresenta informação clara, contactos e boas fotografias.")}</p>
      </div>
      <div aria-label="Resumo da área profissional" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, margin: "0 0 16px" }}>
        <div style={{ border: "1px solid #D7E1EB", borderRadius: 12, padding: "13px 14px", background: "#FFFFFF" }}><span style={{ color: "#64748B", fontSize: ".72rem", fontWeight: 800, letterSpacing: ".07em" }}>ESTADO DA PÁGINA</span><strong style={{ display: "block", color: ownPage?.status === "active" ? "#166534" : ownPage?.status === "suspended" ? "#92400E" : "#334155", fontSize: "1rem", marginTop: 5 }}>{ownPage?.status === "active" ? "Publicada" : ownPage?.status === "suspended" ? "Suspensa" : "Por criar"}</strong></div>
        <div style={{ border: "1px solid #D7E1EB", borderRadius: 12, padding: "13px 14px", background: "#FFFFFF" }}><span style={{ color: "#64748B", fontSize: ".72rem", fontWeight: 800, letterSpacing: ".07em" }}>SERVIÇOS NO PERFIL</span><strong style={{ display: "block", color: "#10243B", fontSize: "1.35rem", marginTop: 3 }}>{servicesText.split(",").filter(item => item.trim()).length}</strong></div>
        <div style={{ border: "1px solid #D7E1EB", borderRadius: 12, padding: "13px 14px", background: "#FFFFFF" }}><span style={{ color: "#64748B", fontSize: ".72rem", fontWeight: 800, letterSpacing: ".07em" }}>ANÚNCIOS PUBLICADOS</span><strong style={{ display: "block", color: "#10243B", fontSize: "1.35rem", marginTop: 3 }}>{ownListings.length}</strong></div>
        <div style={{ border: "1px solid #D7E1EB", borderRadius: 12, padding: "13px 14px", background: "#FFFFFF" }}><span style={{ color: "#64748B", fontSize: ".72rem", fontWeight: 800, letterSpacing: ".07em" }}>FOTOGRAFIAS</span><strong style={{ display: "block", color: "#10243B", fontSize: "1.35rem", marginTop: 3 }}>{ownPage?.gallery_urls.length || 0}/12</strong></div>
      </div>
      <style>{`
        .professional-workspace-layout { display: grid; grid-template-columns: 238px minmax(0,1fr); gap: 20px; align-items: start; }
        .professional-section-nav { display: grid; grid-template-columns: minmax(0,1fr); gap: 8px; align-content: start; padding: 12px; border: 1px solid #D7E1EB; border-radius: 15px; background: #F8FAFC; }
        .professional-section-nav button { box-sizing: border-box; min-width: 0; width: 100%; overflow-wrap: anywhere; }
        .professional-editor-main { min-width: 0; }
        .professional-section-tab[aria-pressed="true"] { background: #EAF1F7; }
        @media (max-width: 820px) {
          .professional-workspace-layout { grid-template-columns: minmax(0,1fr); gap: 14px; }
          .professional-section-nav { grid-template-columns: repeat(2,minmax(0,1fr)); }
        }
        @media (max-width: 560px) {
          .professional-section-nav { gap: 7px; padding: 9px; }
          .professional-section-nav button { grid-template-columns: 26px minmax(0,1fr) !important; column-gap: 7px !important; padding: 10px 8px !important; min-height: 62px; }
          .professional-section-nav button strong { font-size: .76rem !important; line-height: 1.2 !important; }
          .professional-section-nav button span:last-child { display: none; }
        }
        @media (max-width: 359px) {
          .professional-section-nav { grid-template-columns: minmax(0,1fr); }
          .professional-section-nav button span:last-child { display: block; }
        }
      `}</style>
      <div className="professional-workspace-layout">
      <aside aria-label="Navegação da gestão profissional">
        <div style={{ padding: "0 5px 10px" }}>
          <span style={{ color: "#64748B", fontSize: ".68rem", fontWeight: 900, letterSpacing: ".12em" }}>GESTÃO DA EMPRESA</span>
          <p style={{ color: "#475569", fontSize: ".78rem", lineHeight: 1.45, margin: "5px 0 0" }}>Organize a informação da sua página por áreas.</p>
        </div>
      <nav className="professional-section-nav" aria-label="Secções de gestão profissional">
        {([
          ["identity","01","Identidade","Nome, logótipo e endereço"],
          ["presentation","02","Apresentação","Descrição e localização"],
          ["contacts","03","Contactos","Telefone, WhatsApp e redes"],
          ["services","04","Serviços e anúncios","Catálogo e destaque"],
          ["gallery","05","Galeria","Fotografias da empresa"],
        ] as const).map(([key,number,label,description]) => {
          const selected = activeSection === key;
          return <button className="professional-section-tab" key={key} type="button" onClick={() => setActiveSection(key)} aria-pressed={selected} style={{ display: "grid", gridTemplateColumns: "30px 1fr", alignItems: "center", columnGap: 9, rowGap: 3, textAlign: "left", padding: "12px", border: selected ? "2px solid #173B63" : "1px solid #CBD5E1", borderRadius: 12, background: selected ? "#EAF1F7" : "#FFFFFF", color: "#173B63", cursor: "pointer", fontFamily: "inherit", boxShadow: selected ? "0 3px 10px rgba(23,59,99,.10)" : "none" }}>
            <span style={{ gridRow: "span 2", display: "grid", placeItems: "center", width: 29, height: 29, borderRadius: 8, background: selected ? "#173B63" : "#E7EEF5", color: selected ? "#FFFFFF" : "#173B63", fontSize: ".72rem", fontWeight: 900 }}>{number}</span>
            <strong style={{ fontSize: ".86rem", lineHeight: 1.2 }}>{label}</strong>
            <span style={{ color: "#64748B", fontSize: ".7rem", lineHeight: 1.25 }}>{description}</span>
          </button>;
        })}
      </nav>
      </aside>
      <div className="professional-editor-main">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", margin: "0 0 10px" }}>
        <div><span style={{ color: "#64748B", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".1em" }}>ÁREA DE TRABALHO</span><h2 style={{ margin: ".2rem 0 0", color: "#0F172A", fontSize: "1.2rem" }}>{({identity:"Identidade da empresa",presentation:"Apresentação e localização",contacts:"Contactos e redes sociais",services:"Serviços e anúncios",gallery:"Galeria de fotografias"})[activeSection]}</h2></div>
        <span style={{ color: "#475569", background: "#F1F5F9", border: "1px solid #CBD5E1", borderRadius: 99, padding: ".4rem .7rem", fontSize: ".76rem", fontWeight: 800 }}>Secção {(["identity","presentation","contacts","services","gallery"] as const).indexOf(activeSection)+1} de 5</span>
      </div>
      {ownPage?.status === "suspended" && <div role="alert" style={{ padding: 12, border: "1px solid #F59E0B", borderRadius: 10, color: "#946516" }}>{tr("Esta página foi suspensa pela administração. Pode consultar os dados, mas não pode alterá-los enquanto estiver suspensa.")}</div>}
      {message && <p role="status" style={{ color: message.includes("sucesso") || message.includes("guardada") ? "#166534" : "#1E293B", background: message.includes("sucesso") || message.includes("guardada") ? "#ECFDF3" : "#FFF7ED", border: "1px solid " + (message.includes("sucesso") || message.includes("guardada") ? "#BBF7D0" : "#FED7AA"), borderRadius: 10, padding: ".75rem .9rem", fontWeight: 650, lineHeight: 1.55, margin: "12px 0" }}>{message}</p>}
      <form onSubmit={saveProfile} style={{ display: "grid", gap: 16, marginTop: 18 }}>
        {activeSection === "identity" && (<section id="professional-identity" style={{ border: "1px solid #CBD5E1", borderRadius: 14, padding: "16px 18px", background: "#FFFFFF", boxShadow: "0 3px 12px rgba(16,36,59,.045)" }}>
          <h3 style={{ margin: 0, color: "#0F172A", fontWeight: 850, fontSize: "1.02rem", letterSpacing: "-.01em" }}>1. Identidade da empresa</h3>
          <p style={{ color: "#64748B", fontSize: ".84rem", margin: "8px 0 14px", lineHeight: 1.5 }}>Comece pelo nome, endereço público e imagem que identifica a sua atividade.</p>
          <div style={{ display: "grid", gap: 12 }}>
            <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>{tr("Nome da empresa ou profissional")}<input required maxLength={120} value={businessName} onChange={e => updateBusinessName(e.target.value)} style={fieldStyle} placeholder={tr("Ex.: Oficina Santiago Auto")} /></label>
            <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>{tr("Endereço da página")}<input required maxLength={70} value={slug} onChange={e => { setSlugTouched(true); setSlug(makeSlug(e.target.value)); }} style={fieldStyle} placeholder={tr("oficina-santiago-auto")} /><small style={{ color: "#64748B" }}>www.caboverdeconecta.com/profissional/{makeSlug(slug) || "nome-da-empresa"}</small></label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10 }}>
              <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>Setor de atividade<input maxLength={100} value={sector} onChange={e => setSector(e.target.value)} style={fieldStyle} placeholder="Ex.: Turismo, comércio, tecnologia" /></label>
              <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>Frase de apresentação<input maxLength={160} value={tagline} onChange={e => setTagline(e.target.value)} style={fieldStyle} placeholder="Uma frase curta sobre a empresa" /></label>
            </div>
            <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>Logótipo da empresa · PNG, JPG ou WEBP até 5 MB<input type="file" accept="image/png,image/jpeg,image/webp,image/avif" disabled={busy || ownPage?.status === "suspended"} onChange={e => { const file=e.target.files?.[0] || null; e.target.value=""; if (file && (!["image/png","image/jpeg","image/webp","image/avif"].includes(file.type) || file.size>5*1024*1024)) { setMessage("Use uma imagem PNG, JPG, WEBP ou AVIF até 5 MB."); return; } setLogoFile(file); }} style={{ color: "#34465A" }} /></label>
            {logoFile && <span style={{ color: "#315D86", fontSize: ".82rem" }}>Novo logótipo selecionado: {logoFile.name}</span>}
          </div>
        </section>)}
        {activeSection === "presentation" && (<section id="professional-presentation" style={{ border: "1px solid #CBD5E1", borderRadius: 14, padding: 14, background: "#FFFFFF" }}>
          <h3 style={{ margin: 0, color: "#0F172A", fontWeight: 850, fontSize: "1.02rem", letterSpacing: "-.01em" }}>2. Apresentação e localização</h3>
          <p style={{ color: "#64748B", fontSize: ".84rem", margin: "8px 0 14px", lineHeight: 1.5 }}>Explique o que faz e indique onde os clientes podem encontrar a sua empresa.</p>
          <div style={{ display: "grid", gap: 12 }}>
            <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>{tr("Apresentação")}<textarea maxLength={1800} rows={5} value={description} onChange={e => setDescription(e.target.value)} style={fieldStyle} placeholder={tr("Conte aos visitantes o que faz, a sua experiência e o que distingue o seu trabalho.")} /></label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10 }}>
              <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>{tr("Ilha")}<select value={island} onChange={e => { setIsland(e.target.value); setMunicipality(islands[e.target.value]?.[0] || ""); }} style={fieldStyle}>{Object.keys(islands).map(name => <option key={name}>{name}</option>)}</select></label>
              <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>{tr("Concelho")}<select value={municipality} onChange={e => setMunicipality(e.target.value)} style={fieldStyle}>{(islands[island] || []).map(name => <option key={name}>{name}</option>)}</select></label>
            </div>
          </div>
        </section>)}
        {activeSection === "contacts" && (<section id="professional-contacts" style={{ border: "1px solid #CBD5E1", borderRadius: 14, padding: 14, background: "#FFFFFF" }}>
          <h3 style={{ margin: 0, color: "#0F172A", fontWeight: 850, fontSize: "1.02rem", letterSpacing: "-.01em" }}>3. Contactos e redes sociais</h3>
          <p style={{ color: "#64748B", fontSize: ".84rem", margin: "8px 0 14px", lineHeight: 1.5 }}>Adicione os canais que pretende disponibilizar aos visitantes. Preencha apenas os que utiliza.</p>
          <div style={{ display: "grid", gap: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10 }}>
              <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>Telefone<input value={phone} onChange={e => setPhone(e.target.value)} style={fieldStyle} placeholder="+238 991 23 45" inputMode="tel" /></label>
              <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>Email comercial<input type="email" value={businessEmail} onChange={e => setBusinessEmail(e.target.value)} style={fieldStyle} placeholder="contacto@empresa.cv" /></label>
            </div>
            <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>Website<input value={websiteUrl} onChange={e => setWebsiteUrl(e.target.value)} style={fieldStyle} placeholder="https://www.empresa.cv" /></label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10 }}>
              <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>Instagram<input value={instagramUrl} onChange={e => setInstagramUrl(e.target.value)} style={fieldStyle} placeholder="https://instagram.com/empresa" /></label>
              <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>Facebook<input value={facebookUrl} onChange={e => setFacebookUrl(e.target.value)} style={fieldStyle} placeholder="https://facebook.com/empresa" /></label>
              <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>LinkedIn<input value={linkedinUrl} onChange={e => setLinkedinUrl(e.target.value)} style={fieldStyle} placeholder="https://linkedin.com/company/empresa" /></label>
            </div>
            <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>{tr("WhatsApp (com indicativo)")}<input value={whatsapp} onChange={e => setWhatsapp(e.target.value)} style={fieldStyle} placeholder="238 991 23 45" inputMode="tel" /></label>
          </div>
        </section>)}
        {activeSection === "services" && (<section id="professional-services" style={{ border: "1px solid #CBD5E1", borderRadius: 14, padding: 14, background: "#FFFFFF" }}>
          <h3 style={{ margin: 0, color: "#0F172A", fontWeight: 850, fontSize: "1.02rem", letterSpacing: "-.01em" }}>4. Serviços e anúncios</h3>
          <p style={{ color: "#64748B", fontSize: ".84rem", margin: "8px 0 14px", lineHeight: 1.5 }}>Mostre os serviços principais e escolha qual anúncio publicado merece maior destaque.</p>
          <div style={{ display: "grid", gap: 12 }}>
            <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>{tr("Resumo dos serviços (até 15, separados por vírgulas)")}<input value={servicesText} onChange={e => setServicesText(e.target.value)} style={fieldStyle} placeholder={tr("Eletricidade, manutenção, instalações")} /><small style={{ color: "#64748B" }}>{tr("Até 15 serviços.")}</small></label>
            {ownPage && <ProfessionalServicesManager page={ownPage} user={user} />}
            <label style={{ display: "grid", gap: 6, color: "#34465A", fontSize: ".86rem", fontWeight: 700 }}>{tr("Anúncio principal da página")}<select value={featuredListingId} onChange={e => setFeaturedListingId(e.target.value)} disabled={busy || ownPage?.status === "suspended"} style={fieldStyle}>
              <option value="">{tr("Escolher automaticamente o anúncio mais recente")}</option>
              {ownListings.map(ad => <option key={ad.id} value={ad.id}>{ad.title}</option>)}
            </select>
            <small style={{ color: "#64748B" }}>{tr("Só aparecem anúncios publicados na sua própria conta. Os restantes continuam visíveis na página.")}</small>
            </label>
          </div>
        </section>)}
        {activeSection === "gallery" && (<section id="professional-gallery" style={{ border: "1px solid #CBD5E1", borderRadius: 14, padding: 14, background: "#FFFFFF" }}>
          <h3 style={{ margin: 0, color: "#0F172A", fontWeight: 850, fontSize: "1.02rem", letterSpacing: "-.01em" }}>5. Fotografias da empresa</h3>
          <p style={{ color: "#64748B", fontSize: ".84rem", margin: "8px 0 14px", lineHeight: 1.5 }}>Escolha imagens reais e nítidas dos seus trabalhos, instalações ou serviços. Pode adicionar até 12 fotografias.</p>
          <div style={{ display: "grid", gap: 12 }}>
            <strong>{tr("Galeria profissional · ")}{ownPage?.gallery_urls.length || 0}/12{tr(" fotografias")}</strong>
            <p style={{ color: "#64748B", fontSize: ".82rem", margin: 0 }}>{tr("JPG, PNG, WEBP ou AVIF · até 5 MB por fotografia.")}</p>
            <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple disabled={busy || ownPage?.status === "suspended" || (ownPage?.gallery_urls.length || 0) >= 12} onChange={e => { const chosen = Array.from(e.target.files || []); e.target.value = ""; if (chosen.some(file => !["image/jpeg","image/png","image/webp","image/avif"].includes(file.type) || file.size > 5*1024*1024)) { setMessage(tr("Use apenas imagens JPG, PNG, WEBP ou AVIF até 5 MB cada.")); return; } if (chosen.length + (ownPage?.gallery_urls.length || 0) > 12) { setMessage(tr("A galeria permite no máximo 12 fotografias.")); return; } setFiles(chosen); }} style={{ color: "#34465A" }} />
            {files.length > 0 && <span style={{ color: "#315D86", fontSize: ".82rem" }}>{files.length}{tr(" fotografia(s) selecionada(s), aguardam gravação.")}</span>}
            {(ownPage?.gallery_urls || []).length > 0 && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(115px,1fr))", gap: 8 }}>{ownPage!.gallery_urls.map((url,index) => <div key={url} style={{ position: "relative" }}><img src={url} alt={"Fotografia profissional " + (index+1)} style={{ width: "100%", aspectRatio: "1", objectFit: "cover", borderRadius: 9 }} /><button type="button" disabled={busy || ownPage?.status === "suspended"} onClick={() => void removePhoto(url)} style={{ fontFamily: "inherit", width: "100%", marginTop: 4, background: "#7F1D1D", color: "white", border: 0, borderRadius: 7, padding: ".4rem", cursor: "pointer" }}>{tr("Remover")}</button></div>)}</div>}
          </div>
        </section>)}
        <button type="submit" disabled={busy || ownPage?.status === "suspended"} style={{ fontFamily: "inherit", background: busy ? "#64748B" : "#173B63", color: "white", border: 0, borderRadius: 10, padding: ".9rem 1rem", fontWeight: 850, cursor: busy ? "wait" : "pointer" }}>{busy ? tr("A guardar…") : ownPage ? tr("Guardar alterações") : tr("Criar página profissional")}</button>
      </form>

      <section aria-label={tr("Pré-visualização da página profissional")} style={{ marginTop: 22, border: "1px solid #DCE4EC", borderRadius: 16, overflow: "hidden", background: "#F8FAFC" }}>
        <div style={{ padding: "1rem 1.1rem", borderBottom: "1px solid #DCE4EC", background: "linear-gradient(110deg,#EAF1F7,#F8FAFC)" }}>
          <span style={{ color: "#315D86", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>{tr("VISTA DO VISITANTE")}</span>
          <h2 style={{ margin: ".25rem 0 0", fontSize: "1.2rem" }}>{tr("Assim será apresentada a sua empresa")}</h2>
          <p style={{ color: "#526174", margin: ".35rem 0 0", fontSize: ".86rem" }}>{tr("Esta área mostra a apresentação e os serviços que os visitantes verão na sua página pública.")}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 0 }}>
          <div style={{ minHeight: 190, background: "#EAF0F5", display: "grid", placeItems: "center", overflow: "hidden" }}>
            {ownPage?.gallery_urls?.[0] ? <img src={ownPage.gallery_urls[0]} alt={tr("A sua fotografia principal")} style={{ width: "100%", height: "100%", minHeight: 190, maxHeight: 300, objectFit: "cover" }} /> : <div style={{ padding: 24, textAlign: "center", color: "#64748B" }}><div style={{ fontSize: "2.2rem", marginBottom: 8 }}>▧</div><strong style={{ color: "#34465A", display: "block" }}>{tr("A sua fotografia principal")}</strong><span style={{ fontSize: ".82rem" }}>{tr("Adicione fotografias na galeria para valorizar o seu trabalho.")}</span></div>}
          </div>
          <div style={{ padding: "1.1rem", minWidth: 0 }}>
            <span style={{ color: "#315D86", fontSize: ".7rem", fontWeight: 850, letterSpacing: ".12em" }}>{tr("PERFIL PROFISSIONAL")}</span>
            <h3 style={{ margin: ".35rem 0", fontSize: "1.35rem", overflowWrap: "anywhere" }}>{businessName.trim() || tr("Nome da empresa ou profissional")}</h3>
            <p style={{ color: "#315D86", fontSize: ".82rem", margin: "0 0 .75rem" }}>📍 {municipality || tr("Concelho")}{island ? ", " + island : ""}</p>
            <p style={{ color: description.trim() ? "#1E293B" : "#64748B", fontWeight: description.trim() ? 500 : 400, lineHeight: 1.7, whiteSpace: "pre-wrap", overflowWrap: "anywhere", margin: 0 }}>{description.trim() || tr("A sua apresentação aparecerá aqui. Descreva a sua experiência, os serviços que presta e o que distingue o seu trabalho.")}</p>
            {servicesText.split(",").map(item => item.trim()).filter(Boolean).length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 14 }}>{servicesText.split(",").map(item => item.trim()).filter(Boolean).slice(0,15).map(service => <span key={service} style={{ border: "1px solid #D5E0EA", background: "#EEF4F9", color: "#315D86", padding: ".35rem .6rem", borderRadius: 99, fontSize: ".78rem" }}>{service}</span>)}</div>}
            {whatsapp.trim() && <div style={{ marginTop: 14, color: "#28704F", fontSize: ".82rem", fontWeight: 750 }}>{tr("WhatsApp de contacto configurado")}</div>}
          </div>
        </div>
        <div style={{ padding: ".75rem 1rem", borderTop: "1px solid #DCE4EC", color: "#64748B", fontSize: ".78rem" }}>
          {ownPage ? tr("Pré-visualização baseada nos dados atuais e na última galeria guardada. Guarde as alterações para atualizar a página pública.") : tr("Pré-visualização em tempo real. A página pública será criada quando selecionar «Criar página profissional».")}
        </div>
      </section>
      {ownPage && ownPage.status === "active" && <a href={pageUrl} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: 14, color: "#315D86", fontWeight: 750 }}>{tr("Abrir e partilhar a minha página ↗")}</a>}
      </div>
      </div>
    </section>

    {isAdmin && <section style={panelStyle}>
      <span style={{ color: "#946516", fontSize: ".74rem", fontWeight: 850, letterSpacing: ".12em" }}>CONTROLO ADMINISTRATIVO</span>
      <h2 style={{ margin: ".3rem 0" }}>Empresas e profissionais ({adminPages.length})</h2>
      <p style={{ color: "#526174", fontSize: ".86rem" }}>Pode suspender, reativar ou eliminar páginas profissionais. A eliminação remove também as fotografias da galeria, mas preserva os anúncios do utilizador.</p>
      {adminMessage && <p role="status" style={{ color: "#946516" }}>{adminMessage}</p>}
      {adminPages.length === 0 ? <p style={{ color: "#64748B" }}>Ainda não existem páginas profissionais registadas.</p> : <div style={{ display: "grid", gap: 10 }}>{adminPages.map(page => <article key={page.id} style={{ border: "1px solid rgba(148,163,184,.24)", borderRadius: 11, padding: 12, display: "grid", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}><strong>{page.business_name}</strong><span style={{ color: page.status === "active" ? "#86EFAC" : "#FDE68A", fontSize: ".82rem", fontWeight: 800 }}>{page.status === "active" ? "Ativa" : "Suspensa"}</span></div>
        <span style={{ color: "#64748B", fontSize: ".8rem" }}>/{page.slug} · {page.municipality}, {page.island} · {page.gallery_urls.length}/12 fotografias</span>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <a href={"/profissional/" + page.slug} target="_blank" rel="noreferrer" style={{ color: "#315D86", alignSelf: "center", fontSize: ".84rem" }}>Ver página ↗</a>
          <button type="button" disabled={busy} onClick={() => void adminSetStatus(page, page.status === "active" ? "suspended" : "active")} style={{ fontFamily: "inherit", background: "#92400E", color: "white", border: 0, borderRadius: 8, padding: ".55rem .75rem" }}>{page.status === "active" ? "Suspender" : "Reativar"}</button>
          <button type="button" disabled={busy} onClick={() => void adminDeletePage(page)} style={{ fontFamily: "inherit", background: "#991B1B", color: "white", border: 0, borderRadius: 8, padding: ".55rem .75rem" }}>Eliminar página e fotos</button>
        </div>
      </article>)}</div>}
    </section>}
  </div>;
}
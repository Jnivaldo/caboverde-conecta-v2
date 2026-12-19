import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type RequestRow = {
  id: string; requester_id?: string; title: string; category: string; island: string;
  municipality: string; description: string; budget: string | null; requester_whatsapp: string | null;
  show_whatsapp: boolean; status: "active" | "negotiating" | "completed";
  moderation_status?: "pending" | "approved" | "rejected"; expires_at: string; created_at: string;
};
type OfferRow = {
  id: string; request_id: string; supplier_id?: string; business_name: string; model: string;
  price_cve: number; condition: "new" | "used" | "refurbished"; description: string;
  photo_url: string | null; supplier_whatsapp: string; moderation_status?: "pending" | "approved" | "rejected";
  created_at: string;
};
type ProcurementLanguage = "pt" | "en" | "fr" | "es";
const translations: Record<string, Partial<Record<Exclude<ProcurementLanguage, "pt">, string>>> = {
  "Não foi possível carregar os pedidos do servidor: ": { en: "Could not load requests from the server: ", fr: "Impossible de charger les demandes depuis le serveur : ", es: "No se pudieron cargar las solicitudes del servidor: " },
  "Entre na sua conta para publicar um pedido. O pedido continua gratuito.": { en: "Sign in to publish a request. Requests remain free.", fr: "Connectez-vous pour publier une demande. Les demandes restent gratuites.", es: "Inicia sesión para publicar una solicitud. Las solicitudes siguen siendo gratuitas." },
  "O título deve ter pelo menos 5 caracteres e a descrição pelo menos 10.": { en: "The title must contain at least 5 characters and the description at least 10.", fr: "Le titre doit contenir au moins 5 caractères et la description au moins 10.", es: "El título debe tener al menos 5 caracteres y la descripción al menos 10." },
  "Indique um WhatsApp válido ou retire a autorização de divulgação.": { en: "Enter a valid WhatsApp number or withdraw permission to display it.", fr: "Indiquez un numéro WhatsApp valide ou retirez l’autorisation de l’afficher.", es: "Indica un WhatsApp válido o retira el permiso para mostrarlo." },
  "Pedido recebido no servidor. Está pendente de moderação e ficará visível aos fornecedores após aprovação.": { en: "Request received by the server. It is pending moderation and will be visible to suppliers after approval.", fr: "Demande reçue par le serveur. Elle est en attente de modération et sera visible par les fournisseurs après approbation.", es: "Solicitud recibida por el servidor. Está pendiente de moderación y será visible para los proveedores tras su aprobación." },
  "Não foi possível publicar o pedido: ": { en: "Could not publish the request: ", fr: "Impossible de publier la demande : ", es: "No se pudo publicar la solicitud: " },
  "Entre na sua conta para apresentar uma proposta.": { en: "Sign in to submit an offer.", fr: "Connectez-vous pour soumettre une offre.", es: "Inicia sesión para presentar una propuesta." },
  "Indique um preço válido em CVE.": { en: "Enter a valid price in CVE.", fr: "Indiquez un prix valide en CVE.", es: "Indica un precio válido en CVE." },
  "A fotografia deve utilizar um endereço HTTPS válido.": { en: "The photo must use a valid HTTPS address.", fr: "La photo doit utiliser une adresse HTTPS valide.", es: "La foto debe utilizar una dirección HTTPS válida." },
  "Proposta recebida no servidor. Será apresentada depois da moderação.": { en: "Offer received by the server. It will be displayed after moderation.", fr: "Offre reçue par le serveur. Elle sera affichée après modération.", es: "Oferta recibida por el servidor. Se mostrará después de la moderación." },
  "Não foi possível enviar a proposta: ": { en: "Could not submit the offer: ", fr: "Impossible d’envoyer l’offre : ", es: "No se pudo enviar la propuesta: " },
  "Não foi possível atualizar o pedido: ": { en: "Could not update the request: ", fr: "Impossible de mettre à jour la demande : ", es: "No se pudo actualizar la solicitud: " },
  "Pedido e respetivas propostas eliminados com sucesso.": { en: "Request and its offers deleted successfully.", fr: "Demande et offres associées supprimées avec succès.", es: "Solicitud y sus propuestas eliminadas correctamente." },
  "Não foi possível eliminar o pedido: ": { en: "Could not delete the request: ", fr: "Impossible de supprimer la demande : ", es: "No se pudo eliminar la solicitud: " },
  "Proposta eliminada com sucesso.": { en: "Offer deleted successfully.", fr: "Offre supprimée avec succès.", es: "Propuesta eliminada correctamente." },
  "Não foi possível eliminar a proposta: ": { en: "Could not delete the offer: ", fr: "Impossible de supprimer l’offre : ", es: "No se pudo eliminar la propuesta: " },
  "LIGAÇÃO DIRETA ENTRE NECESSIDADES E OPORTUNIDADES": { en: "DIRECT LINK BETWEEN NEEDS AND OPPORTUNITIES", fr: "LIEN DIRECT ENTRE BESOINS ET OPPORTUNITÉS", es: "CONEXIÓN DIRECTA ENTRE NECESIDADES Y OPORTUNIDADES" },
  "Procuro & Ofereço": { en: "Requests & Offers", fr: "Demandes & Offres", es: "Busco y Ofrezco" },
  "Não encontrou o que procura? Publique um pedido gratuito. Tem o produto ou presta o serviço? Envie uma proposta e fale diretamente com quem procura.": { en: "Can't find what you're looking for? Post a free request. Have the product or provide the service? Send an offer and speak directly with the person looking for it.", fr: "Vous ne trouvez pas ce que vous cherchez ? Publiez une demande gratuite. Vous avez le produit ou proposez le service ? Envoyez une offre et contactez directement la personne intéressée.", es: "¿No encuentras lo que buscas? Publica una solicitud gratuita. ¿Tienes el producto o prestas el servicio? Envía una oferta y habla directamente con quien lo busca." },
  "Publicar o que procuro": { en: "Post what I'm looking for", fr: "Publier ce que je recherche", es: "Publicar lo que busco" },
  "Pedidos gratuitos · validade de 30 dias": { en: "Free requests · valid for 30 days", fr: "Demandes gratuites · validité de 30 jours", es: "Solicitudes gratuitas · validez de 30 días" },
  "Procuro — gratuito": { en: "Looking for — free", fr: "Je recherche — gratuit", es: "Busco — gratis" },
  "Qualquer pessoa pode publicar gratuitamente o que precisa e indicar onde está.": { en: "Anyone can post what they need for free and indicate their location.", fr: "Tout le monde peut publier gratuitement ce dont il a besoin et indiquer où il se trouve.", es: "Cualquier persona puede publicar gratis lo que necesita e indicar dónde está." },
  "Ofereço — propostas gratuitas": { en: "Offering — free proposals", fr: "Je propose — offres gratuites", es: "Ofrezco — propuestas gratuitas" },
  "Responder a um pedido não é um anúncio pago. A publicação de propostas depende de moderação.": { en: "Replying to a request is not a paid listing. Offers are published after moderation.", fr: "Répondre à une demande n’est pas une annonce payante. La publication des offres dépend de la modération.", es: "Responder a una solicitud no es un anuncio de pago. La publicación de propuestas depende de la moderación." },
  "PEDIDO GRATUITO": { en: "FREE REQUEST", fr: "DEMANDE GRATUITE", es: "SOLICITUD GRATUITA" },
  "O que está à procura?": { en: "What are you looking for?", fr: "Que recherchez-vous ?", es: "¿Qué estás buscando?" },
  "O pedido é guardado na sua conta e fica pendente de aprovação antes de aparecer publicamente.": { en: "The request is saved to your account and awaits approval before appearing publicly.", fr: "La demande est enregistrée dans votre compte et doit être approuvée avant d’être publiée.", es: "La solicitud se guarda en tu cuenta y queda pendiente de aprobación antes de mostrarse públicamente." },
  "Título do pedido": { en: "Request title", fr: "Titre de la demande", es: "Título de la solicitud" },
  "Ex.: Procuro televisor Vizio de 55 polegadas, novo": { en: "E.g. Looking for a new 55-inch Vizio TV", fr: "Ex. : Je recherche un téléviseur Vizio neuf de 55 pouces", es: "Ej.: Busco un televisor Vizio nuevo de 55 pulgadas" },
  "Categoria": { en: "Category", fr: "Catégorie", es: "Categoría" },
  "Escolher categoria": { en: "Choose a category", fr: "Choisir une catégorie", es: "Elegir categoría" },
  "Ilha": { en: "Island", fr: "Île", es: "Isla" },
  "Concelho": { en: "Municipality", fr: "Commune", es: "Municipio" },
  "Escolha o concelho": { en: "Choose municipality", fr: "Choisir la commune", es: "Elegir municipio" },
  "Escolha primeiro a ilha": { en: "Choose the island first", fr: "Choisissez d’abord l’île", es: "Elige primero la isla" },
  "Descrição": { en: "Description", fr: "Description", es: "Descripción" },
  "Marca, modelo, tamanho, estado, quantidade ou outras características...": { en: "Brand, model, size, condition, quantity or other details...", fr: "Marque, modèle, taille, état, quantité ou autres caractéristiques...", es: "Marca, modelo, tamaño, estado, cantidad u otras características..." },
  "Orçamento (opcional)": { en: "Budget (optional)", fr: "Budget (facultatif)", es: "Presupuesto (opcional)" },
  "Ex.: Até 50.000 CVE": { en: "E.g. Up to 50,000 CVE", fr: "Ex. : Jusqu’à 50 000 CVE", es: "Ej.: Hasta 50.000 CVE" },
  "WhatsApp para receber propostas (opcional)": { en: "WhatsApp to receive offers (optional)", fr: "WhatsApp pour recevoir des offres (facultatif)", es: "WhatsApp para recibir propuestas (opcional)" },
  "Ex.: +238 9XX XX XX": { en: "E.g. +238 9XX XX XX", fr: "Ex. : +238 9XX XX XX", es: "Ej.: +238 9XX XX XX" },
  "Autorizo mostrar o meu WhatsApp neste pedido para contacto direto dos interessados.": { en: "I authorise my WhatsApp number to be shown in this request so interested people can contact me directly.", fr: "J’autorise l’affichage de mon numéro WhatsApp dans cette demande afin que les personnes intéressées puissent me contacter directement.", es: "Autorizo que se muestre mi WhatsApp en esta solicitud para que las personas interesadas puedan contactarme directamente." },
  "A publicar...": { en: "Publishing...", fr: "Publication...", es: "Publicando..." },
  "Entre na sua conta para publicar": { en: "Sign in to publish", fr: "Connectez-vous pour publier", es: "Inicia sesión para publicar" },
  "Publicar pedido gratuito": { en: "Post free request", fr: "Publier une demande gratuite", es: "Publicar solicitud gratuita" },
  "Entrar / Criar conta": { en: "Sign in / Create account", fr: "Se connecter / Créer un compte", es: "Entrar / Crear cuenta" },
  "Os pedidos ficam associados à sua conta, são moderados e expiram automaticamente após 30 dias.": { en: "Requests are linked to your account, moderated and automatically expire after 30 days.", fr: "Les demandes sont associées à votre compte, modérées et expirent automatiquement après 30 jours.", es: "Las solicitudes están vinculadas a tu cuenta, se moderan y caducan automáticamente después de 30 días." },
  "MURAL DE PEDIDOS": { en: "REQUEST BOARD", fr: "TABLEAU DES DEMANDES", es: "TABLÓN DE SOLICITUDES" },
  "O que as pessoas procuram": { en: "What people are looking for", fr: "Ce que les gens recherchent", es: "Lo que buscan las personas" },
  "pedido(s)": { en: "request(s)", fr: "demande(s)", es: "solicitud(es)" },
  "Filtrar pedidos por categoria": { en: "Filter requests by category", fr: "Filtrer les demandes par catégorie", es: "Filtrar solicitudes por categoría" },
  "Filtrar pedidos por ilha": { en: "Filter requests by island", fr: "Filtrer les demandes par île", es: "Filtrar solicitudes por isla" },
  "Filtrar pedidos por concelho": { en: "Filter requests by municipality", fr: "Filtrer les demandes par commune", es: "Filtrar solicitudes por municipio" },
  "Incluir pedidos concluídos e expirados na gestão administrativa": { en: "Include completed and expired requests in administration", fr: "Inclure les demandes terminées et expirées dans la gestion administrative", es: "Incluir solicitudes completadas y caducadas en la gestión administrativa" },
  "A carregar pedidos publicados...": { en: "Loading published requests...", fr: "Chargement des demandes publiées...", es: "Cargando solicitudes publicadas..." },
  "Ainda não há pedidos publicados nesta categoria": { en: "No requests have been published in this category yet", fr: "Aucune demande n’a encore été publiée dans cette catégorie", es: "Todavía no hay solicitudes publicadas en esta categoría" },
  "Quando um pedido for aprovado, ficará disponível aqui para os fornecedores.": { en: "Once a request is approved, it will be available here for suppliers.", fr: "Une fois approuvée, la demande sera disponible ici pour les fournisseurs.", es: "Cuando se apruebe una solicitud, estará disponible aquí para los proveedores." },
  "válido até": { en: "valid until", fr: "valable jusqu’au", es: "válido hasta" },
  "PROCURO": { en: "LOOKING FOR", fr: "RECHERCHE", es: "BUSCO" },
  "Orçamento:": { en: "Budget:", fr: "Budget :", es: "Presupuesto:" },
  "Pedido recebido": { en: "Request received", fr: "Demande reçue", es: "Solicitud recibida" },
  "Pendente de aprovação": { en: "Pending approval", fr: "En attente d’approbation", es: "Pendiente de aprobación" },
  "Pedido recebido · Pendente de aprovação. Só o titular e a administração o podem ver nesta fase.": { en: "Request received · Pending approval. Only the owner and administrators can see it at this stage.", fr: "Demande reçue · En attente d’approbation. Seuls le titulaire et l’administration peuvent la voir à ce stade.", es: "Solicitud recibida · Pendiente de aprobación. Solo el titular y la administración pueden verla en esta fase." },
  "Este pedido foi rejeitado pela moderação.": { en: "This request was rejected by moderation.", fr: "Cette demande a été rejetée par la modération.", es: "Esta solicitud fue rechazada por moderación." },
  "Contactar quem procura pelo WhatsApp": { en: "Contact the requester on WhatsApp", fr: "Contacter le demandeur sur WhatsApp", es: "Contactar con quien busca por WhatsApp" },
  "Enviar uma proposta": { en: "Send an offer", fr: "Envoyer une offre", es: "Enviar una propuesta" },
  "Marcar como concluído": { en: "Mark as completed", fr: "Marquer comme terminée", es: "Marcar como completada" },
  "A eliminar...": { en: "Deleting...", fr: "Suppression...", es: "Eliminando..." },
  "Eliminar pedido": { en: "Delete request", fr: "Supprimer la demande", es: "Eliminar solicitud" },
  "Apresentar proposta para:": { en: "Submit an offer for:", fr: "Présenter une offre pour :", es: "Presentar propuesta para:" },
  "Nome da empresa / fornecedor": { en: "Business / supplier name", fr: "Nom de l’entreprise / fournisseur", es: "Nombre de la empresa / proveedor" },
  "Nome comercial": { en: "Business name", fr: "Nom commercial", es: "Nombre comercial" },
  "Marca e modelo / serviço": { en: "Brand and model / service", fr: "Marque et modèle / service", es: "Marca y modelo / servicio" },
  "Ex.: Vizio Smart TV 55”": { en: "E.g. Vizio Smart TV 55”", fr: "Ex. : Vizio Smart TV 55”", es: "Ej.: Vizio Smart TV 55”" },
  "Preço (CVE)": { en: "Price (CVE)", fr: "Prix (CVE)", es: "Precio (CVE)" },
  "Ex.: 48.000": { en: "E.g. 48,000", fr: "Ex. : 48 000", es: "Ej.: 48.000" },
  "Estado": { en: "Condition", fr: "État", es: "Estado" },
  "Novo": { en: "New", fr: "Neuf", es: "Nuevo" },
  "Usado": { en: "Used", fr: "Occasion", es: "Usado" },
  "Recondicionado": { en: "Refurbished", fr: "Reconditionné", es: "Reacondicionado" },
  "Descrição e condições": { en: "Description and terms", fr: "Description et conditions", es: "Descripción y condiciones" },
  "Detalhes, garantia, entrega, disponibilidade...": { en: "Details, warranty, delivery, availability...", fr: "Détails, garantie, livraison, disponibilité...", es: "Detalles, garantía, entrega, disponibilidad..." },
  "Fotografia do produto (URL HTTPS)": { en: "Product photo (HTTPS URL)", fr: "Photo du produit (URL HTTPS)", es: "Foto del producto (URL HTTPS)" },
  "Pré-visualização do produto": { en: "Product preview", fr: "Aperçu du produit", es: "Vista previa del producto" },
  "WhatsApp do fornecedor": { en: "Supplier WhatsApp", fr: "WhatsApp du fournisseur", es: "WhatsApp del proveedor" },
  "A enviar...": { en: "Sending...", fr: "Envoi...", es: "Enviando..." },
  "Enviar proposta": { en: "Submit offer", fr: "Envoyer l’offre", es: "Enviar propuesta" },
  "Cancelar": { en: "Cancel", fr: "Annuler", es: "Cancelar" },
  "A proposta fica guardada no servidor e aguarda moderação antes de ser mostrada publicamente.": { en: "The offer is saved on the server and awaits moderation before being shown publicly.", fr: "L’offre est enregistrée sur le serveur et attend la modération avant d’être publiée.", es: "La propuesta se guarda en el servidor y espera la moderación antes de mostrarse públicamente." },
  "proposta(s)": { en: "offer(s)", fr: "offre(s)", es: "propuesta(s)" },
  "Proposta pendente de aprovação.": { en: "Offer pending approval.", fr: "Offre en attente d’approbation.", es: "Propuesta pendiente de aprobación." },
  "Contactar fornecedor no WhatsApp": { en: "Contact supplier on WhatsApp", fr: "Contacter le fournisseur sur WhatsApp", es: "Contactar con el proveedor por WhatsApp" },
  "Eliminar proposta": { en: "Delete offer", fr: "Supprimer l’offre", es: "Eliminar propuesta" },
  "Pedidos da comunidade e os seus pedidos privados.": { en: "Community requests and your private requests.", fr: "Demandes de la communauté et vos demandes privées.", es: "Solicitudes de la comunidad y tus solicitudes privadas." },
  "A consultar pedidos aprovados e públicos.": { en: "Viewing approved public requests.", fr: "Consultation des demandes publiques approuvées.", es: "Consultando solicitudes públicas aprobadas." },
  "A atualizar...": { en: "Refreshing...", fr: "Actualisation...", es: "Actualizando..." },
  "Atualizar pedidos": { en: "Refresh requests", fr: "Actualiser les demandes", es: "Actualizar solicitudes" },
  "Concluído": { en: "Completed", fr: "Terminée", es: "Completado" },
  "Em negociação": { en: "In negotiation", fr: "En négociation", es: "En negociación" },
  "Ativo": { en: "Active", fr: "Active", es: "Activo" },
  "Rejeitado pela moderação": { en: "Rejected by moderation", fr: "Rejetée par la modération", es: "Rechazada por moderación" },
  "Rejeitado": { en: "Rejected", fr: "Rejetée", es: "Rechazada" },
  "Publicado": { en: "Published", fr: "Publiée", es: "Publicada" },
  "A aguardar aprovação": { en: "Awaiting approval", fr: "En attente d’approbation", es: "Esperando aprobación" },
  "Eliminar definitivamente o pedido": { en: "Permanently delete the request", fr: "Supprimer définitivement la demande", es: "Eliminar definitivamente la solicitud" },
  "e todas as propostas associadas? Esta ação não pode ser desfeita.": { en: "and all associated offers? This action cannot be undone.", fr: "et toutes les offres associées ? Cette action est irréversible.", es: "y todas las propuestas asociadas? Esta acción no se puede deshacer." },
  "O servidor recusou a eliminação.": { en: "The server refused the deletion.", fr: "Le serveur a refusé la suppression.", es: "El servidor rechazó la eliminación." },
  "O servidor não confirmou a eliminação. O pedido pode já não existir ou a sua conta pode não ter permissões administrativas.": { en: "The server did not confirm deletion. The request may no longer exist or your account may not have administrator permissions.", fr: "Le serveur n’a pas confirmé la suppression. La demande n’existe peut-être plus ou votre compte ne dispose pas des autorisations d’administration.", es: "El servidor no confirmó la eliminación. Es posible que la solicitud ya no exista o que tu cuenta no tenga permisos de administración." },
  "A eliminação demorou mais de 20 segundos e foi interrompida no navegador. Atualize a lista antes de tentar novamente, para confirmar se o pedido foi eliminado.": { en: "Deletion took more than 20 seconds and was interrupted by the browser. Refresh the list before trying again to confirm whether the request was deleted.", fr: "La suppression a pris plus de 20 secondes et a été interrompue par le navigateur. Actualisez la liste avant de réessayer afin de vérifier si la demande a été supprimée.", es: "La eliminación tardó más de 20 segundos y el navegador la interrumpió. Actualiza la lista antes de volver a intentarlo para confirmar si se eliminó la solicitud." },
  "Eliminar definitivamente a proposta": { en: "Permanently delete the offer", fr: "Supprimer définitivement l’offre", es: "Eliminar definitivamente la propuesta" },
  "de": { en: "from", fr: "de", es: "de" },
  "A proposta já não existe ou não foi possível eliminá-la.": { en: "The offer no longer exists or could not be deleted.", fr: "L’offre n’existe plus ou n’a pas pu être supprimée.", es: "La propuesta ya no existe o no se pudo eliminar." },
  "A eliminação da proposta demorou mais de 20 segundos e foi interrompida no navegador. Atualize a lista antes de tentar novamente.": { en: "Offer deletion took more than 20 seconds and was interrupted by the browser. Refresh the list before trying again.", fr: "La suppression de l’offre a pris plus de 20 secondes et a été interrompue par le navigateur. Actualisez la liste avant de réessayer.", es: "La eliminación de la propuesta tardó más de 20 segundos y el navegador la interrumpió. Actualiza la lista antes de volver a intentarlo." },
  "Imóveis": { en: "Real estate", fr: "Immobilier", es: "Inmuebles" },
  "Viaturas": { en: "Vehicles", fr: "Véhicules", es: "Vehículos" },
  "Produtos": { en: "Products", fr: "Produits", es: "Productos" },
  "Hospedagem": { en: "Accommodation", fr: "Hébergement", es: "Alojamiento" },
  "Profissionais": { en: "Professionals", fr: "Professionnels", es: "Profesionales" },
  "Empresas": { en: "Businesses", fr: "Entreprises", es: "Empresas" },
  "Serviços": { en: "Services", fr: "Services", es: "Servicios" },
  "Turismo e Experiências": { en: "Tourism & Experiences", fr: "Tourisme et expériences", es: "Turismo y experiencias" },
  "Agricultura e Pecuária": { en: "Agriculture & Livestock", fr: "Agriculture et élevage", es: "Agricultura y ganadería" },
  "Máquinas e Equipamentos": { en: "Machinery & Equipment", fr: "Machines et équipements", es: "Maquinaria y equipos" },
  "Desporto e Lazer": { en: "Sports & Leisure", fr: "Sport et loisirs", es: "Deporte y ocio" },
  "Oportunidades": { en: "Opportunities", fr: "Opportunités", es: "Oportunidades" },
  "Outro": { en: "Other", fr: "Autre", es: "Otro" },
  "Todos": { en: "All", fr: "Tous", es: "Todos" },
  "Todas": { en: "All", fr: "Toutes", es: "Todas" }
};
type Props = { user: User | null; canAdmin: boolean; onAuthClick: () => void; focusTarget?: { requestId: string; offerId?: string } | null; language?: ProcurementLanguage };

const islandNames = ["Santiago", "São Vicente", "Sal", "Boa Vista", "Santo Antão", "São Nicolau", "Fogo", "Maio", "Brava"];
const municipalitiesByIsland: Record<string, string[]> = {
  Santiago: ["Praia", "Ribeira Grande de Santiago", "São Domingos", "Santa Catarina", "São Salvador do Mundo", "São Lourenço dos Órgãos", "Santa Cruz", "São Miguel", "Tarrafal"],
  "São Vicente": ["São Vicente"],
  Sal: ["Sal"],
  "Boa Vista": ["Boa Vista"],
  "Santo Antão": ["Ribeira Grande", "Paúl", "Porto Novo"],
  "São Nicolau": ["Ribeira Brava", "Tarrafal de São Nicolau"],
  Fogo: ["São Filipe", "Santa Catarina do Fogo", "Mosteiros"],
  Maio: ["Maio"],
  Brava: ["Brava"],
};
const categories = ["Imóveis", "Viaturas", "Produtos", "Hospedagem", "Profissionais", "Empresas", "Serviços", "Turismo e Experiências", "Agricultura e Pecuária", "Máquinas e Equipamentos", "Desporto e Lazer", "Oportunidades", "Outro"];
const fieldStyle: React.CSSProperties = { width: "100%", boxSizing: "border-box", padding: ".78rem .85rem", borderRadius: 10, border: "1px solid rgba(181,195,216,.25)", background: "#0B1425", color: "#F8FAFC", fontSize: ".92rem", outlineColor: "#60A5FA" };
const labelStyle: React.CSSProperties = { display: "grid", gap: ".42rem", color: "#DCE7F5", fontSize: ".82rem", fontWeight: 700 };
const btnStyle: React.CSSProperties = { border: 0, borderRadius: 10, padding: ".72rem .95rem", background: "#16A879", color: "#041B16", fontWeight: 850, cursor: "pointer" };
const cleanPhone = (value: string) => value.replace(/[^0-9]/g, "");
const errorText = (error: unknown) => error instanceof Error ? error.message : "Ocorreu um erro inesperado.";
const dateText = (value: string, language: "pt" | "en" | "fr" | "es" = "pt") => new Date(value).toLocaleDateString(language === "en" ? "en-GB" : language === "fr" ? "fr-FR" : language === "es" ? "es-ES" : "pt-PT");
const statusLabel = (value: RequestRow["status"]) => value === "completed" ? "Concluído" : value === "negotiating" ? "Em negociação" : "Ativo";
const requestPalettes: Array<{ border: string; background: string; accent: string; glow: string }> = [
  { border: "#F87171", background: "linear-gradient(145deg,#321B2A,#171C30 72%)", accent: "#FCA5A5", glow: "rgba(248,113,113,.14)" },
  { border: "#38BDF8", background: "linear-gradient(145deg,#102D43,#171C30 72%)", accent: "#7DD3FC", glow: "rgba(56,189,248,.14)" },
  { border: "#4ADE80", background: "linear-gradient(145deg,#12372F,#171C30 72%)", accent: "#86EFAC", glow: "rgba(74,222,128,.14)" },
  { border: "#C084FC", background: "linear-gradient(145deg,#302044,#171C30 72%)", accent: "#D8B4FE", glow: "rgba(192,132,252,.14)" },
  { border: "#FBBF24", background: "linear-gradient(145deg,#3A2D16,#171C30 72%)", accent: "#FDE68A", glow: "rgba(251,191,36,.14)" },
  { border: "#F472B6", background: "linear-gradient(145deg,#3B1D35,#171C30 72%)", accent: "#F9A8D4", glow: "rgba(244,114,182,.14)" },
  { border: "#2DD4BF", background: "linear-gradient(145deg,#103A3A,#171C30 72%)", accent: "#99F6E4", glow: "rgba(45,212,191,.14)" },
];

export default function ProcuroOfereco({ user, canAdmin, onAuthClick, focusTarget, language = "pt" }: Props) {
  const t = (value: string) => language === "pt" ? value : translations[value]?.[language] ?? value;
  const requestStatusText = (item: RequestRow) => item.moderation_status === "rejected" ? t("Rejeitado pela moderação") : item.moderation_status === "pending" ? t("Pendente de aprovação") : t(statusLabel(item.status));
  const [items, setItems] = useState<RequestRow[]>([]);
  const [offers, setOffers] = useState<OfferRow[]>([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [island, setIsland] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [requestWhatsapp, setRequestWhatsapp] = useState("");
  const [showWhatsapp, setShowWhatsapp] = useState(false);
  const [filter, setFilter] = useState("Todos");
  const [filterIsland, setFilterIsland] = useState("Todas");
  const [filterMunicipality, setFilterMunicipality] = useState("Todos");
  const [showArchivedForAdmin, setShowArchivedForAdmin] = useState(false);
  const [notice, setNotice] = useState("");
  const [activeOffer, setActiveOffer] = useState<string | null>(null);
  const [offerBusiness, setOfferBusiness] = useState("");
  const [offerModel, setOfferModel] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [offerCondition, setOfferCondition] = useState<"new" | "used" | "refurbished">("new");
  const [offerDescription, setOfferDescription] = useState("");
  const [offerPhoto, setOfferPhoto] = useState("");
  const [offerWhatsapp, setOfferWhatsapp] = useState("");
  const [busy, setBusy] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [focusedRequestId, setFocusedRequestId] = useState<string | null>(null);
  const [focusedOfferId, setFocusedOfferId] = useState<string | null>(null);
  const loadSequence = useRef(0);

  const loadData = useCallback(async () => {
    const requestId = ++loadSequence.current;
    setLoading(true);
    try {
      let requestData: RequestRow[] = [];
      let offerData: OfferRow[] = [];
      if (user) {
        // Public discovery uses safe projections; base tables return only rows
        // owned by/associated with this user (or all rows for an administrator).
        const [publicRequests, privateRequests, publicOffers, privateOffers] = await Promise.all([
          supabase.from("public_procurement_requests").select("*").order("created_at", { ascending: false }),
          supabase.from("procurement_requests").select("*").order("created_at", { ascending: false }),
          supabase.from("public_procurement_offers").select("*").order("created_at", { ascending: false }),
          supabase.from("procurement_offers").select("*").order("created_at", { ascending: false }),
        ]);
        for (const result of [publicRequests, privateRequests, publicOffers, privateOffers]) {
          if (result.error) throw result.error;
        }
        const requestMap = new Map<string, RequestRow>();
        for (const row of [...((publicRequests.data ?? []) as RequestRow[]), ...((privateRequests.data ?? []) as RequestRow[])]) {
          requestMap.set(row.id, row);
        }
        const offerMap = new Map<string, OfferRow>();
        for (const row of [...((publicOffers.data ?? []) as OfferRow[]), ...((privateOffers.data ?? []) as OfferRow[])]) {
          offerMap.set(row.id, row);
        }
        requestData = [...requestMap.values()].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
        offerData = [...offerMap.values()].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
      } else {
        const [requestResult, offerResult] = await Promise.all([
          supabase.from("public_procurement_requests").select("*").order("created_at", { ascending: false }),
          supabase.from("public_procurement_offers").select("*").order("created_at", { ascending: false }),
        ]);
        if (requestResult.error) throw requestResult.error;
        if (offerResult.error) throw offerResult.error;
        requestData = (requestResult.data ?? []) as RequestRow[];
        offerData = (offerResult.data ?? []) as OfferRow[];
      }
      if (requestId !== loadSequence.current) return;
      setItems(requestData);
      setOffers(offerData);
      setNotice("");
    } catch (error) {
      if (requestId === loadSequence.current) {
        setNotice(t("Não foi possível carregar os pedidos do servidor: ") + errorText(error));
      }
    } finally {
      if (requestId === loadSequence.current) setLoading(false);
    }
  }, [user, language]);

  useEffect(() => { void loadData(); }, [loadData]);

  useEffect(() => {
    if (!focusTarget || loading) return;
    const request = items.find((item) => item.id === focusTarget.requestId);
    if (!request) return;

    // Reset every filter first. The target card may not exist in the DOM until
    // React has rendered the unfiltered list, so scrolling immediately here races.
    setFilter("Todos");
    setFilterIsland("Todas");
    setFilterMunicipality("Todos");
    setFocusedRequestId(focusTarget.requestId);
    setFocusedOfferId(focusTarget.offerId ?? null);

    const targetId = focusTarget.offerId
      ? `procurement-offer-${focusTarget.offerId}`
      : `procurement-request-${focusTarget.requestId}`;
    let cancelled = false;
    let attempts = 0;
    let scrollTimer = 0;
    const locateAndScroll = () => {
      if (cancelled) return;
      const targetElement = document.getElementById(targetId);
      const requestElement = document.getElementById(`procurement-request-${focusTarget.requestId}`);
      const element = targetElement || requestElement;
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        if (!element.hasAttribute("tabindex")) element.setAttribute("tabindex", "-1");
        element.focus({ preventScroll: true });
        return;
      }
      // The list may still be mounting (lazy component/data render). Retry briefly
      // rather than leaving the visitor at the top of a long list.
      if (attempts < 12) {
        attempts += 1;
        scrollTimer = window.setTimeout(locateAndScroll, 100);
      }
    };
    scrollTimer = window.setTimeout(locateAndScroll, 120);
    const clear = window.setTimeout(() => {
      setFocusedRequestId(null);
      setFocusedOfferId(null);
    }, 6500);
    return () => {
      cancelled = true;
      window.clearTimeout(scrollTimer);
      window.clearTimeout(clear);
    };
  }, [focusTarget, loading, items, offers]);

  const municipalityOptions = useMemo(() => Array.from(new Set(
    items
      .filter((item) => filterIsland === "Todas" || item.island === filterIsland)
      .map((item) => item.municipality.trim())
      .filter(Boolean)
  )).sort((a, b) => a.localeCompare(b, "pt")), [items, filterIsland]);

  const visibleItems = useMemo(() => items.filter((item) =>
    (canAdmin && showArchivedForAdmin || (item.status !== "completed" && new Date(item.expires_at) > new Date())) &&
    (filter === "Todos" || item.category === filter) &&
    (filterIsland === "Todas" || item.island === filterIsland) &&
    (filterMunicipality === "Todos" || item.municipality === filterMunicipality)
  ), [items, filter, filterIsland, filterMunicipality, canAdmin, showArchivedForAdmin]);

  async function submitRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) { setNotice(t("Entre na sua conta para publicar um pedido. O pedido continua gratuito.")); onAuthClick(); return; }
    if (busy) return;
    const cleanTitle = title.trim(), cleanDescription = description.trim();
    if (cleanTitle.length < 5 || cleanDescription.length < 10) {
      setNotice(t("O título deve ter pelo menos 5 caracteres e a descrição pelo menos 10.")); return;
    }
    if (showWhatsapp && !cleanPhone(requestWhatsapp)) {
      setNotice(t("Indique um WhatsApp válido ou retire a autorização de divulgação.")); return;
    }
    setBusy(true); setNotice("");
    try {
      const { error } = await supabase.from("procurement_requests").insert({
        requester_id: user.id, title: cleanTitle, category, island, municipality,
        description: cleanDescription, budget: budget.trim() || null,
        requester_whatsapp: cleanPhone(requestWhatsapp) || null, show_whatsapp: showWhatsapp,
      });
      if (error) throw error;
      setTitle(""); setCategory(""); setIsland(""); setMunicipality(""); setDescription("");
      setBudget(""); setRequestWhatsapp(""); setShowWhatsapp(false);
      setNotice(t("Pedido recebido no servidor. Está pendente de moderação e ficará visível aos fornecedores após aprovação."));
      await loadData();
    } catch (error) {
      setNotice(t("Não foi possível publicar o pedido: ") + errorText(error));
    } finally {
      setBusy(false);
    }
  }

  async function submitOffer(event: React.FormEvent<HTMLFormElement>, requestId: string) {
    event.preventDefault();
    if (!user) { setNotice(t("Entre na sua conta para apresentar uma proposta.")); onAuthClick(); return; }
    if (busy) return;
    const price = Number(offerPrice.replace(/\s/g, "").replace(/\./g, "").replace(",", "."));
    if (!Number.isFinite(price) || price <= 0) { setNotice(t("Indique um preço válido em CVE.")); return; }
    if (offerPhoto.trim()) {
      try { if (new URL(offerPhoto.trim()).protocol !== "https:") throw new Error(); }
      catch { setNotice(t("A fotografia deve utilizar um endereço HTTPS válido.")); return; }
    }
    setBusy(true); setNotice("");
    try {
      const { error } = await supabase.from("procurement_offers").insert({
        request_id: requestId, supplier_id: user.id, business_name: offerBusiness.trim(),
        model: offerModel.trim(), price_cve: price, condition: offerCondition,
        description: offerDescription.trim(), photo_url: offerPhoto.trim() || null,
        supplier_whatsapp: cleanPhone(offerWhatsapp),
      });
      if (error) throw error;
      setActiveOffer(null); setOfferBusiness(""); setOfferModel(""); setOfferPrice("");
      setOfferCondition("new"); setOfferDescription(""); setOfferPhoto(""); setOfferWhatsapp("");
      setNotice(t("Proposta recebida no servidor. Será apresentada depois da moderação."));
      await loadData();
    } catch (error) {
      setNotice(t("Não foi possível enviar a proposta: ") + errorText(error));
    } finally {
      setBusy(false);
    }
  }

  async function updateRequestStatus(item: RequestRow, status: RequestRow["status"]) {
    if (!user || (item.requester_id !== user.id && !canAdmin)) return;
    try {
      const { error } = await supabase.from("procurement_requests").update({ status }).eq("id", item.id);
      if (error) throw error;
      await loadData();
    } catch (error) {
      setNotice(t("Não foi possível atualizar o pedido: ") + errorText(error));
    }
  }

  async function deleteRequest(item: RequestRow) {
    if (!user || !canAdmin || deletingId) return;
    const confirmed = window.confirm(
      `${t("Eliminar definitivamente o pedido")} "${item.title}" ${t("e todas as propostas associadas? Esta ação não pode ser desfeita.")}`
    );
    if (!confirmed) return;
    setDeletingId(`request:${item.id}`);
    setNotice("");
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);
    try {
      const { data, error } = await supabase
        .rpc("admin_delete_procurement_request", { p_request_id: item.id })
        .abortSignal(controller.signal);
      if (error) {
        const detail = [error.message, error.code ? `Código: ${error.code}` : ""].filter(Boolean).join(" · ");
        throw new Error(detail || t("O servidor recusou a eliminação."));
      }
      if (data !== true) throw new Error(t("O servidor não confirmou a eliminação. O pedido pode já não existir ou a sua conta pode não ter permissões administrativas."));
      setItems((current) => current.filter((row) => row.id !== item.id));
      setOffers((current) => current.filter((row) => row.request_id !== item.id));
      setNotice(t("Pedido e respetivas propostas eliminados com sucesso."));
    } catch (error) {
      setNotice(controller.signal.aborted
        ? t("A eliminação demorou mais de 20 segundos e foi interrompida no navegador. Atualize a lista antes de tentar novamente, para confirmar se o pedido foi eliminado.")
        : t("Não foi possível eliminar o pedido: ") + errorText(error));
    } finally {
      window.clearTimeout(timeoutId);
      setDeletingId(null);
    }
  }

  async function deleteOffer(offer: OfferRow) {
    if (!user || !canAdmin || deletingId) return;
    const confirmed = window.confirm(
      `${t("Eliminar definitivamente a proposta")} "${offer.model}" ${t("de")} "${offer.business_name}"?`
    );
    if (!confirmed) return;
    setDeletingId(`offer:${offer.id}`);
    setNotice("");
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);
    try {
      const { data, error } = await supabase
        .from("procurement_offers")
        .delete()
        .eq("id", offer.id)
        .abortSignal(controller.signal)
        .select("id")
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error(t("A proposta já não existe ou não foi possível eliminá-la."));
      setOffers((current) => current.filter((row) => row.id !== offer.id));
      setNotice(t("Proposta eliminada com sucesso."));
    } catch (error) {
      setNotice(controller.signal.aborted
        ? t("A eliminação da proposta demorou mais de 20 segundos e foi interrompida no navegador. Atualize a lista antes de tentar novamente.")
        : t("Não foi possível eliminar a proposta: ") + errorText(error));
    } finally {
      window.clearTimeout(timeoutId);
      setDeletingId(null);
    }
  }

  function waLink(phone: string, message: string) {
    const number = cleanPhone(phone);
    return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : "";
  }

  return (
    <section style={{ display: "grid", gap: "1.2rem" }}>
      <style>{`
        @property --community-border-angle {
          syntax: "<angle>";
          inherits: false;
          initial-value: 0deg;
        }
        @keyframes community-border-flow {
          to { --community-border-angle: 360deg; }
        }
        .community-request-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          padding: 2px;
          border-radius: inherit;
          background: conic-gradient(from var(--community-border-angle), var(--community-border-a, #27D7C5), var(--community-border-b, #3B82F6), var(--community-border-a, #27D7C5));
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite: exclude;
          pointer-events: none;
          animation: community-border-flow 7s linear infinite;
        }
        .community-request-card > * { position: relative; z-index: 1; }
        .community-request-card:nth-child(2) { --community-border-a: #C084FC; --community-border-b: #EC4899; }
        .community-request-card:nth-child(3) { --community-border-a: #FBBF24; --community-border-b: #F97316; }
        .community-request-card:nth-child(4) { --community-border-a: #38BDF8; --community-border-b: #818CF8; }
        .community-request-card:nth-child(2)::before { animation-delay: -2.3s; }
        .community-request-card:nth-child(3)::before { animation-delay: -4.6s; }
        .community-request-card:nth-child(4)::before { animation-delay: -1.4s; }
        .community-request-card:hover:not(.is-focused)::before { filter: brightness(1.18); }
        .community-request-card.is-focused::before { opacity: 0; }
        @media (prefers-reduced-motion: reduce) {
          .community-request-card::before { animation: none; }
        }
      `}</style>
      <div style={{ padding: "clamp(1.2rem,3vw,2rem)", borderRadius: 18, border: "1px solid rgba(96,165,250,.3)", background: "linear-gradient(125deg,#10182A,#14233D 65%,#102A35)" }}>
        <span style={{ color: "#38D6A0", fontSize: ".74rem", fontWeight: 850, letterSpacing: ".14em" }}>{t("LIGAÇÃO DIRETA ENTRE NECESSIDADES E OPORTUNIDADES")}</span>
        <h1 style={{ margin: ".45rem 0", fontSize: "clamp(1.8rem,5vw,2.7rem)", letterSpacing: "-.04em" }}>{t("Procuro & Ofereço")}</h1>
        <p style={{ margin: 0, maxWidth: 760, color: "#C2D0E3", lineHeight: 1.65 }}>{t("Não encontrou o que procura? Publique um pedido gratuito. Tem o produto ou presta o serviço? Envie uma proposta e fale diretamente com quem procura.")}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".7rem", marginTop: "1.15rem" }}>
          <button type="button" onClick={() => document.getElementById("request-form")?.scrollIntoView({ behavior: "smooth", block: "start" })} style={{ ...btnStyle, background: "#2563EB", color: "white" }}>{t("Publicar o que procuro")}</button>
          <span style={{ alignSelf: "center", color: "#AFC0D6", fontSize: ".82rem" }}>{t("Pedidos gratuitos · validade de 30 dias")}</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: ".8rem" }}>
        <div style={{ padding: "1rem", borderRadius: 14, border: "1px solid rgba(56,214,160,.28)", background: "#10182A" }}>
          <strong style={{ color: "#8EF0C8" }}>{t("Procuro — gratuito")}</strong>
          <p style={{ margin: ".4rem 0 0", color: "#B5C3D8", fontSize: ".88rem", lineHeight: 1.5 }}>{t("Qualquer pessoa pode publicar gratuitamente o que precisa e indicar onde está.")}</p>
        </div>
        <div style={{ padding: "1rem", borderRadius: 14, border: "1px solid rgba(96,165,250,.28)", background: "#10182A" }}>
          <strong style={{ color: "#93C5FD" }}>{t("Ofereço — propostas gratuitas")}</strong>
          <p style={{ margin: ".4rem 0 0", color: "#B5C3D8", fontSize: ".88rem", lineHeight: 1.5 }}>{t("Responder a um pedido não é um anúncio pago. A publicação de propostas depende de moderação.")}</p>
        </div>
      </div>

      {notice && <div role="status" style={{ padding: ".85rem 1rem", borderRadius: 11, border: "1px solid rgba(96,165,250,.35)", background: "#14233D", color: "#DCE7F5", fontSize: ".86rem", lineHeight: 1.5 }}>{notice}</div>}

      <div id="request-form" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: "1rem", alignItems: "start" }}>
        <form onSubmit={submitRequest} style={{ padding: "1.2rem", borderRadius: 16, border: "1px solid rgba(181,195,216,.2)", background: "#10182A", display: "grid", gap: ".85rem" }}>
          <div><span style={{ color: "#38D6A0", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>{t("PEDIDO GRATUITO")}</span><h2 style={{ margin: ".25rem 0", fontSize: "1.35rem" }}>{t("O que está à procura?")}</h2><p style={{ margin: 0, color: "#AFC0D6", fontSize: ".85rem" }}>{t("O pedido é guardado na sua conta e fica pendente de aprovação antes de aparecer publicamente.")}</p></div>
          <label style={labelStyle}>{t("Título do pedido")}<input required minLength={5} maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t("Ex.: Procuro televisor Vizio de 55 polegadas, novo")} style={fieldStyle} /></label>
          <label style={labelStyle}>{t("Categoria")}<select required value={category} onChange={(e) => setCategory(e.target.value)} style={fieldStyle}><option value="">{t("Escolher categoria")}</option>{categories.map((value) => <option key={value} value={value}>{t(value)}</option>)}</select></label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: ".65rem" }}>
            <label style={labelStyle}>{t("Ilha")}<select required value={island} onChange={(e) => { setIsland(e.target.value); setMunicipality(""); }} style={fieldStyle}><option value="">{t("Ilha")}</option>{islandNames.map((value) => <option key={value} value={value}>{t(value)}</option>)}</select></label>
            <label style={labelStyle}>{t("Concelho")}<select required value={municipality} onChange={(e) => setMunicipality(e.target.value)} style={fieldStyle} disabled={!island}><option value="">{island ? t("Escolha o concelho") : t("Escolha primeiro a ilha")}</option>{(municipalitiesByIsland[island] ?? []).map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
          </div>
          <label style={labelStyle}>{t("Descrição")}<textarea required minLength={10} maxLength={2000} rows={4} value={description} onChange={(e) => setDescription(e.target.value)} placeholder={t("Marca, modelo, tamanho, estado, quantidade ou outras características...")} style={{ ...fieldStyle, resize: "vertical" }} /></label>
          <label style={labelStyle}>{t("Orçamento (opcional)")}<input value={budget} onChange={(e) => setBudget(e.target.value)} maxLength={80} placeholder={t("Ex.: Até 50.000 CVE")} style={fieldStyle} /></label>
          <label style={labelStyle}>{t("WhatsApp para receber propostas (opcional)")}<input value={requestWhatsapp} onChange={(e) => setRequestWhatsapp(e.target.value)} maxLength={25} placeholder={t("Ex.: +238 9XX XX XX")} style={fieldStyle} /></label>
          <label style={{ display: "flex", gap: ".6rem", alignItems: "flex-start", color: "#B5C3D8", fontSize: ".8rem", lineHeight: 1.45 }}>
            <input type="checkbox" checked={showWhatsapp} onChange={(e) => setShowWhatsapp(e.target.checked)} disabled={!requestWhatsapp.trim()} />
            {t("Autorizo mostrar o meu WhatsApp neste pedido para contacto direto dos interessados.")}
          </label>
          <button type="submit" disabled={busy || !user} style={{ ...btnStyle, opacity: busy || !user ? .65 : 1 }}>{busy ? t("A publicar...") : !user ? t("Entre na sua conta para publicar") : t("Publicar pedido gratuito")}</button>
          {!user && <button type="button" onClick={onAuthClick} style={{ ...btnStyle, background: "#2563EB", color: "white" }}>{t("Entrar / Criar conta")}</button>}
          <p style={{ margin: 0, color: "#8498B4", fontSize: ".75rem", lineHeight: 1.45 }}>{t("Os pedidos ficam associados à sua conta, são moderados e expiram automaticamente após 30 dias.")}</p>
        </form>

        <div style={{ padding: "1.2rem", borderRadius: 16, border: "1px solid rgba(181,195,216,.2)", background: "#10182A", minHeight: 260 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem", flexWrap: "wrap" }}><div><span style={{ color: "#60A5FA", fontSize: ".72rem", fontWeight: 850, letterSpacing: ".12em" }}>{t("MURAL DE PEDIDOS")}</span><h2 style={{ margin: ".25rem 0", fontSize: "1.35rem" }}>{t("O que as pessoas procuram")}</h2></div><span style={{ color: "#AFC0D6", fontSize: ".8rem" }}>{visibleItems.length} {t("pedido(s)")}</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: ".55rem", margin: ".75rem 0 1rem" }}>
            <label style={labelStyle}>{t("Categoria")}<select aria-label={t("Filtrar pedidos por categoria")} value={filter} onChange={(e) => setFilter(e.target.value)} style={fieldStyle}><option value="Todos">{t("Todos")}</option>{categories.map((value) => <option key={value} value={value}>{t(value)}</option>)}</select></label>
            <label style={labelStyle}>{t("Ilha")}<select aria-label={t("Filtrar pedidos por ilha")} value={filterIsland} onChange={(e) => { setFilterIsland(e.target.value); setFilterMunicipality("Todos"); }} style={fieldStyle}><option value="Todas">{t("Todas")}</option>{islandNames.map((value) => <option key={value} value={value}>{t(value)}</option>)}</select></label>
            <label style={labelStyle}>{t("Concelho")}<select aria-label={t("Filtrar pedidos por concelho")} value={filterMunicipality} onChange={(e) => setFilterMunicipality(e.target.value)} style={fieldStyle}><option>Todos</option>{municipalityOptions.map((value) => <option key={value} value={value}>{t(value)}</option>)}</select></label>
          </div>
          {canAdmin && <label style={{ display: "flex", alignItems: "center", gap: ".55rem", margin: "0 0 1rem", padding: ".7rem .8rem", borderRadius: 10, border: "1px solid rgba(248,113,113,.28)", background: "rgba(127,29,29,.13)", color: "#FECACA", fontSize: ".8rem", fontWeight: 750 }}>
            <input type="checkbox" checked={showArchivedForAdmin} onChange={(event) => setShowArchivedForAdmin(event.target.checked)} />
            Incluir pedidos concluídos e expirados na gestão administrativa
          </label>}
          {loading ? <p style={{ color: "#AFC0D6" }}>{t("A carregar pedidos publicados...")}</p> : visibleItems.length === 0 ? <div style={{ padding: "1.5rem .5rem", textAlign: "center", color: "#AFC0D6" }}><div style={{ fontSize: "2rem" }}>⌕</div><strong style={{ color: "#F8FAFC" }}>{t("Ainda não há pedidos publicados nesta categoria")}</strong><p style={{ fontSize: ".84rem", lineHeight: 1.5 }}>{t("Quando um pedido for aprovado, ficará disponível aqui para os fornecedores.")}</p></div> : <div style={{ display: "grid", gap: ".8rem" }}>{visibleItems.map((item, index) => {
            const palette = requestPalettes[index % requestPalettes.length];
            const itemOffers = offers.filter((offer) =>
              offer.request_id === item.id && (
                offer.moderation_status === "approved" ||
                (!offer.moderation_status && !offer.supplier_id) ||
                (!!user && offer.supplier_id === user.id) ||
                canAdmin
              )
            );
            const isOwner = !!user && item.requester_id === user.id;
            // Anonymous safe-view rows omit moderation_status because the view
            // already restricts them to approved requests.
            const isPublicApproved = item.moderation_status === "approved" ||
              (!item.moderation_status && !item.requester_id);
            return <article id={`procurement-request-${item.id}`} key={item.id} className={`community-request-card${focusedRequestId === item.id ? " is-focused" : ""}`} style={{ padding: "1rem", borderRadius: 14, border: focusedRequestId === item.id ? "3px solid #FDE047" : `2px solid ${palette.border}`, background: focusedRequestId === item.id ? "linear-gradient(145deg,#443716,#171C30 72%)" : palette.background, boxShadow: focusedRequestId === item.id ? "0 0 0 5px rgba(253,224,71,.2), 0 0 34px rgba(253,224,71,.35)" : `0 8px 24px ${palette.glow}, inset 0 1px 0 rgba(255,255,255,.045)`, position: "relative", overflow: "hidden", transition: "box-shadow .35s ease, border .35s ease, background .35s ease" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: ".5rem", flexWrap: "wrap" }}><span style={{ display: "inline-flex", alignItems: "center", padding: ".22rem .55rem", borderRadius: 6, border: `1px solid ${palette.border}`, background: palette.glow, color: palette.accent, fontSize: ".74rem", fontWeight: 850 }}>{item.category}</span><span style={{ color: "#8498B4", fontSize: ".72rem" }}>{dateText(item.created_at, language)} · {t("válido até")} {dateText(item.expires_at, language)}</span></div>
              <h3 style={{ margin: ".5rem 0 .4rem", color: "#F87171", fontSize: "1.1rem", lineHeight: 1.35, fontWeight: 850, display: "flex", alignItems: "center", flexWrap: "wrap", gap: ".45rem" }}>{/^procuro\b/i.test(item.title) ? <><span style={{ display: "inline-flex", alignItems: "center", padding: ".2rem .52rem", borderRadius: 6, background: "#B91C1C", color: "#FFFFFF", fontSize: ".73rem", fontWeight: 900, letterSpacing: ".08em", boxShadow: "0 2px 8px rgba(185,28,28,.3)" }}>{t("PROCURO")}</span><span>{item.title.replace(/^procuro\s*/i, "")}</span></> : item.title}</h3>
              <p style={{ margin: 0, color: "#B5C3D8", fontSize: ".85rem", lineHeight: 1.5 }}>{item.description}</p>
              <div style={{ display: "flex", justifyContent: "space-between", gap: ".5rem", flexWrap: "wrap", marginTop: ".65rem", color: "#93A8C4", fontSize: ".76rem" }}><span>⌖ {item.municipality}, {item.island}</span><span style={{ color: item.moderation_status === "rejected" ? "#FDA4AF" : item.moderation_status === "pending" ? "#FCD34D" : item.status === "completed" ? "#FCD34D" : "#8EF0C8", fontWeight: 850 }}>{requestStatusText(item)}</span>{item.budget && <strong style={{ color: "#F8FAFC" }}>{t("Orçamento:")} {item.budget}</strong>}</div>
              {item.moderation_status === "pending" && <p style={{ color: "#FCD34D", fontSize: ".78rem", margin: ".65rem 0 0" }}>{t("Pedido recebido · Pendente de aprovação. Só o titular e a administração o podem ver nesta fase.")}</p>}
              {item.moderation_status === "rejected" && <p style={{ color: "#FDA4AF", fontSize: ".78rem", margin: ".65rem 0 0" }}>{t("Este pedido foi rejeitado pela moderação.")}</p>}
              {isPublicApproved && item.show_whatsapp && item.requester_whatsapp && <a href={waLink(item.requester_whatsapp, `Olá! Vi o seu pedido "${item.title}" no CaboVerde Conecta e gostaria de apresentar uma proposta.`)} target="_blank" rel="noreferrer" style={{ display: "inline-flex", marginTop: ".7rem", padding: ".55rem .75rem", borderRadius: 9, background: "#15803D", color: "white", textDecoration: "none", fontWeight: 750, fontSize: ".8rem" }}>{t("Contactar quem procura pelo WhatsApp")}</a>}
              <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", marginTop: ".8rem" }}>
                {isPublicApproved && item.status !== "completed" && !isOwner && <button type="button" onClick={() => { if (!user) { setNotice("Entre na sua conta para apresentar uma proposta."); onAuthClick(); return; } setActiveOffer(activeOffer === item.id ? null : item.id); }} style={{ ...btnStyle, background: "#2563EB", color: "white" }}>{t("Enviar uma proposta")}</button>}
                {isOwner && item.status !== "completed" && <button type="button" onClick={() => void updateRequestStatus(item, "completed")} style={{ border: "1px solid rgba(181,195,216,.25)", borderRadius: 9, padding: ".6rem .75rem", background: "transparent", color: "#B5C3D8", cursor: "pointer" }}>{t("Marcar como concluído")}</button>}
                {canAdmin && <button type="button" disabled={!!deletingId} onClick={() => void deleteRequest(item)} style={deleteButtonStyle}>{deletingId === `request:${item.id}` ? t("A eliminar...") : t("Eliminar pedido")}</button>}
              </div>
              {activeOffer === item.id && <form onSubmit={(event) => void submitOffer(event, item.id)} style={{ marginTop: ".85rem", padding: ".9rem", borderRadius: 11, border: "1px solid rgba(96,165,250,.35)", background: "#111D31", display: "grid", gap: ".7rem" }}>
                <strong style={{ color: "#93C5FD" }}>{t("Apresentar proposta para:")} {item.title}</strong>
                <label style={labelStyle}>{t("Nome da empresa / fornecedor")}<input required minLength={2} maxLength={120} value={offerBusiness} onChange={(e) => setOfferBusiness(e.target.value)} style={fieldStyle} placeholder={t("Nome comercial")} /></label>
                <label style={labelStyle}>{t("Marca e modelo / serviço")}<input required minLength={2} maxLength={160} value={offerModel} onChange={(e) => setOfferModel(e.target.value)} style={fieldStyle} placeholder={t("Ex.: Vizio Smart TV 55”")} /></label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".6rem" }}>
                  <label style={labelStyle}>{t("Preço (CVE)")}<input required value={offerPrice} onChange={(e) => setOfferPrice(e.target.value)} style={fieldStyle} placeholder={t("Ex.: 48.000")} /></label>
                  <label style={labelStyle}>{t("Estado")}<select value={offerCondition} onChange={(e) => setOfferCondition(e.target.value as typeof offerCondition)} style={fieldStyle}><option value="new">{t("Novo")}</option><option value="used">{t("Usado")}</option><option value="refurbished">{t("Recondicionado")}</option></select></label>
                </div>
                <label style={labelStyle}>{t("Descrição e condições")}<textarea required minLength={5} maxLength={2000} rows={3} value={offerDescription} onChange={(e) => setOfferDescription(e.target.value)} style={{ ...fieldStyle, resize: "vertical" }} placeholder={t("Detalhes, garantia, entrega, disponibilidade...")} /></label>
                <label style={labelStyle}>{t("Fotografia do produto (URL HTTPS)")}<input type="url" value={offerPhoto} onChange={(e) => setOfferPhoto(e.target.value)} style={fieldStyle} placeholder="https://..." /></label>
                {offerPhoto.trim() && <img src={offerPhoto} alt={t("Pré-visualização do produto")} onError={(e) => { e.currentTarget.style.display = "none"; }} style={{ maxWidth: "100%", maxHeight: 180, objectFit: "contain", borderRadius: 9 }} />}
                <label style={labelStyle}>{t("WhatsApp do fornecedor")}<input required value={offerWhatsapp} onChange={(e) => setOfferWhatsapp(e.target.value)} style={fieldStyle} placeholder="+238 ..." /></label>
                <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}><button type="submit" disabled={busy} style={btnStyle}>{busy ? t("A enviar...") : t("Enviar proposta")}</button><button type="button" onClick={() => setActiveOffer(null)} style={{ border: "1px solid rgba(181,195,216,.25)", borderRadius: 9, padding: ".6rem .75rem", background: "transparent", color: "#B5C3D8", cursor: "pointer" }}>{t("Cancelar")}</button></div>
                <p style={{ margin: 0, color: "#8498B4", fontSize: ".73rem" }}>{t("A proposta fica guardada no servidor e aguarda moderação antes de ser mostrada publicamente.")}</p>
              </form>}
              {itemOffers.length > 0 && <div style={{ display: "grid", gap: ".65rem", marginTop: ".9rem" }}><strong style={{ color: "#8EF0C8", fontSize: ".86rem" }}>{itemOffers.length} {t("proposta(s)")}</strong>{itemOffers.map((offer) => <div id={`procurement-offer-${offer.id}`} key={offer.id} style={{ padding: ".8rem", borderRadius: 10, border: focusedOfferId === offer.id ? "3px solid #FDE047" : "1px solid rgba(56,214,160,.22)", background: focusedOfferId === offer.id ? "rgba(113,83,13,.32)" : "#10182A", boxShadow: focusedOfferId === offer.id ? "0 0 0 4px rgba(253,224,71,.16), 0 0 26px rgba(253,224,71,.3)" : "none", transition: "box-shadow .35s ease, border .35s ease, background .35s ease" }}>
                {offer.photo_url && <img src={offer.photo_url} alt={offer.model} style={{ width: "100%", maxHeight: 180, objectFit: "contain", borderRadius: 8, marginBottom: ".55rem" }} />}
                <div style={{ display: "flex", justifyContent: "space-between", gap: ".5rem", flexWrap: "wrap" }}><strong>{offer.model}</strong><strong style={{ color: "#8EF0C8" }}>{Number(offer.price_cve).toLocaleString("pt-PT")} CVE</strong></div>
                <div style={{ color: "#AFC0D6", fontSize: ".78rem", marginTop: ".25rem" }}>{offer.business_name} · {offer.condition === "new" ? "Novo" : offer.condition === "used" ? "Usado" : "Recondicionado"}</div>
                <p style={{ color: "#B5C3D8", fontSize: ".83rem", lineHeight: 1.5 }}>{offer.description}</p>
                {offer.moderation_status === "pending" && <p style={{ color: "#FCD34D", fontSize: ".75rem" }}>{t("Proposta pendente de aprovação.")}</p>}
                <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                  {isPublicApproved && offer.supplier_whatsapp && (offer.moderation_status === "approved" || (!offer.moderation_status && !offer.supplier_id) || (!!user && offer.supplier_id === user.id) || canAdmin) && <a href={waLink(offer.supplier_whatsapp, `Olá! Vi a sua proposta para "${item.title}" no CaboVerde Conecta.`)} target="_blank" rel="noreferrer" style={{ color: "#8EF0C8", fontWeight: 750, fontSize: ".8rem" }}>{t("Contactar fornecedor no WhatsApp")}</a>}
                  {canAdmin && <button type="button" disabled={!!deletingId} onClick={() => void deleteOffer(offer)} style={deleteButtonStyle}>{deletingId === `offer:${offer.id}` ? t("A eliminar...") : t("Eliminar proposta")}</button>}
                </div>
              </div>)}</div>}
            </article>;
          })}</div>}
          <div style={{ display: "flex", justifyContent: "space-between", gap: ".6rem", flexWrap: "wrap", marginTop: "1rem" }}>
            <span style={{ color: "#8498B4", fontSize: ".74rem" }}>{user ? t("Pedidos da comunidade e os seus pedidos privados.") : t("A consultar pedidos aprovados e públicos.")}</span>
            <button type="button" onClick={() => void loadData()} disabled={loading} style={{ ...btnStyle, background: "#1E3A5F", color: "#DBEAFE" }}>{loading ? t("A atualizar...") : t("Atualizar pedidos")}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

const deleteButtonStyle: React.CSSProperties = {
  border: "1px solid rgba(248,113,113,.72)",
  borderRadius: 9,
  padding: ".6rem .8rem",
  background: "linear-gradient(180deg,#991B1B,#7F1D1D)",
  color: "#FFFFFF",
  cursor: "pointer",
  fontWeight: 800,
  fontSize: ".78rem",
};

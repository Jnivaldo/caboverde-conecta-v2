import React, { useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

type TravelMode = "Avião" | "Barco" | "Carro" | "Mota";
type TravelStatus = "open" | "received" | "closed" | "expired";
type TravelOffer = {
  id: string; owner_id: string; mode: TravelMode; origin: string; destination: string;
  travel_date: string; travel_time: string; arrival_date: string; arrival_time: string; display_name: string; phone: string;
  notes: string; status: TravelStatus; created_at: string;
};
const caboVerdeLocations = [
  "Porto Novo — Santo Antão", "Ribeira Grande — Santo Antão", "Ponta do Sol — Santo Antão", "Ribeira das Patas — Santo Antão", "Paul — Santo Antão", "Vila das Pombas — Santo Antão", "Janela — Santo Antão", "Ribeira da Cruz — Santo Antão",
  "Mindelo — São Vicente", "São Pedro — São Vicente", "Calhau — São Vicente", "Salamansa — São Vicente",
  "Ribeira Brava — São Nicolau", "Tarrafal de São Nicolau — São Nicolau", "Preguiça — São Nicolau",
  "Espargos — Sal", "Santa Maria — Sal", "Palmeira — Sal", "Pedra de Lume — Sal", "Murdeira — Sal",
  "Sal Rei — Boa Vista", "Rabil — Boa Vista", "Povoação Velha — Boa Vista", "João Galego — Boa Vista", "Fundo das Figueiras — Boa Vista",
  "Vila do Maio — Maio", "Calheta — Maio", "Morro — Maio", "Barreiro — Maio",
  "Praia — Santiago", "Cidade Velha — Santiago", "Ribeira Grande de Santiago — Santiago", "São Domingos — Santiago", "São Lourenço dos Órgãos — Santiago", "São Salvador do Mundo — Santiago", "Santa Catarina — Santiago", "Assomada — Santiago", "Tarrafal — Santiago", "Calheta de São Miguel — Santiago", "Pedra Badejo — Santiago", "Santa Cruz — Santiago", "Picos — Santiago", "Rui Vaz — Santiago", "São Francisco — Santiago",
  "São Filipe — Fogo", "Mosteiros — Fogo", "Igreja — Fogo", "Cova Figueira — Fogo", "Ponta Verde — Fogo",
  "Nova Sintra — Brava", "Furna — Brava", "Nossa Senhora do Monte — Brava", "Cachaço — Brava"
];

const travelModes: { name: TravelMode; image: string; description: string }[] = [
  { name: "Avião", image: "https://media.aeroxplorer.com/large/e8W5qXS20tQQ2675WAAo.jpg", description: "Viagens aéreas" },
  { name: "Barco", image: "https://static.expressodasilhas.cv/media/2026/02/1772100456846.normal.jpeg", description: "Ligações marítimas" },
  { name: "Carro", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85", description: "Percursos por estrada" },
  { name: "Mota", image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85", description: "Deslocações de mota" },
];
const panel: React.CSSProperties = { background: "#10182A", border: "1px solid rgba(181,195,216,.18)", borderRadius: 18, boxShadow: "0 12px 32px rgba(0,0,0,.16)" };
const field: React.CSSProperties = { display: "block", width: "100%", boxSizing: "border-box", marginTop: 7, padding: "12px 13px", borderRadius: 10, border: "1px solid rgba(181,195,216,.24)", background: "#151F33", color: "#F8FAFC", fontSize: 14, fontFamily: "inherit", outlineColor: "#60A5FA" };
const label: React.CSSProperties = { display: "block", color: "#E2E8F0", fontSize: 13, fontWeight: 650 };
const muted: React.CSSProperties = { color: "#B5C3D8" };

type RouteLanguage = "pt" | "en" | "fr" | "es";
const translations: Record<string, Partial<Record<Exclude<RouteLanguage, "pt">, string>>> = {
  "Avião": { en: "Airplane", fr: "Avion", es: "Avión" },
  "Barco": { en: "Boat", fr: "Bateau", es: "Barco" },
  "Carro": { en: "Car", fr: "Voiture", es: "Coche" },
  "Mota": { en: "Motorbike", fr: "Moto", es: "Moto" },
  "Viagens aéreas": { en: "Air travel", fr: "Voyages aériens", es: "Viajes aéreos" },
  "Ligações marítimas": { en: "Sea connections", fr: "Liaisons maritimes", es: "Conexiones marítimas" },
  "Percursos por estrada": { en: "Road journeys", fr: "Trajets routiers", es: "Trayectos por carretera" },
  "Deslocações de mota": { en: "Motorbike journeys", fr: "Déplacements à moto", es: "Desplazamientos en moto" },
  "Não foi possível carregar as viagens neste momento. Tente novamente.": { en: "Could not load trips right now. Please try again.", fr: "Impossible de charger les trajets pour le moment. Veuillez réessayer.", es: "No se pudieron cargar los viajes en este momento. Inténtalo de nuevo." },
  "A sua sessão não está ativa. Entre na sua conta para publicar uma viagem.": { en: "Your session is not active. Sign in to publish a trip.", fr: "Votre session n’est pas active. Connectez-vous pour publier un trajet.", es: "Tu sesión no está activa. Inicia sesión para publicar un viaje." },
  "Preencha os campos obrigatórios, indique localidades diferentes e autorize a divulgação do contacto.": { en: "Complete all required fields, enter different locations and allow your contact details to be displayed.", fr: "Remplissez les champs obligatoires, indiquez des lieux différents et autorisez l’affichage de vos coordonnées.", es: "Completa los campos obligatorios, indica localidades diferentes y autoriza que se muestre tu contacto." },
  "A data e hora previstas de chegada devem ser posteriores à partida.": { en: "The expected arrival date and time must be after departure.", fr: "La date et l’heure d’arrivée prévues doivent être postérieures au départ.", es: "La fecha y hora previstas de llegada deben ser posteriores a la salida." },
  "Não foi possível publicar a viagem. Verifique a sessão e tente novamente.": { en: "Could not publish the trip. Check your session and try again.", fr: "Impossible de publier le trajet. Vérifiez votre session et réessayez.", es: "No se pudo publicar el viaje. Comprueba tu sesión e inténtalo de nuevo." },
  "Viagem publicada com sucesso.": { en: "Trip published successfully.", fr: "Trajet publié avec succès.", es: "Viaje publicado correctamente." },
  "Não foi possível encerrar a oferta.": { en: "Could not close the offer.", fr: "Impossible de clôturer l’offre.", es: "No se pudo cerrar la oferta." },
  "Oferta encerrada.": { en: "Offer closed.", fr: "Offre clôturée.", es: "Oferta cerrada." },
  "Não foi possível eliminar a oferta.": { en: "Could not delete the offer.", fr: "Impossible de supprimer l’offre.", es: "No se pudo eliminar la oferta." },
  "Oferta eliminada.": { en: "Offer deleted.", fr: "Offre supprimée.", es: "Oferta eliminada." },
  "← Voltar à página principal": { en: "← Back to homepage", fr: "← Retour à la page d’accueil", es: "← Volver a la página principal" },
  "Minha conta": { en: "My account", fr: "Mon compte", es: "Mi cuenta" },
  "Entrar na minha conta": { en: "Sign in to my account", fr: "Se connecter à mon compte", es: "Entrar en mi cuenta" },
  "CONECTAR PERCURSOS E OPORTUNIDADES": { en: "CONNECTING JOURNEYS AND OPPORTUNITIES", fr: "CONNECTER LES TRAJETS ET LES OPPORTUNITÉS", es: "CONECTAR RUTAS Y OPORTUNIDADES" },
  "Encomendas & Rotas": { en: "Deliveries & Routes", fr: "Colis & Trajets", es: "Envíos y rutas" },
  "Vai viajar e tem disponibilidade para levar uma encomenda? Partilhe o seu percurso. Quem estiver interessado poderá contactar diretamente consigo para combinar os detalhes.": { en: "Travelling and have room to carry a parcel? Share your route. Interested people can contact you directly to arrange the details.", fr: "Vous voyagez et pouvez transporter un colis ? Partagez votre trajet. Les personnes intéressées pourront vous contacter directement pour convenir des détails.", es: "¿Vas a viajar y tienes espacio para llevar un paquete? Comparte tu ruta. Las personas interesadas podrán contactarte directamente para acordar los detalles." },
  "Meios de transporte": { en: "Transport methods", fr: "Moyens de transport", es: "Medios de transporte" },
  "Como funciona": { en: "How it works", fr: "Comment ça marche", es: "Cómo funciona" },
  "O viajante publica a data, hora, percurso e contacto. A pessoa interessada contacta-o diretamente. Os dois combinam entre si as condições, o preço, a entrega e o pagamento.": { en: "The traveller publishes the date, time, route and contact details. Interested people contact them directly. Both parties agree on the conditions, price, delivery and payment.", fr: "Le voyageur publie la date, l’heure, le trajet et ses coordonnées. La personne intéressée le contacte directement. Les deux parties conviennent des conditions, du prix, de la remise et du paiement.", es: "El viajero publica la fecha, hora, ruta y contacto. La persona interesada le contacta directamente. Ambas partes acuerdan las condiciones, el precio, la entrega y el pago." },
  "O CaboVerde Conecta limita-se a divulgar as ofertas e facilitar o contacto. Não recebe nem transporta encomendas, não gere pagamentos e não acompanha acordos ou entregas. Confirme sempre se o meio de transporte e o operador aceitam a mercadoria.": { en: "CaboVerde Conecta only displays offers and facilitates contact. It does not receive or transport parcels, manage payments or oversee agreements or deliveries. Always confirm that the transport method and operator accept the goods.", fr: "CaboVerde Conecta se limite à publier les offres et à faciliter le contact. La plateforme ne reçoit ni ne transporte de colis, ne gère pas les paiements et ne supervise ni accords ni livraisons. Vérifiez toujours que le moyen de transport et l’opérateur acceptent la marchandise.", es: "CaboVerde Conecta se limita a mostrar ofertas y facilitar el contacto. No recibe ni transporta paquetes, no gestiona pagos ni supervisa acuerdos o entregas. Confirma siempre que el medio de transporte y el operador aceptan la mercancía." },
  "Publicar uma viagem": { en: "Publish a trip", fr: "Publier un trajet", es: "Publicar un viaje" },
  "A oferta ficará associada à sua conta.": { en: "The offer will be linked to your account.", fr: "L’offre sera associée à votre compte.", es: "La oferta estará vinculada a tu cuenta." },
  "Entre na sua conta para publicar uma viagem.": { en: "Sign in to publish a trip.", fr: "Connectez-vous pour publier un trajet.", es: "Inicia sesión para publicar un viaje." },
  "Meio de transporte": { en: "Transport method", fr: "Moyen de transport", es: "Medio de transporte" },
  "Origem": { en: "Origin", fr: "Départ", es: "Origen" },
  "Destino": { en: "Destination", fr: "Destination", es: "Destino" },
  "Pesquisar ou selecionar localidade": { en: "Search or select a location", fr: "Rechercher ou sélectionner un lieu", es: "Buscar o seleccionar localidad" },
  "Data da partida": { en: "Departure date", fr: "Date de départ", es: "Fecha de salida" },
  "Hora da partida": { en: "Departure time", fr: "Heure de départ", es: "Hora de salida" },
  "Data prevista de chegada": { en: "Expected arrival date", fr: "Date d’arrivée prévue", es: "Fecha prevista de llegada" },
  "Hora prevista de chegada": { en: "Expected arrival time", fr: "Heure d’arrivée prévue", es: "Hora prevista de llegada" },
  "Nome": { en: "Name", fr: "Nom", es: "Nombre" },
  "Como gostaria de ser identificado": { en: "How would you like to be identified?", fr: "Comment souhaitez-vous être identifié ?", es: "¿Cómo te gustaría ser identificado?" },
  "Telefone / WhatsApp": { en: "Phone / WhatsApp", fr: "Téléphone / WhatsApp", es: "Teléfono / WhatsApp" },
  "Disponibilidade ou observações (opcional)": { en: "Availability or notes (optional)", fr: "Disponibilité ou remarques (facultatif)", es: "Disponibilidad u observaciones (opcional)" },
  "Autorizo que o meu nome e contacto sejam apresentados publicamente nesta oferta para permitir o contacto direto.": { en: "I authorise my name and contact details to be displayed publicly in this offer so people can contact me directly.", fr: "J’autorise l’affichage public de mon nom et de mes coordonnées dans cette offre afin de permettre un contact direct.", es: "Autorizo que mi nombre y contacto se muestren públicamente en esta oferta para permitir el contacto directo." },
  "A guardar…": { en: "Saving…", fr: "Enregistrement…", es: "Guardando…" },
  "Publicar viagem": { en: "Publish trip", fr: "Publier le trajet", es: "Publicar viaje" },
  "Só publique contactos que aceita partilhar. Não envie artigos proibidos ou perigosos e confirme os limites e regras do operador.": { en: "Only publish contact details you agree to share. Do not send prohibited or dangerous items, and check the operator’s limits and rules.", fr: "Ne publiez que les coordonnées que vous acceptez de partager. N’envoyez pas d’articles interdits ou dangereux et vérifiez les limites et règles de l’opérateur.", es: "Publica solo los datos de contacto que aceptas compartir. No envíes artículos prohibidos o peligrosos y confirma los límites y normas del operador." },
  "Viagens disponíveis": { en: "Available trips", fr: "Trajets disponibles", es: "Viajes disponibles" },
  "Contacte diretamente a pessoa que publicou.": { en: "Contact the person who published the offer directly.", fr: "Contactez directement la personne qui a publié l’offre.", es: "Contacta directamente con la persona que publicó la oferta." },
  " ofertas": { en: " offers", fr: " offres", es: " ofertas" },
  "Filtrar transporte": { en: "Filter transport", fr: "Filtrer le transport", es: "Filtrar transporte" },
  "Filtrar origem": { en: "Filter origin", fr: "Filtrer le départ", es: "Filtrar origen" },
  "Filtrar destino": { en: "Filter destination", fr: "Filtrer la destination", es: "Filtrar destino" },
  "Todos": { en: "All", fr: "Tous", es: "Todos" },
  "A carregar viagens…": { en: "Loading trips…", fr: "Chargement des trajets…", es: "Cargando viajes…" },
  "Ainda não há viagens publicadas": { en: "No trips have been published yet", fr: "Aucun trajet n’a encore été publié", es: "Todavía no hay viajes publicados" },
  "Quando alguém publicar uma viagem, a oferta aparecerá aqui. Não mostramos viagens fictícias.": { en: "When someone publishes a trip, the offer will appear here. We do not show fictional trips.", fr: "Lorsqu’une personne publiera un trajet, l’offre apparaîtra ici. Nous n’affichons pas de trajets fictifs.", es: "Cuando alguien publique un viaje, la oferta aparecerá aquí. No mostramos viajes ficticios." },
  "VIAGEM DE ": { en: "TRIP BY ", fr: "TRAJET EN ", es: "VIAJE EN " },
  "ROTA PUBLICADA": { en: "ROUTE PUBLISHED", fr: "TRAJET PUBLIÉ", es: "RUTA PUBLICADA" },
  "Partida:": { en: "Departure:", fr: "Départ :", es: "Salida:" },
  "Chegada prevista:": { en: "Expected arrival:", fr: "Arrivée prévue :", es: "Llegada prevista:" },
  "Ligar": { en: "Call", fr: "Appeler", es: "Llamar" },
  "Encerrar oferta": { en: "Close offer", fr: "Clôturer l’offre", es: "Cerrar oferta" },
  "Eliminar rota (admin)": { en: "Delete route (admin)", fr: "Supprimer le trajet (admin)", es: "Eliminar ruta (admin)" },
  "Eliminar": { en: "Delete", fr: "Supprimer", es: "Eliminar" },
  "WhatsApp message": { en: "Hello, I saw your trip from ", fr: "Bonjour, j’ai vu votre trajet de ", es: "Hola, vi tu viaje de " },
  "Pretende encerrar esta oferta de viagem?": { en: "Do you want to close this travel offer?", fr: "Voulez-vous clôturer cette offre de trajet ?", es: "¿Quieres cerrar esta oferta de viaje?" },
  "ATENÇÃO: eliminar definitivamente esta rota de outro utilizador? Esta ação não pode ser anulada.": { en: "WARNING: permanently delete another user’s route? This action cannot be undone.", fr: "ATTENTION : supprimer définitivement le trajet d’un autre utilisateur ? Cette action est irréversible.", es: "ATENCIÓN: ¿eliminar definitivamente la ruta de otro usuario? Esta acción no se puede deshacer." },
  "Eliminar definitivamente esta oferta?": { en: "Permanently delete this offer?", fr: "Supprimer définitivement cette offre ?", es: "¿Eliminar definitivamente esta oferta?" },
  "Ex.: Tenho espaço para uma pequena encomenda. Condições a combinar diretamente.": { en: "E.g. I have room for a small parcel. Conditions to be agreed directly.", fr: "Ex. : J’ai de la place pour un petit colis. Conditions à convenir directement.", es: "Ej.: Tengo espacio para un paquete pequeño. Condiciones a acordar directamente." },
  "Autorizo que o meu nome e contacto sejam apresentados publicamente nesta oferta para permitir o contacto direto.": { en: "I authorise my name and contact details to be displayed publicly in this offer so people can contact me directly.", fr: "J’autorise l’affichage public de mon nom et de mes coordonnées dans cette offre afin de permettre un contact direct.", es: "Autorizo que mi nombre y contacto se muestren públicamente en esta oferta para permitir el contacto directo." },
  "Olá, vi a sua viagem de {origin} para {destination} no CaboVerde Conecta. Gostaria de combinar consigo os detalhes de uma encomenda. Ainda tem disponibilidade?": { en: "Hello, I saw your trip from {origin} to {destination} on CaboVerde Conecta. I’d like to discuss the details of a parcel. Are you still available?", fr: "Bonjour, j’ai vu votre trajet de {origin} à {destination} sur CaboVerde Conecta. Je souhaiterais convenir avec vous des détails d’un colis. Êtes-vous toujours disponible ?", es: "Hola, vi tu viaje de {origin} a {destination} en CaboVerde Conecta. Me gustaría acordar contigo los detalles de un paquete. ¿Sigues disponible?" },
  "CaboVerde Conecta é apenas uma plataforma de divulgação e contacto. Os utilizadores devem confirmar as regras de bagagem e transporte junto da companhia aérea, marítima ou do operador responsável. Para viagens de carro ou mota, o percurso pode ser local ou inter-ilhas, conforme a ligação disponível. Qualquer acordo, incluindo a confirmação da entrega, é feito diretamente entre as pessoas envolvidas, fora da plataforma.": { en: "CaboVerde Conecta is only a platform for publishing offers and making contact. Users should confirm baggage and transport rules with the airline, shipping company or responsible operator. Car and motorbike routes may be local or between islands, depending on available connections. Any agreement, including delivery confirmation, is made directly between the people involved, outside the platform.", fr: "CaboVerde Conecta est uniquement une plateforme de publication d’offres et de mise en contact. Les utilisateurs doivent vérifier les règles relatives aux bagages et au transport auprès de la compagnie aérienne, maritime ou de l’opérateur responsable. Les trajets en voiture ou à moto peuvent être locaux ou inter-îles, selon les liaisons disponibles. Tout accord, y compris la confirmation de la remise, est conclu directement entre les personnes concernées, en dehors de la plateforme.", es: "CaboVerde Conecta es solo una plataforma para publicar ofertas y facilitar el contacto. Los usuarios deben confirmar las normas de equipaje y transporte con la aerolínea, naviera u operador responsable. Las rutas en coche o moto pueden ser locales o entre islas, según las conexiones disponibles. Cualquier acuerdo, incluida la confirmación de la entrega, se realiza directamente entre las personas implicadas, fuera de la plataforma." }
};
type Props = { user: User | null; isAdmin: boolean; onAuthClick: () => void; language?: RouteLanguage };

export default function ConectaEncomendasRotas({ user, isAdmin, onAuthClick, language = "pt" }: Props) {
  const t = (value: string) => language === "pt" ? value : translations[value]?.[language] ?? value;
  const [offers, setOffers] = useState<TravelOffer[]>([]);
  const [mode, setMode] = useState<TravelMode>("Avião");
  const [origin, setOrigin] = useState(""); const [destination, setDestination] = useState("");
  const [date, setDate] = useState(""); const [time, setTime] = useState("");
  const [arrivalDate, setArrivalDate] = useState(""); const [arrivalTime, setArrivalTime] = useState("");
  const [name, setName] = useState(user?.user_metadata?.full_name || "");
  const [phone, setPhone] = useState(""); const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [filterMode, setFilterMode] = useState("Todos"); const [filterOrigin, setFilterOrigin] = useState(""); const [filterDestination, setFilterDestination] = useState("");
  const [notice, setNotice] = useState(""); const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loadOffers() {
    setLoading(true);
    const { data, error } = await supabase.from("travel_offers").select("id,owner_id,mode,origin,destination,travel_date,travel_time,arrival_date,arrival_time,display_name,phone,notes,status,created_at").in("status", ["open", "received"]).order("arrival_date", { ascending: true }).order("arrival_time", { ascending: true });
    if (error) setNotice(t("Não foi possível carregar as viagens neste momento. Tente novamente."));
    else setOffers((data ?? []) as TravelOffer[]);
    setLoading(false);
  }

  useEffect(() => { void loadOffers(); }, []);
  useEffect(() => { if (user?.user_metadata?.full_name && !name) setName(user.user_metadata.full_name); }, [user]);

  const filtered = useMemo(() => offers.filter(o =>
    (filterMode === "Todos" || o.mode === filterMode) &&
    o.origin.toLowerCase().includes(filterOrigin.toLowerCase()) &&
    o.destination.toLowerCase().includes(filterDestination.toLowerCase())
  ), [offers, filterMode, filterOrigin, filterDestination]);

  async function publish(e: React.FormEvent) {
    e.preventDefault();
    // Recheck the persisted Supabase session in case the parent auth state is still catching up.
    const { data: { session } } = await supabase.auth.getSession();
    const currentUser = user ?? session?.user ?? null;
    if (!currentUser) { setNotice(t("A sua sessão não está ativa. Entre na sua conta para publicar uma viagem.")); onAuthClick(); return; }
    if (!origin.trim() || !destination.trim() || origin.trim().toLowerCase() === destination.trim().toLowerCase() || !date || !time || !arrivalDate || !arrivalTime || !name.trim() || !phone.trim() || !consent) {
      setNotice(t("Preencha os campos obrigatórios, indique localidades diferentes e autorize a divulgação do contacto.")); return;
    }
    if (arrivalDate < date || (arrivalDate === date && arrivalTime <= time)) { setNotice(t("A data e hora previstas de chegada devem ser posteriores à partida.")); return; }
    setBusy(true); setNotice("");
    const { error } = await supabase.from("travel_offers").insert({
      owner_id: currentUser.id, mode, origin: origin.trim(), destination: destination.trim(),
      travel_date: date, travel_time: time, arrival_date: arrivalDate, arrival_time: arrivalTime, display_name: name.trim(), phone: phone.trim(),
      notes: notes.trim(), contact_consent: true, status: "open",
    });
    setBusy(false);
    if (error) { setNotice(t("Não foi possível publicar a viagem. Verifique a sessão e tente novamente.")); return; }
    setNotice(t("Viagem publicada com sucesso."));
    setOrigin(""); setDestination(""); setDate(""); setTime(""); setArrivalDate(""); setArrivalTime(""); setPhone(""); setNotes(""); setConsent(false);
    await loadOffers();
  }


  async function closeOffer(offer: TravelOffer) {
    if (!user || offer.owner_id !== user.id || offer.status !== "open") return;
    if (!window.confirm(t("Pretende encerrar esta oferta de viagem?"))) return;
    const { error } = await supabase.from("travel_offers").update({ status: "closed", updated_at: new Date().toISOString() }).eq("id", offer.id).eq("owner_id", user.id);
    if (error) setNotice(t("Não foi possível encerrar a oferta."));
    else { setNotice(t("Oferta encerrada.")); await loadOffers(); }
  }

  async function deleteOffer(offer: TravelOffer) {
    if (!user || (!isAdmin && offer.owner_id !== user.id)) return;
    if (!window.confirm(isAdmin && offer.owner_id !== user.id ? t("ATENÇÃO: eliminar definitivamente esta rota de outro utilizador? Esta ação não pode ser anulada.") : t("Eliminar definitivamente esta oferta?"))) return;
    let query = supabase.from("travel_offers").delete().eq("id", offer.id);
    if (!isAdmin) query = query.eq("owner_id", user.id);
    const { error } = await query;
    if (error) setNotice(t("Não foi possível eliminar a oferta."));
    else { setNotice(t("Oferta eliminada.")); await loadOffers(); }
  }

  const digits = (value: string) => value.replace(/[^0-9]/g, "");
  const whatsappNumber = (value: string) => { const normalized = digits(value); if (normalized.startsWith("00238")) return normalized.slice(2); return normalized.startsWith("238") ? normalized : normalized.length === 7 ? `238${normalized}` : normalized; };
  const modeImage = (value: TravelMode) => travelModes.find(item => item.name === value)?.image;

  return <main style={{ minHeight: "100vh", background: "#0B1220", color: "#F8FAFC", fontFamily: "system-ui, -apple-system, sans-serif", padding: "clamp(16px,4vw,42px)" }}>
    <div style={{ maxWidth: 1180, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <a href="/" style={{ color: "#93C5FD", textDecoration: "none", fontSize: 14, fontWeight: 650 }}>{t("← Voltar à página principal")}</a>
        <button type="button" onClick={onAuthClick} style={{ padding: "10px 16px", borderRadius: 10, border: "1px solid rgba(96,165,250,.5)", background: "#1D4ED8", color: "#fff", fontWeight: 800, cursor: "pointer" }}>{user ? t("Minha conta") : t("Entrar na minha conta")}</button>
      </div>
      <header style={{ padding: "38px 0 28px" }}>
        <div style={{ color: "#60A5FA", fontSize: 12, fontWeight: 800, letterSpacing: "0.13em" }}>{t("CONECTAR PERCURSOS E OPORTUNIDADES")}</div>
        <h1 style={{ margin: "12px 0 10px", color: "#F8FAFC", fontSize: "clamp(2rem,5vw,3.25rem)", lineHeight: 1.08, letterSpacing: "-.035em", fontWeight: 850 }}>{t("Encomendas & Rotas")}</h1>
        <p style={{ ...muted, maxWidth: 760, fontSize: "1.05rem", lineHeight: 1.75, margin: 0 }}>{t("Vai viajar e tem disponibilidade para levar uma encomenda? Partilhe o seu percurso. Quem estiver interessado poderá contactar diretamente consigo para combinar os detalhes.")}</p>
      </header>

      <section aria-label={t("Meios de transporte")} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,210px),1fr))", gap: 15, marginBottom: 26 }}>
        {travelModes.map(item => <button key={item.name} type="button" onClick={() => setMode(item.name)} aria-pressed={mode === item.name} style={{ ...panel, padding: 0, overflow: "hidden", textAlign: "left", cursor: "pointer", border: mode === item.name ? "2px solid #60A5FA" : "1px solid rgba(181,195,216,.18)", boxShadow: mode === item.name ? "0 0 0 3px rgba(96,165,250,.13)" : panel.boxShadow, color: "#F8FAFC", fontFamily: "inherit" }}>
          <div style={{ height: 126, overflow: "hidden", background: "#151F33" }}><img src={item.image} alt={item.name} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div>
          <div style={{ padding: "13px 15px 15px" }}><div style={{ fontSize: 16, fontWeight: 800 }}>{t(item.name)}</div><div style={{ ...muted, fontSize: 12, marginTop: 4 }}>{t(item.description)}</div></div>
        </button>)}
      </section>

      <section style={{ ...panel, padding: "20px clamp(16px,3vw,26px)", marginBottom: 26 }}>
        <h2 style={{ margin: "0 0 8px", fontSize: 21, fontWeight: 800, letterSpacing: "-.02em" }}>{t("Como funciona")}</h2>
        <p style={{ ...muted, lineHeight: 1.7, margin: 0 }}>{t("O viajante publica a data, hora, percurso e contacto. A pessoa interessada contacta-o diretamente. Os dois combinam entre si as condições, o preço, a entrega e o pagamento.")}</p>
        <p style={{ color: "#FCD34D", lineHeight: 1.65, margin: "11px 0 0", fontWeight: 650, fontSize: 13 }}>{t("O CaboVerde Conecta limita-se a divulgar as ofertas e facilitar o contacto. Não recebe nem transporta encomendas, não gere pagamentos e não acompanha acordos ou entregas. Confirme sempre se o meio de transporte e o operador aceitam a mercadoria.")}</p>
      </section>

      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: 22, alignItems: "start" }}>
        <form onSubmit={publish} style={{ ...panel, padding: "22px clamp(16px,3vw,24px)" }}>
          <h2 style={{ margin: "0 0 5px", fontSize: 21, fontWeight: 800, letterSpacing: "-.02em" }}>{t("Publicar uma viagem")}</h2>
          <p style={{ ...muted, margin: "0 0 19px", fontSize: 13, lineHeight: 1.6 }}>{user ? t("A oferta ficará associada à sua conta.") : t("Entre na sua conta para publicar uma viagem.")}</p>
          <label style={label}>{t("Meio de transporte")}<select value={mode} onChange={e => setMode(e.target.value as TravelMode)} style={field}>{travelModes.map(item => <option key={item.name} value={item.name}>{t(item.name)}</option>)}</select></label>
          <datalist id="cabo-verde-localidades">{caboVerdeLocations.map(location => <option key={location} value={location} />)}</datalist>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: 12, marginTop: 14 }}>
            <label style={label}>{t("Origem")}<input required list="cabo-verde-localidades" maxLength={100} value={origin} onChange={e => setOrigin(e.target.value)} placeholder={t("Pesquisar ou selecionar localidade")} style={field} /></label>
            <label style={label}>{t("Destino")}<input required list="cabo-verde-localidades" maxLength={100} value={destination} onChange={e => setDestination(e.target.value)} placeholder={t("Pesquisar ou selecionar localidade")} style={field} /></label>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: 12, marginTop: 14 }}>
            <label style={label}>{t("Data da partida")}<input required type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={e => setDate(e.target.value)} style={field} /></label>
            <label style={label}>{t("Hora da partida")}<input required type="time" value={time} onChange={e => setTime(e.target.value)} style={field} /></label>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))", gap: 12, marginTop: 14 }}>
            <label style={label}>{t("Data prevista de chegada")}<input required type="date" min={date || new Date().toISOString().slice(0,10)} value={arrivalDate} onChange={e => setArrivalDate(e.target.value)} style={field} /></label>
            <label style={label}>{t("Hora prevista de chegada")}<input required type="time" value={arrivalTime} onChange={e => setArrivalTime(e.target.value)} style={field} /></label>
          </div>
          <label style={{ ...label, marginTop: 14 }}>{t("Nome")}<input required maxLength={80} value={name} onChange={e => setName(e.target.value)} placeholder={t("Como gostaria de ser identificado")} style={field} /></label>
          <label style={{ ...label, marginTop: 14 }}>{t("Telefone / WhatsApp")}<input required type="tel" maxLength={24} value={phone} onChange={e => setPhone(e.target.value)} placeholder="+238 ..." style={field} /></label>
          <label style={{ ...label, marginTop: 14 }}>{t("Disponibilidade ou observações (opcional)")}<textarea maxLength={400} value={notes} onChange={e => setNotes(e.target.value)} placeholder={t("Ex.: Tenho espaço para uma pequena encomenda. Condições a combinar diretamente.")} rows={3} style={{ ...field, resize: "vertical" }} /></label>
          <label style={{ display: "flex", alignItems: "flex-start", gap: 9, marginTop: 15, color: "#D7E6F4", fontSize: 12, lineHeight: 1.55 }}>
            <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} style={{ marginTop: 2 }} />
            {t("Autorizo que o meu nome e contacto sejam apresentados publicamente nesta oferta para permitir o contacto direto.")}
          </label>
          <button type="submit" disabled={busy} style={{ width: "100%", marginTop: 18, padding: "13px 16px", borderRadius: 10, border: 0, background: busy ? "#475569" : "linear-gradient(135deg,#2563EB,#1D4ED8)", color: "#fff", fontWeight: 800, cursor: busy ? "wait" : "pointer", fontSize: 14, fontFamily: "inherit", boxShadow: "0 8px 18px rgba(37,99,235,.22)" }}>{busy ? t("A guardar…") : t("Publicar viagem")}</button>
          {!user && <button type="button" onClick={onAuthClick} style={{ width: "100%", marginTop: 9, padding: 12, borderRadius: 10, border: "1px solid rgba(181,195,216,.25)", background: "#151F33", color: "#E2E8F0", fontWeight: 700, cursor: "pointer" }}>{t("Entrar na minha conta")}</button>}
          {notice && <p role="status" style={{ color: "#BFDBFE", fontSize: 13, lineHeight: 1.55, marginBottom: 0 }}>{notice}</p>}
          <p style={{ color: "#94A3B8", fontSize: 12, lineHeight: 1.55, marginBottom: 0 }}>{t("Só publique contactos que aceita partilhar. Não envie artigos proibidos ou perigosos e confirme os limites e regras do operador.")}</p>
        </form>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 10, flexWrap: "wrap" }}>
            <div><h2 style={{ fontSize: 21, fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 5px" }}>{t("Viagens disponíveis")}</h2><p style={{ ...muted, fontSize: 13, margin: 0 }}>{t("Contacte diretamente a pessoa que publicou.")}</p></div>
            <span style={{ color: "#94A3B8", fontSize: 12 }}>{filtered.length}{t(" ofertas")}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 10, margin: "15px 0" }}>
            <select aria-label={t("Filtrar transporte")} value={filterMode} onChange={e => setFilterMode(e.target.value)} style={field}><option value="Todos">{t("Todos")}</option>{travelModes.map(item => <option key={item.name} value={item.name}>{t(item.name)}</option>)}</select>
            <input aria-label={t("Filtrar origem")} list="cabo-verde-localidades" value={filterOrigin} onChange={e => setFilterOrigin(e.target.value)} placeholder={t("Filtrar origem")} style={field} />
            <input aria-label={t("Filtrar destino")} list="cabo-verde-localidades" value={filterDestination} onChange={e => setFilterDestination(e.target.value)} placeholder={t("Filtrar destino")} style={{ ...field, gridColumn: "1 / -1" }} />
          </div>
          {loading ? <div style={{ ...panel, padding: 25, textAlign: "center", ...muted }}>{t("A carregar viagens…")}</div> : filtered.length === 0 ? <div style={{ ...panel, borderStyle: "dashed", padding: 25, textAlign: "center" }}><h3 style={{ margin: "0 0 7px", fontSize: 17 }}>{t("Ainda não há viagens publicadas")}</h3><p style={{ ...muted, margin: 0, lineHeight: 1.6, fontSize: 13 }}>{t("Quando alguém publicar uma viagem, a oferta aparecerá aqui. Não mostramos viagens fictícias.")}</p></div> :
            <div style={{ display: "grid", gap: 13 }}>{filtered.map(o => <article key={o.id} style={{ ...panel, overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 13, padding: 14, borderBottom: "1px solid rgba(181,195,216,.13)" }}>
                <img src={modeImage(o.mode)} alt="" style={{ width: 76, height: 58, objectFit: "cover", borderRadius: 9 }} />
                <div style={{ flex: 1 }}><div style={{ color: "#93C5FD", fontWeight: 800, fontSize: 12, letterSpacing: ".06em" }}>{t("VIAGEM DE ")}{t(o.mode).toUpperCase()}</div><div style={{ color: "#BFDBFE", fontWeight: 750, fontSize: 12, marginTop: 5 }}>{t("ROTA PUBLICADA")}</div></div>
              </div>
              <div style={{ padding: 17 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", margin: "0 0 12px" }}><strong style={{ fontSize: 18 }}>{o.origin}</strong><span style={{ color: "#60A5FA" }}>→</span><strong style={{ fontSize: 18 }}>{o.destination}</strong></div>
                <div style={{ ...muted, fontSize: 13, lineHeight: 1.9 }}>{t("Partida:")} {o.travel_date} · {o.travel_time.slice(0,5)}<br />{t("Chegada prevista:")} {o.arrival_date} · {o.arrival_time.slice(0,5)}<br />{o.display_name}{o.notes && <><br />{o.notes}</>}</div>
                {<div style={{ display: "flex", gap: 9, marginTop: 15, flexWrap: "wrap" }}>
                  <a href={`https://wa.me/${whatsappNumber(o.phone)}?text=${encodeURIComponent(t("Olá, vi a sua viagem de {origin} para {destination} no CaboVerde Conecta. Gostaria de combinar consigo os detalhes de uma encomenda. Ainda tem disponibilidade?").replace("{origin}", o.origin).replace("{destination}", o.destination))}`} target="_blank" rel="noreferrer" style={{ flex: 1, minWidth: 125, textAlign: "center", padding: 11, borderRadius: 9, background: "#16865B", color: "#fff", textDecoration: "none", fontWeight: 750, fontSize: 13 }}>WhatsApp</a>
                  <a href={`tel:${o.phone}`} style={{ flex: 1, minWidth: 100, textAlign: "center", padding: 11, borderRadius: 9, background: "#243B5A", border: "1px solid rgba(181,195,216,.16)", color: "#fff", textDecoration: "none", fontWeight: 750, fontSize: 13 }}>{t("Ligar")}</a>
                </div>}
                {user && ((o.owner_id === user.id && o.status === "open") || isAdmin) && <div style={{ display: "flex", gap: 8, marginTop: 12 }}>{o.owner_id === user.id && o.status === "open" && <button type="button" onClick={() => void closeOffer(o)} style={{ flex: 1, padding: 9, borderRadius: 8, background: "#243B5A", border: "1px solid rgba(181,195,216,.2)", color: "#fff", cursor: "pointer" }}>{t("Encerrar oferta")}</button>}<button type="button" onClick={() => void deleteOffer(o)} style={{ padding: 9, borderRadius: 8, background: "#451A1A", border: "1px solid rgba(248,113,113,.25)", color: "#FECACA", cursor: "pointer" }}>{isAdmin && o.owner_id !== user.id ? t("Eliminar rota (admin)") : t("Eliminar")}</button></div>}
              </div>
            </article>)}</div>}
          {notice && <p role="status" style={{ color: "#BFDBFE", fontSize: 13, lineHeight: 1.55 }}>{notice}</p>}
        </div>
      </section>
      <footer style={{ marginTop: 32, paddingTop: 18, borderTop: "1px solid rgba(181,195,216,.16)", color: "#94A3B8", fontSize: 12, lineHeight: 1.7 }}>
        {t("CaboVerde Conecta é apenas uma plataforma de divulgação e contacto. Os utilizadores devem confirmar as regras de bagagem e transporte junto da companhia aérea, marítima ou do operador responsável. Para viagens de carro ou mota, o percurso pode ser local ou inter-ilhas, conforme a ligação disponível. Qualquer acordo, incluindo a confirmação da entrega, é feito diretamente entre as pessoas envolvidas, fora da plataforma.")}
      </footer>
    </div>
  </main>;
}

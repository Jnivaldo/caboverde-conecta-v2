import React, { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabase";
import PushNotificationControl from "./PushNotificationControl";

type NotificationRow = {
  id: string;
  notification_type: "listing" | "procurement" | "offer" | "admin" | "payment";
  title: string;
  message: string;
  target_path: string;
  entity_id: string | null;
  created_at: string;
  read_at: string | null;
};

type NotificationLanguage = "pt" | "en" | "fr" | "es";
const translations: Record<string, Partial<Record<Exclude<NotificationLanguage, "pt">, string>>> = {
  "Não foi possível carregar as notificações.": { en: "Could not load notifications.", fr: "Impossible de charger les notifications.", es: "No se pudieron cargar las notificaciones." },
  "Não foi possível carregar as notificações. Verifique a ligação e tente novamente.": { en: "Could not load notifications. Check your connection and try again.", fr: "Impossible de charger les notifications. Vérifiez votre connexion et réessayez.", es: "No se pudieron cargar las notificaciones. Comprueba la conexión e inténtalo de nuevo." },
  "Não foi possível atualizar esta notificação. Tente novamente.": { en: "Could not update this notification. Please try again.", fr: "Impossible de mettre à jour cette notification. Veuillez réessayer.", es: "No se pudo actualizar esta notificación. Inténtalo de nuevo." },
  "Não foi possível marcar todas como lidas. Tente novamente.": { en: "Could not mark all notifications as read. Please try again.", fr: "Impossible de marquer toutes les notifications comme lues. Veuillez réessayer.", es: "No se pudieron marcar todas como leídas. Inténtalo de nuevo." },
  "Não existem mensagens lidas nesta lista para eliminar.": { en: "There are no read messages in this list to delete.", fr: "Aucun message lu à supprimer dans cette liste.", es: "No hay mensajes leídos en esta lista para eliminar." },
  "Eliminar todas as notificações já lidas? Esta ação não pode ser anulada. As mensagens por ler serão mantidas.": { en: "Delete all notifications already read? This action cannot be undone. Unread messages will be kept.", fr: "Supprimer toutes les notifications déjà lues ? Cette action est irréversible. Les messages non lus seront conservés.", es: "¿Eliminar todas las notificaciones ya leídas? Esta acción no se puede deshacer. Los mensajes sin leer se conservarán." },
  " mensagem lida eliminada.": { en: " read message deleted.", fr: " message lu supprimé.", es: " mensaje leído eliminado." },
  " mensagens lidas eliminadas.": { en: " read messages deleted.", fr: " messages lus supprimés.", es: " mensajes leídos eliminados." },
  "Não foi possível eliminar mensagens lidas. Verifique as permissões da conta.": { en: "Could not delete read messages. Check account permissions.", fr: "Impossible de supprimer les messages lus. Vérifiez les autorisations du compte.", es: "No se pudieron eliminar los mensajes leídos. Comprueba los permisos de la cuenta." },
  "Não foi possível eliminar as mensagens lidas. Tente novamente.": { en: "Could not delete read messages. Please try again.", fr: "Impossible de supprimer les messages lus. Veuillez réessayer.", es: "No se pudieron eliminar los mensajes leídos. Inténtalo de nuevo." },
  "Notificações": { en: "Notifications", fr: "Notifications", es: "Notificaciones" },
  "Inicie sessão para consultar notificações": { en: "Sign in to view notifications", fr: "Connectez-vous pour consulter les notifications", es: "Inicia sesión para consultar las notificaciones" },
  "As suas notificações": { en: "Your notifications", fr: "Vos notifications", es: "Tus notificaciones" },
  "Avisos": { en: "Alerts", fr: "Alertes", es: "Avisos" },
  "Centro de notificações": { en: "Notification centre", fr: "Centre de notifications", es: "Centro de notificaciones" },
  " por ler": { en: " unread", fr: " non lu(s)", es: " sin leer" },
  "Tudo em dia": { en: "All caught up", fr: "Tout est à jour", es: "Todo al día" },
  "Marcar todas como lidas": { en: "Mark all as read", fr: "Tout marquer comme lu", es: "Marcar todas como leídas" },
  "A eliminar…": { en: "Deleting…", fr: "Suppression…", es: "Eliminando…" },
  "Eliminar lidas": { en: "Delete read", fr: "Supprimer les lues", es: "Eliminar leídas" },
  "Fechar notificações": { en: "Close notifications", fr: "Fermer les notifications", es: "Cerrar notificaciones" },
  "Entre na sua conta para receber avisos sobre os seus anúncios e pedidos.": { en: "Sign in to receive alerts about your listings and requests.", fr: "Connectez-vous pour recevoir des alertes concernant vos annonces et demandes.", es: "Inicia sesión para recibir avisos sobre tus anuncios y solicitudes." },
  "A carregar notificações…": { en: "Loading notifications…", fr: "Chargement des notifications…", es: "Cargando notificaciones…" },
  "Ainda não tem notificações. Avisaremos quando houver novidades.": { en: "You have no notifications yet. We’ll let you know when there’s news.", fr: "Vous n’avez pas encore de notifications. Nous vous informerons des nouveautés.", es: "Todavía no tienes notificaciones. Te avisaremos cuando haya novedades." },
  "Atualização automática quando chega um novo aviso.": { en: "Automatically updated when a new alert arrives.", fr: "Mise à jour automatique à l’arrivée d’une nouvelle alerte.", es: "Actualización automática cuando llega un nuevo aviso." }
};

type Props = {
  language?: NotificationLanguage;
  userId: string | null;
  onNavigate: (tab: "account" | "requests" | "admin") => void;
};

const palette: Record<NotificationRow["notification_type"], string> = {
  listing: "#60A5FA",
  procurement: "#38D6A0",
  offer: "#C084FC",
  admin: "#FBBF24",
  payment: "#34D399",
};

const timeLabel = (value: string, language: NotificationLanguage) => {
  const date = new Date(value);
  return date.toLocaleString(language === "en" ? "en-GB" : language === "fr" ? "fr-FR" : language === "es" ? "es-ES" : "pt-PT", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
};

export default function NotificationCenter({ userId, onNavigate, language = "pt" }: Props) {
  const t = (value: string) => language === "pt" ? value : translations[value]?.[language] ?? value;
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [unreadCount, setUnreadCount] = useState(0);
  const [deletingRead, setDeletingRead] = useState(false);
  const requestSequence = useRef(0);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const loadNotifications = useCallback(async () => {
    const requestId = ++requestSequence.current;
    if (!userId) {
      setItems([]);
      setUnreadCount(0);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const [listResult, countResult] = await Promise.all([
        supabase.from("user_notifications")
          .select("id, notification_type, title, message, target_path, entity_id, created_at, read_at")
          .eq("user_id", userId).order("created_at", { ascending: false }).limit(20),
        supabase.from("user_notifications")
          .select("id", { count: "exact", head: true }).eq("user_id", userId).is("read_at", null),
      ]);
      if (requestId !== requestSequence.current) return;
      if (listResult.error || countResult.error) {
        const error = listResult.error || countResult.error;
        setFeedback(t("Não foi possível carregar as notificações."));
        console.error("Falha ao carregar notificações:", error?.message);
      } else {
        setItems((listResult.data ?? []) as NotificationRow[]);
        setUnreadCount(countResult.count ?? 0);
        setFeedback("");
      }
    } catch (error) {
      if (requestId !== requestSequence.current) return;
      setFeedback(t("Não foi possível carregar as notificações. Verifique a ligação e tente novamente."));
      console.error("Falha inesperada ao carregar notificações:", error);
    } finally {
      if (requestId === requestSequence.current) setLoading(false);
    }
  }, [userId, language]);

  useEffect(() => {
    setItems([]);
    setUnreadCount(0);
    setFeedback("");
    void loadNotifications();
    if (!userId) return;
    const channel = supabase
      .channel("user-notifications-" + userId)
      .on("postgres_changes", {
        event: "*",
        schema: "public",
        table: "user_notifications",
        filter: "user_id=eq." + userId,
      }, () => { void loadNotifications(); })
      .subscribe();
    return () => { void supabase.removeChannel(channel); };
  }, [userId, loadNotifications]);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  async function markRead(id: string) {
    if (!userId) return;
    const now = new Date().toISOString();
    setItems((current) => current.map((item) => item.id === id ? { ...item, read_at: now } : item));
    setUnreadCount((count) => Math.max(0, count - 1));
    try {
      const { error } = await supabase.from("user_notifications")
        .update({ read_at: now }).eq("id", id).eq("user_id", userId);
      if (error) throw error;
      setFeedback("");
    } catch (error) {
      console.error("Falha ao marcar notificação como lida:", error);
      setFeedback(t("Não foi possível atualizar esta notificação. Tente novamente."));
      await loadNotifications();
    }
  }

  async function markAllRead() {
    if (!userId || unreadCount === 0) return;
    const now = new Date().toISOString();
    setItems((current) => current.map((item) => item.read_at ? item : { ...item, read_at: now }));
    setUnreadCount(0);
    try {
      const { error } = await supabase.from("user_notifications")
        .update({ read_at: now }).eq("user_id", userId).is("read_at", null);
      if (error) throw error;
      setFeedback("");
    } catch (error) {
      console.error("Falha ao marcar todas as notificações como lidas:", error);
      setFeedback(t("Não foi possível marcar todas como lidas. Tente novamente."));
      await loadNotifications();
    }
  }

  async function deleteReadNotifications() {
    if (!userId || deletingRead) return;
    const readCount = items.filter((item) => Boolean(item.read_at)).length;
    if (readCount === 0) {
      setFeedback(t("Não existem mensagens lidas nesta lista para eliminar."));
      return;
    }
    const confirmed = window.confirm(t("Eliminar todas as notificações já lidas? Esta ação não pode ser anulada. As mensagens por ler serão mantidas."));
    if (!confirmed) return;

    setDeletingRead(true);
    setFeedback("");
    try {
      const { data, error } = await supabase.from("user_notifications")
        .delete()
        .eq("user_id", userId)
        .not("read_at", "is", null)
        .select("id");
      if (error) throw error;
      const deletedIds = new Set((data ?? []).map((row) => String(row.id)));
      setItems((current) => current.filter((item) => !deletedIds.has(item.id)));
      setFeedback(deletedIds.size
        ? deletedIds.size + (deletedIds.size === 1 ? t(" mensagem lida eliminada.") : t(" mensagens lidas eliminadas."))
        : t("Não foi possível eliminar mensagens lidas. Verifique as permissões da conta."));
    } catch (error) {
      console.error("Falha ao eliminar notificações lidas:", error);
      setFeedback(t("Não foi possível eliminar as mensagens lidas. Tente novamente."));
      await loadNotifications();
    } finally {
      setDeletingRead(false);
    }
  }

  function openNotification(item: NotificationRow) {
    if (!item.read_at) void markRead(item.id);
    const match = item.target_path.match(/tab=(account|requests|admin)/);
    if (match) onNavigate(match[1] as "account" | "requests" | "admin");
    setOpen(false);
  }

  return (
    <div ref={panelRef} style={{ position: "relative", flex: "0 0 auto" }}>
      <button
        type="button"
        onClick={() => { setOpen((value) => !value); if (!open) void loadNotifications(); }}
        aria-expanded={open}
        aria-label={userId ? t("Notificações") : t("Inicie sessão para consultar notificações")}
        title={userId ? t("As suas notificações") : t("Inicie sessão para consultar notificações")}
        style={{
          position: "relative", display: "inline-flex", alignItems: "center", gap: ".5rem",
          padding: ".55rem .78rem", borderRadius: 999, border: "1px solid rgba(96,165,250,.42)",
          background: "#15233A", color: "#EAF2FF", cursor: "pointer", fontWeight: 750, fontSize: ".8rem",
          whiteSpace: "nowrap",
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></svg>
        Avisos
        {unreadCount > 0 && <span aria-live="polite" aria-atomic="true" style={{ minWidth: 19, height: 19, display: "grid", placeItems: "center", padding: "0 4px", borderRadius: 99, background: "#FACC15", color: "#172033", fontSize: ".68rem", fontWeight: 900, boxShadow: "0 0 0 2px #15233A" }}>{unreadCount > 99 ? "99+" : unreadCount}</span>}
      </button>

      {open && (
        <section
          aria-label={t("Centro de notificações")}
          style={{
            position: "absolute", top: "calc(100% + 10px)", right: 0, zIndex: 100,
            width: "min(390px, calc(100vw - 28px))", maxHeight: "min(70vh, 560px)",
            overflow: "hidden", display: "flex", flexDirection: "column",
            border: "1px solid rgba(96,165,250,.38)", borderRadius: 15,
            background: "#0D1729", boxShadow: "0 22px 60px rgba(0,0,0,.58)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".6rem", padding: ".9rem 1rem", borderBottom: "1px solid rgba(181,195,216,.15)" }}>
            <div>
              <strong style={{ color: "#F8FAFC", fontSize: ".96rem" }}>{t("Centro de notificações")}</strong>
              <div style={{ color: "#9FB0C8", fontSize: ".72rem", marginTop: 2 }}>{unreadCount ? unreadCount + t(" por ler") : t("Tudo em dia")}</div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-end", alignItems: "center", gap: ".45rem" }}>
              {unreadCount > 0 && <button type="button" onClick={() => void markAllRead()} style={{ border: 0, background: "transparent", color: "#8EC5FF", fontSize: ".72rem", fontWeight: 750, cursor: "pointer" }}>{t("Marcar todas como lidas")}</button>}
              {items.some((item) => Boolean(item.read_at)) && <button type="button" disabled={deletingRead} onClick={() => void deleteReadNotifications()} style={{ border: "1px solid rgba(248,113,113,.35)", borderRadius: 7, background: "rgba(127,29,29,.2)", color: "#FCA5A5", padding: ".3rem .48rem", fontSize: ".7rem", fontWeight: 750, cursor: deletingRead ? "wait" : "pointer", opacity: deletingRead ? .65 : 1 }}>{deletingRead ? t("A eliminar…") : t("Eliminar lidas")}</button>}
              <button type="button" aria-label={t("Fechar notificações")} onClick={() => setOpen(false)} style={{ border: "1px solid rgba(181,195,216,.2)", borderRadius: 7, background: "#18263D", color: "#E2E8F0", padding: ".2rem .48rem", cursor: "pointer" }}>×</button>
            </div>
          </div>
          {userId && <div style={{ padding: ".65rem .8rem", borderBottom: "1px solid rgba(181,195,216,.12)" }}><PushNotificationControl userId={userId} language={language} /></div>}
          {!userId ? (
            <div style={{ padding: "1.2rem", color: "#B5C3D8", fontSize: ".84rem" }}>{t("Entre na sua conta para receber avisos sobre os seus anúncios e pedidos.")}</div>
          ) : loading && items.length === 0 ? (
            <div style={{ padding: "1.2rem", color: "#B5C3D8", fontSize: ".84rem" }}>{t("A carregar notificações…")}</div>
          ) : items.length === 0 ? (
            <div style={{ padding: "1.3rem 1rem", color: "#B5C3D8", fontSize: ".84rem", textAlign: "center" }}>
              <div style={{ fontSize: "1.8rem", marginBottom: ".35rem" }}>✦</div>
              {t("Ainda não tem notificações. Avisaremos quando houver novidades.")}
            </div>
          ) : (
            <div style={{ overflowY: "auto", padding: ".45rem", display: "grid", gap: ".35rem" }}>
              {items.map((item) => {
                const accent = palette[item.notification_type] || "#60A5FA";
                return (
                  <button key={item.id} type="button" onClick={() => openNotification(item)}
                    style={{
                      width: "100%", textAlign: "left", display: "grid", gap: ".28rem",
                      padding: ".75rem .8rem", borderRadius: 10, cursor: "pointer",
                      border: "1px solid " + (item.read_at ? "rgba(181,195,216,.12)" : accent),
                      borderLeft: "4px solid " + accent,
                      background: item.read_at ? "rgba(21,31,51,.55)" : "rgba(30,58,95,.42)",
                      color: "#F8FAFC",
                    }}>
                    <span style={{ display: "flex", justifyContent: "space-between", gap: ".5rem", alignItems: "center" }}>
                      <strong style={{ fontSize: ".82rem" }}>{item.title}</strong>
                      {!item.read_at && <span style={{ width: 7, height: 7, flex: "0 0 auto", borderRadius: 99, background: accent }} />}
                    </span>
                    <span style={{ color: "#C5D2E3", fontSize: ".77rem", lineHeight: 1.45 }}>{item.message}</span>
                    <span style={{ color: "#8296B2", fontSize: ".67rem" }}>{timeLabel(item.created_at, language)}</span>
                  </button>
                );
              })}
            </div>
          )}
          {feedback && <div role="status" style={{ padding: ".55rem .85rem", color: "#FCA5A5", fontSize: ".73rem", borderTop: "1px solid rgba(181,195,216,.12)" }}>{feedback}</div>}
          <div style={{ padding: ".55rem .8rem", borderTop: "1px solid rgba(181,195,216,.12)", color: "#8296B2", fontSize: ".68rem" }}>{t("Atualização automática quando chega um novo aviso.")}</div>
        </section>
      )}
    </div>
  );
}

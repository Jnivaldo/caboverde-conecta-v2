import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type PushLanguage = "pt" | "en" | "fr" | "es";
const translations: Record<string, Partial<Record<Exclude<PushLanguage, "pt">, string>>> = {
  "Este navegador não suporta notificações push. No iPhone, adicione primeiro o site ao ecrã inicial.": { en: "This browser does not support push notifications. On iPhone, first add the site to your Home Screen.", fr: "Ce navigateur ne prend pas en charge les notifications push. Sur iPhone, ajoutez d’abord le site à l’écran d’accueil.", es: "Este navegador no admite notificaciones push. En iPhone, primero añade el sitio a la pantalla de inicio." },
  "Desativar notificações neste dispositivo": { en: "Turn off notifications on this device", fr: "Désactiver les notifications sur cet appareil", es: "Desactivar las notificaciones en este dispositivo" },
  "Ativar notificações no telemóvel": { en: "Enable notifications on your phone", fr: "Activer les notifications sur votre téléphone", es: "Activar notificaciones en el móvil" },
  "A verificar…": { en: "Checking…", fr: "Vérification…", es: "Comprobando…" },
  "Notificações ativadas": { en: "Notifications enabled", fr: "Notifications activées", es: "Notificaciones activadas" },
  "Ativar notificações": { en: "Enable notifications", fr: "Activer les notifications", es: "Activar notificaciones" },
  "Avisos no telemóvel": { en: "Phone notifications", fr: "Notifications sur le téléphone", es: "Avisos en el móvil" },
  "Receberá alertas mesmo com o site fechado.": { en: "You’ll receive alerts even when the site is closed.", fr: "Vous recevrez des alertes même lorsque le site est fermé.", es: "Recibirás avisos incluso con el sitio cerrado." },
  "Permissão bloqueada nas definições do navegador.": { en: "Permission blocked in browser settings.", fr: "Autorisation bloquée dans les paramètres du navigateur.", es: "Permiso bloqueado en la configuración del navegador." },
  "Receba alertas importantes mesmo fora do site.": { en: "Receive important alerts even when you’re away from the site.", fr: "Recevez des alertes importantes même en dehors du site.", es: "Recibe avisos importantes incluso fuera del sitio." },
  "A guardar…": { en: "Saving…", fr: "Enregistrement…", es: "Guardando…" },
  "Ative as notificações nas definições do navegador e volte a tentar.": { en: "Enable notifications in your browser settings and try again.", fr: "Activez les notifications dans les paramètres du navigateur et réessayez.", es: "Activa las notificaciones en la configuración del navegador e inténtalo de nuevo." },
  "Notificações desativadas neste dispositivo.": { en: "Notifications turned off on this device.", fr: "Notifications désactivées sur cet appareil.", es: "Notificaciones desactivadas en este dispositivo." },
  "A configuração de notificações ainda não está concluída.": { en: "Notification setup is not complete yet.", fr: "La configuration des notifications n’est pas encore terminée.", es: "La configuración de notificaciones aún no está completa." },
  "A permissão foi bloqueada. Altere-a nas definições do navegador.": { en: "Permission was blocked. Change it in your browser settings.", fr: "L’autorisation a été bloquée. Modifiez-la dans les paramètres du navigateur.", es: "El permiso está bloqueado. Cámbialo en la configuración del navegador." },
  "A permissão não foi concedida.": { en: "Permission was not granted.", fr: "L’autorisation n’a pas été accordée.", es: "No se concedió el permiso." },
  "O serviço de notificações ainda está a iniciar. Aguarde alguns segundos e tente novamente.": { en: "The notification service is still starting. Wait a few seconds and try again.", fr: "Le service de notifications démarre encore. Attendez quelques secondes et réessayez.", es: "El servicio de notificaciones todavía se está iniciando. Espera unos segundos e inténtalo de nuevo." },
  "O navegador não forneceu os dados necessários para ativar os avisos.": { en: "The browser did not provide the data needed to enable notifications.", fr: "Le navigateur n’a pas fourni les données nécessaires pour activer les notifications.", es: "El navegador no proporcionó los datos necesarios para activar los avisos." },
  "O serviço de notificações ainda não está ativo. Atualize a página e tente novamente.": { en: "The notification service is not active yet. Refresh the page and try again.", fr: "Le service de notifications n’est pas encore actif. Actualisez la page et réessayez.", es: "El servicio de notificaciones aún no está activo. Actualiza la página e inténtalo de nuevo." },
  "Avisos ativados neste dispositivo.": { en: "Notifications enabled on this device.", fr: "Notifications activées sur cet appareil.", es: "Avisos activados en este dispositivo." },
  "Não foi possível ativar os avisos.": { en: "Could not enable notifications.", fr: "Impossible d’activer les notifications.", es: "No se pudieron activar los avisos." }
};
type Props = { userId: string; language?: PushLanguage };
type PushStatus = "checking" | "off" | "enabled" | "blocked" | "unsupported" | "error";

const publicKey = import.meta.env.VITE_VAPID_PUBLIC_KEY as string | undefined;

function applicationServerKey(value: string): ArrayBuffer {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const raw = window.atob(padded);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i += 1) bytes[i] = raw.charCodeAt(i);
  return bytes.buffer as ArrayBuffer;
}

async function getActiveServiceWorker(): Promise<ServiceWorkerRegistration> {
  // Register on the site root so the worker controls every page of the application.
  await navigator.serviceWorker.register("/sw.js", { scope: "/" });
  // register() may return while the worker is still installing. PushManager.subscribe()
  // requires an active worker, so wait for the browser's ready registration.
  const registration = await navigator.serviceWorker.ready;
  if (!registration.active) {
    throw new Error(t("O serviço de notificações ainda está a iniciar. Aguarde alguns segundos e tente novamente."));
  }
  return registration;
}

export default function PushNotificationControl({ userId, language = "pt" }: Props) {
  const t = (value: string) => language === "pt" ? value : translations[value]?.[language] ?? value;
  const [status, setStatus] = useState<PushStatus>("checking");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function saveSubscription(subscription: PushSubscription) {
    const json = subscription.toJSON();
    const p256dh = json.keys?.p256dh;
    const auth = json.keys?.auth;
    if (!json.endpoint || !p256dh || !auth) throw new Error(t("O navegador não forneceu os dados necessários para ativar os avisos."));
    const { error } = await supabase.from("push_subscriptions").upsert({
      user_id: userId,
      endpoint: json.endpoint,
      p256dh,
      auth,
      user_agent: navigator.userAgent,
      updated_at: new Date().toISOString(),
    }, { onConflict: "endpoint" });
    if (error) throw error;
  }

  useEffect(() => {
    let active = true;
    async function inspect() {
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
        if (active) setStatus("unsupported");
        return;
      }
      if (!publicKey) {
        if (active) setStatus("error");
        return;
      }
      if (Notification.permission === "denied") {
        if (active) setStatus("blocked");
        return;
      }
      try {
        const registration = await getActiveServiceWorker();
        const subscription = await registration.pushManager.getSubscription();
        if (subscription && Notification.permission === "granted") {
          await saveSubscription(subscription);
          if (active) setStatus("enabled");
        } else if (active) {
          setStatus("off");
        }
      } catch (error) {
        console.error("Falha ao verificar notificações push:", error);
        if (active) setStatus("error");
      }
    }
    void inspect();
    return () => { active = false; };
  }, [userId]);

  async function togglePush() {
    if (busy) return;
    setBusy(true);
    setFeedback("");
    try {
      const registration = await getActiveServiceWorker();
      if (status === "enabled") {
        const subscription = await registration.pushManager.getSubscription();
        if (subscription) {
          const endpoint = subscription.endpoint;
          await subscription.unsubscribe();
          const { error } = await supabase.from("push_subscriptions")
            .delete().eq("user_id", userId).eq("endpoint", endpoint);
          if (error) throw error;
        }
        setStatus("off");
        setFeedback(t("Notificações desativadas neste dispositivo."));
        return;
      }
      if (!publicKey) throw new Error(t("A configuração de notificações ainda não está concluída."));
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setStatus(permission === "denied" ? "blocked" : "off");
        setFeedback(permission === "denied"
          ? t("A permissão foi bloqueada. Altere-a nas definições do navegador.")
          : t("A permissão não foi concedida."));
        return;
      }
      // Re-check readiness immediately before subscribe to avoid the no-active-worker race.
      const readyRegistration = await navigator.serviceWorker.ready;
      if (!readyRegistration.active) {
        throw new Error(t("O serviço de notificações ainda não está ativo. Atualize a página e tente novamente."));
      }
      const existing = await readyRegistration.pushManager.getSubscription();
      const subscription = existing ?? await readyRegistration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: applicationServerKey(publicKey),
      });
      await saveSubscription(subscription);
      setStatus("enabled");
      setFeedback(t("Avisos ativados neste dispositivo."));
    } catch (error) {
      console.error("Falha ao ativar notificações push:", error);
      setStatus("error");
      setFeedback(error instanceof Error ? t(error.message) : t("Não foi possível ativar os avisos."));
    } finally {
      setBusy(false);
    }
  }

  if (status === "unsupported") {
    return <p style={{ margin: 0, color: "#9FB0C8", fontSize: ".75rem" }}>{t("Este navegador não suporta notificações push. No iPhone, adicione primeiro o site ao ecrã inicial.")}</p>;
  }

  const label = status === "enabled" ? t("Desativar notificações neste dispositivo") : t("Ativar notificações no telemóvel");
  const buttonText = status === "checking" ? t("A verificar…") : status === "enabled" ? t("Notificações ativadas") : t("Ativar notificações");
  return (
    <div style={{ display: "grid", gap: ".4rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".6rem", flexWrap: "wrap" }}>
        <div style={{ minWidth: 0, flex: "1 1 180px" }}>
          <strong style={{ display: "block", color: "#F8FAFC", fontSize: ".78rem" }}>{t("Avisos no telemóvel")}</strong>
          <span style={{ display: "block", color: "#9FB0C8", fontSize: ".69rem", marginTop: 2 }}>
            {status === "enabled" ? t("Receberá alertas mesmo com o site fechado.") :
             status === "blocked" ? t("Permissão bloqueada nas definições do navegador.") :
             t("Receba alertas importantes mesmo fora do site.")}
          </span>
        </div>
        <button type="button" onClick={() => void togglePush()} disabled={busy || status === "checking" || status === "blocked"}
          aria-label={label}
          style={{ border: "1px solid rgba(96,165,250,.5)", borderRadius: 9, padding: ".55rem .75rem", background: status === "enabled" ? "rgba(56,214,160,.14)" : "#1D3B61", color: "#F8FAFC", fontSize: ".72rem", fontWeight: 800, cursor: busy || status === "checking" || status === "blocked" ? "wait" : "pointer", opacity: busy || status === "checking" || status === "blocked" ? .65 : 1 }}>
          {busy ? t("A guardar…") : buttonText}
        </button>
      </div>
      {feedback && <span role="status" style={{ color: status === "error" ? "#FCA5A5" : "#86EFAC", fontSize: ".7rem" }}>{feedback}</span>}
      {status === "blocked" && <span style={{ color: "#FCD34D", fontSize: ".69rem" }}>{t("Ative as notificações nas definições do navegador e volte a tentar.")}</span>}
    </div>
  );
}

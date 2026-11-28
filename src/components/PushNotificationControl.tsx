import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Props = { userId: string };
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
    throw new Error("O serviço de notificações ainda está a iniciar. Aguarde alguns segundos e tente novamente.");
  }
  return registration;
}

export default function PushNotificationControl({ userId }: Props) {
  const [status, setStatus] = useState<PushStatus>("checking");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function saveSubscription(subscription: PushSubscription) {
    const json = subscription.toJSON();
    const p256dh = json.keys?.p256dh;
    const auth = json.keys?.auth;
    if (!json.endpoint || !p256dh || !auth) throw new Error("O navegador não forneceu os dados necessários para ativar os avisos.");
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
        setFeedback("Notificações desativadas neste dispositivo.");
        return;
      }
      if (!publicKey) throw new Error("A configuração de notificações ainda não está concluída.");
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setStatus(permission === "denied" ? "blocked" : "off");
        setFeedback(permission === "denied"
          ? "A permissão foi bloqueada. Altere-a nas definições do navegador."
          : "A permissão não foi concedida.");
        return;
      }
      // Re-check readiness immediately before subscribe to avoid the no-active-worker race.
      const readyRegistration = await navigator.serviceWorker.ready;
      if (!readyRegistration.active) {
        throw new Error("O serviço de notificações ainda não está ativo. Atualize a página e tente novamente.");
      }
      const existing = await readyRegistration.pushManager.getSubscription();
      const subscription = existing ?? await readyRegistration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: applicationServerKey(publicKey),
      });
      await saveSubscription(subscription);
      setStatus("enabled");
      setFeedback("Avisos ativados neste dispositivo.");
    } catch (error) {
      console.error("Falha ao ativar notificações push:", error);
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Não foi possível ativar os avisos.");
    } finally {
      setBusy(false);
    }
  }

  if (status === "unsupported") {
    return <p style={{ margin: 0, color: "#9FB0C8", fontSize: ".75rem" }}>Este navegador não suporta notificações push. No iPhone, adicione primeiro o site ao ecrã inicial.</p>;
  }

  const label = status === "enabled" ? "Desativar notificações neste dispositivo" : "Ativar notificações no telemóvel";
  const buttonText = status === "checking" ? "A verificar…" : status === "enabled" ? "Notificações ativadas" : "Ativar notificações";
  return (
    <div style={{ display: "grid", gap: ".4rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: ".6rem", flexWrap: "wrap" }}>
        <div style={{ minWidth: 0, flex: "1 1 180px" }}>
          <strong style={{ display: "block", color: "#F8FAFC", fontSize: ".78rem" }}>Avisos no telemóvel</strong>
          <span style={{ display: "block", color: "#9FB0C8", fontSize: ".69rem", marginTop: 2 }}>
            {status === "enabled" ? "Receberá alertas mesmo com o site fechado." :
             status === "blocked" ? "Permissão bloqueada nas definições do navegador." :
             "Receba alertas importantes mesmo fora do site."}
          </span>
        </div>
        <button type="button" onClick={() => void togglePush()} disabled={busy || status === "checking" || status === "blocked"}
          aria-label={label}
          style={{ border: "1px solid rgba(96,165,250,.5)", borderRadius: 9, padding: ".55rem .75rem", background: status === "enabled" ? "rgba(56,214,160,.14)" : "#1D3B61", color: "#F8FAFC", fontSize: ".72rem", fontWeight: 800, cursor: busy || status === "checking" || status === "blocked" ? "wait" : "pointer", opacity: busy || status === "checking" || status === "blocked" ? .65 : 1 }}>
          {busy ? "A guardar…" : buttonText}
        </button>
      </div>
      {feedback && <span role="status" style={{ color: status === "error" ? "#FCA5A5" : "#86EFAC", fontSize: ".7rem" }}>{feedback}</span>}
      {status === "blocked" && <span style={{ color: "#FCD34D", fontSize: ".69rem" }}>Ative as notificações nas definições do navegador e volte a tentar.</span>}
    </div>
  );
}

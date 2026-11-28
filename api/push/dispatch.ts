import webpush from "web-push";

type PushSubscriptionPayload = {
  endpoint: string;
  keys: { p256dh: string; auth: string };
};

type PushRequest = {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
};

type PushResponse = {
  status: (code: number) => PushResponse;
  json: (body: unknown) => void;
};

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let i = 0; i < a.length; i += 1) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return difference === 0;
}

const runtimeEnv = (globalThis as any).process?.env ?? {};

export default async function handler(req: PushRequest, res: PushResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const expected = runtimeEnv.CONECTA_PUSH_WEBHOOK_SECRET;
  const providedHeader = req.headers["x-conecta-push-secret"];
  const provided = Array.isArray(providedHeader) ? providedHeader[0] : providedHeader;
  if (!expected || !provided || !safeEqual(expected, provided)) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  let body: any;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  const subscriptions = Array.isArray(body?.subscriptions) ? body.subscriptions as PushSubscriptionPayload[] : [];
  const notification = body?.notification ?? {};
  if (subscriptions.length === 0) return res.status(200).json({ sent: 0, failed: 0 });
  if (subscriptions.length > 100) return res.status(413).json({ error: "Too many subscriptions" });

  const publicKey = runtimeEnv.VAPID_PUBLIC_KEY;
  const privateKey = runtimeEnv.VAPID_PRIVATE_KEY;
  const subject = runtimeEnv.VAPID_SUBJECT || "mailto:jnivaldoliveira@gmail.com";
  if (!publicKey || !privateKey) return res.status(503).json({ error: "Push service is not configured" });

  try {
    webpush.setVapidDetails(subject, publicKey, privateKey);
    const payload = JSON.stringify({
      id: String(notification.id || Date.now()),
      title: String(notification.title || "CaboVerde Conecta").slice(0, 140),
      body: String(notification.body || "Tem uma nova notificação.").slice(0, 500),
      url: String(notification.url || "/").startsWith("/") ? String(notification.url || "/") : "/",
    });
    const results = await Promise.allSettled(subscriptions.map((subscription) =>
      webpush.sendNotification(subscription, payload, { TTL: 60 * 60 * 24 })
    ));
    const sent = results.filter((result) => result.status === "fulfilled").length;
    const failed = results.length - sent;
    return res.status(200).json({ sent, failed });
  } catch (error) {
    console.error("Push dispatcher error:", error);
    return res.status(500).json({ error: "Push delivery failed" });
  }
}

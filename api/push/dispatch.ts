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

function isValidSubscription(value: unknown): value is PushSubscriptionPayload {
  if (!value || typeof value !== "object") return false;
  const sub = value as any;
  if (typeof sub.endpoint !== "string" || sub.endpoint.length > 2048) return false;
  try {
    const endpoint = new URL(sub.endpoint);
    if (endpoint.protocol !== "https:" || !endpoint.hostname || endpoint.username || endpoint.password) return false;
  } catch {
    return false;
  }
  return !!sub.keys && typeof sub.keys === "object" &&
    typeof sub.keys.p256dh === "string" && sub.keys.p256dh.length >= 20 && sub.keys.p256dh.length <= 256 &&
    typeof sub.keys.auth === "string" && sub.keys.auth.length >= 8 && sub.keys.auth.length <= 256;
}

function safeInternalUrl(value: unknown): string {
  if (typeof value !== "string" || value.length > 2000 || /[\\u0000-\\u001f\\u007f]/.test(value)) return "/";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\\\")) return "/";
  return value;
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
  if (!body || typeof body !== "object") return res.status(400).json({ error: "Invalid request body" });
  let bodyBytes: number;
  try {
    bodyBytes = new TextEncoder().encode(JSON.stringify(body)).length;
  } catch {
    return res.status(400).json({ error: "Invalid request body" });
  }
  if (bodyBytes > 64 * 1024) return res.status(413).json({ error: "Request body too large" });

  if (!Array.isArray(body.subscriptions)) return res.status(400).json({ error: "Invalid subscriptions" });
  const subscriptions = body.subscriptions as unknown[];
  if (subscriptions.length === 0) return res.status(200).json({ sent: 0, failed: 0 });
  if (subscriptions.length > 100) return res.status(413).json({ error: "Too many subscriptions" });
  if (!subscriptions.every(isValidSubscription)) return res.status(400).json({ error: "Invalid subscription payload" });

  const notification = body.notification;
  if (notification !== undefined && (!notification || typeof notification !== "object" || Array.isArray(notification))) {
    return res.status(400).json({ error: "Invalid notification" });
  }
  const publicKey = runtimeEnv.VAPID_PUBLIC_KEY;
  const privateKey = runtimeEnv.VAPID_PRIVATE_KEY;
  const subject = runtimeEnv.VAPID_SUBJECT || "mailto:jnivaldoliveira@gmail.com";
  if (!publicKey || !privateKey) return res.status(503).json({ error: "Push service is not configured" });

  try {
    webpush.setVapidDetails(subject, publicKey, privateKey);
    const payload = JSON.stringify({
      id: String(notification?.id || Date.now()).slice(0, 128),
      title: String(notification?.title || "CaboVerde Conecta").slice(0, 140),
      body: String(notification?.body || "Tem uma nova notificação.").slice(0, 500),
      url: safeInternalUrl(notification?.url),
    });
    const results = await Promise.allSettled(subscriptions.map((subscription) =>
      webpush.sendNotification(subscription as PushSubscriptionPayload, payload, { TTL: 60 * 60 * 24 })
    ));
    const sent = results.filter((result) => result.status === "fulfilled").length;
    const failed = results.length - sent;
    return res.status(200).json({ sent, failed });
  } catch (error) {
    console.error("Push dispatcher error:", error);
    return res.status(500).json({ error: "Push delivery failed" });
  }
}

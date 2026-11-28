import webpush from "web-push";
import { timingSafeEqual } from "node:crypto";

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
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export default async function handler(req: PushRequest, res: PushResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const expected = process.env.CONECTA_PUSH_WEBHOOK_SECRET;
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

  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT || "mailto:jnivaldoliveira@gmail.com";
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

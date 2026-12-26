export type AppTab =
  | "home" | "publish" | "account" | "admin" | "requests"
  | "professional" | "careers" | "employers" | "guide"
  | "stores" | "ai" | "banks";

export function resolveInitialTab(pathname: string, search = ""): AppTab {
  if (/^\/profissional(?:\/|$)/.test(pathname)) return "professional";
  if (new URLSearchParams(search).has("cv")) return "careers";
  return "home";
}

export function parseListingId(pathname: string): string | null {
  const match = pathname.match(/^\/anuncio\/([^/]+)\/?$/);
  if (!match) return null;
  try { return decodeURIComponent(match[1]); }
  catch { return match[1]; }
}

export function parseProfessionalSlug(pathname: string): string | null {
  const match = pathname.match(/^\/profissional\/([^/]+)\/?$/);
  if (!match) return null;
  try { return decodeURIComponent(match[1]); }
  catch { return match[1]; }
}

export function isProfessionalPath(pathname: string): boolean {
  return /^\/profissional(?:\/|$)/.test(pathname);
}

export function isDeliveryRoutesPath(pathname: string): boolean {
  return pathname === "/encomendas-rotas";
}

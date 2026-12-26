export function resolveInitialTab(pathname, search = "") {
  if (/^\\/profissional(?:\\/|$)/.test(pathname)) return "professional";
  if (new URLSearchParams(search).has("cv")) return "careers";
  return "home";
}

export function parseListingId(pathname) {
  const match = pathname.match(/^\\/anuncio\\/([^/]+)\\/?$/);
  if (!match) return null;
  try { return decodeURIComponent(match[1]); }
  catch { return match[1]; }
}

export function parseProfessionalSlug(pathname) {
  const match = pathname.match(/^\\/profissional\\/([^/]+)\\/?$/);
  if (!match) return null;
  try { return decodeURIComponent(match[1]); }
  catch { return match[1]; }
}

export function isProfessionalPath(pathname) {
  return /^\\/profissional(?:\\/|$)/.test(pathname);
}

export function isDeliveryRoutesPath(pathname) {
  return pathname === "/encomendas-rotas";
}

import { CATEGORY_PAGES } from "./category-pages.mjs";

const SITE_ORIGIN = "https://www.caboverdeconecta.com";
const SITEMAP_LIMIT = 50000;

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatLastmod(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return `<lastmod>${date.toISOString()}</lastmod>`;
}

function urlEntry(path, lastmod) {
  const loc = escapeXml(`${SITE_ORIGIN}${path}`);
  const modified = formatLastmod(lastmod);
  return `  <url><loc>${loc}</loc>${modified}</url>`;
}

export function buildSitemapXml({ listings = [], professionalPages = [] } = {}) {
  const entries = [];
  const seen = new Set();

  const add = (path, lastmod) => {
    if (entries.length >= SITEMAP_LIMIT || seen.has(path)) return;
    seen.add(path);
    entries.push(urlEntry(path, lastmod));
  };

  add("/");
  add("/profissional");
  for (const page of CATEGORY_PAGES) add(page.path);

  for (const page of professionalPages) {
    if (typeof page?.slug !== "string" || !page.slug.trim()) continue;
    add(`/profissional/${encodeURIComponent(page.slug.trim())}`, page.updated_at);
  }

  for (const listing of listings) {
    if (listing?.id === undefined || listing?.id === null || String(listing.id).trim() === "") continue;
    add(`/anuncio/${encodeURIComponent(String(listing.id))}`, listing.created_at);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>`;
}

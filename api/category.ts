import { getCategoryPage } from "../src/lib/category-pages.mjs";

declare const process: { env: Record<string, string | undefined> };

const SITE = "https://www.caboverdeconecta.com";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setMeta(html: string, attribute: "name" | "property", key: string, value: string): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapedKey}["'][^>]*>`, "i");
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `  ${tag}\\n</head>`);
}

function setCanonical(html: string, url: string): string {
  const tag = `<link rel="canonical" href="${escapeHtml(url)}" />`;
  const pattern = /<link\\s+rel=["']canonical["'][^>]*>/i;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `  ${tag}\\n</head>`);
}

function renderCategoryIntro(page: { path: string; heading: string; intro: string; description: string }): string {
  return `<main id="server-rendered-category" style="max-width:1120px;margin:24px auto;padding:22px 20px;color:#e2e8f0;background:#10182A;border:1px solid rgba(181,195,216,.18);border-radius:16px;font-family:system-ui,-apple-system,sans-serif;line-height:1.65">
    <nav aria-label="Navegação estrutural" style="font-size:.82rem;margin-bottom:12px"><a href="${SITE}/" style="color:#93c5fd;text-decoration:none">Início</a> <span aria-hidden="true">›</span> <span>${escapeHtml(page.heading)}</span></nav>
    <h1 style="margin:0 0 10px;color:#f8fafc;font-size:clamp(1.6rem,4vw,2.25rem);line-height:1.2">${escapeHtml(page.heading)}</h1>
    <p style="margin:0;color:#cbd5e1;font-size:1rem;max-width:850px">${escapeHtml(page.intro)}</p>
    <p style="margin:12px 0 0;color:#94a3b8;font-size:.82rem">Diretório nacional · Todas as ilhas de Cabo Verde · Contacto direto com os responsáveis.</p>
    <a href="${escapeHtml(page.path)}#national-directory-results" style="display:inline-block;margin-top:14px;color:#fcd34d;font-weight:800;text-decoration:none">Explorar referências nesta categoria ↓</a>
  </main>`;
}

export default async function handler(req: any, res: any) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).end("Method not allowed");
  }

  const requestUrl = new URL(req.url || "/", `https://${req.headers?.host || "www.caboverdeconecta.com"}`);
  const rawSlug = Array.isArray(req.query?.slug) ? req.query.slug[0] : req.query?.slug || requestUrl.searchParams.get("slug");
  const page = getCategoryPage(rawSlug);
  if (!page) {
    res.setHeader("X-Robots-Tag", "noindex");
    return res.status(404).end("Categoria não encontrada");
  }

  try {
    // Use the public app shell so protected Vercel previews do not inject a login page.
    const appResponse = await fetch(`${SITE}/`, { headers: { Accept: "text/html" } });
    if (!appResponse.ok) {
      console.error("Could not load app shell for category page:", appResponse.status);
      return res.status(502).setHeader("Cache-Control", "no-store").end("Could not render category page");
    }

    let html = await appResponse.text();
    const canonical = `${SITE}${page.path}`;
    html = html.replace(/<title>[^<]*<\\/title>/i, `<title>${escapeHtml(page.title)}</title>`);
    html = setMeta(html, "name", "description", page.description);
    html = setCanonical(html, canonical);
    html = setMeta(html, "property", "og:type", "website");
    html = setMeta(html, "property", "og:title", page.title);
    html = setMeta(html, "property", "og:description", page.description);
    html = setMeta(html, "property", "og:url", canonical);
    html = setMeta(html, "name", "twitter:card", "summary");
    html = setMeta(html, "name", "twitter:title", page.title);
    html = setMeta(html, "name", "twitter:description", page.description);

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: page.heading,
      description: page.description,
      url: canonical,
      inLanguage: "pt-CV",
      isPartOf: { "@type": "WebSite", name: "CaboVerde Conecta", url: SITE },
      about: { "@type": "Thing", name: page.heading },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: page.heading, item: canonical },
        ],
      },
    };
    const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");
    html = html.replace("</head>", `  <script type="application/ld+json">${jsonLd}</script>\\n</head>`);
    html = html.replace('<div id="root"></div>', `${renderCategoryIntro(page)}\\n    <div id="root"></div>`);

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=1800");
    return res.status(200).send(req.method === "HEAD" ? "" : html);
  } catch (error) {
    console.error("Category page rendering failed:", error);
    return res.status(500).setHeader("Cache-Control", "no-store").end("Category page temporarily unavailable");
  }
}

declare const process: { env: Record<string, string | undefined> };

type ListingSeoRow = {
  id: string;
  title?: string | null;
  description?: string | null;
  category?: string | null;
  subcategory?: string | null;
  island?: string | null;
  municipality?: string | null;
  price?: string | number | null;
  image_url?: string | null;
  listing_status?: string | null;
  expires_at?: string | null;
  updated_at?: string | null;
};

const SITE = "https://www.caboverdeconecta.com";
const DEFAULT_IMAGE = "https://raw.githubusercontent.com/Jnivaldo/caboverde-conecta-v2/main/Logo%20caboverdeconecta.png";

function cleanText(value: unknown): string {
  return String(value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function setMeta(html: string, attribute: "name" | "property", key: string, content: string): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapedKey}["'][^>]*>`, "i");
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `  ${tag}\n</head>`);
}

function setCanonical(html: string, url: string): string {
  const tag = `<link rel="canonical" href="${escapeHtml(url)}" />`;
  const pattern = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `  ${tag}\n</head>`);
}

function normalized(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function buildMainEntity(listing: ListingSeoRow, title: string, description: string, url: string, image: string, location: string) {
  const category = normalized(cleanText(listing.category));
  const subcategory = cleanText(listing.subcategory);
  const classification = normalized([cleanText(listing.category), subcategory].filter(Boolean).join(" "));
  // Use the listing title as a secondary signal when category fields are generic or inconsistent.
  // Explicit category matches above take precedence over this fallback.
  const fallbackTitle = normalized(title);
  const address = (listing.municipality || listing.island)
    ? {
        "@type": "PostalAddress",
        ...(cleanText(listing.municipality) ? { addressLocality: cleanText(listing.municipality) } : {}),
        ...(cleanText(listing.island) ? { addressRegion: cleanText(listing.island) } : {}),
        addressCountry: "CV",
      }
    : undefined;

  const rawPrice = cleanText(listing.price);
  // Only publish an Offer price when the database value is unambiguously numeric.
  // Values such as "900 contos" are intentionally omitted rather than guessed.
  const numericPrice = /^\d+(?:[.,]\d{1,2})?$/.test(rawPrice)
    ? Number(rawPrice.replace(",", "."))
    : NaN;
  const offers = Number.isFinite(numericPrice) && numericPrice > 0
    ? { "@type": "Offer", price: numericPrice, priceCurrency: "CVE", url, availability: "https://schema.org/InStock" }
    : undefined;

  const common = {
    name: title,
    description,
    url,
    ...(image ? { image } : {}),
    ...(address ? { address } : {}),
    ...(subcategory ? { category: subcategory } : {}),
  };

  if (classification.includes("imove")) {
    return {
      "@type": "RealEstateListing",
      ...common,
      about: { "@type": "Residence", name: title, ...(address ? { address } : {}), ...(image ? { image } : {}) },
      ...(offers ? { offers } : {}),
    };
  }
  if (classification.includes("viatura")) {
    return { "@type": "Vehicle", ...common, ...(offers ? { offers } : {}) };
  }
  if (classification.includes("produto")) {
    // Google Product snippets require a valid Offer, Review, or AggregateRating.
    // This marketplace does not collect reviews/ratings, so only emit Product when
    // a real, unambiguous numeric listing price produced a valid Offer above.
    if (offers) return { "@type": "Product", ...common, offers };
    return { "@type": "Thing", ...common };
  }
  if (classification.includes("hospedagem") || classification.includes("alojamento")) {
    return { "@type": "Accommodation", ...common };
  }
  if (classification.includes("profission") || classification.includes("servico")) {
    return { "@type": "Service", ...common, ...(location ? { areaServed: { "@type": "Place", name: location } } : {}) };
  }
  if (classification.includes("empresa") || (fallbackTitle && /\b(restaurante|hotel|loja|oficina|empresa|supermercado|cafe|cafeteria|bar)\b/.test(fallbackTitle))) {
    return { "@type": "LocalBusiness", ...common };
  }
  return { "@type": "Thing", ...common };
}

function buildServerRenderedListing(input: {
  title: string;
  description: string;
  category: string;
  location: string;
  price: string;
  image: string;
}): string {
  const categoryLine = input.category
    ? `<p class="server-listing-meta"><strong>Categoria:</strong> ${escapeHtml(input.category)}</p>`
    : "";
  const locationLine = input.location
    ? `<p class="server-listing-meta"><strong>Localização:</strong> ${escapeHtml(input.location)}</p>`
    : "";
  const priceLine = input.price
    ? `<p class="server-listing-price">${escapeHtml(input.price)}</p>`
    : "";

  return `<main id="server-rendered-listing" style="max-width:960px;margin:32px auto;padding:24px;color:#e2e8f0;background:#0f172a;border:1px solid #334155;border-radius:18px;font-family:Arial,sans-serif;line-height:1.65">
    <p style="margin:0 0 18px"><a href="${SITE}/" style="color:#93c5fd;text-decoration:none">CaboVerde Conecta — Início</a></p>
    <article>
      <h1 style="margin:0 0 14px;color:#f8fafc;font-size:clamp(1.7rem,4vw,2.35rem);line-height:1.2">${escapeHtml(input.title)}</h1>
      ${input.image ? `<img src="${escapeHtml(input.image)}" alt="${escapeHtml(input.title)}" style="display:block;width:100%;max-height:520px;object-fit:contain;background:#020617;border-radius:14px;margin:0 0 20px" />` : ""}
      ${categoryLine}
      ${locationLine}
      ${priceLine}
      <h2 style="margin:20px 0 8px;color:#f8fafc;font-size:1.15rem">Descrição</h2>
      <p style="margin:0;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(input.description)}</p>
    </article>
  </main>`;
}

export default async function handler(req: any, res: any) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).end("Method not allowed");
  }

  const requestUrl = new URL(req.url || "/", `https://${req.headers?.host || "www.caboverdeconecta.com"}`);
  const rawId = Array.isArray(req.query?.id) ? req.query.id[0] : req.query?.id || requestUrl.searchParams.get("id");
  const id = typeof rawId === "string" ? rawId.trim() : "";
  if (!id || id.length > 100) return res.status(400).end("Invalid listing ID");

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !anonKey) return res.status(503).setHeader("Cache-Control", "no-store").end("Listing metadata temporarily unavailable");

  try {
    const query = new URLSearchParams({
      select: "id,title,description,category,subcategory,island,municipality,price,image_url,listing_status,expires_at,updated_at",
      id: `eq.${id}`,
      listing_status: "eq.published",
      limit: "1",
    });
    const listingResponse = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/listings?${query.toString()}`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}`, Accept: "application/json" },
    });
    if (!listingResponse.ok) {
      console.error("Listing SEO lookup failed:", listingResponse.status, await listingResponse.text());
      return res.status(502).setHeader("Cache-Control", "no-store").end("Could not load listing metadata");
    }

    const rows = (await listingResponse.json()) as ListingSeoRow[];
    const listing = rows[0];
    if (!listing || (listing.expires_at && new Date(listing.expires_at).getTime() <= Date.now())) {
      return res.status(404).setHeader("X-Robots-Tag", "noindex").end("Anúncio não encontrado ou indisponível");
    }

    const titleText = cleanText(listing.title) || "Anúncio";
    const title = `${titleText} | CaboVerde Conecta`;
    const location = [cleanText(listing.municipality), cleanText(listing.island)].filter(Boolean).join(", ");
    const category = [cleanText(listing.category), cleanText(listing.subcategory)].filter(Boolean).join(" · ");
    const descriptionText = cleanText(listing.description);
    const descriptionBase = descriptionText || [titleText, category, location].filter(Boolean).join(" — ");
    const description = (location && !descriptionBase.toLowerCase().includes(location.toLowerCase())
      ? `${descriptionBase} Localização: ${location}.`
      : descriptionBase).slice(0, 300);
    const canonical = `${SITE}/anuncio/${encodeURIComponent(listing.id)}`;
    const rawImage = cleanText(listing.image_url);
    const image = rawImage
      ? (rawImage.startsWith("http://") || rawImage.startsWith("https://") ? rawImage : new URL(rawImage, SITE).toString())
      : DEFAULT_IMAGE;

    // Fetch the public production app shell so protected Vercel preview authentication
    // cannot accidentally return a Vercel login page as the listing HTML.
    const appResponse = await fetch(`${SITE}/`, { headers: { Accept: "text/html" } });
    if (!appResponse.ok) {
      console.error("Could not load app shell for listing metadata:", appResponse.status);
      return res.status(502).setHeader("Cache-Control", "no-store").end("Could not render listing page");
    }

    let html = await appResponse.text();
    html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    html = setMeta(html, "name", "description", description);
    html = setCanonical(html, canonical);
    html = setMeta(html, "property", "og:type", "article");
    html = setMeta(html, "property", "og:title", title);
    html = setMeta(html, "property", "og:description", description);
    html = setMeta(html, "property", "og:url", canonical);
    html = setMeta(html, "property", "og:image", image);
    html = setMeta(html, "property", "og:image:alt", titleText);
    html = setMeta(html, "name", "twitter:card", "summary_large_image");
    html = setMeta(html, "name", "twitter:title", title);
    html = setMeta(html, "name", "twitter:description", description);
    html = setMeta(html, "name", "twitter:image", image);

    const mainEntity = buildMainEntity(listing, titleText, description, canonical, image, location);
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: titleText,
      description,
      url: canonical,
      inLanguage: "pt-CV",
      isPartOf: { "@type": "WebSite", name: "CaboVerde Conecta", url: SITE },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: titleText },
        ],
      },
      mainEntity,
      ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: image } } : {}),
      ...(location ? { contentLocation: { "@type": "Place", name: location } } : {}),
    };
    const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");
    html = html.replace("</head>", `  <script type="application/ld+json">${jsonLd}</script>\n</head>`);
    const serverRenderedListing = buildServerRenderedListing({
      title: titleText,
      description,
      category,
      location,
      price: cleanText(listing.price),
      image,
    });
    html = html.replace('<div id="root"></div>', `${serverRenderedListing}\n    <div id="root"></div>`);

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=1800");
    return res.status(200).send(req.method === "HEAD" ? "" : html);
  } catch (error) {
    console.error("Listing SEO rendering failed:", error);
    return res.status(500).setHeader("Cache-Control", "no-store").end("Listing page temporarily unavailable");
  }
}

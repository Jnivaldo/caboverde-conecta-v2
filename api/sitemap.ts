declare const process: { env: Record<string, string | undefined> };

type SitemapListing = { id: string; created_at?: string | null; updated_at?: string | null };

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export default async function handler(req: any, res: any) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).end("Method not allowed");
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !anonKey) {
    return res.status(503).setHeader("Cache-Control", "no-store").end("Sitemap temporarily unavailable");
  }

  const query = new URLSearchParams({
    select: "id,created_at,updated_at",
    listing_status: "eq.published",
    or: `(expires_at.is.null,expires_at.gt.${new Date().toISOString()})`,
    order: "updated_at.desc",
    limit: "50000",
  });

  try {
    const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/listings?${query.toString()}`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
    });
    if (!response.ok) {
      console.error("Sitemap Supabase query failed:", response.status, await response.text());
      return res.status(502).setHeader("Cache-Control", "no-store").end("Could not load public listings");
    }

    const listings = (await response.json()) as SitemapListing[];
    const urls = [
      `  <url><loc>https://www.caboverdeconecta.com/</loc></url>`,
      ...listings.map((listing) => {
        const lastmod = listing.updated_at || listing.created_at;
        return `  <url><loc>https://www.caboverdeconecta.com/anuncio/${encodeURIComponent(listing.id)}</loc>${lastmod ? `<lastmod>${escapeXml(new Date(lastmod).toISOString())}</lastmod>` : ""}</url>`;
      }),
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=900, stale-while-revalidate=3600");
    return res.status(200).send(req.method === "HEAD" ? "" : xml);
  } catch (error) {
    console.error("Sitemap generation failed:", error);
    return res.status(500).setHeader("Cache-Control", "no-store").end("Sitemap generation failed");
  }
}

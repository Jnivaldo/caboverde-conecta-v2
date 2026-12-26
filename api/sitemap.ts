import { buildSitemapXml } from "../src/lib/sitemap.mjs";

declare const process: { env: Record<string, string | undefined> };

type SitemapListing = { id: string; created_at?: string | null };
type SitemapProfessionalPage = { slug: string; updated_at?: string | null };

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

  const baseUrl = supabaseUrl.replace(/\\/$/, "");
  const listingsQuery = new URLSearchParams({
    select: "id,created_at",
    listing_status: "eq.published",
    order: "created_at.desc",
    limit: "50000",
  });
  const professionalsQuery = new URLSearchParams({
    select: "slug,updated_at",
    status: "eq.active",
    order: "updated_at.desc",
    limit: "50000",
  });
  const headers = { apikey: anonKey, Authorization: `Bearer ${anonKey}` };

  try {
    const [listingsResponse, professionalsResponse] = await Promise.all([
      fetch(`${baseUrl}/rest/v1/public_listings?${listingsQuery.toString()}`, { headers }),
      fetch(`${baseUrl}/rest/v1/professional_pages?${professionalsQuery.toString()}`, { headers }),
    ]);

    if (!listingsResponse.ok || !professionalsResponse.ok) {
      const failures = [
        !listingsResponse.ok ? `public_listings: ${listingsResponse.status}` : "",
        !professionalsResponse.ok ? `professional_pages: ${professionalsResponse.status}` : "",
      ].filter(Boolean).join(", ");
      console.error("Sitemap Supabase query failed:", failures);
      return res.status(502).setHeader("Cache-Control", "no-store").end("Could not load public sitemap data");
    }

    const [listings, professionalPages] = await Promise.all([
      listingsResponse.json() as Promise<SitemapListing[]>,
      professionalsResponse.json() as Promise<SitemapProfessionalPage[]>,
    ]);
    const xml = buildSitemapXml({ listings, professionalPages });

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=900, stale-while-revalidate=3600");
    return res.status(200).send(req.method === "HEAD" ? "" : xml);
  } catch (error) {
    console.error("Sitemap generation failed:", error);
    return res.status(500).setHeader("Cache-Control", "no-store").end("Sitemap generation failed");
  }
}

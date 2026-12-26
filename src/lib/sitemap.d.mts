export type SitemapListing = { id: string; created_at?: string | null };
export type SitemapProfessionalPage = { slug: string; updated_at?: string | null };
export function buildSitemapXml(input?: {
  listings?: SitemapListing[];
  professionalPages?: SitemapProfessionalPage[];
}): string;

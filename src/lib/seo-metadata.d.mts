export type SeoLanguage = "pt" | "en" | "fr" | "es";
export function getSeoMetadata(language?: SeoLanguage, tab?: string, category?: string, subcategory?: string): { title: string; description: string; ogDescription: string; locale: string };

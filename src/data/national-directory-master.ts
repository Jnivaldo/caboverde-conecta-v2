import {
  accommodationDirectory,
  restaurantDirectory,
  transportDirectory,
} from "./public-directory-data";
import type {
  AccommodationRecord,
  RestaurantRecord,
  TransportRecord,
} from "./public-directory-data";
import { constructionDirectory } from "./construction-directory-data";
import type { ConstructionDirectoryRecord } from "./construction-directory-data";
import { constructionMaterialSuppliers } from "./construction-material-suppliers";
import { constructionSmallBusinesses, constructionNationalLeaders } from "./construction-national-leaders";
import { constructionSectorCompanies } from "./construction-sector-companies";

export type NationalDirectoryKind =
  | "accommodation"
  | "restaurant"
  | "transport"
  | "property"
  | "construction"
  | "tourism_activity"
  | "business"
  | "professional"
  | "supplier"
  | "other";

export type NationalDirectoryEntry = {
  sourceRecordId: string;
  sourceSet: string;
  kind: NationalDirectoryKind;
  name: string;
  category: string;
  island: string;
  municipality: string;
  location: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  sourceUrl: string;
  sourceLabel: string;
  verificationNote: string;
  verificationStatus: "unverified" | "source_published" | "confirmed_directly";
  suggestedPublicVisibility: boolean;
  sourceMetadata: Record<string, string | number | boolean | undefined>;
};

const clean = (value?: string | null) => (value ?? "").trim();
const slug = (value: string) =>
  clean(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function baseEntry(
  sourceSet: string,
  index: number,
  kind: NationalDirectoryKind,
  fields: Partial<NationalDirectoryEntry> & Pick<NationalDirectoryEntry, "name" | "island" | "municipality">,
): NationalDirectoryEntry {
  const sourceUrl = clean(fields.sourceUrl);
  return {
    sourceRecordId: `${sourceSet}:${String(index + 1).padStart(4, "0")}:${slug(fields.name)}`,
    sourceSet,
    kind,
    name: clean(fields.name),
    category: clean(fields.category) || "Geral",
    island: clean(fields.island),
    municipality: clean(fields.municipality),
    location: clean(fields.location),
    description: clean(fields.description),
    phone: clean(fields.phone),
    whatsapp: clean(fields.whatsapp),
    email: clean(fields.email),
    website: clean(fields.website),
    sourceUrl,
    sourceLabel: clean(fields.sourceLabel),
    verificationNote: clean(fields.verificationNote),
    verificationStatus: fields.verificationStatus ?? (sourceUrl ? "source_published" : "unverified"),
    suggestedPublicVisibility: fields.suggestedPublicVisibility ?? false,
    sourceMetadata: fields.sourceMetadata ?? {},
  };
}

const accommodationEntries = (accommodationDirectory as AccommodationRecord[]).filter((item) => item && typeof item === "object").map((item, index) =>
  baseEntry("accommodationDirectory", index, "accommodation", {
    name: item.name,
    island: item.island,
    municipality: item.municipality,
    category: item.type,
    location: item.location,
    phone: item.phone,
    email: item.email,
    website: item.website,
    sourceUrl: item.source,
    sourceLabel: "Fonte original preservada no diretório de alojamento",
    verificationNote: "Referência recolhida em pesquisa pública; confirmar contacto e situação atual diretamente.",
  }),
);

const restaurantEntries = (restaurantDirectory as RestaurantRecord[]).filter((item) => item && typeof item === "object").map((item, index) =>
  baseEntry("restaurantDirectory", index, "restaurant", {
    name: item.name,
    island: item.island,
    municipality: item.municipality,
    category: "Restaurante",
    location: item.location,
    phone: item.phone,
    email: item.email,
    website: item.website,
    sourceUrl: item.source,
    sourceLabel: "Fonte original preservada no diretório de restaurantes",
    verificationNote: "Referência recolhida em pesquisa pública; confirmar contacto e situação atual diretamente.",
    sourceMetadata: { hours: item.hours, menuUrl: item.menuUrl },
  }),
);

const transportEntries = (transportDirectory as TransportRecord[]).filter((item) => item && typeof item === "object").map((item, index) =>
  baseEntry("transportDirectory", index, "transport", {
    name: item.name,
    island: item.island,
    municipality: item.municipality,
    category: item.category || item.service || "Transporte",
    description: item.note,
    phone: item.phone,
    sourceUrl: item.source,
    sourceLabel: item.sourceType,
    verificationNote: [item.validation, item.pending].filter(Boolean).join(" · "),
    suggestedPublicVisibility: item.publicVisible,
    sourceMetadata: { service: item.service, pending: item.pending, originalId: item.id },
  }),
);

const constructionSources: Array<[string, ConstructionDirectoryRecord[]]> = [
  ["constructionDirectory", constructionDirectory],
  ["constructionMaterialSuppliers", constructionMaterialSuppliers],
  ["constructionSmallBusinesses", constructionSmallBusinesses],
  ["constructionNationalLeaders", constructionNationalLeaders],
  ["constructionSectorCompanies", constructionSectorCompanies],
];

const constructionEntries = constructionSources.flatMap(([sourceSet, records]) =>
  records.filter((item) => item && typeof item === "object").map((item, index) =>
    baseEntry(sourceSet, index, "construction", {
      name: item.name,
      island: item.island,
      municipality: item.municipality,
      category: item.category,
      description: item.description,
      phone: item.phone,
      whatsapp: item.whatsapp,
      email: item.email,
      website: item.website,
      sourceUrl: item.source,
      sourceLabel: item.sourceLabel,
      verificationNote: item.verification,
      sourceMetadata: { originalId: item.id },
    }),
  ),
);

/**
 * Unified, source-preserving working catalogue.
 * This is an editorial staging dataset, not a production import.
 * No entry is automatically published and no duplicate is automatically deleted.
 */
export const nationalDirectoryMaster: NationalDirectoryEntry[] = [
  ...accommodationEntries,
  ...restaurantEntries,
  ...transportEntries,
  ...constructionEntries,
];

export const nationalDirectorySourceCounts = {
  accommodation: accommodationEntries.length,
  restaurants: restaurantEntries.length,
  transport: transportEntries.length,
  construction: constructionEntries.length,
  // Private property candidates are seeded into the protected Supabase review queue, not shipped to browsers.
  propertyResearch: 17,
  total: nationalDirectoryMaster.length,
};

export function normalizeDuplicateKey(entry: NationalDirectoryEntry) {
  const normalizedName = slug(entry.name)
    .replace(/-(lda|sa|s-a|sociedade|unipessoal|limitada|hotel|guest-house)$/g, "");
  return [entry.kind, slug(entry.island), slug(entry.municipality), normalizedName].join("|");
}

/** Exact-key duplicate candidates only. Human review is required before merging. */
export function findExactDuplicateCandidates() {
  const groups = new Map<string, NationalDirectoryEntry[]>();
  for (const entry of nationalDirectoryMaster) {
    const key = normalizeDuplicateKey(entry);
    const group = groups.get(key) ?? [];
    group.push(entry);
    groups.set(key, group);
  }
  return [...groups.entries()]
    .filter(([, entries]) => entries.length > 1)
    .map(([key, entries]) => ({ key, entries }));
}

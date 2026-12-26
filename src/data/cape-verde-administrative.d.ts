export const MUNICIPALITIES_BY_ISLAND: Record<string, string[]>;
export const NATIONAL_ISLANDS: string[];
export const NATIONAL_MUNICIPALITY_COUNT: number;
export const FREGUESIAS_BY_MUNICIPALITY: Record<string, Record<string, string[]>>;
export const NATIONAL_FREGUESIA_COUNT: number;
export function municipalityMatches(island: string, canonicalMunicipality: string, recordMunicipality: string): boolean;

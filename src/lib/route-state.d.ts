export type AppTab =
  | "home" | "publish" | "account" | "admin" | "requests"
  | "professional" | "careers" | "employers" | "guide"
  | "stores" | "ai" | "banks";
export function resolveInitialTab(pathname: string, search?: string): AppTab;
export function parseListingId(pathname: string): string | null;
export function parseProfessionalSlug(pathname: string): string | null;
export function isProfessionalPath(pathname: string): boolean;
export function isDeliveryRoutesPath(pathname: string): boolean;

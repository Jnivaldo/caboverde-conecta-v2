export function getActiveVacancies(vacancies = [], now = Date.now(), limit = 6) {
  return [...vacancies]
    .filter((vacancy) => {
      if (!vacancy || vacancy.status && vacancy.status !== "published") return false;
      if (!vacancy.expires_at) return true;
      // Supabase stores expires_at as a DATE: keep the vacancy active through
      // the end of that calendar day in Cabo Verde (UTC-01:00).
      const expiryValue = /^\d{4}-\d{2}-\d{2}$/.test(vacancy.expires_at)
        ? `${vacancy.expires_at}T23:59:59.999-01:00`
        : vacancy.expires_at;
      const expiresAt = Date.parse(expiryValue);
      return Number.isFinite(expiresAt) && expiresAt > now;
    })
    .sort((a, b) => Date.parse(b.created_at || 0) - Date.parse(a.created_at || 0))
    .slice(0, Math.max(0, limit));
}

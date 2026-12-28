export function getActiveVacancies(vacancies = [], now = Date.now(), limit = 6) {
  return [...vacancies]
    .filter((vacancy) => {
      if (!vacancy || vacancy.status && vacancy.status !== "published") return false;
      if (!vacancy.expires_at) return true;
      const expiresAt = Date.parse(vacancy.expires_at);
      return Number.isFinite(expiresAt) && expiresAt > now;
    })
    .sort((a, b) => Date.parse(b.created_at || 0) - Date.parse(a.created_at || 0))
    .slice(0, Math.max(0, limit));
}

export function resolveCategorySelection(value) {
  return {
    category: typeof value === "string" ? value : "",
    subcategory: "",
  };
}

export function resolveIslandSelection(value) {
  return {
    island: typeof value === "string" ? value : "",
    municipality: "",
  };
}

/** Append the imported category once; never restore publications editors removed. */
export function appendPublicationsCategory(
  content: Record<string, unknown>,
  publications: Record<string, unknown>,
): Record<string, unknown>[] | null {
  if (
    !Array.isArray(content.categories) ||
    content.categories.some(
      (category) =>
        !category || typeof category !== "object" || Array.isArray(category),
    )
  ) {
    throw new Error("Resource categories must be an array of objects.");
  }
  const categories = content.categories as Record<string, unknown>[];
  if (
    categories.some(
      (category) =>
        String(category.slug || "").toLowerCase() === "publications",
    )
  ) {
    return null;
  }
  return [...categories, publications];
}

import defaults from "./defaults.json";

export type Partner = (typeof defaults.partners.items)[number];

/** Preserve the legacy image shape so already-deployed clients keep working. */
export function upgradePartner(value: unknown): unknown {
  if (!value || typeof value !== "object") return value;
  const partner = value as Record<string, unknown>;
  if (partner._type !== "cmsImage" || partner.partnerVersion === 1)
    return value;
  const original = defaults.partners.items.find(
    (item) => item.logo === partner.url,
  );
  return {
    ...partner,
    partnerVersion: 1,
    name: partner.name ?? original?.name ?? "",
    href: partner.href ?? original?.href ?? "",
  };
}

export function partnerSectionPatch(
  document: {
    content: Record<string, unknown>;
    partnerSectionVersion?: unknown;
  },
  copy: Record<string, unknown>,
): Record<string, unknown> {
  if (document.partnerSectionVersion === 1) return {};
  return {
    ...Object.fromEntries(
      Object.entries(copy)
        .filter(([key]) => !Object.hasOwn(document.content, key))
        .map(([key, value]) => [`content.${key}`, value]),
    ),
    partnerSectionVersion: 1,
  };
}

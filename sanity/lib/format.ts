/** Editable copy can contain {value0}, {value1}, etc. No HTML is evaluated. */
export function formatContent(
  template: string,
  values: Record<string, unknown>,
) {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key] ?? "") : match,
  );
}

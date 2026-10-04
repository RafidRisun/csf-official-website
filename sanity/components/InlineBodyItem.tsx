import type { ObjectItemProps } from "sanity";

/** Keep Sanity's array actions, but render the native form below the header. */
export function InlineBodyItem(props: ObjectItemProps) {
  return (
    <section
      aria-label={`Content block ${props.index + 1}`}
      style={{ border: "1px solid var(--card-border-color)", marginBottom: 16 }}
    >
      {props.renderDefault({
        ...props,
        open: false,
        children: null,
        onOpen: () => props.inputProps.onPathFocus(["type"]),
      })}
      <div style={{ padding: "16px 20px 24px" }}>{props.children}</div>
    </section>
  );
}

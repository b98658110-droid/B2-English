import { Fragment } from "react";

/** Renders **highlight**, ~~wrong~~ and `formula` inline markup. */
export function Rich({ text, color }: { text: string; color?: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|~~[^~]+~~|`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**"))
          return (
            <strong key={i} className="font-semibold" style={{ color: color ?? "var(--c)" }}>
              {p.slice(2, -2)}
            </strong>
          );
        if (p.startsWith("~~") && p.endsWith("~~"))
          return (
            <s key={i} className="text-muted-foreground decoration-bad decoration-2">
              {p.slice(2, -2)}
            </s>
          );
        if (p.startsWith("`") && p.endsWith("`"))
          return (
            <code key={i} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.86em] whitespace-nowrap">
              {p.slice(1, -1)}
            </code>
          );
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

/** Table cell: first line normal, rest muted. */
export function Cell({ text }: { text: string }) {
  const [first, ...rest] = text.split("\n");
  return (
    <>
      <span className="block">
        <Rich text={first} />
      </span>
      {rest.map((r, i) => (
        <span key={i} className="mt-0.5 block text-[0.92em] text-muted-foreground">
          <Rich text={r} />
        </span>
      ))}
    </>
  );
}

import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import type { Block } from "@/data/types";
import { Cell, Rich } from "./Rich";

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <motion.p {...reveal} className="max-w-3xl text-[1.02rem] leading-relaxed">
          <Rich text={block.text} />
        </motion.p>
      );

    case "formula":
      return (
        <motion.div
          {...reveal}
          className="relative overflow-x-auto rounded-2xl border px-5 py-4 font-mono text-[0.92rem] leading-relaxed"
          style={{ background: "color-mix(in oklch, var(--c) 7%, var(--card))", borderColor: "color-mix(in oklch, var(--c) 25%, var(--border))" }}
        >
          <span className="absolute inset-y-3 left-0 w-[3px] rounded-r-full" style={{ background: "var(--c)" }} />
          <Rich text={block.text} />
        </motion.div>
      );

    case "examples":
      return (
        <ul className="grid gap-2">
          {block.items.map((ex, i) => (
            <motion.li
              key={i}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.05 }}
              className="group rounded-2xl border bg-card px-5 py-3.5 transition-colors hover:border-[color-mix(in_oklch,var(--c)_40%,var(--border))]"
            >
              <p className="text-[1.02rem] font-medium leading-relaxed">
                <Rich text={ex.en} />
              </p>
              {ex.ru && (
                <p className="mt-0.5 text-sm text-muted-foreground">
                  <Rich text={ex.ru} />
                </p>
              )}
            </motion.li>
          ))}
        </ul>
      );

    case "table":
      return (
        <motion.div {...reveal} className="overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full min-w-[560px] border-collapse text-[0.94rem]">
            <thead>
              <tr className="bg-muted/60">
                {block.head.map((h, i) => (
                  <th key={i} className="px-4 py-3 text-left font-mono text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t transition-colors hover:bg-muted/40">
                  {row.map((c, i) => (
                    <td key={i} className="px-4 py-3 align-top leading-relaxed">
                      <Cell text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      );

    case "cards":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {block.items.map((c, i) => (
            <motion.div
              key={i}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.06 }}
              className="rounded-2xl border bg-card p-5"
            >
              <h4 className="font-semibold tracking-tight">
                <Rich text={c.title} />
              </h4>
              {c.example && (
                <p className="mt-2 font-medium leading-relaxed">
                  <Rich text={c.example} />
                </p>
              )}
              {c.text && (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <Rich text={c.text} />
                </p>
              )}
            </motion.div>
          ))}
        </div>
      );

    case "note":
      return (
        <motion.div
          {...reveal}
          className="rounded-2xl p-5 text-[0.98rem] leading-relaxed"
          style={{ background: "color-mix(in oklch, var(--c) 9%, transparent)" }}
        >
          {block.title && (
            <span className="mr-2 inline-block rounded-md px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-white" style={{ background: "var(--c)" }}>
              {block.title}
            </span>
          )}
          <Rich text={block.text} />
        </motion.div>
      );

    case "mistakes":
      return (
        <div className="grid gap-2">
          {block.items.map(([w, r], i) => (
            <motion.div
              key={i}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.05 }}
              className="grid overflow-hidden rounded-2xl border bg-card sm:grid-cols-2"
            >
              <div className="flex gap-3 px-4 py-3 text-muted-foreground">
                <X className="mt-1 size-4 shrink-0 text-bad" strokeWidth={2.5} />
                <span className="line-through decoration-bad/60">{w}</span>
              </div>
              <div className="flex gap-3 border-t px-4 py-3 sm:border-l sm:border-t-0" style={{ background: "color-mix(in oklch, var(--ok) 6%, transparent)" }}>
                <Check className="mt-1 size-4 shrink-0 text-ok" strokeWidth={2.5} />
                <span className="font-medium">{r}</span>
              </div>
            </motion.div>
          ))}
        </div>
      );
  }
}

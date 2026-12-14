import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { topics } from "@/data/topics";
import type { Progress } from "@/lib/progress";

export function TopicGrid({ progress }: { progress: Progress }) {
  return (
    <section id="topics" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8">
      <SectionHead
        kicker="01 — Темы"
        title={
          <>
            Десять тем, <span className="font-serif italic font-normal">одна система</span>
          </>
        }
        text="Каждая тема: правило, формула, примеры с переводом, типичные ошибки и тест. Выберите тему и начните."
      />

      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((t, i) => {
          const r = progress[t.id];
          const pct = r ? Math.round((r.best / r.total) * 100) : 0;
          const big = i === 0 || i === 5;
          return (
            <motion.a
              key={t.id}
              href={`#/topic/${t.id}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className={`group relative flex min-h-[210px] flex-col overflow-hidden rounded-3xl border bg-card p-6 transition-shadow hover:shadow-[0_24px_60px_-30px_var(--c)] ${big ? "lg:col-span-2" : ""}`}
              style={{ "--c": t.color } as React.CSSProperties}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
                style={{ background: t.color }}
              />
              <div className="flex items-start justify-between">
                <span
                  className="grid size-11 place-items-center rounded-xl font-mono text-sm font-medium text-white shadow-lg"
                  style={{ background: t.color, boxShadow: `0 10px 24px -10px ${t.color}` }}
                >
                  {String(t.n).padStart(2, "0")}
                </span>
                <span className="grid size-9 place-items-center rounded-full border text-muted-foreground transition group-hover:border-transparent group-hover:bg-foreground group-hover:text-background">
                  <ArrowUpRight className="size-4 transition group-hover:rotate-45" />
                </span>
              </div>

              <div className="mt-auto pt-8">
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{t.short}</p>
                <h3 className={`mt-2 font-semibold leading-tight tracking-tight ${big ? "text-2xl sm:text-3xl" : "text-xl"}`}>{t.en}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.ru}</p>

                <div className="mt-5 flex items-center gap-3">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: t.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="flex items-center gap-1 font-mono text-xs tabular-nums text-muted-foreground">
                    {pct === 100 && <Check className="size-3.5 text-ok" />}
                    {r ? `${pct}%` : "—"}
                  </span>
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

export function SectionHead({ kicker, title, text }: { kicker: string; title: React.ReactNode; text?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-2xl"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{kicker}</p>
      <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted-foreground">{text}</p>}
    </motion.div>
  );
}

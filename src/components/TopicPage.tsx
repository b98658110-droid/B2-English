import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { animate, stagger } from "animejs";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { topics } from "@/data/topics";
import type { Topic } from "@/data/types";
import { BlockView } from "./Blocks";
import { Quiz } from "./Quiz";

const slug = (i: number) => `s-${i}`;

export function TopicPage({ topic, onFinish }: { topic: Topic; onFinish: (id: string, s: number, t: number) => void }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [active, setActive] = useState(0);

  const idx = topics.findIndex((t) => t.id === topic.id);
  const prev = topics[idx - 1];
  const next = topics[idx + 1];
  const nav = [...topic.sections.map((s) => s.title), "Проверь себя"];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const a = animate(".tp-head > *", {
      opacity: [0, 1],
      translateY: [24, 0],
      delay: stagger(80),
      duration: 900,
      ease: "outExpo",
    });
    const b = animate(".tp-num", { scale: [0.6, 1], rotate: [-12, 0], duration: 1100, ease: "outElastic(1, .6)" });
    return () => {
      a.pause();
      b.pause();
    };
  }, [topic.id]);

  useEffect(() => {
    const els = nav.map((_, i) => document.getElementById(slug(i))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.id.split("-")[1]));
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [topic.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (i: number) => document.getElementById(slug(i))?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div style={{ "--c": topic.color } as React.CSSProperties}>
      <motion.div className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left" style={{ scaleX, background: topic.color }} />

      {/* header */}
      <header className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute -top-40 right-0 size-[520px] rounded-full opacity-[0.13] blur-3xl" style={{ background: topic.color }} />
        <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pt-14">
          <a href="#topics" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground">
            <ArrowLeft className="size-4" /> Все темы
          </a>
          <div className="tp-head mt-10 flex flex-col gap-6 sm:flex-row sm:items-end">
            <span
              className="tp-num grid size-20 shrink-0 place-items-center rounded-3xl font-mono text-3xl font-medium text-white sm:size-24 sm:text-4xl"
              style={{ background: topic.color, boxShadow: `0 20px 50px -20px ${topic.color}` }}
            >
              {String(topic.n).padStart(2, "0")}
            </span>
            <div className="opacity-0">
              <p className="font-mono text-xs uppercase tracking-widest" style={{ color: topic.color }}>
                {topic.en}
              </p>
              <h1 className="mt-2 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl">{topic.ru}</h1>
            </div>
          </div>
          <p className="tp-head mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            <span className="block opacity-0">{topic.lead}</span>
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        {/* toc */}
        <aside className="hidden lg:block">
          <nav className="sticky top-24 grid gap-0.5">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Содержание</p>
            {nav.map((t, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`relative rounded-lg px-3 py-2 text-left text-sm transition-colors ${active === i ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {active === i && (
                  <motion.span layoutId="toc" className="absolute inset-0 rounded-lg bg-muted" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                {active === i && (
                  <motion.span layoutId="toc-bar" className="absolute inset-y-2 left-0 w-[3px] rounded-full" style={{ background: topic.color }} />
                )}
                <span className="relative">{t}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-w-0">
          {topic.sections.map((s, i) => (
            <section key={i} id={slug(i)} className="scroll-mt-24 pb-14">
              <motion.h2
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-5 flex items-center gap-3 text-2xl font-semibold tracking-tight"
              >
                <span className="font-mono text-sm font-normal text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </motion.h2>
              <div className="grid gap-4">
                {s.blocks.map((b, k) => (
                  <BlockView key={k} block={b} />
                ))}
              </div>
            </section>
          ))}

          <section id={slug(topic.sections.length)} className="scroll-mt-24">
            <h2 className="mb-5 flex items-center gap-3 text-2xl font-semibold tracking-tight">
              <span className="font-mono text-sm font-normal text-muted-foreground">{String(nav.length).padStart(2, "0")}</span>
              Проверь себя
            </h2>
            <Quiz topic={topic} onFinish={(s, t) => onFinish(topic.id, s, t)} />
          </section>

          {/* prev / next */}
          <div className="mt-14 grid gap-3 sm:grid-cols-2">
            {prev ? <NavCard t={prev} dir="prev" /> : <span />}
            {next && <NavCard t={next} dir="next" />}
          </div>
        </main>
      </div>
    </div>
  );
}

function NavCard({ t, dir }: { t: Topic; dir: "prev" | "next" }) {
  return (
    <motion.a
      href={`#/topic/${t.id}`}
      whileHover={{ y: -3 }}
      className={`group flex items-center gap-4 rounded-2xl border bg-card p-5 ${dir === "next" ? "sm:col-start-2 sm:flex-row-reverse sm:text-right" : ""}`}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: t.color }}>
        {dir === "prev" ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
      </span>
      <span>
        <span className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{dir === "prev" ? "Назад" : "Дальше"} · {String(t.n).padStart(2, "0")}</span>
        <span className="mt-0.5 block font-medium">{t.en}</span>
      </span>
    </motion.a>
  );
}

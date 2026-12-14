import { useEffect, useRef, useState } from "react";
import { animate, stagger, svg, createTimeline } from "animejs";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BarChart3 } from "lucide-react";
import { topics, totalQuestions, totalExamples } from "@/data/topics";
import { Rich } from "./Rich";

const TRANSFORMS = [
  { c: "#2563eb", t: "Impersonal", from: "It is said that he lives in Paris.", to: "He is said **to live** in Paris." },
  { c: "#16a34a", t: "Causative", from: "A hairdresser cut my hair.", to: "I **had my hair cut**." },
  { c: "#0d9488", t: "Inversion", from: "If I had known, I would have helped.", to: "**Had I known**, I would have helped." },
  { c: "#1e40af", t: "Participle", from: "After she had finished, she left.", to: "**Having finished**, she left." },
  { c: "#db2777", t: "Passive", from: "They gave Anna a prize.", to: "**Anna was given** a prize." },
  { c: "#7c3aed", t: "Comparison", from: "It's much less cold than last winter.", to: "It's **nowhere near as cold as** last winter." },
];

function Counter({ value, delay = 0 }: { value: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const o = { v: 0 };
    const a = animate(o, {
      v: value,
      duration: 1800,
      delay,
      ease: "outExpo",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = String(Math.round(o.v));
      },
    });
    return () => {
      a.pause();
    };
  }, [value, delay]);
  return <span ref={ref}>0</span>;
}

export function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const tl = createTimeline({ defaults: { ease: "outExpo" } });
    tl.add(titleRef.current!.querySelectorAll(".char"), {
      translateY: ["105%", "0%"],
      rotate: [8, 0],
      opacity: [0, 1],
      duration: 1100,
      delay: stagger(38),
    }).add(
      ".hero-fade",
      { opacity: [0, 1], translateY: [16, 0], duration: 900, delay: stagger(90) },
      "-=800",
    );

    let draw: ReturnType<typeof animate> | undefined;
    if (pathRef.current) {
      const [d] = svg.createDrawable(pathRef.current);
      draw = animate(d, { draw: ["0 0", "0 1"], duration: 2600, delay: 400, ease: "inOutQuart" });
    }
    return () => {
      tl.pause();
      draw?.pause();
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % TRANSFORMS.length), 3400);
    return () => clearInterval(id);
  }, []);

  const word = (w: string, extra = "") =>
    w.split("").map((ch, k) => (
      <span key={k} className={`char ${extra}`}>
        {ch === " " ? " " : ch}
      </span>
    ));

  const t = TRANSFORMS[i];

  return (
    <section className="noise relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <svg className="pointer-events-none absolute -right-20 top-10 hidden h-[560px] w-[900px] opacity-60 lg:block" viewBox="0 0 900 560" fill="none">
        <path
          ref={pathRef}
          d="M20 420 C 180 120, 360 520, 520 260 S 820 80, 880 300"
          stroke="url(#g)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="g" x1="0" x2="900" y1="0" y2="0" gradientUnits="userSpaceOnUse">
            {topics.map((tp, k) => (
              <stop key={tp.id} offset={k / (topics.length - 1)} stopColor={tp.color} />
            ))}
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pb-28 lg:pt-24">
        <div>
          <div className="hero-fade mb-7 inline-flex items-center gap-2 rounded-full border bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur opacity-0">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            Upper-Intermediate · Advanced
          </div>

          <h1 ref={titleRef} className="text-[clamp(3.2rem,10vw,7.4rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
            <span className="block overflow-hidden pb-1">{word("B2+")}</span>
            <span className="block overflow-hidden pb-3 font-serif font-normal italic tracking-[-0.02em]">{word("Grammar")}</span>
          </h1>

          <p className="hero-fade mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground opacity-0">
            Десять тем продвинутой грамматики английского. Объясняем точно и простым языком, с примерами, типичными ошибками и тестами.
          </p>

          <div className="hero-fade mt-8 flex flex-wrap gap-3 opacity-0">
            <a href="#topics" className="group inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition hover:opacity-90">
              Начать изучение
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
            </a>
            <a href="#progress" className="inline-flex h-11 items-center gap-2 rounded-full border bg-card px-5 text-sm font-medium transition hover:bg-muted">
              <BarChart3 className="size-4" />
              Мой прогресс
            </a>
          </div>

          <dl className="hero-fade mt-12 grid max-w-md grid-cols-3 gap-6 opacity-0">
            {[
              [topics.length, "тем"],
              [totalExamples, "примеров"],
              [totalQuestions, "вопросов"],
            ].map(([v, l], k) => (
              <div key={l as string}>
                <dt className="font-mono text-3xl font-medium tabular-nums tracking-tight">
                  <Counter value={v as number} delay={600 + k * 150} />
                </dt>
                <dd className="mt-1 text-sm text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* sentence transformer */}
        <div className="hero-fade relative opacity-0">
          <div className="absolute -inset-6 rounded-[2rem] opacity-30 blur-3xl transition-colors duration-700" style={{ background: t.c }} />
          <div className="relative rounded-3xl border bg-card/80 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,.35)] backdrop-blur-xl sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">transform.en</span>
            </div>

            <div className="relative min-h-[210px]" style={{ "--c": t.c } as React.CSSProperties}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium text-white" style={{ background: t.c }}>
                    {t.t}
                  </span>
                  <p className="mt-5 text-base text-muted-foreground line-through decoration-muted-foreground/40">{t.from}</p>
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.25, duration: 0.4 }}
                    className="my-4 ml-1 h-8 w-px origin-top"
                    style={{ background: t.c }}
                  />
                  <p className="text-2xl font-medium leading-snug tracking-tight sm:text-[1.7rem]">
                    <Rich text={t.to} />
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex gap-1.5">
              {TRANSFORMS.map((x, k) => (
                <button
                  key={k}
                  aria-label={x.t}
                  onClick={() => setI(k)}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-muted"
                >
                  {k === i && (
                    <motion.span
                      layoutId="bar"
                      className="block h-full rounded-full"
                      style={{ background: x.c }}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3.4, ease: "linear" }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

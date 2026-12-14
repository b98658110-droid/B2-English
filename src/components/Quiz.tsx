import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { animate, stagger } from "animejs";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import type { Topic } from "@/data/types";
import { Rich } from "./Rich";

export function Quiz({ topic, onFinish }: { topic: Topic; onFinish: (score: number, total: number) => void }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const optsRef = useRef<HTMLDivElement>(null);

  const q = topic.quiz[idx];
  const total = topic.quiz.length;

  useEffect(() => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  }, [topic.id]);

  useEffect(() => {
    if (!optsRef.current || done) return;
    const a = animate(optsRef.current.querySelectorAll("button"), {
      opacity: [0, 1],
      translateX: [-10, 0],
      delay: stagger(55, { start: 120 }),
      duration: 500,
      ease: "outQuart",
    });
    return () => {
      a.pause();
    };
  }, [idx, done, topic.id]);

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
    else if (optsRef.current) {
      const el = optsRef.current.querySelectorAll("button")[i];
      animate(el, { translateX: [0, -7, 7, -5, 5, 0], duration: 420, ease: "inOutSine" });
    }
  };

  const next = () => {
    if (idx + 1 < total) {
      setIdx(idx + 1);
      setPicked(null);
    } else {
      setDone(true);
      onFinish(score, total);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border bg-card">
      <div className="absolute inset-x-0 top-0 h-1 bg-muted">
        <motion.div
          className="h-full"
          style={{ background: "var(--c)" }}
          animate={{ width: `${((done ? total : idx + (picked !== null ? 1 : 0)) / total) * 100}%` }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="p-6 sm:p-9">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={`q-${idx}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <span>
                  Вопрос {idx + 1} / {total}
                </span>
                <span>Счёт: {score}</span>
              </div>
              <p className="mt-5 text-xl font-medium leading-snug tracking-tight sm:text-2xl">{q.q}</p>

              <div ref={optsRef} className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {q.options.map((o, i) => {
                  const isAns = i === q.answer;
                  const isPicked = i === picked;
                  const state = picked === null ? "idle" : isAns ? "right" : isPicked ? "wrong" : "dim";
                  return (
                    <button
                      key={i}
                      onClick={() => choose(i)}
                      disabled={picked !== null}
                      className={[
                        "group flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-[0.98rem] font-medium opacity-0 transition-colors",
                        state === "idle" && "hover:border-[var(--c)] hover:bg-[color-mix(in_oklch,var(--c)_6%,transparent)]",
                        state === "right" && "border-ok bg-[color-mix(in_oklch,var(--ok)_12%,transparent)]",
                        state === "wrong" && "border-bad bg-[color-mix(in_oklch,var(--bad)_10%,transparent)]",
                        state === "dim" && "text-muted-foreground",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <span
                        className={[
                          "grid size-7 shrink-0 place-items-center rounded-lg border font-mono text-xs transition-colors",
                          state === "right" && "border-ok bg-ok text-white",
                          state === "wrong" && "border-bad bg-bad text-white",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                      >
                        {state === "right" ? <Check className="size-4" /> : state === "wrong" ? <X className="size-4" /> : "ABCD"[i]}
                      </span>
                      {o}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {picked !== null && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-muted/60 p-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-[0.98rem] leading-relaxed">
                        <span className={`mr-2 font-semibold ${picked === q.answer ? "text-ok" : "text-bad"}`}>
                          {picked === q.answer ? "Верно!" : "Не совсем."}
                        </span>
                        <Rich text={q.explain} />
                      </p>
                      <button
                        onClick={next}
                        className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition hover:opacity-90"
                      >
                        {idx + 1 < total ? "Дальше" : "Результат"}
                        <ArrowRight className="size-4" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <Result key="result" score={score} total={total} onRestart={restart} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Result({ score, total, onRestart }: { score: number; total: number; onRestart: () => void }) {
  const ringRef = useRef<SVGCircleElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const pct = Math.round((score / total) * 100);
  const C = 2 * Math.PI * 52;

  useEffect(() => {
    const o = { v: 0 };
    const a = animate(o, {
      v: pct,
      duration: 1600,
      ease: "outExpo",
      onUpdate: () => {
        if (numRef.current) numRef.current.textContent = `${Math.round(o.v)}%`;
        if (ringRef.current) ringRef.current.style.strokeDashoffset = String(C - (C * o.v) / 100);
      },
    });
    return () => {
      a.pause();
    };
  }, [pct, C]);

  const msg =
    pct === 100 ? "Идеально. Тема освоена." : pct >= 80 ? "Отлично! Почти без ошибок." : pct >= 50 ? "Неплохо. Перечитай правило и попробуй ещё раз." : "Стоит повторить тему и пройти тест заново.";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-8 py-4 text-center sm:flex-row sm:text-left"
    >
      <div className="relative size-36 shrink-0">
        <svg viewBox="0 0 120 120" className="size-full -rotate-90">
          <circle cx="60" cy="60" r="52" fill="none" stroke="var(--muted)" strokeWidth="9" />
          <circle ref={ringRef} cx="60" cy="60" r="52" fill="none" stroke="var(--c)" strokeWidth="9" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} />
        </svg>
        <span ref={numRef} className="absolute inset-0 grid place-items-center font-mono text-3xl font-medium tabular-nums">
          0%
        </span>
      </div>
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {score} из {total} правильно
        </p>
        <p className="mt-2 text-2xl font-semibold tracking-tight">{msg}</p>
        <p className="mt-1 text-muted-foreground">Лучший результат сохраняется и попадает в графики прогресса.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
          <button onClick={onRestart} className="inline-flex h-10 items-center gap-2 rounded-full border px-5 text-sm font-medium transition hover:bg-muted">
            <RotateCcw className="size-4" /> Пройти ещё раз
          </button>
          <a href="#progress" className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition hover:opacity-90">
            Смотреть прогресс <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

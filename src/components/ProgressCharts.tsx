import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { animate } from "animejs";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts";
import { RotateCcw } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { topics, totalQuestions } from "@/data/topics";
import type { Progress } from "@/lib/progress";
import { SectionHead } from "./TopicGrid";

const masteryConfig = {
  mastery: { label: "Освоено, %", color: "var(--chart-1)" },
} satisfies ChartConfig;

const scoreConfig = {
  correct: { label: "Правильно" },
  ...Object.fromEntries(topics.map((t) => [t.id, { label: t.en, color: t.color }])),
} satisfies ChartConfig;

const overallConfig = {
  value: { label: "Общий прогресс", color: "var(--foreground)" },
} satisfies ChartConfig;

export function ProgressCharts({ progress, onReset }: { progress: Progress; onReset: () => void }) {
  const data = topics.map((t) => {
    const r = progress[t.id];
    return {
      id: t.id,
      label: String(t.n).padStart(2, "0"),
      name: t.en,
      mastery: r ? Math.round((r.best / r.total) * 100) : 0,
      correct: r?.best ?? 0,
      total: t.quiz.length,
      color: t.color,
    };
  });

  const correct = data.reduce((s, d) => s + d.correct, 0);
  const overall = Math.round((correct / totalQuestions) * 100);
  const started = Object.keys(progress).length;
  const mastered = data.filter((d) => d.mastery === 100).length;

  return (
    <section id="progress" className="scroll-mt-20 border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHead
            kicker="02 — Прогресс"
            title={
              <>
                Ваш результат <span className="font-serif italic font-normal">в цифрах</span>
              </>
            }
            text="Графики строятся по лучшему результату в каждом тесте. Данные хранятся только в вашем браузере."
          />
          {started > 0 && (
            <button onClick={onReset} className="inline-flex h-9 shrink-0 items-center gap-2 self-start rounded-full border bg-card px-4 text-sm text-muted-foreground transition hover:text-foreground sm:self-auto">
              <RotateCcw className="size-3.5" /> Сбросить
            </button>
          )}
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {/* overall radial */}
          <ChartCard title="Общий прогресс" desc={`${correct} из ${totalQuestions} вопросов`} delay={0}>
            <div className="relative">
            <ChartContainer config={overallConfig} className="mx-auto aspect-square max-h-[240px]">
              <RadialBarChart data={[{ name: "value", value: overall, fill: "var(--color-value)" }]} startAngle={90} endAngle={90 - (overall / 100) * 360} innerRadius={84} outerRadius={112}>
                <PolarGrid gridType="circle" radialLines={false} stroke="none" className="first:fill-muted last:fill-card" polarRadius={[90, 78]} />
                <RadialBar dataKey="value" background cornerRadius={10} />
                <PolarRadiusAxis tick={false} tickLine={false} axisLine={false} />
              </RadialBarChart>
            </ChartContainer>
            <OverallLabel value={overall} />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-3 text-center">
              <Stat label="тем начато" value={`${started}/10`} />
              <Stat label="на 100%" value={`${mastered}`} />
            </div>
          </ChartCard>

          {/* radar */}
          <ChartCard title="Карта навыков" desc="Процент освоения по темам" delay={0.08}>
            <ChartContainer config={masteryConfig} className="mx-auto aspect-square max-h-[300px]">
              <RadarChart data={data} outerRadius="72%">
                <ChartTooltip cursor={false} content={<ChartTooltipContent labelKey="name" nameKey="mastery" />} />
                <PolarGrid className="stroke-border" />
                <PolarAngleAxis dataKey="label" tick={{ fill: "var(--muted-foreground)", fontSize: 11, fontFamily: "Geist Mono" }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar dataKey="mastery" fill="var(--color-mastery)" fillOpacity={0.25} stroke="var(--color-mastery)" strokeWidth={2} dot={{ r: 3, fillOpacity: 1 }} isAnimationActive animationDuration={1200} />
              </RadarChart>
            </ChartContainer>
          </ChartCard>

          {/* bar */}
          <ChartCard title="Баллы по темам" desc="Лучший результат: правильных ответов" delay={0.16} className="lg:col-span-1">
            <ChartContainer config={scoreConfig} className="aspect-auto h-[300px] w-full">
              <BarChart data={data} layout="vertical" margin={{ left: 0, right: 28 }}>
                <CartesianGrid horizontal={false} />
                <YAxis dataKey="label" type="category" tickLine={false} axisLine={false} width={28} tick={{ fontFamily: "Geist Mono", fontSize: 11 }} />
                <XAxis type="number" domain={[0, 6]} hide />
                <ChartTooltip cursor={false} content={<ChartTooltipContent labelKey="name" hideIndicator={false} />} />
                <Bar dataKey="correct" name="Правильно" radius={6} animationDuration={1100} background={{ fill: "var(--muted)", radius: 6 }}>
                  {data.map((d) => (
                    <Cell key={d.id} fill={d.color} />
                  ))}
                  <LabelList dataKey="correct" position="right" offset={8} className="fill-muted-foreground" fontSize={11} formatter={(v: number) => (v ? v : "")} />
                </Bar>
              </BarChart>
            </ChartContainer>
          </ChartCard>
        </div>

        {started === 0 && (
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-6 text-center text-sm text-muted-foreground">
            Пока пусто. Пройдите тест в любой теме, и графики оживут.
          </motion.p>
        )}
      </div>
    </section>
  );
}

function ChartCard({ title, desc, children, delay, className = "" }: { title: string; desc: string; children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col rounded-3xl border bg-card p-6 ${className}`}
    >
      <p className="font-medium tracking-tight">{title}</p>
      <p className="text-sm text-muted-foreground">{desc}</p>
      <div className="mt-4 flex-1">{children}</div>
    </motion.div>
  );
}

function OverallLabel({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const o = { v: 0 };
    const a = animate(o, {
      v: value,
      duration: 1500,
      ease: "outExpo",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = `${Math.round(o.v)}%`;
      },
    });
    return () => {
      a.pause();
    };
  }, [value]);
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center">
      <span ref={ref} className="font-mono text-4xl font-medium tabular-nums tracking-tight">
        0%
      </span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-muted/60 py-3">
      <p className="font-mono text-xl font-medium tabular-nums">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

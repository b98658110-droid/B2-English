import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { topics } from "@/data/topics";
import { useHashRoute, useProgress } from "@/lib/progress";
import { Hero } from "@/components/Hero";
import { TopicGrid } from "@/components/TopicGrid";
import { TopicPage } from "@/components/TopicPage";
import { ProgressCharts } from "@/components/ProgressCharts";

function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const s = localStorage.getItem("b2-theme");
      if (s) return s === "dark";
    } catch {
      /* ignore */
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("b2-theme", dark ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [dark]);
  return [dark, setDark] as const;
}

export default function App() {
  const route = useHashRoute();
  const { progress, save, reset } = useProgress();
  const [dark, setDark] = useTheme();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  const topicId = route.startsWith("topic/") ? route.slice(6) : null;
  const topic = topicId ? topics.find((t) => t.id === topicId) : undefined;

  // anchors on the home page (#topics, #progress)
  useEffect(() => {
    if (topic) return;
    if (route === "topics" || route === "progress") {
      requestAnimationFrame(() => document.getElementById(route)?.scrollIntoView({ behavior: "smooth" }));
    }
  }, [route, topic]);

  const done = Object.values(progress).reduce((s, r) => s + r.best, 0);

  return (
    <div className="min-h-dvh">
      <header
        className={`sticky top-0 z-40 transition-[background,border-color,backdrop-filter] duration-300 ${scrolled ? "border-b bg-background/75 backdrop-blur-xl" : "border-b border-transparent"}`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#/" onClick={() => window.scrollTo({ top: 0 })} className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-foreground font-mono text-xs font-medium text-background">B2</span>
            <span className="font-semibold tracking-tight">
              B2+ <span className="font-serif text-lg font-normal italic">Grammar</span>
            </span>
          </a>
          <nav className="flex items-center gap-1">
            <a href="#topics" className="hidden rounded-full px-3.5 py-2 text-sm text-muted-foreground transition hover:text-foreground sm:block">
              Темы
            </a>
            <a href="#progress" className="flex items-center gap-2 rounded-full px-3.5 py-2 text-sm text-muted-foreground transition hover:text-foreground">
              Прогресс
              {done > 0 && <span className="rounded-full bg-foreground px-1.5 py-0.5 font-mono text-[10px] text-background">{done}</span>}
            </a>
            <button
              onClick={() => setDark(!dark)}
              aria-label="Сменить тему"
              className="relative ml-1 grid size-9 place-items-center overflow-hidden rounded-full border transition hover:bg-muted"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={dark ? "d" : "l"}
                  initial={{ y: 14, opacity: 0, rotate: -40 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -14, opacity: 0, rotate: 40 }}
                  transition={{ duration: 0.25 }}
                >
                  {dark ? <Moon className="size-4" /> : <Sun className="size-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {topic ? (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <TopicPage topic={topic} onFinish={save} />
          </motion.div>
        ) : (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Hero />
            <TopicGrid progress={progress} />
            <ProgressCharts progress={progress} onReset={reset} />
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
          <span>
            B2+ <span className="font-serif italic">Grammar</span> · справочник по продвинутой грамматике
          </span>
          <span className="font-mono text-xs">React · Motion · Anime.js · shadcn/ui</span>
        </div>
      </footer>
    </div>
  );
}

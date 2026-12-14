import { useCallback, useEffect, useState } from "react";

export type Result = { best: number; total: number; attempts: number };
export type Progress = Record<string, Result>;

const KEY = "b2-grammar-progress-v1";

function read(): Progress {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(read);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => e.key === KEY && setProgress(read());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const save = useCallback((id: string, score: number, total: number) => {
    setProgress((prev) => {
      const old = prev[id];
      const next: Progress = {
        ...prev,
        [id]: { best: Math.max(old?.best ?? 0, score), total, attempts: (old?.attempts ?? 0) + 1 },
      };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* storage unavailable */
    }
    setProgress({});
  }, []);

  return { progress, save, reset };
}

export function useHashRoute() {
  const get = () => window.location.hash.replace(/^#\/?/, "");
  const [route, setRoute] = useState(get);
  useEffect(() => {
    const on = () => setRoute(get());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

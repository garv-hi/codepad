"use client";

import { useEffect, useState } from "react";

export function useTypewriter(
  total: number,
  active: boolean,
  duration = 2200,
  reduced = false,
  resetKey: number | string = 0,
) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!active || reduced) return;

    let raf = 0;
    const t0 = performance.now();
    const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, x));

    const tick = (t: number) => {
      const p = (t - t0) / duration;
      setN(Math.round(ease(p) * total));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, total, duration, reduced, resetKey]);

  if (!active) return 0;
  return reduced ? total : n;
}

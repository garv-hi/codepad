"use client";

import { useEffect } from "react";
import Lenis from "lenis";

interface WindowWithLenis extends Window {
  __lenis?: Lenis;
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      autoResize: true,
    });

    const win = window as WindowWithLenis;
    win.__lenis = lenis;

    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      lenis.resize();
    });

    if (document.body) {
      ro.observe(document.body);
    }
    if (document.documentElement) {
      ro.observe(document.documentElement);
    }

    const t1 = setTimeout(() => lenis.resize(), 300);
    const t2 = setTimeout(() => lenis.resize(), 1000);
    const t3 = setTimeout(() => lenis.resize(), 2500);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { duration: 1.0 });
    };
    window.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      ro.disconnect();
      window.removeEventListener("click", onClick);
      lenis.destroy();
      delete win.__lenis;
    };
  }, []);

  return null;
}

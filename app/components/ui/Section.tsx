"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/tokens";

const IN_VIEW = { once: true, margin: "-80px" } as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: IN_VIEW,
  transition: { duration: 0.7, delay, ease: EASE.expo },
});

export function SectionGlow({ from, mid }: { from: string; mid?: string }) {
  const style: CSSProperties = {
    background: `radial-gradient(circle,
      color-mix(in srgb, ${from} 20%, transparent),
      color-mix(in srgb, ${mid ?? from} 10%, transparent) 45%,
      transparent 70%)`,
  };
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 h-140 w-225 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] opacity-25"
      style={style}
    />
  );
}

export function SectionHeader({
  label,
  title,
  description,
  center,
}: {
  label?: string;
  title: ReactNode;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-12 max-w-4xl ${center ? "mx-auto text-center" : ""}`}>
      {label && (
        <motion.div
          {...rise(0)}
          className={`mb-3.5 flex items-center gap-2.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.06em] text-fn ${center ? "justify-center" : ""}`}
        >
          <span className="size-1.5 rounded-full bg-fn shadow-[0_0_8px_var(--color-fn)]" />
          {label}
        </motion.div>
      )}
      <motion.h2
        {...rise(0.08)}
        className="font-heading text-[clamp(2.2rem,4.5vw,3.4rem)] font-light leading-[1.12] tracking-[-0.025em] text-white"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          {...rise(0.16)}
          className={`mt-4 max-w-[65ch] text-[16px] sm:text-[17px] text-zinc-400 leading-relaxed font-normal tracking-[-0.01em] ${center ? "mx-auto" : ""}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

export function Section({
  id,
  label,
  title,
  description,
  glowFrom,
  glowMid,
  className,
  center,
  compact,
  children,
}: {
  id?: string;
  label?: string;
  title: ReactNode;
  description?: string;
  glowFrom: string;
  glowMid?: string;
  className?: string;
  center?: boolean;
  compact?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`relative overflow-hidden ${compact ? "py-16 sm:py-20" : "py-24"} ${className ?? ""}`}>
      <SectionGlow from={glowFrom} mid={glowMid} />
      <div className={`relative mx-auto w-full max-w-[1400px] px-4 sm:px-8 ${center ? "flex flex-col items-center" : ""}`}>
        <SectionHeader label={label} title={title} description={description} center={center} />
        {children}
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { EASE } from "@/lib/tokens";
import Link from "next/link";

export function HeroContent({ mounted, reduced }: { mounted: boolean; reduced: boolean }) {
  const rise = (d: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: reduced ? 0 : 0.7, delay: reduced ? 0 : d, ease: EASE.expo },
  });

  return (
    <div className="flex flex-col items-center text-center mx-auto w-full max-w-350">
      <motion.h1
        {...rise(0)}
        className="font-heading font-light text-[clamp(3.1rem,6.4vw,6.2rem)] leading-[1.06] tracking-[-0.03em] text-white text-center mb-4 w-full max-w-345 mx-auto select-none"
      >
        <span className="block">Multi-Language</span>
        <span className="block mt-1 sm:mt-2.5">
          <span className="bg-linear-to-r from-white via-tnfg to-fn bg-clip-text text-transparent font-normal">
            Compiler &amp; Editor
          </span>
        </span>
      </motion.h1>

      <motion.p
        {...rise(0.06)}
        className="mb-8 text-[16px] sm:text-[18px] font-normal tracking-tight text-zinc-400 select-none"
      >
        with built-in AI assistant
      </motion.p>

      <motion.div {...rise(0.12)} className="flex items-center justify-center gap-4 flex-wrap">
        <Link
          href="/editor"
          className="inline-flex items-center gap-2.5 font-semibold text-[15px] bg-fn hover:bg-fn/90 text-tndark px-8 py-3.5 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(122,162,247,0.5)]"
        >
          Launch Web Editor <ArrowRight size={15} />
        </Link>
        <a
          href="#languages"
          className="inline-flex items-center gap-2 font-medium text-[15px] text-zinc-300 hover:text-white border border-white/10 hover:border-white/25 bg-tnnav/60 hover:bg-tn2 px-7 py-3.5 rounded-xl transition-all"
        >
          Explore Runtimes <ArrowDown size={14} />
        </a>
      </motion.div>

      <motion.div
        {...rise(0.18)}
        className="mt-6 flex items-center justify-center gap-2.5 font-mono text-[12.5px] text-zinc-400 select-none flex-wrap"
      >
        <span>13+ languages</span>
        <span className="text-zinc-600">·</span>
        <span>isolated runtimes</span>
        <span className="text-zinc-600">·</span>
        <span>median run 184ms</span>
        <span className="text-zinc-600">·</span>
        <span>open source</span>
      </motion.div>
    </div>
  );
}

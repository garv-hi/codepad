"use client";

import { useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "@/lib/tokens";
import { HeroTerminalAgent } from "./terminal/HeroTerminalAgent";
import { HeroTerminalConsole } from "./terminal/HeroTerminalConsole";
import { HeroTerminalEditor } from "./terminal/HeroTerminalEditor";
import { HeroTerminalToolbar } from "./terminal/HeroTerminalToolbar";

export function HeroTerminal({ mounted, reduced }: { mounted: boolean; reduced: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const springConfig = { damping: 28, stiffness: 260, mass: 0.4 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseX.set(x);
      mouseY.set(y);
      smoothX.set(x);
      smoothY.set(y);
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <motion.div
      className="group relative mx-auto w-full max-w-[1400px]"
      initial={{ opacity: 0, y: 32, scale: 0.98 }}
      animate={mounted ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : 0.2, ease: EASE.expo }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-3xl opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(122, 162, 247, 0.45) 0%, rgba(187, 154, 247, 0.28) 45%, transparent 72%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[2px] rounded-[18px] opacity-75 blur-[5px] transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(122, 162, 247, 0.75) 0%, rgba(187, 154, 247, 0.5) 45%, rgba(125, 207, 255, 0.65) 100%)",
        }}
      />

      <div
        ref={containerRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative z-10 cursor-pointer select-none overflow-hidden rounded-2xl border border-white/12 bg-tndark text-left shadow-[0_25px_80px_rgba(0,0,0,0.9)]"
      >
        <div className="flex h-[560px] w-full divide-x divide-white/10 bg-tndark sm:h-[620px] lg:h-[660px]">
          <div className="flex min-w-0 flex-1 flex-col divide-y divide-white/8 bg-tn">
            <HeroTerminalToolbar />
            <HeroTerminalEditor />
            <HeroTerminalConsole />
          </div>

          <HeroTerminalAgent />
        </div>

        <Link
          href="/editor"
          className={`absolute inset-0 z-50 bg-transparent backdrop-blur-[3px] transition-opacity duration-300 ${
            isHovered ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <motion.div
            style={{
              x: smoothX,
              y: smoothY,
              translateX: "-50%",
              translateY: "-50%",
            }}
            className="pointer-events-none absolute top-0 left-0 whitespace-nowrap"
          >
            <motion.span
              animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-fn px-6 py-3 font-sans text-[14px] font-semibold text-tndark shadow-[0_12px_36px_rgba(0,0,0,0.4)] hover:bg-fn/90"
            >
              Launch Interactive Editor <ArrowUpRight size={16} />
            </motion.span>
          </motion.div>
        </Link>
      </div>
    </motion.div>
  );
}

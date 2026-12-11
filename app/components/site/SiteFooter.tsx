"use client";

import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { KodepadIcon } from "@/app/components/ui/KodepadIcon";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/8 bg-tndark text-zinc-400 py-14 select-none">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between pb-10 border-b border-white/6">
          {/* Brand */}
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center gap-2.5 font-semibold text-[17px] font-heading tracking-[-0.01em] text-white">
              <KodepadIcon size={22} className="text-white shrink-0" />
              CodePad
            </Link>
            <p className="text-[13px] text-zinc-500 max-w-[34ch]">
              Cloud sandboxes and real compilers with an intelligent resident AI pair programmer.
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center gap-6 text-[13px] font-medium">
            <a href="#languages" className="text-zinc-400 hover:text-white transition-colors">
              Runtimes
            </a>
            <a href="#features" className="text-zinc-400 hover:text-white transition-colors">
              Assistant
            </a>
            <a
              href="https://github.com/kodepad/kodepad"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
            >
              <GithubIcon size={14} />
              GitHub
            </a>
            <Link
              href="/editor"
              className="inline-flex items-center gap-1.5 font-semibold text-fn hover:text-fn/80 transition-colors"
            >
              Open Editor →
            </Link>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] font-mono text-zinc-400">
          <div>
            <span>CodePad · Built for developer speed and visual precision.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/8 bg-tnnav px-3 py-1.5 text-zinc-400 hover:border-white/20 hover:text-white transition-all"
          >
            <ArrowUp size={12} /> back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

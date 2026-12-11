"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function RunLocallySection() {
  return (
    <section id="open-source" className="relative overflow-hidden bg-tndark">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black_45%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-4 py-24 sm:px-8 sm:py-28 lg:py-32 flex flex-col items-center text-center z-10">
        <h2 className="font-heading font-light text-[clamp(3.1rem,6.5vw,5.4rem)] leading-[1.05] tracking-[-0.035em] text-white max-w-4xl select-none">
          Run CodePad{" "}
          <span className="bg-linear-to-r from-white via-tnfg to-fn bg-clip-text text-transparent font-normal">
            Anywhere
          </span>
          .
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-5 mt-12 sm:mt-14">
          <Link
            href="/editor"
            className="inline-flex items-center gap-3 rounded-2xl bg-fn hover:bg-fn/85 px-9 py-4 text-[16px] font-semibold text-tndark transition-all hover:-translate-y-1 hover:shadow-[0_0_36px_rgba(122,162,247,0.5)] cursor-pointer"
          >
            Launch Web Editor <ArrowRight size={17} />
          </Link>
          <a
            href="https://github.com/kodepad/kodepad"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-2xl border border-white/12 hover:border-white/28 bg-tnnav/90 hover:bg-tn2 px-8 py-4 text-[16px] font-medium text-white transition-all hover:-translate-y-0.5 cursor-pointer shadow-lg shadow-black/40"
          >
            <GithubIcon size={17} />
            GitHub Repository
          </a>
        </div>

        <div className="flex items-center justify-center gap-2.5 font-mono text-[12.5px] text-zinc-400 select-none flex-wrap mt-8">
          <span>13+ languages</span>
          <span className="text-zinc-600">·</span>
          <span>isolated runtimes</span>
          <span className="text-zinc-600">·</span>
          <span>median run 184ms</span>
          <span className="text-zinc-600">·</span>
          <span>open source</span>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TerminalWindow } from "@/app/components/ui/TerminalWindow";
import { CodeLines, flatTokens } from "@/app/components/ui/CodeLines";
import { useTypewriter } from "@/lib/hooks/useTypewriter";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { prompts } from "@/lib/data/prompts";
import Link from "next/link";

const EDITOR_SCROLL =
  "h-[400px] sm:h-[440px] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.15)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/10";

export function PromptSection() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [nonce, setNonce] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const prompt = prompts[index];
  const total = flatTokens(prompt.code);
  const typed = useTypewriter(total, inView, 2200, reduced, `${index}-${nonce}`);

  const pick = (i: number) => {
    setIndex(i);
    setNonce((n) => n + 1);
  };

  return (
    <section id="features" className="relative overflow-hidden bg-tndark">
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-24 sm:px-8 sm:py-28 lg:py-32">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          <div className="lg:col-span-7 xl:col-span-7 order-2 lg:order-1">
            <div className="rounded-2xl border border-white/8 bg-tn2 overflow-hidden shadow-2xl">
              <TerminalWindow
                filename={prompt.file}
                editorClassName={EDITOR_SCROLL}
                editor={<CodeLines lines={prompt.code} typed={typed} />}
              />
            </div>
          </div>

          <div className="lg:col-span-5 xl:col-span-5 order-1 lg:order-2 flex flex-col justify-center text-left">
            <h2 className="font-heading font-light text-[clamp(2.7rem,5.2vw,4.2rem)] leading-[1.08] tracking-[-0.03em] text-white select-none">
              <span className="block">Prompt in,</span>
              <span className="block mt-1.5 sm:mt-2.5">
                <span className="bg-linear-to-r from-white via-tnfg to-kw bg-clip-text text-transparent font-normal">
                  running code
                </span>{" "}
                out.
              </span>
            </h2>

            <p className="mt-6 text-[17.5px] sm:text-[18.5px] text-zinc-400 leading-relaxed font-normal max-w-[44ch]">
              Instruct the resident assistant in plain language. Watch code stream live into your editor.
            </p>

            <div className="mt-10 flex flex-col gap-3">
              <span className="font-mono text-[12px] uppercase tracking-wider text-zinc-500 font-semibold">
                Try a prompt
              </span>
              <div className="flex flex-col gap-2.5">
                {prompts.map((p, i) => (
                  <button
                    key={p.file}
                    onClick={() => pick(i)}
                    className={`flex items-center justify-between rounded-xl border px-4.5 py-3 font-mono text-[13px] text-left transition-all duration-200 cursor-pointer ${i === index
                      ? "border-fn bg-fn/15 text-white font-medium shadow-[0_0_16px_rgba(122,162,247,0.2)]"
                      : "border-white/8 bg-tnnav text-zinc-400 hover:border-white/20 hover:text-white"
                      }`}
                  >
                    <span>{p.label}</span>
                    <span className="text-[11.5px] text-zinc-500">{p.file}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/editor"
                className="inline-flex items-center gap-2 font-mono text-[13.5px] text-fn hover:text-fn/80 transition-colors"
              >
                <span>Try prompt generator in sandbox</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

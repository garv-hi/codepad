"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { languages } from "@/lib/data/languages";

const RUNTIME_VERSION_LABELS: Array<[string, string]> = [
  ["python-", "3.14"],
  ["rust-", "1.93"],
  ["go-", "1.26"],
  ["typescript", "Deno"],
  ["gcc-", "GCC 15"],
  ["g++-", "G++ 15"],
  ["openjdk-", "Java 25"],
  ["csharp", ".NET 9"],
  ["fsharp", "F# 9"],
  ["php-", "8.5"],
  ["ruby-", "4.0"],
  ["haskell-", "9.12"],
  ["html", "HTML5"],
];

function formatVersion(runtime: string): string {
  const match = RUNTIME_VERSION_LABELS.find(([prefix]) => runtime.includes(prefix));
  return match ? match[1] : runtime;
}

export function LanguagesSection() {
  return (
    <section
      id="languages"
      className="relative overflow-hidden bg-[#13141d]"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-24 sm:px-8 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-center text-left lg:col-span-5">
            <h2 className="select-none font-heading text-[clamp(2.7rem,5.2vw,4.2rem)] font-light leading-[1.08] tracking-[-0.03em] text-white">
              <span className="block">
                Every{" "}
                <span className="bg-linear-to-r from-white via-tnfg to-fn bg-clip-text font-normal text-transparent">
                  Language Runtime,
                </span>
              </span>
              <span className="mt-1.5 block sm:mt-2.5">Ready to Run.</span>
            </h2>

            <p className="mt-6 max-w-[44ch] text-[17.5px] font-normal leading-relaxed text-zinc-400 sm:text-[18.5px]">
              Instant Linux cloud sandboxes. Click any runtime to launch an interactive workspace
              with live compilation.
            </p>

            <div className="mt-10 flex items-center gap-4">
              <Link
                href="/editor"
                className="inline-flex items-center gap-2 rounded-xl bg-fn px-6 py-3.5 text-[15px] font-semibold text-tndark transition-all hover:-translate-y-0.5 hover:bg-fn/85 hover:shadow-[0_0_24px_rgba(122,162,247,0.4)]"
              >
                Launch Web Editor <ArrowRight size={15} />
              </Link>
              <span className="font-mono text-[12.5px] text-zinc-500">13+ isolated runtimes</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-5">
              {languages.map((lang) => (
                <Link
                  key={lang.name}
                  href={`/editor?lang=${encodeURIComponent(lang.name.toLowerCase())}`}
                  className="group flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 transition-all duration-200 hover:bg-white/4"
                >
                  <div className="flex size-7 shrink-0 items-center justify-center">
                    <Image
                      src={lang.src}
                      alt={lang.name}
                      width={24}
                      height={24}
                      className="size-6 object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col">
                    <span className="font-sans text-[14px] font-medium leading-tight text-zinc-300 transition-colors group-hover:text-white">
                      {lang.name}
                    </span>
                    <span className="mt-0.5 font-mono text-[11px] leading-tight text-zinc-500 transition-colors group-hover:text-zinc-400">
                      {formatVersion(lang.runtime)}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={12}
                    className="ml-auto shrink-0 text-zinc-600 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fn group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

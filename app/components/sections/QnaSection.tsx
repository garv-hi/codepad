"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowRight, Lightbulb, Sparkles } from "lucide-react";
import { CodeLines } from "@/app/components/ui/CodeLines";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { convos } from "@/lib/data/chat";
import Link from "next/link";

const SCROLL =
  "h-[400px] sm:h-[440px] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.15)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/10";

export function QnaSection() {
  const reduced = useReducedMotion();
  const [conv, setConv] = useState(0);
  const [nonce, setNonce] = useState(0);
  const [thinkNState, setThinkN] = useState(0);
  const [thinkDoneState, setThinkDone] = useState(false);
  const [ansNState, setAnsN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const convo = convos[conv];

  const thinkN = reduced && inView ? convo.think.length : thinkNState;
  const thinkDone = reduced && inView ? true : thinkDoneState;
  const ansN = reduced && inView ? convo.answer.length : ansNState;

  useEffect(() => {
    if (!inView || reduced) return;

    const timers: number[] = [];
    timers.push(
      window.setTimeout(() => {
        setThinkN(0);
        setThinkDone(false);
        setAnsN(0);
      }, 0),
    );

    convo.think.forEach((_, i) =>
      timers.push(window.setTimeout(() => setThinkN(i + 1), 300 * (i + 1))),
    );
    const thinkDoneAt = 300 * convo.think.length + 250;
    timers.push(window.setTimeout(() => setThinkDone(true), thinkDoneAt));
    let cum = thinkDoneAt + 250;
    convo.answer.forEach((item, j) => {
      timers.push(window.setTimeout(() => setAnsN(j + 1), cum));
      cum += item.k === "code" ? 700 : 450;
    });
    return () => timers.forEach(clearTimeout);
  }, [conv, inView, nonce, reduced, convo]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [thinkN, thinkDone, ansN]);

  const status = !thinkDone ? "thinking…" : ansN < convo.answer.length ? "writing…" : "online";
  const statusCls = !thinkDone ? "text-fn" : ansN < convo.answer.length ? "text-kw" : "text-ok";

  const pick = (i: number) => {
    setConv(i);
    setNonce((n) => n + 1);
  };

  return (
    <section id="chat" className="relative overflow-hidden bg-[#13141d]">
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-24 sm:px-8 sm:py-28 lg:py-32">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-center text-left">
            <h2 className="font-heading font-light text-[clamp(2.7rem,5.2vw,4.2rem)] leading-[1.08] tracking-[-0.03em] text-white select-none">
              <span className="block">
                Ask it{" "}
                <span className="bg-linear-to-r from-white via-tnfg to-info bg-clip-text text-transparent font-normal">
                  why
                </span>
                ,
              </span>
              <span className="block mt-1.5 sm:mt-2.5">not just what.</span>
            </h2>

            <p className="mt-6 text-[17.5px] sm:text-[18.5px] text-zinc-400 leading-relaxed font-normal max-w-[44ch]">
              Reason through bottlenecks, concurrency, and architecture trade-offs on demand.
            </p>

            <div className="mt-10 flex flex-col gap-3">
              <span className="font-mono text-[12px] uppercase tracking-wider text-zinc-500 font-semibold">
                Explore scenarios
              </span>
              <div className="flex flex-col gap-2.5">
                {convos.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => pick(i)}
                    className={`flex items-center justify-between rounded-xl border px-4.5 py-3 font-mono text-[13px] text-left transition-all duration-200 cursor-pointer ${i === conv
                      ? "border-info bg-info/15 text-white font-medium shadow-[0_0_16px_rgba(125,207,255,0.2)]"
                      : "border-white/8 bg-tnnav text-zinc-400 hover:border-white/20 hover:text-white"
                      }`}
                  >
                    <span>{c.chip}</span>
                    <span className="text-[11.5px] text-zinc-500">{c.secs}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/editor"
                className="inline-flex items-center gap-2 font-mono text-[13.5px] text-fn hover:text-fn/80 transition-colors"
              >
                <span>Ask questions live in workspace</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 xl:col-span-7">
            <div className="flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-tnnav shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2.5 border-b border-white/8 bg-tndark px-4 py-3">
                <span className="flex size-7 items-center justify-center rounded-lg border border-fn/30 bg-fn/15 text-fn">
                  <Sparkles size={13} />
                </span>
                <span className="text-[13.5px] font-semibold text-white">CodePad Assistant</span>
                <span className={`ml-auto flex items-center gap-1.5 font-mono text-[10.5px] ${statusCls}`}>
                  <i className="size-1.5 rounded-full bg-current animate-pulse" />
                  {status}
                </span>
              </div>

              <div ref={bodyRef} className={`${SCROLL} flex flex-col gap-3.5 p-4 bg-tnnav`}>
                <div className="self-end max-w-[85%] rounded-2xl rounded-br-sm border border-white/10 bg-tn2 px-4 py-2.5 text-[13px] text-zinc-200">
                  {convo.user}
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-md border border-white/8 bg-tndark text-kw">
                    <Sparkles size={11} />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                    {!thinkDone ? (
                      <div className="rounded-xl border border-white/8 bg-tndark p-3 font-mono text-[11.5px] text-zinc-400">
                        <div className="mb-1.5 flex items-center gap-2 text-zinc-300">
                          <span className="size-2.5 rounded-full border-2 border-white/20 border-t-fn animate-spin" />
                          reasoning trace
                        </div>
                        {convo.think.slice(0, thinkN).map((t, i) => (
                          <div key={i} className="text-zinc-400">
                            · {t}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/8 bg-tndark px-2.5 py-1 font-mono text-[10.5px] text-zinc-400">
                        <Lightbulb size={11} className="text-warn" /> reasoned for {convo.secs}
                      </span>
                    )}

                    {convo.answer.slice(0, ansN).map((item, i) =>
                      item.k === "p" ? (
                        <p key={i} className="text-[13px] leading-relaxed text-zinc-300">
                          {item.s}
                        </p>
                      ) : (
                        <div key={i} className="overflow-x-auto rounded-xl border border-white/8 bg-tn2 p-3">
                          <CodeLines lines={item.lines} />
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowUp, Check, Sparkles } from "lucide-react";
import LatticeLoader from "@/app/components/ui/LatticeLoader";

export function HeroTerminalAgent() {
  return (
    <div className="hidden w-[30%] min-w-[300px] flex-col border-l border-white/10 bg-tndark text-zinc-300 shadow-[-6px_0_24px_rgba(0,0,0,0.35)] md:flex">
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-white/8 bg-tnnav px-4 font-mono text-xs font-semibold text-zinc-300">
        <span className="flex items-center gap-2">
          <Sparkles size={13} className="text-fn" /> ASSISTANT
        </span>
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full border border-red-600 bg-red-500/90" />
          <span className="size-3 rounded-full border border-amber-600 bg-amber-500/90" />
          <span className="size-3 rounded-full border border-emerald-600 bg-emerald-500/90" />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between space-y-3 overflow-y-auto bg-tndark p-3.5 text-[12px]">
        <div className="space-y-3">
          <div className="flex justify-end">
            <div className="max-w-[92%] rounded-xl border border-white/10 bg-white/6 px-3 py-2 text-[11.5px] leading-relaxed text-zinc-200">
              Optimize this recursive fibonacci calculation with caching, docstrings, and performance
              benchmarks.
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex select-none items-center gap-1.5 font-mono text-[11px]">
              <Sparkles size={12} className="text-fn" />
              <span className="bg-linear-to-r from-white via-tnfg to-fn bg-clip-text font-semibold text-transparent">
                CodePad Assistant
              </span>
              <span className="ml-auto font-sans text-[10px] text-zinc-500">just now</span>
            </div>

            <div className="flex flex-col space-y-2 rounded-xl border border-white/8 bg-tnnav p-3 text-[11.5px] leading-relaxed shadow-sm">
              <div className="flex items-center border-b border-white/6 pb-1 text-slate-200">
                <LatticeLoader
                  status="done"
                  label="Thinking"
                  doneLabel="Done in"
                  pattern="orbit"
                  grid={3}
                  shape="round"
                  color="#e2e8f0"
                  doneColor="#9ece6a"
                  errorColor="#f7768e"
                  cellSize={4.5}
                  gap={2}
                  fontSize={11.5}
                  step={85}
                  idleOpacity={0.2}
                  glow={true}
                  glowColor="rgba(226, 232, 240, 0.35)"
                  showTimer={true}
                  elapsed={1.2}
                />
              </div>

              <p className="text-zinc-300">
                I optimized the implementation using memoization and added benchmarking:
              </p>

              <div className="space-y-1.5 pl-1 text-[11px] text-zinc-400">
                <div>
                  <span className="font-medium text-white">1. LRU Cache</span>: Added{" "}
                  <code className="rounded bg-white/5 px-1 py-0.5 font-mono text-[10.5px] text-fn">
                    @lru_cache
                  </code>{" "}
                  to eliminate exponential subtrees.
                </div>
                <div>
                  <span className="font-medium text-white">2. Linear Complexity</span>: Dropped
                  complexity from O(2ⁿ) down to <span className="font-medium text-ok">O(n)</span>.
                </div>
                <div>
                  <span className="font-medium text-white">3. High-Precision Timing</span>: Added
                  microsecond benchmark timer via{" "}
                  <code className="rounded bg-white/5 px-1 py-0.5 font-mono text-[10.5px] text-info">
                    time.perf_counter
                  </code>
                  .
                </div>
              </div>

              <div className="mt-1 flex items-center gap-1.5 rounded-lg border border-ok/25 bg-ok/10 px-2.5 py-1 font-mono text-[10.5px] text-ok">
                <Check size={11} className="shrink-0" />
                <span>Applied 19 lines directly to main.py</span>
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0 select-none border-t border-white/8 bg-tnnav p-3">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-tn2 px-3 py-2 font-sans text-[12px] text-zinc-400">
            <span className="flex-1 truncate text-zinc-500">
              Ask Assistant or instruct changes (python)...
            </span>
            <div className="flex size-6.5 shrink-0 items-center justify-center rounded-lg bg-fn text-tndark shadow-xs">
              <ArrowUp size={13} strokeWidth={2.5} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { CheckCircle2, Copy, Terminal as TerminalIcon, Trash2 } from "lucide-react";

export function HeroTerminalConsole() {
  return (
    <div className="flex h-44 shrink-0 flex-col bg-tndark font-mono text-[12px] sm:h-48">
      <div className="flex h-9 shrink-0 select-none items-center justify-between border-b border-white/8 bg-tnnav px-3.5">
        <div className="flex items-center gap-2">
          <TerminalIcon size={13} className="text-info" />
          <span className="font-mono text-[11.5px] font-semibold tracking-wider text-zinc-200">
            TERMINAL
          </span>
          <span className="py-0.2 rounded border border-kw/20 bg-kw/10 px-1.5 font-mono text-[10px] text-kw">
            python-3.14
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded border border-ok/30 bg-ok/10 px-2 py-0.5 font-mono text-[11px] text-ok">
            <CheckCircle2 size={11} />
            <span>exit 0 · 0.042ms</span>
          </span>
          <div className="hidden h-6 items-center gap-1 rounded border border-white/10 bg-white/4 px-2 text-[10.5px] text-zinc-400 sm:flex">
            <Copy size={11} />
            <span>Copy</span>
          </div>
          <div className="hidden h-6 items-center gap-1 rounded border border-white/10 bg-white/4 px-2 text-[10.5px] text-zinc-400 sm:flex">
            <Trash2 size={11} />
            <span>Clear</span>
          </div>
        </div>
      </div>

      <div className="space-y-0.5 overflow-y-auto p-3 font-mono text-[12px] leading-relaxed">
        <div className="text-[10.5px] text-zinc-500">CodePad Terminal Ready (python-3.14)</div>
        <div className="flex items-center gap-2 py-0.5 text-xs">
          <span className="select-none font-bold text-info">❯</span>
          <span className="font-semibold text-kw">python-3.14</span>
          <span className="text-fn">main.py</span>
        </div>
        <div className="text-zinc-300">First 25 numbers: [0, 1, 1, 2, 3, 5] ... 75025</div>
        <div className="text-zinc-300">✓ Executed in 0.042ms with cache hits</div>
        <div className="pt-0.5 text-[11px] text-ok">✓ Process completed · exit 0 · 0.042ms</div>
        <div className="flex items-center gap-1 pt-0.5 text-xs">
          <span className="select-none font-bold text-info">❯</span>
          <span className="inline-block h-3.5 w-2 animate-pulse bg-info align-middle" />
        </div>
      </div>
    </div>
  );
}

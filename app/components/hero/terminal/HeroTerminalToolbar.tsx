import Image from "next/image";
import { ChevronDown, Copy, Download, Play, RotateCcw, User } from "lucide-react";
import { KodepadIcon } from "@/app/components/ui/KodepadIcon";

export function HeroTerminalToolbar() {
  return (
    <header className="z-20 flex h-11 shrink-0 select-none items-center justify-between border-b border-white/8 bg-tndark px-3.5">
      <div className="flex items-center gap-3">
        <div className="flex shrink-0 items-center gap-2 text-white">
          <KodepadIcon size={18} className="shrink-0 text-white" />
          <span className="hidden font-heading text-[14px] font-semibold tracking-tight text-white sm:inline">
            CodePad
          </span>
        </div>

        <span className="h-3.5 w-[1px] shrink-0 bg-white/10" />

        <div className="flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-white">
          <Image
            src="/assets/languages/python.svg"
            alt="Python"
            width={14}
            height={14}
            className="size-3.5 shrink-0"
          />
          <span className="font-medium">Python</span>
          <ChevronDown size={11} className="ml-0.5 text-zinc-400" />
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-1.5">
        <div className="hidden h-7 items-center gap-1.5 rounded-md px-2 font-mono text-xs text-zinc-400 md:flex">
          <RotateCcw size={12} />
          <span>Reset</span>
        </div>

        <div className="hidden h-7 items-center gap-1.5 rounded-md px-2 font-mono text-xs text-zinc-400 sm:flex">
          <Copy size={12} />
          <span>Copy</span>
        </div>

        <div className="hidden h-7 items-center gap-1.5 rounded-md px-2 font-mono text-xs text-zinc-400 lg:flex">
          <Download size={12} />
          <span>Save</span>
        </div>

        <span className="mx-1 h-3.5 w-[1px] shrink-0 bg-white/10" />

        <div className="flex h-7 items-center gap-1.5 rounded-md bg-fn px-2.5 font-mono text-xs font-semibold text-tndark shadow-xs">
          <Play size={11} className="fill-current" />
          <span>Run</span>
          <kbd className="py-0.2 ml-0.5 hidden rounded bg-tndark/15 px-1 font-mono text-[9px] text-tndark sm:inline-block">
            Ctrl+↵
          </kbd>
        </div>

        <span className="mx-1 h-3.5 w-[1px] shrink-0 bg-white/10" />

        <div className="flex h-7 items-center gap-1.5 rounded-md border border-white/10 bg-white/6 px-2.5 font-sans text-xs font-medium text-zinc-300">
          <User size={12} className="text-zinc-400" />
          <span>Sign in</span>
        </div>
      </div>
    </header>
  );
}

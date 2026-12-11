"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Download, Loader2, Play, RotateCcw, Sparkles } from "lucide-react";
import { UserButton } from "@/app/components/auth/UserButton";
import { LanguageDropdown } from "@/app/components/editor/LanguageDropdown";
import { KodepadIcon } from "@/app/components/ui/KodepadIcon";
import { getFileExtension } from "@/lib/utils";

type Props = {
  onClick?: () => void;
  isRunning?: boolean;
  language?: string;
  onReset?: () => void;
  code?: string;
  onSelectLanguage?: (lang: string) => void;
  showAgent?: boolean;
  onToggleAgent?: () => void;
  isAgentWriting?: boolean;
};

export default function Controls({
  onClick = () => {},
  isRunning = false,
  language = "python",
  onReset,
  code = "",
  onSelectLanguage,
  showAgent = true,
  onToggleAgent,
  isAgentWriting = false,
}: Props) {
  const [copied, setCopied] = useState(false);
  const activeLang = language || "python";
  const ext = getFileExtension(activeLang);

  const handleCopy = () => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveAs = () => {
    const filename = `main.${ext}`;
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <header className="z-20 flex h-11 shrink-0 select-none items-center justify-between gap-2 border-b border-white/8 bg-tndark px-2.5 sm:px-3.5">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Link
          className="flex shrink-0 items-center gap-2 text-white transition-opacity hover:opacity-85"
          href="/"
        >
          <KodepadIcon size={18} className="shrink-0 text-white" />
          <span className="hidden font-heading text-[14px] font-semibold tracking-tight text-white sm:inline">
            CodePad
          </span>
        </Link>

        <span className="hidden h-3.5 w-[1px] shrink-0 bg-white/10 sm:inline-block" />

        <div className="flex items-center gap-2">
          {onSelectLanguage && (
            <LanguageDropdown
              selectedLanguage={activeLang}
              onSelectLanguage={onSelectLanguage}
              disabled={isAgentWriting}
            />
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-1.5">
        {onReset && (
          <button
            onClick={onReset}
            disabled={isAgentWriting}
            type="button"
            title={isAgentWriting ? "AI is generating code..." : "Reset code to starter snippet"}
            className="flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 font-mono text-xs text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-200 disabled:cursor-default disabled:opacity-30"
          >
            <RotateCcw size={12} />
            <span className="hidden md:inline">Reset</span>
          </button>
        )}

        <button
          onClick={handleCopy}
          disabled={isAgentWriting}
          type="button"
          title={isAgentWriting ? "AI is generating code..." : "Copy code to clipboard"}
          className="flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 font-mono text-xs text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-200 disabled:cursor-default disabled:opacity-30"
        >
          {copied ? <Check size={12} className="text-ok" /> : <Copy size={12} />}
          <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        </button>

        <button
          onClick={handleSaveAs}
          disabled={isAgentWriting}
          type="button"
          title={isAgentWriting ? "AI is generating code..." : "Save code as file (download)"}
          className="hidden h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 font-mono text-xs text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-200 disabled:cursor-default disabled:opacity-30 sm:flex"
        >
          <Download size={12} />
          <span className="hidden lg:inline">Save</span>
        </button>

        <span className="mx-0.5 hidden h-3.5 w-[1px] shrink-0 bg-white/10 sm:mx-1 sm:inline-block" />

        <button
          onClick={onClick}
          disabled={isRunning || isAgentWriting}
          type="button"
          title={isAgentWriting ? "AI is generating code..." : undefined}
          className="flex h-7 cursor-pointer items-center gap-1.5 rounded-md bg-fn px-2.5 font-mono text-xs font-semibold text-tndark shadow-xs transition-all hover:bg-fn/90 active:scale-98 disabled:cursor-default disabled:opacity-40"
        >
          {isRunning ? (
            <Loader2 size={12} className="animate-spin" />
          ) : (
            <Play size={11} className="fill-current" />
          )}
          <span>{isRunning ? "Running" : "Run"}</span>
          <kbd className="py-0.2 ml-0.5 hidden rounded bg-tndark/15 px-1 font-mono text-[9px] text-tndark sm:inline-block">
            Ctrl+↵
          </kbd>
        </button>

        {!showAgent && onToggleAgent && (
          <>
            <span className="mx-1 h-3.5 w-[1px] shrink-0 bg-white/10" />
            <button
              onClick={onToggleAgent}
              title="Open AI Assistant"
              type="button"
              className="flex h-7 cursor-pointer items-center gap-1.5 rounded-md border border-white/10 bg-white/6 px-2.5 font-mono text-xs text-zinc-200 shadow-xs transition-colors hover:bg-white/10 hover:text-white"
            >
              <Sparkles size={12} className="text-fn" />
              <span>Assistant</span>
            </button>
          </>
        )}

        <span className="mx-0.5 hidden h-3.5 w-[1px] shrink-0 bg-white/10 sm:mx-1 sm:inline-block" />
        <UserButton size="sm" />
      </div>
    </header>
  );
}

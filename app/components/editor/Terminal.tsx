"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Terminal as TerminalIcon,
  Trash2,
} from "lucide-react";
import type { RunCodeResponse } from "@/lib/types/editor";
import { getFileExtension } from "@/lib/utils";

interface TerminalLine {
  id: string;
  type: "cmd" | "stdout" | "stderr" | "system";
  text: string;
}

interface TerminalProps {
  code?: string;
  isRunning?: boolean;
  onRun: (customInput?: string) => Promise<RunCodeResponse | undefined>;
  language?: string;
  runtime?: string;
  runTrigger?: number;
}

export default function Terminal({
  isRunning = false,
  onRun,
  language = "python",
  runtime,
  runTrigger = 0,
}: TerminalProps) {
  const activeLang = language || "python";
  const filename = `main.${getFileExtension(activeLang)}`;

  const [lines, setLines] = useState<TerminalLine[]>([
    { id: "init-1", type: "system", text: `CodePad Terminal Ready (${runtime || activeLang})` },
  ]);
  const [stdinValue, setStdinValue] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [copied, setCopied] = useState(false);
  const [lastStatus, setLastStatus] = useState<{ exitCode: number; time?: number } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, isRunning]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [isRunning]);

  const handleExecute = useCallback(async () => {
    setLastStatus(null);

    setLines((prev) => [
      ...prev,
      {
        id: `cmd-${Date.now()}`,
        type: "cmd",
        text: `${runtime || activeLang} ${filename}`,
      },
    ]);

    const res = await onRun(stdinValue);
    if (!res) return;

    setLastStatus({ exitCode: res.exit_code, time: res.time });

    const output = (res.output || "").replace(/\r\n/g, "\n");
    const error = (res.error || "").replace(/\r\n/g, "\n");

    setLines((prev) => {
      const next = [...prev];
      if (output.trim()) {
        next.push({ id: `out-${Date.now()}`, type: "stdout", text: output });
      }
      if (error.trim()) {
        next.push({ id: `err-${Date.now()}`, type: "stderr", text: error });
      }
      next.push({
        id: `sys-${Date.now()}`,
        type: "system",
        text:
          res.status && res.exit_code === 0
            ? `✓ Process completed · exit 0${res.time ? ` · ${res.time}ms` : ""}`
            : `✕ Process failed · exit ${res.exit_code}`,
      });
      return next;
    });
  }, [activeLang, runtime, filename, onRun, stdinValue]);

  const lastRunTriggerRef = useRef(runTrigger);
  useEffect(() => {
    if (runTrigger === lastRunTriggerRef.current) return;
    lastRunTriggerRef.current = runTrigger;
    if (runTrigger > 0) {
      const id = window.setTimeout(() => {
        handleExecute();
      }, 0);
      return () => clearTimeout(id);
    }
  }, [runTrigger, handleExecute]);

  const handleInputSubmit = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;

    e.preventDefault();
    const command = inputValue.trim();
    setInputValue("");

    if (!command) return;

    if (command === "clear") {
      setLines([]);
      return;
    }

    if (command === "run") {
      handleExecute();
      return;
    }

    if (command === "help") {
      setLines((prev) => [
        ...prev,
        { id: `cmd-${Date.now()}`, type: "cmd", text: command },
        {
          id: `help-${Date.now()}`,
          type: "stdout",
          text: "Commands:\n  run   - Execute the code\n  clear - Clear terminal screen",
        },
      ]);
      return;
    }

    setLines((prev) => [
      ...prev,
      { id: `cmd-${Date.now()}`, type: "cmd", text: command },
      {
        id: `err-${Date.now()}`,
        type: "stderr",
        text: `command not found: ${command}. Type 'run' to execute.`,
      },
    ]);
  };

  const handleCopy = () => {
    const textToCopy = lines.map((l) => l.text).join("\n");
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleClear = () => {
    setLines([]);
    setLastStatus(null);
    inputRef.current?.focus();
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex h-full w-full cursor-text select-text flex-col bg-tndark font-mono text-[12.5px] text-tnfg"
    >
      <div className="flex h-10 shrink-0 select-none items-center justify-between border-b border-white/8 bg-tnnav px-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-zinc-200">
            <TerminalIcon size={14} className="text-info" />
            <span>TERMINAL</span>
          </div>
          {runtime && (
            <span className="rounded border border-kw/20 bg-kw/10 px-2 py-0.5 font-mono text-[10.5px] text-kw">
              {runtime}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isRunning ? (
            <span className="mr-1 flex items-center gap-1.5 font-mono text-xs text-info">
              <Loader2 size={13} className="animate-spin" />
              <span>executing...</span>
            </span>
          ) : lastStatus ? (
            <span
              className={`mr-1 flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-xs ${
                lastStatus.exitCode === 0
                  ? "border-ok/30 bg-ok/10 text-ok"
                  : "border-err/30 bg-err/10 text-err"
              }`}
            >
              {lastStatus.exitCode === 0 ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
              <span>exit {lastStatus.exitCode}</span>
              {lastStatus.time !== undefined && <span>· {lastStatus.time}ms</span>}
            </span>
          ) : null}

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleCopy();
            }}
            title="Copy terminal output"
            className="flex h-7.5 cursor-pointer items-center gap-1.5 rounded-md border border-white/10 bg-white/4 px-2 font-mono text-xs font-medium text-zinc-300 transition-all hover:bg-white/8 hover:text-white sm:px-2.5"
          >
            {copied ? <Check size={14} className="text-ok" /> : <Copy size={14} />}
            <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleClear();
            }}
            title="Clear terminal"
            className="flex h-7.5 cursor-pointer items-center gap-1.5 rounded-md border border-white/10 bg-white/4 px-2 font-mono text-xs font-medium text-zinc-300 transition-all hover:bg-white/8 hover:text-white sm:px-2.5"
          >
            <Trash2 size={14} />
            <span className="hidden sm:inline">Clear</span>
          </button>
        </div>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex shrink-0 items-center gap-2 border-b border-white/6 bg-tndark/60 px-3.5 py-1.5"
      >
        <span className="select-none font-mono text-[11px] font-medium text-zinc-500">stdin:</span>
        <textarea
          rows={1}
          value={stdinValue}
          onChange={(e) => setStdinValue(e.target.value)}
          placeholder="Optional program input (one value per line)..."
          className="min-h-[20px] max-h-[72px] flex-1 resize-none bg-transparent font-mono text-xs text-info outline-hidden placeholder:text-zinc-600"
        />
      </div>

      <div
        ref={scrollRef}
        className="min-h-0 flex-1 space-y-1 overflow-y-auto p-3 font-mono text-[12.5px] leading-relaxed"
      >
        {lines.map((line) => {
          if (line.type === "cmd") {
            const parts = line.text.split(" ");
            const cmdName = parts[0] || "";
            const arg = parts.slice(1).join(" ");
            return (
              <div key={line.id} className="flex select-text items-center gap-2 py-0.5 font-mono text-xs">
                <span className="select-none font-bold text-info">❯</span>
                <span className="font-semibold text-kw">{cmdName}</span>
                {arg && <span className="text-fn">{arg}</span>}
              </div>
            );
          }
          if (line.type === "stdout") {
            return (
              <pre
                key={line.id}
                className="wrap-break-word whitespace-pre-wrap py-0.5 font-mono text-[12.5px] leading-relaxed text-tnfg"
              >
                {line.text}
              </pre>
            );
          }
          if (line.type === "stderr") {
            return (
              <div key={line.id} className="my-1 rounded border-l-2 border-err bg-err/10 px-3 py-1.5">
                <pre className="wrap-break-word whitespace-pre-wrap font-mono text-[12px] text-err">
                  {line.text}
                </pre>
              </div>
            );
          }
          return (
            <div
              key={line.id}
              className={`select-none py-0.5 font-mono text-[11px] ${
                line.text.startsWith("✓")
                  ? "font-medium text-ok"
                  : line.text.startsWith("✕")
                    ? "font-medium text-err"
                    : "italic text-zinc-500"
              }`}
            >
              {line.text}
            </div>
          );
        })}

        <div className="flex flex-wrap items-baseline pt-1">
          <span className="mr-2 select-none font-bold text-info">❯</span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleInputSubmit}
            disabled={isRunning}
            placeholder={lines.length <= 1 ? "type 'run' or hit Enter to execute..." : ""}
            className="min-w-[120px] flex-1 border-none bg-transparent p-0 font-mono text-[12.5px] text-tnfg caret-info outline-hidden placeholder:text-zinc-600"
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}

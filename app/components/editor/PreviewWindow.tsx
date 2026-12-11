"use client";

import { useCallback, useEffect, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import { ExternalLink, Loader2, RotateCcw, Sparkles, Zap } from "lucide-react";
import type * as Monaco from "monaco-editor";

interface PreviewWindowProps {
  code: string;
  runTrigger?: number;
  isAgentWriting?: boolean;
  editorRef?: MutableRefObject<Monaco.editor.IStandaloneCodeEditor | null>;
  headerLeft?: ReactNode;
}

function prepareHtml(raw: string): string {
  if (!raw) return "";
  const baseTheme = `<style id="__kodepad_theme_base__">:root,html,body{background-color:#101118;color:#c0caf5;}</style>`;

  if (/<head[^>]*>/i.test(raw)) {
    return raw.replace(/<head[^>]*>/i, `$&${baseTheme}`);
  }
  if (/<html[^>]*>/i.test(raw)) {
    return raw.replace(/<html[^>]*>/i, `$&<head>${baseTheme}</head>`);
  }
  return `${baseTheme}${raw}`;
}

export function PreviewWindow({
  code,
  runTrigger = 0,
  isAgentWriting = false,
  editorRef,
  headerLeft,
}: PreviewWindowProps) {
  const [activeBuffer, setActiveBuffer] = useState<"A" | "B">("A");
  const [htmlA, setHtmlA] = useState(() => prepareHtml(code));
  const [htmlB, setHtmlB] = useState<string>("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [autoReload, setAutoReload] = useState(true);

  const activeBufferRef = useRef<"A" | "B">("A");
  const pendingBufferRef = useRef<"A" | "B" | null>(null);
  const currentRenderedCodeRef = useRef<string>(code);
  const codeRef = useRef<string>(code);

  useEffect(() => {
    codeRef.current = code;
  }, [code]);

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutFallbackRef = useRef<NodeJS.Timeout | null>(null);
  const iframeARef = useRef<HTMLIFrameElement | null>(null);
  const iframeBRef = useRef<HTMLIFrameElement | null>(null);

  const triggerRender = useCallback((codeToRender: string, force = false) => {
    if (
      !force &&
      codeToRender.trim() === currentRenderedCodeRef.current.trim() &&
      pendingBufferRef.current === null
    ) {
      return;
    }

    currentRenderedCodeRef.current = codeToRender;
    const targetBuffer = activeBufferRef.current === "A" ? "B" : "A";
    pendingBufferRef.current = targetBuffer;
    setIsUpdating(true);

    const nextHtml = prepareHtml(codeToRender);
    const htmlWithSalt = force ? `${nextHtml}<!-- reload-${Date.now()} -->` : nextHtml;

    if (targetBuffer === "A") {
      setHtmlA(htmlWithSalt);
    } else {
      setHtmlB(htmlWithSalt);
    }

    if (timeoutFallbackRef.current) clearTimeout(timeoutFallbackRef.current);
    timeoutFallbackRef.current = setTimeout(() => {
      if (pendingBufferRef.current === targetBuffer) {
        activeBufferRef.current = targetBuffer;
        setActiveBuffer(targetBuffer);
        setIsUpdating(false);
        pendingBufferRef.current = null;
      }
    }, 600);
  }, []);

  const handleBufferLoaded = (buffer: "A" | "B") => {
    if (pendingBufferRef.current === buffer) {
      if (timeoutFallbackRef.current) clearTimeout(timeoutFallbackRef.current);
      activeBufferRef.current = buffer;
      setActiveBuffer(buffer);
      setIsUpdating(false);
      pendingBufferRef.current = null;
    }
  };

  const prevRunTriggerRef = useRef(runTrigger);
  useEffect(() => {
    if (runTrigger > prevRunTriggerRef.current) {
      prevRunTriggerRef.current = runTrigger;
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      const id = window.setTimeout(() => {
        const latestCode = editorRef?.current ? editorRef.current.getValue() : codeRef.current;
        triggerRender(latestCode, true);
      }, 0);
      return () => clearTimeout(id);
    }
  }, [runTrigger, editorRef, triggerRender]);

  useEffect(() => {
    if (!autoReload || isAgentWriting) {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      return;
    }

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      const latestCode = editorRef?.current ? editorRef.current.getValue() : code;
      triggerRender(latestCode, false);
    }, 800);

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [code, autoReload, isAgentWriting, editorRef, triggerRender]);

  useEffect(() => {
    if (!isAgentWriting) return;
    const editorInstance = editorRef?.current;

    const interval = setInterval(() => {
      const currentCode = editorInstance ? editorInstance.getValue() : codeRef.current;
      if (currentCode && currentCode.trim().length > 15) {
        triggerRender(currentCode, false);
      }
    }, 1500);

    return () => {
      clearInterval(interval);
      const finalCode = editorInstance ? editorInstance.getValue() : codeRef.current;
      if (finalCode) {
        triggerRender(finalCode, true);
      }
    };
  }, [isAgentWriting, editorRef, triggerRender]);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      if (timeoutFallbackRef.current) clearTimeout(timeoutFallbackRef.current);
    };
  }, []);

  const handleManualRefresh = () => {
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    const latestCode = editorRef?.current ? editorRef.current.getValue() : codeRef.current;
    triggerRender(latestCode, true);
  };

  const handleOpenNewTab = () => {
    const latestCode = editorRef?.current ? editorRef.current.getValue() : codeRef.current;
    const blob = new Blob([latestCode], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  };

  return (
    <div className="flex h-full w-full select-none flex-col overflow-hidden bg-tndark text-tnfg">
      <div className="flex h-10 shrink-0 select-none items-center justify-between border-b border-white/8 bg-tnnav px-3">
        {headerLeft || <div />}

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          {isAgentWriting && (
            <span className="mr-1 flex items-center gap-1.5 rounded border border-kw/25 bg-kw/10 px-2 py-0.5 font-mono text-[10px] text-kw">
              <Sparkles size={11} className="animate-spin text-kw" />
              <span className="hidden sm:inline">Building live...</span>
            </span>
          )}
          {isUpdating && !isAgentWriting && (
            <span className="mr-1 flex animate-pulse items-center gap-1 font-mono text-[11px] text-fn">
              <Loader2 size={11} className="animate-spin" />
              <span className="hidden sm:inline">Syncing...</span>
            </span>
          )}

          <button
            onClick={() => setAutoReload((v) => !v)}
            type="button"
            title={
              autoReload
                ? "Auto-refresh is On: Live changes re-render automatically. Click to turn off."
                : "Auto-refresh is Off: Click Reload to update preview. Click to turn on."
            }
            className="flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 font-mono text-xs text-zinc-400 transition-colors hover:bg-white/4 hover:text-zinc-200"
          >
            <Zap size={11} className={autoReload ? "fill-fn/30 text-fn" : "text-zinc-500"} />
            <span className="hidden sm:inline">Auto-refresh:</span>
            <span className={autoReload ? "font-semibold text-fn" : "text-zinc-500"}>
              {autoReload ? "On" : "Off"}
            </span>
          </button>

          <span className="mx-0.5 hidden h-3.5 w-[1px] shrink-0 bg-white/10 sm:inline-block" />

          <button
            onClick={handleManualRefresh}
            type="button"
            title="Reload preview"
            className="flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 font-mono text-xs text-zinc-400 transition-colors hover:bg-white/4 hover:text-zinc-200"
          >
            <RotateCcw size={12} className={isUpdating ? "animate-spin text-fn" : "text-zinc-400"} />
            <span className="hidden sm:inline">Reload</span>
          </button>

          <span className="mx-0.5 hidden h-3.5 w-[1px] shrink-0 bg-white/10 sm:inline-block" />

          <button
            onClick={handleOpenNewTab}
            type="button"
            title="Open preview in new browser tab"
            className="flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 font-mono text-xs font-medium text-white transition-colors hover:bg-white/6 hover:text-white"
          >
            <ExternalLink size={12} className="text-white" />
            <span className="hidden sm:inline">Open Tab</span>
          </button>
        </div>
      </div>

      <div className="relative h-full w-full flex-1 select-text overflow-hidden bg-tndark">
        <iframe
          ref={iframeARef}
          key="buffer-a"
          srcDoc={htmlA}
          title="HTML5 Sandbox Preview A"
          sandbox="allow-scripts allow-modals allow-forms allow-same-origin"
          onLoad={() => handleBufferLoaded("A")}
          className={`absolute inset-0 h-full w-full border-0 bg-tndark transition-opacity duration-300 ease-in-out ${activeBuffer === "A"
              ? "pointer-events-auto z-10 opacity-100"
              : "pointer-events-none z-0 opacity-0"
            }`}
          style={{ backgroundColor: "#101118" }}
        />

        <iframe
          ref={iframeBRef}
          key="buffer-b"
          srcDoc={htmlB}
          title="HTML5 Sandbox Preview B"
          sandbox="allow-scripts allow-modals allow-forms allow-same-origin"
          onLoad={() => handleBufferLoaded("B")}
          className={`absolute inset-0 h-full w-full border-0 bg-tndark transition-opacity duration-300 ease-in-out ${activeBuffer === "B"
              ? "pointer-events-auto z-10 opacity-100"
              : "pointer-events-none z-0 opacity-0"
            }`}
          style={{ backgroundColor: "#101118" }}
        />
      </div>
    </div>
  );
}

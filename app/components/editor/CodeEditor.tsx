"use client";

import { useEffect, useRef, type Dispatch, type MutableRefObject, type SetStateAction } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import type * as Monaco from "monaco-editor";
import Controls from "@/app/components/editor/Controls";
import { languages } from "@/lib/data/languages";

const TOKYO_NIGHT_THEME: Monaco.editor.IStandaloneThemeData = {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "comment", foreground: "565f89", fontStyle: "italic" },
    { token: "keyword", foreground: "bb9af7" },
    { token: "string", foreground: "9ece6a" },
    { token: "number", foreground: "ff9e64" },
    { token: "type", foreground: "2ac3de" },
    { token: "function", foreground: "7aa2f7" },
    { token: "variable", foreground: "c0caf5" },
    { token: "constant", foreground: "ff9e64" },
    { token: "tag", foreground: "f7768e" },
    { token: "attribute.name", foreground: "bb9af7" },
    { token: "attribute.value", foreground: "9ece6a" },
    { token: "delimiter.html", foreground: "7aa2f7" },
  ],
  colors: {
    "editor.background": "#1a1b26",
    "editor.foreground": "#c0caf5",
    "editorLineNumber.foreground": "#3b4261",
    "editorLineNumber.activeForeground": "#737aa2",
    "editorCursor.foreground": "#7aa2f7",
    "editor.selectionBackground": "#33467c",
    "editor.inactiveSelectionBackground": "#292e42",
    "editor.lineHighlightBackground": "#1f2335",
    "editorIndentGuide.background1": "#1f2335",
    "editorIndentGuide.activeBackground1": "#3b4261",
    "editorGutter.background": "#1a1b26",
    "editorWidget.background": "#1f2335",
    "editorWidget.border": "#3b4261",
    "editorSuggestWidget.background": "#1f2335",
    "editorSuggestWidget.border": "#3b4261",
    "scrollbarSlider.background": "#3b426180",
    "scrollbarSlider.hoverBackground": "#545c7e",
    "scrollbarSlider.activeBackground": "#737aa2",
  },
};

export default function CodeEditor({
  language,
  code,
  setCode,
  onRun,
  onSelectLanguage,
  editorRef,
  monacoRef,
  showAgent = true,
  onToggleAgent,
  isAgentWriting = false,
}: {
  language: string;
  code: string;
  setCode: Dispatch<SetStateAction<string>>;
  onRun: () => void;
  onSelectLanguage?: (lang: string) => void;
  editorRef: MutableRefObject<Monaco.editor.IStandaloneCodeEditor | null>;
  monacoRef: MutableRefObject<typeof Monaco | null>;
  showAgent?: boolean;
  onToggleAgent?: () => void;
  isAgentWriting?: boolean;
}) {
  const isAgentWritingRef = useRef(isAgentWriting);

  useEffect(() => {
    isAgentWritingRef.current = isAgentWriting;
    if (isAgentWriting) {
      editorRef.current?.getDomNode()?.blur();
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  }, [isAgentWriting, editorRef]);

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    if (code && editor.getValue() !== code) {
      editor.setValue(code);
    }

    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      if (!isAgentWritingRef.current) {
        onRun();
      }
    });
  };

  const handleReset = () => {
    if (isAgentWriting) return;
    const snippet =
      languages.find((lang) => lang.name.toLowerCase() === language.toLowerCase())?.snippet || "";
    setCode(snippet);
    editorRef.current?.setValue(snippet);
  };

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden bg-tn"
      onKeyDownCapture={(e) => {
        if (isAgentWriting) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      onKeyUpCapture={(e) => {
        if (isAgentWriting) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      <div
        className={`pointer-events-none absolute inset-0 z-30 transition-opacity duration-500 ${
          isAgentWriting ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="liquid-glow-wrapper">
          <div className="liquid-border-line" />
        </div>
        <div className="liquid-border-aura" />
      </div>

      <Controls
        onClick={onRun}
        language={language}
        code={code}
        onReset={handleReset}
        onSelectLanguage={onSelectLanguage}
        showAgent={showAgent}
        onToggleAgent={onToggleAgent}
        isAgentWriting={isAgentWriting}
      />

      <div className="relative min-h-0 w-full flex-1 overflow-hidden">
        {isAgentWriting && (
          <div
            className="absolute inset-0 z-20 cursor-default select-none bg-transparent"
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onContextMenu={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onTouchStart={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          />
        )}

        <Editor
          onChange={(value) => {
            setCode(value || "");
          }}
          language={language.toLowerCase()}
          value={code}
          theme="tokyo-night"
          options={{
            cursorBlinking: "expand",
            cursorSmoothCaretAnimation: "on",
            smoothScrolling: true,
            formatOnPaste: true,
            fontSize: 14,
            fontFamily: "Jetbrains-Mono",
            fontLigatures: true,
            wordWrap: "on",
            minimap: { enabled: false },
            padding: { top: 12, bottom: 12 },
            suggest: {
              showFields: false,
              showFunctions: false,
            },
          }}
          beforeMount={(monaco) => {
            monaco.editor.defineTheme("tokyo-night", TOKYO_NIGHT_THEME);
          }}
          onMount={handleEditorDidMount}
        />
      </div>
    </div>
  );
}

"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Group, Panel, Separator } from "react-resizable-panels";
import type * as Monaco from "monaco-editor";
import { Globe, Loader2, Terminal as TerminalIcon } from "lucide-react";
import { runCodeAction } from "@/app/actions/compiler";
import { clearWorkspaceMessages, getWorkspace, saveWorkspace } from "@/app/actions/workspace";
import ChatWindow from "@/app/components/editor/ChatWindow";
import CodeEditor from "@/app/components/editor/CodeEditor";
import { PreviewWindow } from "@/app/components/editor/PreviewWindow";
import Terminal from "@/app/components/editor/Terminal";
import { KodepadIcon } from "@/app/components/ui/KodepadIcon";
import { languages } from "@/lib/data/languages";
import type { ChatMessage, RunCodeResponse } from "@/lib/types/editor";
import { getErrorMessage } from "@/lib/utils";

function WorkspaceLoading() {
  return (
    <div className="flex h-svh w-full select-none flex-col items-center justify-center bg-tndark text-white">
      <div className="relative flex flex-col items-center gap-4 animate-in fade-in duration-200">
        <div className="flex size-14 animate-pulse items-center justify-center rounded-2xl border border-fn/20 bg-fn/10 shadow-lg shadow-fn/5">
          <KodepadIcon size={28} className="text-fn" />
        </div>
        <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-400">
          <Loader2 size={13} className="animate-spin text-fn" />
          <span>Loading workspace...</span>
        </div>
      </div>
    </div>
  );
}

function BottomTabSwitcher({
  activeTab,
  onChange,
}: {
  activeTab: "terminal" | "preview";
  onChange: (tab: "terminal" | "preview") => void;
}) {
  const tabClass = (selected: boolean) =>
    `flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
      selected
        ? "border border-white/10 bg-white/8 font-medium text-white"
        : "text-zinc-400 hover:bg-white/4 hover:text-white"
    }`;

  return (
    <div className="flex items-center gap-1">
      <button onClick={() => onChange("preview")} className={tabClass(activeTab === "preview")}>
        <Globe size={12} className={activeTab === "preview" ? "text-white" : "text-zinc-500"} />
        <span>Preview</span>
      </button>
      <button onClick={() => onChange("terminal")} className={tabClass(activeTab === "terminal")}>
        <TerminalIcon
          size={12}
          className={activeTab === "terminal" ? "text-white" : "text-zinc-500"}
        />
        <span>Console</span>
      </button>
    </div>
  );
}

function EditorContent() {
  const searchParams = useSearchParams();
  const langParam = searchParams.get("lang")?.toLowerCase();

  const initialLang = languages.some((l) => l.name.toLowerCase() === langParam)
    ? langParam!
    : "html";

  const [code, setCode] = useState(
    () => languages.find((l) => l.name.toLowerCase() === initialLang)?.snippet || "",
  );
  const [language, setLanguage] = useState(initialLang);
  const [snippets, setSnippets] = useState<Record<string, string>>({});
  const snippetsRef = useRef<Record<string, string>>({});
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [runTrigger, setRunTrigger] = useState(0);
  const [showAgent, setShowAgent] = useState(true);
  const [isAgentWriting, setIsAgentWriting] = useState(false);
  const [isLoadingWorkspace, setIsLoadingWorkspace] = useState(true);
  const [bottomTab, setBottomTab] = useState<"terminal" | "preview">(
    initialLang === "html" ? "preview" : "terminal",
  );

  const runtime = languages.find((lang) => lang.name.toLowerCase() === language)?.runtime;

  const editorRef = useRef<Monaco.editor.IStandaloneCodeEditor | null>(null);
  const monacoRef = useRef<typeof Monaco | null>(null);
  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isLoadingWorkspace) {
      snippetsRef.current[language.toLowerCase()] = code;
    }
  }, [code, language, isLoadingWorkspace]);

  const triggerSave = useCallback(
    (
      codeToSave: string,
      langToSave: string,
      msgsToSave: ChatMessage[],
      customSnippets?: Record<string, string>,
    ) => {
      const activeLang = langToSave.toLowerCase();
      const snippetsToSave = customSnippets ?? {
        ...snippetsRef.current,
        [activeLang]: codeToSave,
      };
      saveWorkspace({
        code: codeToSave,
        language: langToSave,
        messages: msgsToSave,
        snippets: snippetsToSave,
      });
    },
    [],
  );

  useEffect(() => {
    let isMounted = true;
    getWorkspace()
      .then((workspace) => {
        if (!isMounted || !workspace) return;

        const loadedSnippets =
          workspace.snippets && typeof workspace.snippets === "object"
            ? (workspace.snippets as Record<string, string>)
            : {};

        if (workspace.language) {
          const activeLang = workspace.language.toLowerCase();
          setLanguage(workspace.language);
          setBottomTab(activeLang === "html" ? "preview" : "terminal");

          const activeCode =
            loadedSnippets[activeLang] !== undefined
              ? loadedSnippets[activeLang]
              : typeof workspace.code === "string"
                ? workspace.code
                : languages.find((l) => l.name.toLowerCase() === activeLang)?.snippet || "";

          loadedSnippets[activeLang] = activeCode;
          setCode(activeCode);
          editorRef.current?.setValue(activeCode);
        } else if (typeof workspace.code === "string") {
          setCode(workspace.code);
          editorRef.current?.setValue(workspace.code);
        }

        setSnippets(loadedSnippets);
        snippetsRef.current = loadedSnippets;

        if (workspace.messages && Array.isArray(workspace.messages)) {
          setMessages(workspace.messages as ChatMessage[]);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoadingWorkspace(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (isLoadingWorkspace || isAgentWriting) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      triggerSave(code, language, messages);
    }, 2500);

    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [code, language, messages, isAgentWriting, isLoadingWorkspace, triggerSave]);

  const handleLanguageSelect = useCallback(
    (newLang: string) => {
      const lowerNew = newLang.toLowerCase();
      const lowerCurrent = language.toLowerCase();

      const currentCode = editorRef.current ? editorRef.current.getValue() : code;
      const updatedSnippets = {
        ...snippetsRef.current,
        [lowerCurrent]: currentCode,
      };
      snippetsRef.current = updatedSnippets;
      setSnippets(updatedSnippets);

      setLanguage(newLang);
      setBottomTab(lowerNew === "html" ? "preview" : "terminal");

      const nextCode =
        updatedSnippets[lowerNew] !== undefined
          ? updatedSnippets[lowerNew]
          : languages.find((l) => l.name.toLowerCase() === lowerNew)?.snippet || "";

      setCode(nextCode);
      editorRef.current?.setValue(nextCode);

      triggerSave(nextCode, newLang, messages, updatedSnippets);
    },
    [language, code, messages, triggerSave],
  );

  const isFirstLangSyncRef = useRef(true);
  useEffect(() => {
    if (isFirstLangSyncRef.current) {
      isFirstLangSyncRef.current = false;
      return;
    }
    if (langParam && languages.some((l) => l.name.toLowerCase() === langParam)) {
      const id = window.setTimeout(() => {
        handleLanguageSelect(langParam);
      }, 0);
      return () => clearTimeout(id);
    }
  }, [langParam, handleLanguageSelect]);

  async function runCode(customInput?: string): Promise<RunCodeResponse | undefined> {
    const currentCode = editorRef.current ? editorRef.current.getValue() : code;
    const inputToUse = customInput !== undefined ? customInput : "";

    setIsRunning(true);

    if (language.toLowerCase() === "html" || runtime === "html5") {
      await new Promise((resolve) => setTimeout(resolve, 80));
      setIsRunning(false);
      return {
        status: true,
        exit_code: 0,
        signal: null,
        time: 12,
        total: 12,
        memory: 256,
        output:
          "✓ HTML5 document parsed and rendered to DOM sandbox.\n[Live Preview Active] View rendered page in the Preview tab.",
      };
    }

    try {
      return await runCodeAction({
        code: currentCode,
        compiler: runtime || "python-3.14",
        input: inputToUse,
      });
    } catch (err: unknown) {
      return {
        status: false,
        exit_code: 1,
        signal: null,
        time: 0,
        total: 0,
        memory: 0,
        error: getErrorMessage(err, "Execution failed. Check network or compiler service."),
      };
    } finally {
      setIsRunning(false);
    }
  }

  const handleRunTrigger = () => {
    setRunTrigger((prev) => prev + 1);
  };

  if (isLoadingWorkspace) {
    return <WorkspaceLoading />;
  }

  const isHtml = language.toLowerCase() === "html";
  void snippets;

  return (
    <div className="relative flex h-svh select-none flex-col overflow-hidden bg-tndark text-tnfg">
      <div className="min-h-0 flex-1 overflow-hidden bg-tndark">
        <Group orientation="horizontal" className="h-full">
          <Panel defaultSize={showAgent ? "73%" : "100%"} minSize={320}>
            <Group orientation="vertical" className="h-full">
              <Panel defaultSize="62%" minSize="25%">
                <CodeEditor
                  onRun={handleRunTrigger}
                  code={code}
                  setCode={setCode}
                  language={language}
                  onSelectLanguage={handleLanguageSelect}
                  editorRef={editorRef}
                  monacoRef={monacoRef}
                  showAgent={showAgent}
                  onToggleAgent={() => setShowAgent((prev) => !prev)}
                  isAgentWriting={isAgentWriting}
                />
              </Panel>

              <Separator className="h-[1px] cursor-row-resize bg-white/8 transition-colors hover:bg-fn/50 active:bg-fn" />

              <Panel defaultSize="38%" minSize="20%">
                <div className="flex h-full w-full flex-col overflow-hidden bg-tnnav">
                  {isHtml && bottomTab === "terminal" && (
                    <div className="flex h-10 shrink-0 select-none items-center justify-between border-b border-white/8 bg-tnnav px-3">
                      <BottomTabSwitcher activeTab={bottomTab} onChange={setBottomTab} />
                    </div>
                  )}

                  <div className="min-h-0 w-full flex-1 overflow-hidden">
                    {isHtml && bottomTab === "preview" ? (
                      <PreviewWindow
                        code={code}
                        runTrigger={runTrigger}
                        isAgentWriting={isAgentWriting}
                        editorRef={editorRef}
                        headerLeft={
                          <BottomTabSwitcher activeTab={bottomTab} onChange={setBottomTab} />
                        }
                      />
                    ) : (
                      <Terminal
                        code={code}
                        isRunning={isRunning}
                        onRun={runCode}
                        language={language}
                        runtime={runtime}
                        runTrigger={runTrigger}
                      />
                    )}
                  </div>
                </div>
              </Panel>
            </Group>
          </Panel>

          {showAgent && (
            <>
              <Separator className="relative flex w-[1px] cursor-col-resize items-center justify-center bg-white/12 transition-colors hover:bg-fn/60 active:bg-fn" />

              <Panel
                minSize={260}
                defaultSize="28%"
                maxSize="45%"
                className="border-l border-white/10 bg-tndark shadow-[-6px_0_24px_rgba(0,0,0,0.35)]"
              >
                <ChatWindow
                  currentCode={code}
                  setCode={setCode}
                  language={language}
                  editorRef={editorRef}
                  monacoRef={monacoRef}
                  onClose={() => setShowAgent(false)}
                  onWritingChange={setIsAgentWriting}
                  messages={messages}
                  setMessages={setMessages}
                  onSaveCloud={(finalCode) => {
                    const codeToUse = finalCode !== undefined ? finalCode : code;
                    const updatedSnippets = {
                      ...snippetsRef.current,
                      [language.toLowerCase()]: codeToUse,
                    };
                    snippetsRef.current = updatedSnippets;
                    setSnippets(updatedSnippets);
                    triggerSave(codeToUse, language, messages, updatedSnippets);
                  }}
                  onClearChat={() => {
                    clearWorkspaceMessages();
                  }}
                />
              </Panel>
            </>
          )}
        </Group>
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<WorkspaceLoading />}>
      <EditorContent />
    </Suspense>
  );
}

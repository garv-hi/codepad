"use client";

import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type FormEvent,
  type KeyboardEvent,
  type MutableRefObject,
  type SetStateAction,
} from "react";
import { ArrowUp, Loader2, RotateCcw, Sparkles, X } from "lucide-react";
import type * as Monaco from "monaco-editor";
import LatticeLoader from "@/app/components/ui/LatticeLoader";
import type { ChatMessage } from "@/lib/types/editor";
import { BUILD_SUGGESTIONS, DEFAULT_SUGGESTIONS, QUICK_ACTIONS } from "./chat/constants";
import { FormattedMessage } from "./chat/MarkdownMessage";

export type { ChatMessage };

interface ChatWindowProps {
  currentCode: string;
  setCode: Dispatch<SetStateAction<string>>;
  language: string;
  editorRef: MutableRefObject<Monaco.editor.IStandaloneCodeEditor | null>;
  monacoRef: MutableRefObject<typeof Monaco | null>;
  onClose?: () => void;
  onWritingChange?: (writing: boolean) => void;
  messages?: ChatMessage[];
  setMessages?: Dispatch<SetStateAction<ChatMessage[]>>;
  onSaveCloud?: (latestCode?: string, latestMessages?: ChatMessage[]) => void;
  onClearChat?: () => void;
}

function trailingTagOverlap(buffer: string, tag: string): number {
  for (let i = 1; i < tag.length; i++) {
    if (buffer.endsWith(tag.slice(0, i))) {
      return i;
    }
  }
  return 0;
}

export default function ChatWindow({
  currentCode,
  setCode,
  language,
  editorRef,
  monacoRef,
  onClose,
  onWritingChange,
  messages: externalMessages,
  setMessages: externalSetMessages,
  onSaveCloud,
  onClearChat,
}: ChatWindowProps) {
  const [internalMessages, setInternalMessages] = useState<ChatMessage[]>([]);
  const messages = externalMessages !== undefined ? externalMessages : internalMessages;
  const setMessages = externalSetMessages || setInternalMessages;
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const playTypewriter = (charQueue: string[]) => {
    return new Promise<void>((resolve) => {
      const interval = setInterval(() => {
        const editor = editorRef.current;
        const monaco = monacoRef.current;

        if (!editor || !monaco || charQueue.length === 0) {
          clearInterval(interval);
          resolve();
          return;
        }

        const count = charQueue.length > 25 ? 3 : 1;
        const charsToInsert = charQueue.splice(0, count).join("");

        const position = editor.getPosition();
        if (!position) return;

        editor.executeEdits("ai-coder", [
          {
            range: new monaco.Range(
              position.lineNumber,
              position.column,
              position.lineNumber,
              position.column,
            ),
            text: charsToInsert,
            forceMoveMarkers: true,
          },
        ]);

        editor.revealPosition(editor.getPosition()!);
      }, 15);
    });
  };

  const handleSendPrompt = async (queryText: string) => {
    const query = queryText.trim();
    if (!query || isTyping) return;

    const newMessages: ChatMessage[] = [...messages, { role: "user", content: query }];
    setMessages([...newMessages, { role: "model", content: "" }]);
    setInput("");
    setIsTyping(true);

    const charQueue: string[] = [];
    let isStreamDone = false;

    const typewriterLoop = (async () => {
      while (!isStreamDone || charQueue.length > 0) {
        if (charQueue.length > 0) {
          await playTypewriter(charQueue);
        } else {
          await new Promise((r) => setTimeout(r, 20));
        }
      }
    })();

    try {
      const codeToSend = editorRef.current ? editorRef.current.getValue() : currentCode;
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
          currentCode: codeToSend,
          language,
        }),
      });

      if (!res.body) return;
      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      let streamBuffer = "";
      let chatAccumulator = "";
      let inCodeBlock = false;
      let clearedForInsert = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        streamBuffer += decoder.decode(value, { stream: true });

        while (streamBuffer.length > 0) {
          if (!inCodeBlock) {
            const startIdx = streamBuffer.indexOf("<code_edit>");
            if (startIdx === -1) {
              const partialLen = trailingTagOverlap(streamBuffer, "<code_edit>");
              chatAccumulator += streamBuffer.slice(0, streamBuffer.length - partialLen);
              streamBuffer = streamBuffer.slice(streamBuffer.length - partialLen);
              break;
            }

            chatAccumulator += streamBuffer.slice(0, startIdx);
            streamBuffer = streamBuffer.slice(startIdx + "<code_edit>".length);
            inCodeBlock = true;
            onWritingChange?.(true);

            if (!clearedForInsert && editorRef.current) {
              editorRef.current.setValue("");
              editorRef.current.setPosition({ lineNumber: 1, column: 1 });
              clearedForInsert = true;
            }
          } else {
            const endIdx = streamBuffer.indexOf("</code_edit>");
            if (endIdx === -1) {
              const partialLen = trailingTagOverlap(streamBuffer, "</code_edit>");
              const codeToQueue = streamBuffer.slice(0, streamBuffer.length - partialLen);
              charQueue.push(...codeToQueue.split(""));
              streamBuffer = streamBuffer.slice(streamBuffer.length - partialLen);
              break;
            }

            const codeChunk = streamBuffer.slice(0, endIdx);
            charQueue.push(...codeChunk.split(""));
            streamBuffer = streamBuffer.slice(endIdx + "</code_edit>".length);
            inCodeBlock = false;
          }
        }

        setMessages((prev) => {
          const next = [...prev];
          next[next.length - 1] = { role: "model", content: chatAccumulator };
          return next;
        });
      }
    } finally {
      isStreamDone = true;
      await typewriterLoop;

      let finalCode = currentCode;
      if (editorRef.current) {
        finalCode = editorRef.current.getValue();
        setCode(finalCode);
      }
      setIsTyping(false);
      onWritingChange?.(false);
      onSaveCloud?.(finalCode);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSendPrompt(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendPrompt(input);
    }
  };

  return (
    <div className="flex h-full w-full select-none flex-col overflow-hidden bg-tndark font-sans text-zinc-300">
      <div className="flex h-11 shrink-0 select-none items-center justify-between border-b border-white/8 bg-tnnav px-3.5">
        <div className="flex items-center gap-2">
          <Sparkles size={13} className="text-fn" />
          <span className="font-mono text-xs font-semibold tracking-wider text-zinc-300">
            ASSISTANT
          </span>
        </div>

        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <button
              onClick={() => {
                setMessages([]);
                onClearChat?.();
              }}
              title="Clear conversation"
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded text-zinc-400 transition-colors hover:bg-white/8 hover:text-white"
            >
              <RotateCcw size={13} />
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              title="Close assistant panel"
              className="flex h-6 w-6 cursor-pointer items-center justify-center rounded text-zinc-400 transition-colors hover:bg-white/8 hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 select-text overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex h-full select-none flex-col items-center justify-center p-6 text-center">
            <div className="mb-3.5 flex size-11 items-center justify-center rounded-2xl border border-fn/25 bg-fn/10 text-fn shadow-xs">
              <Sparkles size={20} />
            </div>

            <h3 className="mb-2 font-heading text-[22px] font-semibold tracking-tight">
              <span className="bg-linear-to-r from-white via-tnfg to-fn bg-clip-text text-transparent">
                CodePad Assistant
              </span>
            </h3>
            <p className="mb-7 max-w-[320px] text-[14px] leading-relaxed text-zinc-300">
              Ask questions or instruct the assistant to write, refactor, and improve {language} code.
            </p>

            <div className="grid w-full max-w-[390px] grid-cols-2 gap-2.5">
              {QUICK_ACTIONS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSendPrompt(item.prompt)}
                    disabled={isTyping}
                    className="group flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-white/4 p-3 text-left text-[13px] font-medium text-zinc-200 shadow-xs transition-all hover:border-white/20 hover:bg-white/8 hover:text-white active:scale-[0.99] disabled:opacity-40"
                  >
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/4 text-fn transition-colors group-hover:bg-fn/15">
                      <Icon size={15} />
                    </div>
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-4 p-4 font-sans">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                {msg.role === "user" ? (
                  <div className="max-w-[85%] rounded-2xl bg-white/8 px-4 py-2.5 font-sans text-[13px] leading-relaxed text-zinc-100 shadow-sm">
                    {msg.content}
                  </div>
                ) : (
                  <div className="w-full space-y-2">
                    <div className="flex select-none items-center gap-1.5">
                      <Sparkles size={13} className="text-fn" />
                      <span className="bg-linear-to-r from-white via-tnfg to-fn bg-clip-text font-mono text-[11px] font-semibold tracking-wide text-transparent">
                        CodePad Assistant
                      </span>
                    </div>

                    <div
                      className={`relative rounded-xl border border-white/8 bg-tnnav shadow-sm ${
                        msg.content ? "p-4" : "px-4 py-3"
                      }`}
                    >
                      <div>
                        {msg.content ? (
                          <FormattedMessage content={msg.content} />
                        ) : isTyping && i === messages.length - 1 ? (
                          <div className="flex items-center text-slate-200">
                            <LatticeLoader
                              status="working"
                              label="Thinking"
                              doneLabel="Done in"
                              errorLabel="Failed after"
                              pattern="orbit"
                              grid={3}
                              shape="round"
                              color="#e2e8f0"
                              doneColor="#9ece6a"
                              errorColor="#f7768e"
                              cellSize={5}
                              gap={2}
                              fontSize={13}
                              step={85}
                              idleOpacity={0.2}
                              glow={true}
                              glowColor="rgba(226, 232, 240, 0.35)"
                              showTimer={true}
                            />
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div ref={chatEndRef} />
          </div>
        )}
      </div>

      <div className="select-none bg-tndark p-3">
        {messages.length === 0 && (
          <div className="no-scrollbar mb-3 flex items-center gap-2 overflow-x-auto">
            {(BUILD_SUGGESTIONS[language.toLowerCase()] ?? DEFAULT_SUGGESTIONS).map((item) => (
              <button
                key={item.label}
                type="button"
                disabled={isTyping}
                onClick={() => handleSendPrompt(item.prompt)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[12.5px] font-medium text-zinc-300 transition-colors hover:border-fn/40 hover:bg-white/[0.08] hover:text-white disabled:opacity-40"
              >
                {item.icon && <span>{item.icon}</span>}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-tn2 px-3 py-2 transition-all focus-within:border-fn/60 focus-within:ring-1 focus-within:ring-fn/20"
        >
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isTyping}
            placeholder={`Ask Assistant or instruct changes (${language})...`}
            className="min-h-[22px] max-h-[140px] flex-1 resize-none select-text bg-transparent py-1 text-left font-sans text-[13.5px] leading-normal text-zinc-100 outline-hidden placeholder:text-left placeholder:text-[13px] placeholder:text-zinc-500"
          />

          <button
            type="submit"
            disabled={isTyping || !input.trim()}
            className="flex size-7.5 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-fn text-tndark transition-all hover:bg-fn/90 active:scale-95 disabled:pointer-events-none disabled:opacity-30"
          >
            {isTyping ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <ArrowUp size={15} strokeWidth={2.5} />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

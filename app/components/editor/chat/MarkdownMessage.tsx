"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

interface ParsedBlock {
  type: "heading" | "list" | "code" | "blockquote" | "paragraph";
  level?: number;
  ordered?: boolean;
  items?: string[];
  lang?: string;
  content?: string;
}

function renderInlineFormatting(text: string): ReactNode {
  const tokens = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length >= 2) {
      return (
        <code
          key={idx}
          className="rounded border border-white/8 bg-white/8 px-1.5 py-0.5 font-mono text-xs text-info"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

function CodeSnippetBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="my-2.5 overflow-hidden rounded-lg border border-white/8 bg-black/40">
      <div className="flex items-center justify-between border-b border-white/6 bg-white/2 px-3 py-1.5 font-mono text-[11px] text-zinc-400">
        <span>{language || "code"}</span>
        <button
          onClick={copyCode}
          className="flex items-center gap-1 transition-colors hover:text-white"
        >
          {copied ? <Check size={12} className="text-ok" /> : <Copy size={12} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed text-info">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function parseMarkdown(text: string): ParsedBlock[] {
  const blocks: ParsedBlock[] = [];
  const lines = text.split("\n");
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({
        type: "code",
        lang: lang || "",
        content: codeLines.join("\n"),
      });
      continue;
    }

    if (!trimmed) {
      i++;
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      blocks.push({
        type: "heading",
        level: headingMatch[1].length,
        content: headingMatch[2].trim(),
      });
      i++;
      continue;
    }

    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({
        type: "blockquote",
        content: quoteLines.join("\n"),
      });
      continue;
    }

    if (/^\d+[.)]\s/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s*/, ""));
        i++;
      }
      blocks.push({
        type: "list",
        ordered: true,
        items,
      });
      continue;
    }

    if (/^[-*•]\s/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*•]\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s*/, ""));
        i++;
      }
      blocks.push({
        type: "list",
        ordered: false,
        items,
      });
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().match(/^#{1,6}\s+/) &&
      !lines[i].trim().startsWith(">") &&
      !/^\d+[.)]\s/.test(lines[i].trim()) &&
      !/^[-*•]\s/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }

    if (paraLines.length > 0) {
      blocks.push({
        type: "paragraph",
        content: paraLines.join(" "),
      });
    }
  }

  return blocks;
}

function renderListItem(item: string): ReactNode {
  const colonMatch = item.match(/^([A-Za-z0-9\s/&'-]+:)\s+(.*)$/);
  if (colonMatch && !item.startsWith("**")) {
    return (
      <>
        <strong className="mr-1.5 font-semibold text-white">{colonMatch[1]}</strong>
        {renderInlineFormatting(colonMatch[2])}
      </>
    );
  }
  return renderInlineFormatting(item);
}

export function FormattedMessage({ content }: { content: string }) {
  if (!content) return null;
  const blocks = parseMarkdown(content);

  return (
    <div className="select-text space-y-3.5 text-[13.5px] leading-[1.7] text-zinc-200">
      {blocks.map((block, idx) => {
        if (block.type === "heading") {
          const level = block.level || 3;
          if (level === 1) {
            return (
              <h2
                key={idx}
                className="border-b border-white/8 pt-3 pb-1 text-[16px] font-bold tracking-tight text-white first:pt-0"
              >
                {renderInlineFormatting(block.content || "")}
              </h2>
            );
          }
          if (level === 2) {
            return (
              <h3
                key={idx}
                className="pt-3 pb-0.5 text-[15px] font-semibold tracking-tight text-kw first:pt-0"
              >
                {renderInlineFormatting(block.content || "")}
              </h3>
            );
          }
          return (
            <h4
              key={idx}
              className="pt-2.5 pb-0.5 text-[14px] font-semibold tracking-tight text-fn first:pt-0"
            >
              {renderInlineFormatting(block.content || "")}
            </h4>
          );
        }

        if (block.type === "code") {
          return (
            <CodeSnippetBlock
              key={idx}
              code={block.content || ""}
              language={block.lang}
            />
          );
        }

        if (block.type === "blockquote") {
          return (
            <blockquote
              key={idx}
              className="my-2 rounded-r-lg border-l-2 border-fn bg-fn/5 px-3 py-1.5 italic text-zinc-300"
            >
              {renderInlineFormatting(block.content || "")}
            </blockquote>
          );
        }

        if (block.type === "list") {
          if (block.ordered) {
            return (
              <ol key={idx} className="my-2 list-decimal space-y-2 pl-5 text-zinc-200">
                {block.items?.map((item, itemIdx) => (
                  <li key={itemIdx} className="pl-1 leading-relaxed">
                    {renderListItem(item)}
                  </li>
                ))}
              </ol>
            );
          }
          return (
            <ul key={idx} className="my-2 list-disc space-y-2 pl-5 text-zinc-200">
              {block.items?.map((item, itemIdx) => (
                <li key={itemIdx} className="pl-1 leading-relaxed marker:text-kw">
                  {renderListItem(item)}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="leading-[1.7] text-zinc-200">
            {renderInlineFormatting(block.content || "")}
          </p>
        );
      })}
    </div>
  );
}

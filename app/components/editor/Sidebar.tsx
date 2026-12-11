"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { languages } from "@/lib/data/languages";

export function Sidebar({
  collapsed,
  onToggle,
  language,
  onSelect,
}: {
  collapsed: boolean;
  onToggle: () => void;
  language: string;
  onSelect: (id: string) => void;
}) {
  return (
    <aside className="flex h-full w-full select-none flex-col overflow-hidden bg-tnnav text-zinc-300">
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-white/8 bg-tnnav px-3">
        <div className="flex items-center gap-2 overflow-hidden">
          <Layers size={14} className="shrink-0 text-fn" />
          {!collapsed && (
            <span className="truncate font-mono text-[11px] font-semibold tracking-wider text-zinc-200">
              LANGUAGES
            </span>
          )}
        </div>
        <button
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-zinc-400 transition-colors hover:bg-white/8 hover:text-white"
        >
          {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-1.5">
        {languages.map((l) => {
          const isSelected = language === l.name.toLowerCase();
          return (
            <button
              key={l.name}
              onClick={() => onSelect(l.name.toLowerCase())}
              title={`${l.name} (${l.runtime})`}
              className={`group flex w-full items-center font-sans text-[13px] transition-all ${
                collapsed ? "justify-center rounded-lg p-2" : "gap-2.5 rounded-r-lg rounded-l-none px-2.5 py-1.5"
              } ${
                isSelected
                  ? "border-l-[3px] border-fn bg-white/9 font-medium text-white shadow-sm"
                  : "border-l-[3px] border-transparent text-zinc-400 hover:bg-white/4 hover:text-zinc-100"
              }`}
            >
              <div className="relative flex size-[22px] shrink-0 items-center justify-center">
                <Image
                  className={`size-[22px] object-contain transition-transform group-hover:scale-105 ${
                    isSelected ? "drop-shadow-[0_0_8px_rgba(122,162,247,0.4)]" : "opacity-85"
                  }`}
                  src={l.src}
                  alt={l.name}
                  width={22}
                  height={22}
                />
              </div>

              {!collapsed && <span className="truncate tracking-tight">{l.name}</span>}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

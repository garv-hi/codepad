"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, ChevronDown, Search } from "lucide-react";
import { languages } from "@/lib/data/languages";

interface LanguageDropdownProps {
  selectedLanguage: string;
  onSelectLanguage: (lang: string) => void;
  disabled?: boolean;
}

export function LanguageDropdown({
  selectedLanguage,
  onSelectLanguage,
  disabled = false,
}: LanguageDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentLang =
    languages.find((l) => l.name.toLowerCase() === selectedLanguage.toLowerCase()) || languages[0];

  const filteredLanguages = languages.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.runtime.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSelect = (langName: string) => {
    onSelectLanguage(langName.toLowerCase());
    setIsOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => {
          if (!disabled) {
            setIsOpen((prev) => !prev);
            setSearchQuery("");
          }
        }}
        disabled={disabled}
        title={disabled ? "AI is generating code..." : "Select Programming Language"}
        className={`flex h-7 cursor-pointer items-center gap-2 rounded-md border border-white/8 bg-white/4 px-2.5 font-mono text-xs font-medium transition-all ${
          isOpen
            ? "border-fn/50 bg-white/8 text-white ring-1 ring-fn/30"
            : "text-zinc-200 hover:border-white/16 hover:bg-white/8 hover:text-white"
        } disabled:cursor-default disabled:opacity-40`}
      >
        <Image
          src={currentLang.src}
          alt={currentLang.name}
          width={16}
          height={16}
          className="size-4 shrink-0 object-contain"
        />
        <span className="font-sans text-[12.5px] font-medium text-zinc-100">
          {currentLang.name}
        </span>
        <ChevronDown
          size={12}
          className={`text-zinc-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-fn" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-[calc(100%+6px)] left-0 z-50 w-60 rounded-xl border border-white/12 bg-tn2 p-1.5 shadow-2xl shadow-black/90 backdrop-blur-md animate-in fade-in zoom-in-95 duration-150">
          <div className="relative px-1 pt-1 pb-1.5">
            <div className="flex items-center gap-2 rounded-lg border border-white/8 bg-tndark px-2.5 py-1.5 text-xs transition-all focus-within:border-fn/60 focus-within:ring-1 focus-within:ring-fn/30">
              <Search size={13} className="shrink-0 text-zinc-400" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search language..."
                className="w-full bg-transparent font-sans text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-hidden"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-1 font-mono text-[10px] text-zinc-400 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          <div className="max-h-64 space-y-0.5 overflow-y-auto px-0.5 scrollbar-thin scrollbar-thumb-white/10">
            {filteredLanguages.length === 0 ? (
              <div className="py-6 text-center font-sans text-xs text-zinc-500">
                No language found
              </div>
            ) : (
              filteredLanguages.map((l) => {
                const isSelected = selectedLanguage.toLowerCase() === l.name.toLowerCase();
                return (
                  <button
                    key={l.name}
                    type="button"
                    onClick={() => handleSelect(l.name)}
                    className={`group flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.75 text-left text-xs transition-colors ${
                      isSelected
                        ? "border border-fn/30 bg-fn/15 font-medium text-white"
                        : "border border-transparent text-zinc-300 hover:bg-white/6 hover:text-white"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Image
                        src={l.src}
                        alt={l.name}
                        width={18}
                        height={18}
                        className="size-4.5 shrink-0 object-contain"
                      />
                      <span className="truncate font-sans text-[13px] font-medium">{l.name}</span>
                    </div>

                    <div className="ml-2 flex shrink-0 items-center gap-2">
                      <span className="font-mono text-[10px] text-zinc-500 group-hover:text-zinc-400">
                        {l.runtime}
                      </span>
                      {isSelected ? (
                        <Check size={13} className="text-fn" />
                      ) : (
                        <div className="w-[13px]" />
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { flatTokens, type Tok } from "@/app/components/ui/CodeLines";

export type Phase =
  | "boot"
  | "typing"
  | "typed"
  | "run1"
  | "fail"
  | "think"
  | "found"
  | "apply"
  | "run2"
  | "pass";

export type TermLine = {
  t: string;
  c: "cmd" | "err" | "errb" | "ok" | "dim" | "";
};

export const HERO_CODE: Tok[][] = [
  [["# session 42 · python 3.12 · codepad", "cmt"]],
  [["def ", "kw"], ["top_scorers", "fn"], ["(players):"]],
  [["    best = players["], ["0", "num"], ["]"]],
  [["    "], ["for ", "kw"], ["i "], ["in ", "kw"], ["range", "fn"], ["("], ["1", "num"], [", "], ["len", "fn"], ["(players) "], ["+ ", "op"], ["1", "num"], ["):"]],
  [["        "], ["if ", "kw"], ["players[i]["], ["\"score\"", "str"], ["] "], ["> ", "op"], ["best["], ["\"score\"", "str"], ["]:"]],
  [["            best = players[i]"]],
  [["    "], ["return ", "kw"], ["best["], ["\"name\"", "str"], ["]"]],
  [],
  [["roster = ["]],
  [["    {"], ["\"name\"", "str"], [": "], ["\"ada\"", "str"], [", "], ["\"score\"", "str"], [": "], ["98", "num"], ["},"]],
  [["    {"], ["\"name\"", "str"], [": "], ["\"linus\"", "str"], [", "], ["\"score\"", "str"], [": "], ["87", "num"], ["},"]],
  [["]"]],
  [["print", "fn"], ["("], ["\"top:\"", "str"], [", "], ["top_scorers", "fn"], ["(roster))"]],
];

const FIXED_L4: Tok[] = [
  ["    "],
  ["for ", "kw"],
  ["i "],
  ["in ", "kw"],
  ["range", "fn"],
  ["("],
  ["1", "num"],
  [", "],
  ["len", "fn"],
  ["(players)):"],
];

const PATCHED = HERO_CODE.map((l, i) => (i === 3 ? FIXED_L4 : l));
const TOTAL = flatTokens(HERO_CODE);

export const THOUGHTS = [
  "parsing stderr stream…",
  "isolating frame 2 of 3…",
  "locals: i = 2 · len(players) = 2",
  "hypothesis: off-by-one · p = 0.99",
];

type Event = {
  at: number;
  phase?: Phase;
  typed?: number;
  push?: TermLine;
  patch?: boolean;
};

const TIMELINE: Event[] = [
  { at: 950, phase: "typing" },
  { at: 3350, phase: "typed", typed: Infinity },
  { at: 3950, phase: "run1", push: { t: "$ python main.py", c: "cmd" } },
  { at: 4400, push: { t: "Traceback (most recent call last):", c: "err" } },
  { at: 4560, push: { t: '  File "main.py", line 5, in top_scorers', c: "err" } },
  { at: 4880, phase: "fail", push: { t: "IndexError: list index out of range", c: "errb" } },
  { at: 5780, phase: "think" },
  { at: 7380, phase: "found" },
  { at: 9380, phase: "apply", patch: true },
  { at: 9680, push: { t: "$ assistant: patch applied to line 4", c: "dim" } },
  { at: 10380, phase: "run2", push: { t: "$ python main.py", c: "cmd" } },
  { at: 10980, push: { t: "top: ada", c: "" } },
  { at: 11240, phase: "pass", push: { t: "✓ exit 0 · 184 ms · 0 warnings", c: "ok" } },
];

const REDUCED_TERM = TIMELINE.filter((e) => e.push).map((e) => e.push!);
const LOOP_AT = 21000;

export function useHeroDemo({ reduced, mounted }: { reduced: boolean; mounted: boolean }) {
  const [phaseState, setPhase] = useState<Phase>("boot");
  const [typedState, setTyped] = useState(0);
  const [linesState, setLines] = useState<Tok[][]>(HERO_CODE);
  const [flashState, setFlash] = useState(-1);
  const [termState, setTerm] = useState<TermLine[]>([]);
  const [replay, setReplay] = useState(0);
  const [thoughtIdx, setThoughtIdx] = useState(0);

  const phase = reduced ? "pass" : phaseState;
  const typed = reduced ? Infinity : typedState;
  const lines = reduced ? PATCHED : linesState;
  const flash = reduced ? 3 : flashState;
  const term = reduced ? REDUCED_TERM : termState;

  const phaseRef = useRef<Phase>(phase);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  const termRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = termRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [term]);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setThoughtIdx((t) => (t + 1) % THOUGHTS.length), 1900);
    return () => clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    if (reduced || !mounted) return;

    const resetTimer = window.setTimeout(() => {
      setTyped(0);
      setLines(HERO_CODE);
      setTerm([]);
      setFlash(-1);
      setPhase("boot");
    }, 0);

    const timers = TIMELINE.map((ev) =>
      window.setTimeout(() => {
        if (ev.phase) setPhase(ev.phase);
        if (ev.typed !== undefined) setTyped(ev.typed);
        if (ev.push) setTerm((p) => [...p, ev.push!]);
        if (ev.patch) {
          setLines(PATCHED);
          setFlash(3);
        }
      }, ev.at),
    );

    let raf = 0;
    const typeStart = window.setTimeout(() => {
      const t0 = performance.now();
      const dur = 2400;
      const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, x));
      const tick = (t: number) => {
        const p = (t - t0) / dur;
        setTyped(Math.round(ease(p) * TOTAL));
        if (p < 1) {
          raf = requestAnimationFrame(tick);
        }
      };
      raf = requestAnimationFrame(tick);
    }, 950);

    const loop = window.setTimeout(() => setReplay((r) => r + 1), LOOP_AT);

    return () => {
      clearTimeout(resetTimer);
      timers.forEach(clearTimeout);
      clearTimeout(typeStart);
      clearTimeout(loop);
      cancelAnimationFrame(raf);
    };
  }, [replay, reduced, mounted]);

  const agentOn = useMemo(() => ["think", "found", "apply"].includes(phase), [phase]);

  const chip = useMemo(() => {
    if (phase === "run1" || phase === "run2") return { label: "running", c: "run" as const };
    if (phase === "fail") return { label: "runtime error", c: "err" as const };
    if (agentOn) return { label: "assistant engaged", c: "agent" as const };
    if (phase === "pass") return { label: "exit 0", c: "ok" as const };
    return { label: "editing", c: "" as const };
  }, [phase, agentOn]);

  const glowState = useMemo(() => {
    if (phase === "fail" || phase === "run1") return "rose";
    if (agentOn) return "amber";
    if (phase === "pass" || phase === "run2") return "emerald";
    return "idle";
  }, [phase, agentOn]);

  return {
    phase,
    typed,
    lines,
    flash,
    term,
    termRef,
    phaseRef,
    setPhase,
    setReplay,
    agentOn,
    chip,
    glowState,
    thought: THOUGHTS[thoughtIdx],
  };
}

export type HeroDemo = ReturnType<typeof useHeroDemo>;

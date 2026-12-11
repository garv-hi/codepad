"use client";

export type Tok = [string] | [string, string];

const tokLen = (t: Tok) => t[0]?.length ?? 0;
const lineLen = (segs: Tok[]) => segs.reduce((b, t) => b + tokLen(t), 0);
export const flatTokens = (lines: Tok[][]) => lines.reduce((a, l) => a + lineLen(l), 0);

/* token name → named utility class (see globals.css) */
const TOK_CLASS: Record<string, string> = {
  kw: "text-kw", fn: "text-fn", str: "text-str", num: "text-num",
  op: "text-op", cmt: "text-tncmt italic",
};

export function CodeLines({ lines, typed = Infinity, flash = -1 }: {
  lines: Tok[][]; typed?: number; flash?: number;
}) {
  const starts: number[] = [];
  let acc = 0;
  for (const l of lines) { starts.push(acc); acc += lineLen(l); }

  return (
    <div className="font-mono text-[12.8px]/[1.78]">
      {lines.map((segs, i) => {
        const st = starts[i];
        const len = lineLen(segs);
        let rem = typed >= st + len ? len : typed > st ? typed - st : 0;
        const visible = typed > st;
        return (
          <div key={i} className={`flex whitespace-pre ${flash === i ? "bg-kw/10 transition-colors duration-1400" : ""}`}>
            <span className="w-10.5 shrink-0 text-right pr-3.5 text-tngut select-none">{i + 1}</span>
            <span>
              {(!visible || segs.length === 0) && "\u00A0"}
              {visible && segs.map((seg, j) => {
                if (rem <= 0) return null;
                const take = Math.min(rem, tokLen(seg));
                rem -= take;
                const txt = take < seg[0].length ? seg[0].slice(0, take) : seg[0];
                return seg[1]
                  ? <span key={j} className={TOK_CLASS[seg[1]]}>{txt}</span>
                  : <span key={j}>{txt}</span>;
              })}
            </span>
          </div>
        );
      })}
    </div>
  );
}
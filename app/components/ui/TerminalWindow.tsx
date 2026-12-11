import { ReactNode } from "react";

export type Chip = { label: string; c: "" | "run" | "err" | "agent" | "ok" };

const CHIP_CLASS: Record<Chip["c"], string> = {
  "":     "text-tndim border-tnline",
  run:    "text-info border-info/40",
  err:    "text-err border-err/40",
  agent:  "text-warn border-warn/40",
  ok:     "text-ok border-ok/40",
};

export function TerminalWindow({ filename = "main.py", chip, actions, editor, console: consoleBody, overlay, editorClassName = "min-h-[292px]" }: {
  filename?: string;
  chip?: Chip;
  actions?: ReactNode;
  editor: ReactNode;
  console?: ReactNode;
  overlay?: ReactNode;
  editorClassName?: string;
}) {
  return (
    <div className="relative bg-tn border border-tnline rounded-[14px] shadow-[0_30px_90px_rgba(0,0,0,.65)] overflow-hidden text-tnfg">
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 bg-tn2 border-b border-tnline">
        <span className="flex gap-1.5" aria-hidden>
          <i className="size-2.25 rounded-full bg-tngut" />
          <i className="size-2.25 rounded-full bg-tngut" />
          <i className="size-2.25 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,.5)]" />
        </span>
        <span className="font-mono text-[11.5px] text-tncmt">{filename}</span>
        {chip && (
          <span className={`ml-auto flex items-center gap-1.5 font-mono text-[10.5px] font-medium border rounded-full px-2.5 py-0.5 ${CHIP_CLASS[chip.c]}`}>
            {chip.c && <i className="w-1.5 h-1.5 rounded-full bg-current" style={{ boxShadow: "0 0 10px currentColor" }} />}
            {chip.label}
          </span>
        )}
        {actions}
      </div>
      <div className={`px-1 pt-3.5 pb-3 ${editorClassName}`}>{editor}</div>
      {consoleBody && (
        <div className="border-t border-tnline bg-tn2 h-39.5 overflow-y-auto px-4 py-3 font-mono text-[12.3px]/[1.75]">
          {consoleBody}
        </div>
      )}
      {overlay}
    </div>
  );
}
import { Bug, Code2, ShieldCheck, Zap, type LucideIcon } from "lucide-react";

export interface QuickAction {
  icon: LucideIcon;
  label: string;
  prompt: string;
}

export interface BuildSuggestion {
  label: string;
  prompt: string;
  icon?: string;
}

export const QUICK_ACTIONS: QuickAction[] = [
  {
    icon: Zap,
    label: "Explain Code",
    prompt: "Explain how this code works step-by-step and what each part does.",
  },
  {
    icon: Bug,
    label: "Find & Fix Bugs",
    prompt: "Check this code for errors, syntax bugs, or edge cases and fix them directly.",
  },
  {
    icon: Code2,
    label: "Optimize Logic",
    prompt: "Refactor and optimize this code for cleaner readability and better efficiency.",
  },
  {
    icon: ShieldCheck,
    label: "Add Error Handling",
    prompt:
      "Add robust error handling, defensive input validation, and edge-case guards to make this code crash-proof.",
  },
];

export const BUILD_SUGGESTIONS: Record<string, BuildSuggestion[]> = {
  html: [
    {
      label: "Weather Forecast",
      icon: "🌤️",
      prompt:
        "Build an interactive, real-time Weather Forecast app in HTML, CSS, and JavaScript with city search, temperature unit toggle (°C/°F), 5-day forecast cards, animated weather graphics, wind/humidity gauges, and hourly forecast chart.",
    },
    {
      label: "Pomodoro Focus Timer",
      icon: "⏱️",
      prompt:
        "Build a sleek, interactive Pomodoro Focus Timer & Task List in HTML, CSS, and JavaScript with customizable 25/5/15 min intervals, start/pause/reset controls, animated countdown progress ring, audio chime, and an interactive task checklist with add/complete/delete.",
    },
    {
      label: "Expense & Budget Tracker",
      icon: "💰",
      prompt:
        "Build an interactive Expense Tracker & Budget Planner in HTML, CSS, and JavaScript with transaction logging (amount, category, date), live income vs expense balance calculator, visual category breakdown bar chart, and persistent transaction history.",
    },
    {
      label: "Password & Key Generator",
      prompt:
        "Build a secure Password & Key Generator utility tool in HTML, CSS, and JavaScript with length slider (8-64), toggles for uppercase, numbers, and symbols, live entropy strength meter, one-click copy with toast feedback, and bulk generation.",
    },
    {
      label: "Markdown Note Taker",
      prompt:
        "Build a clean, usable Markdown Note Taker & Task Checklist app in HTML, CSS, and JavaScript with live side-by-side formatted preview, note auto-saving in localStorage, word count, and export to markdown/text.",
    },
    {
      label: "Unit & Currency Converter",
      prompt:
        "Build an interactive Multi-Unit & Currency Converter tool in HTML, CSS, and JavaScript with categories for Currency (USD, EUR, GBP, JPY), Length, Weight, and Temperature, with real-time bidirectional conversion and swap button.",
    },
  ],
  python: [
    {
      label: "CSV Data Analyzer",
      icon: "📊",
      prompt:
        "Write an interactive Python script that parses CSV data, computes descriptive statistics (mean, median, standard deviation), and formats clean summary tables with filtering.",
    },
    {
      label: "Password & Token Generator",
      icon: "🔐",
      prompt:
        "Write a Python CLI utility that generates cryptographically secure passwords and tokens with customizable constraints, strength scoring, and formatted terminal output.",
    },
    {
      label: "File & Folder Organizer",
      prompt:
        "Write a robust Python CLI utility script that scans, categorizes, and organizes files in directories by extension, date, and size with formatted logging and duplicate detection.",
    },
    {
      label: "API Health Monitor",
      icon: "⚡",
      prompt:
        "Build an asynchronous HTTP API benchmarking and health check tool in Python with latency metrics, percentiles, error rate tracking, and summary tables.",
    },
  ],
};

export const DEFAULT_SUGGESTIONS: BuildSuggestion[] = [
  {
    label: "Data Statistics Tool",
    icon: "📊",
    prompt:
      "Build a complete, interactive data analysis and processing tool with summary statistics, calculations, and formatted output in this language.",
  },
  {
    label: "Hash & Token Utility",
    icon: "🔐",
    prompt:
      "Build a utility that calculates cryptographic checksums, generates formatted tokens, and validates input integrity.",
  },
  {
    label: "Task & Project Manager",
    icon: "🛠️",
    prompt:
      "Implement a modular command-line task and project management tool with structured records, priority filtering, and formatted output.",
  },
];

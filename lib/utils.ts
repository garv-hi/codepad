export { cn } from "cn";

export const LANGUAGE_EXTENSIONS: Record<string, string> = {
  python: "py",
  c: "c",
  "c++": "cpp",
  java: "java",
  "c#": "cs",
  "f#": "fs",
  go: "go",
  rust: "rs",
  php: "php",
  ruby: "rb",
  haskell: "hs",
  typescript: "ts",
  html: "html",
};

export function getFileExtension(langName: string): string {
  return LANGUAGE_EXTENSIONS[langName.toLowerCase()] || "txt";
}

export function getErrorMessage(error: unknown, fallback = "An unexpected error occurred"): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }
  if (typeof error === "object" && error !== null && "message" in error) {
    const msg = (error as { message?: unknown }).message;
    if (typeof msg === "string" && msg.length > 0) {
      return msg;
    }
  }
  return fallback;
}

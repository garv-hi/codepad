"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, Loader2, X } from "lucide-react";
import { KodepadIcon } from "@/app/components/ui/KodepadIcon";
import { signIn } from "@/lib/auth-client";
import { getErrorMessage } from "@/lib/utils";
import { GithubIcon, GoogleIcon } from "./SocialIcons";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [socialLoading, setSocialLoading] = useState<"github" | "google" | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || typeof document === "undefined") return null;

  const formatSocialError = (provider: "github" | "google", msg: string, code?: string) => {
    if (
      msg.toLowerCase().includes("not found") ||
      code === "PROVIDER_NOT_FOUND" ||
      msg.includes("PROVIDER_NOT_FOUND")
    ) {
      const label = provider === "github" ? "GitHub" : "Google";
      const prefix = provider.toUpperCase();
      return `${label} OAuth is not configured yet. Add ${prefix}_CLIENT_ID and ${prefix}_CLIENT_SECRET in your .env file.`;
    }
    return msg || `Failed to sign in with ${provider}`;
  };

  const handleSocialSignIn = async (provider: "github" | "google") => {
    setError(null);
    setSocialLoading(provider);

    try {
      const res = await signIn.social({
        provider,
        callbackURL: "/editor",
      });

      if (res?.error) {
        setError(formatSocialError(provider, res.error.message || "", res.error.code));
        setSocialLoading(null);
      }
    } catch (err: unknown) {
      setError(formatSocialError(provider, getErrorMessage(err, "")));
      setSocialLoading(null);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex select-none items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/10 bg-tn2 p-6 font-sans shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 flex size-7 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/6 hover:text-white"
        >
          <X size={15} />
        </button>

        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex size-11 items-center justify-center rounded-xl border border-fn/20 bg-fn/10 shadow-xs">
            <KodepadIcon size={24} className="text-fn" />
          </div>
          <h2 className="font-heading text-xl font-semibold tracking-tight text-white">
            Continue to CodePad
          </h2>
          <p className="mt-1.5 max-w-[280px] text-[12.5px] leading-relaxed text-zinc-400">
            Sign in with GitHub or Google to sync your cloud workspace and AI chats.
          </p>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 font-sans text-xs text-red-300 animate-in fade-in duration-150">
            <AlertCircle size={14} className="shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <div className="space-y-2.5">
          <button
            type="button"
            disabled={!!socialLoading}
            onClick={() => handleSocialSignIn("github")}
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-tndark/80 py-2.5 font-sans text-xs font-semibold text-white shadow-xs transition-all hover:border-white/20 hover:bg-white/6 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
          >
            {socialLoading === "github" ? (
              <Loader2 size={14} className="animate-spin text-zinc-400" />
            ) : (
              <GithubIcon className="size-4 shrink-0 text-white" />
            )}
            <span>Continue with GitHub</span>
          </button>

          <button
            type="button"
            disabled={!!socialLoading}
            onClick={() => handleSocialSignIn("google")}
            className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-tndark/80 py-2.5 font-sans text-xs font-semibold text-white shadow-xs transition-all hover:border-white/20 hover:bg-white/6 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
          >
            {socialLoading === "google" ? (
              <Loader2 size={14} className="animate-spin text-zinc-400" />
            ) : (
              <GoogleIcon className="size-4 shrink-0" />
            )}
            <span>Continue with Google</span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

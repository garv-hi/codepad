"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, Settings, User as UserIcon } from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";
import { AccountModal } from "./AccountModal";
import { AuthModal } from "./AuthModal";

interface UserButtonProps {
  className?: string;
  size?: "sm" | "md";
}

const AVATAR_STYLES = [
  "bg-indigo-500/20 text-indigo-300",
  "bg-cyan-500/20 text-cyan-300",
  "bg-violet-500/20 text-violet-300",
  "bg-blue-500/20 text-blue-300",
  "bg-teal-500/20 text-teal-300",
  "bg-purple-500/20 text-purple-300",
];

function getAvatarStyle(identifier: string) {
  let hash = 0;
  for (let i = 0; i < identifier.length; i++) {
    hash = identifier.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_STYLES[Math.abs(hash) % AVATAR_STYLES.length];
}

export function UserButton({ className = "", size = "sm" }: UserButtonProps) {
  const { data: session, isPending } = useSession();
  const [showModal, setShowModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const user = session?.user;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  if (isPending) {
    return (
      <div
        className={`flex animate-pulse items-center gap-1.5 rounded-lg bg-white/4 ${
          size === "sm" ? "h-7.5 w-20" : "h-8 w-22"
        } ${className}`}
      />
    );
  }

  if (!user) {
    return (
      <>
        <button
          onClick={() => setShowModal(true)}
          type="button"
          title="Sign in to auto-sync your workspace"
          className={`flex cursor-pointer select-none items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/6 font-sans font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white ${
            size === "sm" ? "h-7.5 px-3 text-xs" : "h-8 px-3.5 text-[12.5px]"
          } ${className}`}
        >
          <UserIcon size={13} className="text-zinc-400" />
          <span>Sign in</span>
        </button>

        <AuthModal isOpen={showModal} onClose={() => setShowModal(false)} />
      </>
    );
  }

  const displayName = user.name || (user.email ? user.email.split("@")[0] : "Developer");
  const initial = (displayName[0] || "U").toUpperCase();
  const avatarStyle = getAvatarStyle(user.email || user.name || "user");
  const avatarSrc =
    user.image ||
    (user.email ? `https://unavatar.io/${encodeURIComponent(user.email)}?fallback=false` : null);
  const imgError = avatarSrc !== null && failedSrc === avatarSrc;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setDropdownOpen((prev) => !prev)}
        type="button"
        title={`Logged in as ${displayName} (${user.email})`}
        className={`group flex cursor-pointer select-none items-center gap-1.5 rounded-md transition-colors ${
          size === "sm" ? "h-7 px-1.5" : "h-8.5 px-2"
        } ${
          dropdownOpen
            ? "bg-white/10 text-white"
            : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
        } ${className}`}
      >
        <div
          className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ${
            size === "sm" ? "size-5.5" : "size-6.5"
          }`}
        >
          {avatarSrc && !imgError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarSrc}
              alt={displayName}
              referrerPolicy="no-referrer"
              onError={() => setFailedSrc(avatarSrc)}
              className="size-full rounded-full object-cover"
            />
          ) : (
            <div
              className={`flex size-full items-center justify-center ${avatarStyle} font-sans text-[11px] font-semibold`}
            >
              {initial}
            </div>
          )}
        </div>

        <span className="max-w-[100px] truncate font-sans text-xs font-medium text-zinc-300 transition-colors group-hover:text-white sm:max-w-[130px]">
          {displayName}
        </span>

        <ChevronDown
          size={11}
          className={`text-zinc-500 transition-transform duration-200 group-hover:text-zinc-300 ${
            dropdownOpen ? "rotate-180 text-zinc-200" : ""
          }`}
        />
      </button>

      {dropdownOpen && (
        <div className="absolute top-[calc(100%+6px)] right-0 z-50 w-60 select-none rounded-xl border border-white/10 bg-tn2 p-1.5 font-sans shadow-2xl shadow-black/80 backdrop-blur-md animate-in fade-in zoom-in-95 duration-150">
          <div className="mb-1 flex items-center gap-2.5 border-b border-white/6 px-3 py-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full">
              {avatarSrc && !imgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarSrc}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="size-full rounded-full object-cover"
                />
              ) : (
                <div
                  className={`flex size-full items-center justify-center ${avatarStyle} font-sans text-xs font-semibold`}
                >
                  {initial}
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate font-sans text-xs font-medium text-white">
                {user.name || displayName}
              </div>
              <div className="truncate font-mono text-[10.5px] text-zinc-400">{user.email}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowSettingsModal(true);
              setDropdownOpen(false);
            }}
            className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 font-sans text-xs text-zinc-300 transition-colors hover:bg-white/6 hover:text-white"
          >
            <Settings size={13} className="text-zinc-400" />
            <span>Account Settings</span>
          </button>

          <div className="my-1 h-[1px] bg-white/6" />

          <button
            type="button"
            onClick={async () => {
              await signOut();
              setDropdownOpen(false);
              window.location.reload();
            }}
            className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 font-sans text-xs text-zinc-300 transition-colors hover:bg-red-500/10 hover:text-red-300"
          >
            <LogOut size={13} className="text-zinc-400 group-hover:text-red-300" />
            <span>Log out</span>
          </button>
        </div>
      )}

      <AccountModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        currentUser={user}
      />
    </div>
  );
}

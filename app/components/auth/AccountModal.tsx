"use client";

import { useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Lock,
  Trash2,
  User,
  X,
} from "lucide-react";
import { deleteAccount } from "@/app/actions/workspace";
import { authClient, signOut } from "@/lib/auth-client";
import { getErrorMessage } from "@/lib/utils";

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
}

export function AccountModal({ isOpen, onClose, currentUser }: AccountModalProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"profile" | "password" | "danger">("profile");

  const [name, setName] = useState(currentUser?.name || "");
  const [nameLoading, setNameLoading] = useState(false);
  const [nameSuccess, setNameSuccess] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  if (!isOpen || typeof document === "undefined") return null;

  const handleUpdateName = async (e: FormEvent) => {
    e.preventDefault();
    setNameError(null);
    setNameSuccess(false);

    if (!name.trim()) {
      setNameError("Name cannot be empty");
      return;
    }

    setNameLoading(true);
    try {
      const res = await authClient.updateUser({
        name: name.trim(),
      });

      if (res.error) {
        setNameError(res.error.message || "Failed to update name");
      } else {
        setNameSuccess(true);
        setTimeout(() => setNameSuccess(false), 2500);
      }
    } catch (err: unknown) {
      setNameError(getErrorMessage(err));
    } finally {
      setNameLoading(false);
    }
  };

  const handleUpdatePassword = async (e: FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(false);

    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match");
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: true,
      });

      if (res.error) {
        setPasswordError(res.error.message || "Failed to update password. Verify current password.");
      } else {
        setPasswordSuccess(true);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setTimeout(() => setPasswordSuccess(false), 3000);
      }
    } catch (err: unknown) {
      setPasswordError(getErrorMessage(err, "An error occurred"));
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleteError(null);
    setDeleteLoading(true);

    try {
      const res = await deleteAccount();
      if (!res.success) {
        setDeleteError(res.error || "Failed to delete account");
        setDeleteLoading(false);
        return;
      }

      await signOut();
      onClose();
      router.push("/");
    } catch (err: unknown) {
      setDeleteError(getErrorMessage(err, "Failed to delete account"));
      setDeleteLoading(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex select-none items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/10 bg-tn2 p-6 font-sans shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 flex size-7 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/6 hover:text-white"
        >
          <X size={15} />
        </button>

        <h2 className="mb-4 font-heading text-lg font-semibold tracking-tight text-white">
          Account Settings
        </h2>

        <div className="mb-5 flex rounded-xl border border-white/6 bg-tndark p-1">
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-all ${
              activeTab === "profile"
                ? "bg-white/8 font-semibold text-white shadow-xs"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <User size={13} />
            <span>Profile</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("password")}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-all ${
              activeTab === "password"
                ? "bg-white/8 font-semibold text-white shadow-xs"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Lock size={13} />
            <span>Password</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("danger")}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-all ${
              activeTab === "danger"
                ? "bg-red-500/15 font-semibold text-red-300 shadow-xs"
                : "text-zinc-400 hover:text-red-300"
            }`}
          >
            <Trash2 size={13} />
            <span>Danger</span>
          </button>
        </div>

        {activeTab === "profile" && (
          <form onSubmit={handleUpdateName} className="space-y-4">
            <div className="mb-1 flex items-center gap-3 rounded-xl border border-white/6 bg-tndark/60 p-3">
              <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15">
                {currentUser?.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={currentUser.image}
                    alt={currentUser.name || "Avatar"}
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center bg-gradient-to-tr from-violet-600 via-indigo-600 to-purple-700 font-mono text-sm font-bold text-white">
                    {(currentUser?.name?.[0] || currentUser?.email?.[0] || "U").toUpperCase()}
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-semibold text-white">
                  {currentUser?.name || "Developer"}
                </div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-zinc-400">
                  {currentUser?.email}
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-sans text-[12px] font-medium text-zinc-300">
                Email Address
              </label>
              <input
                type="email"
                disabled
                value={currentUser?.email || ""}
                className="w-full cursor-not-allowed rounded-xl border border-white/6 bg-tndark/60 px-3 py-2 font-mono text-xs text-zinc-500"
              />
              <span className="mt-1 block font-sans text-[11px] text-zinc-500">
                Email cannot be changed directly.
              </span>
            </div>

            <div>
              <label className="mb-1.5 block font-sans text-[12px] font-medium text-zinc-300">
                Display Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full rounded-xl border border-white/8 bg-tndark px-3 py-2 font-sans text-xs text-white transition-all placeholder:text-zinc-600 focus:border-fn/60 focus:ring-1 focus:ring-fn/20 focus:outline-hidden"
              />
            </div>

            {nameError && (
              <div className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 font-sans text-xs text-red-300">
                <AlertCircle size={14} className="shrink-0 text-red-400" />
                <span>{nameError}</span>
              </div>
            )}

            {nameSuccess && (
              <div className="flex items-center gap-2 rounded-lg border border-ok/20 bg-ok/10 px-3 py-2 font-sans text-xs text-ok">
                <CheckCircle2 size={14} className="shrink-0 text-ok" />
                <span>Display name updated successfully!</span>
              </div>
            )}

            <button
              type="submit"
              disabled={nameLoading}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-fn py-2.5 font-sans text-xs font-semibold text-tndark shadow-sm transition-all hover:bg-fn/90 active:scale-[0.99] disabled:opacity-50"
            >
              {nameLoading ? <Loader2 size={14} className="animate-spin" /> : "Save Changes"}
            </button>
          </form>
        )}

        {activeTab === "password" && (
          <form onSubmit={handleUpdatePassword} className="space-y-3.5">
            <div>
              <label className="mb-1.5 block font-sans text-[12px] font-medium text-zinc-300">
                Current Password
              </label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/8 bg-tndark px-3 py-2 font-sans text-xs text-white transition-all placeholder:text-zinc-600 focus:border-fn/60 focus:ring-1 focus:ring-fn/20 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-sans text-[12px] font-medium text-zinc-300">
                New Password (min 6 characters)
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/8 bg-tndark px-3 py-2 font-sans text-xs text-white transition-all placeholder:text-zinc-600 focus:border-fn/60 focus:ring-1 focus:ring-fn/20 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-sans text-[12px] font-medium text-zinc-300">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-white/8 bg-tndark px-3 py-2 font-sans text-xs text-white transition-all placeholder:text-zinc-600 focus:border-fn/60 focus:ring-1 focus:ring-fn/20 focus:outline-hidden"
              />
            </div>

            {passwordError && (
              <div className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 font-sans text-xs text-red-300">
                <AlertCircle size={14} className="shrink-0 text-red-400" />
                <span>{passwordError}</span>
              </div>
            )}

            {passwordSuccess && (
              <div className="flex items-center gap-2 rounded-lg border border-ok/20 bg-ok/10 px-3 py-2 font-sans text-xs text-ok">
                <CheckCircle2 size={14} className="shrink-0 text-ok" />
                <span>Password changed successfully!</span>
              </div>
            )}

            <button
              type="submit"
              disabled={passwordLoading}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-fn py-2.5 font-sans text-xs font-semibold text-tndark shadow-sm transition-all hover:bg-fn/90 active:scale-[0.99] disabled:opacity-50"
            >
              {passwordLoading ? <Loader2 size={14} className="animate-spin" /> : "Update Password"}
            </button>
          </form>
        )}

        {activeTab === "danger" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3.5">
              <div className="mb-1 flex items-center gap-2 text-xs font-medium text-red-300">
                <AlertTriangle size={15} className="text-red-400" />
                <span>Permanent Account Deletion</span>
              </div>
              <p className="font-sans text-[12px] leading-relaxed text-zinc-300">
                Deleting your account will permanently remove your login, saved code, and all
                conversation histories from Neon. This action is irreversible.
              </p>
            </div>

            {deleteError && (
              <div className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 font-sans text-xs text-red-300">
                <AlertCircle size={14} className="shrink-0 text-red-400" />
                <span>{deleteError}</span>
              </div>
            )}

            {!deleteConfirm ? (
              <button
                type="button"
                onClick={() => setDeleteConfirm(true)}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 py-2.5 font-sans text-xs font-medium text-red-200 transition-all hover:bg-red-500/20"
              >
                <Trash2 size={14} />
                <span>I want to delete my account</span>
              </button>
            ) : (
              <div className="space-y-2.5 pt-1">
                <p className="text-center font-sans text-xs text-zinc-300">
                  Are you absolutely sure?
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDeleteConfirm(false)}
                    disabled={deleteLoading}
                    className="flex-1 cursor-pointer rounded-lg border border-white/10 py-2 font-sans text-xs text-zinc-300 transition-colors hover:bg-white/6 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteAccount}
                    disabled={deleteLoading}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-red-600 py-2 font-sans text-xs font-semibold text-white shadow-xs transition-colors hover:bg-red-700 disabled:opacity-50"
                  >
                    {deleteLoading ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      "Confirm Delete"
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

"use server";

import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { auth } from "@/lib/auth";
import { client, db } from "@/lib/db";
import { user, userWorkspace } from "@/lib/db/schema";
import type { ChatMessage } from "@/lib/types/editor";
import { getErrorMessage } from "@/lib/utils";

let hasEnsuredSnippetsCol = false;

async function ensureSnippetsColumn() {
  if (hasEnsuredSnippetsCol) return;
  try {
    await client`ALTER TABLE "user_workspace" ADD COLUMN IF NOT EXISTS "snippets" jsonb DEFAULT '{}'::jsonb;`;
    hasEnsuredSnippetsCol = true;
  } catch (err: unknown) {
    console.warn("[ensureSnippetsColumn]", getErrorMessage(err));
  }
}

export async function getSessionUser() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    return session?.user ?? null;
  } catch {
    return null;
  }
}

export async function getWorkspace() {
  const sessionUser = await getSessionUser();
  if (!sessionUser) return null;

  try {
    await ensureSnippetsColumn();
    const rows = await db
      .select()
      .from(userWorkspace)
      .where(eq(userWorkspace.userId, sessionUser.id))
      .limit(1);

    const ws = rows[0] ?? null;
    if (!ws) return null;

    const snippets =
      ws.snippets && typeof ws.snippets === "object" && Object.keys(ws.snippets).length > 0
        ? (ws.snippets as Record<string, string>)
        : { [ws.language?.toLowerCase() || "html"]: ws.code || "" };

    return {
      ...ws,
      snippets,
    };
  } catch (err: unknown) {
    console.error("[getWorkspace]", getErrorMessage(err));
    return null;
  }
}

export async function saveWorkspace(data: {
  code: string;
  language: string;
  messages?: ChatMessage[];
  snippets?: Record<string, string>;
}) {
  const sessionUser = await getSessionUser();
  if (!sessionUser) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    await ensureSnippetsColumn();
    const activeLang = data.language.toLowerCase();
    const snippetsToSave = data.snippets
      ? { ...data.snippets, [activeLang]: data.code }
      : { [activeLang]: data.code };

    await db
      .insert(userWorkspace)
      .values({
        userId: sessionUser.id,
        code: data.code,
        language: data.language,
        snippets: snippetsToSave,
        messages: data.messages ?? [],
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: userWorkspace.userId,
        set: {
          code: data.code,
          language: data.language,
          snippets: snippetsToSave,
          ...(data.messages !== undefined ? { messages: data.messages } : {}),
          updatedAt: new Date(),
        },
      });

    return { success: true };
  } catch (err: unknown) {
    const message = getErrorMessage(err, "Failed to save workspace");
    console.error("[saveWorkspace]", message);
    return { success: false, error: message };
  }
}

export async function clearWorkspaceMessages() {
  const sessionUser = await getSessionUser();
  if (!sessionUser) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    await db
      .update(userWorkspace)
      .set({
        messages: [],
        updatedAt: new Date(),
      })
      .where(eq(userWorkspace.userId, sessionUser.id));

    return { success: true };
  } catch (err: unknown) {
    const message = getErrorMessage(err, "Failed to clear chat");
    console.error("[clearWorkspaceMessages]", message);
    return { success: false, error: message };
  }
}

export async function deleteAccount() {
  const sessionUser = await getSessionUser();
  if (!sessionUser) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    await db.delete(user).where(eq(user.id, sessionUser.id));
    return { success: true };
  } catch (err: unknown) {
    const message = getErrorMessage(err, "Failed to delete account");
    console.error("[deleteAccount]", message);
    return { success: false, error: message };
  }
}

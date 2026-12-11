"use server";

import type { RunCodeParams, RunCodeResponse } from "@/lib/types/editor";

export type { RunCodeParams, RunCodeResponse };

export async function runCodeAction({
  code,
  compiler,
  input = "",
}: RunCodeParams): Promise<RunCodeResponse> {
  const apiKey = process.env.COMPILER_API_KEY?.trim();

  if (!apiKey) {
    throw new Error("COMPILER_API_KEY is not defined in environment variables.");
  }

  const response = await fetch("https://api.onlinecompiler.io/api/run-code-sync/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: apiKey,
    },
    body: JSON.stringify({
      compiler,
      code,
      input: input ?? "",
    }),
    cache: "no-store",
  });

  const data: RunCodeResponse = await response.json();

  if (!response.ok) {
    return {
      status: false,
      exit_code: response.status,
      signal: null,
      time: 0,
      total: 0,
      memory: 0,
      error: data?.error || `Execution failed with HTTP status ${response.status}`,
    };
  }

  return data;
}

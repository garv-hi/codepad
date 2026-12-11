import { GoogleGenAI, ThinkingLevel, type Content } from "@google/genai";
import { getErrorMessage } from "@/lib/utils";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const CANDIDATE_MODELS = ["gemini-3.5-flash-lite"];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function isServiceUnavailableError(err: unknown): boolean {
  if (typeof err !== "object" || err === null) return false;
  const record = err as { status?: unknown; code?: unknown; message?: unknown };
  const msg = typeof record.message === "string" ? record.message : "";
  return (
    record.status === 503 ||
    record.code === 503 ||
    msg.includes("503") ||
    msg.includes("high demand")
  );
}

async function getStreamWithFallback(formattedContents: Content[], systemInstruction: string) {
  let lastError: unknown = null;

  for (const model of CANDIDATE_MODELS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const stream = await ai.models.generateContentStream({
          model,
          contents: formattedContents,
          config: {
            thinkingConfig: {
              thinkingLevel: ThinkingLevel.HIGH,
            },
            systemInstruction,
          },
        });

        return { stream, activeModel: model };
      } catch (err: unknown) {
        lastError = err;
        if (isServiceUnavailableError(err)) {
          console.warn(`[Gemini 503] ${model} busy (attempt ${attempt + 1}). Retrying...`);
          await sleep(500 * Math.pow(2, attempt) + Math.random() * 200);
          continue;
        }
        break;
      }
    }
    console.warn(`[Gemini Fallback] Switching from ${model} to next candidate...`);
  }

  throw lastError;
}

export async function POST(req: Request) {
  try {
    const { messages, currentCode, language } = await req.json();

    const validMessages = (messages || []).filter(
      (m: { content?: string }) => m.content && m.content.trim().length > 0,
    );

    if (validMessages.length === 0) {
      return new Response(JSON.stringify({ error: "No prompt provided." }), { status: 400 });
    }

    const formattedContents: Content[] = validMessages.map(
      (m: { role: string; content: string }) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      }),
    );

    const systemInstruction = `You are CodePad Assistant, an elite AI programmer embedded directly in a cloud sandbox IDE.
The user is currently writing code in: ${(language || "python").toUpperCase()}.

CURRENT EDITOR CODE:
\`\`\`${language || "python"}
${currentCode || ""}
\`\`\`

PROTOCOL:
1. Converse normally with the user in standard Markdown (explain concepts, outline bug fixes).
2. When the user asks you to write, complete, debug, or refactor code in the editor, emit the full revised file enclosed strictly between:
<code_edit>
// code here
</code_edit>
3. NEVER use markdown code blocks (\`\`\`) inside the <code_edit> tags.
4. If the user only asks a question (e.g. "What is Big-O?"), answer in chat and DO NOT emit <code_edit> tags.`;

    const { stream, activeModel } = await getStreamWithFallback(
      formattedContents,
      systemInstruction,
    );

    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            if (chunk.text) {
              controller.enqueue(encoder.encode(chunk.text));
            }
          }
        } catch (streamErr: unknown) {
          console.warn("Stream ended prematurely by provider:", getErrorMessage(streamErr));
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "X-Served-Model": activeModel,
      },
    });
  } catch (error: unknown) {
    console.error("Agent Stream Error:", error);
    return new Response(
      JSON.stringify({
        error: getErrorMessage(error, "Server capacity temporarily unavailable."),
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}

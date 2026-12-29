import { createUIMessageStreamResponse, safeValidateUIMessages } from "ai";

import { CHAT_MAX_BODY_CHARS, CHAT_MAX_MESSAGES } from "@/constants/ai";
import { isOpenRouterConfigured } from "@/server/ai/openrouter";
import { streamChat } from "@/server/ai/stream-chat";
import { apiError } from "@/server/api-error";

export async function POST(request: Request) {
  // Every call spends OpenRouter credit, so this stays closed in production
  // until requests are authenticated. Replace this check with the auth check.
  if (process.env.NODE_ENV === "production") {
    return apiError("authNotConfigured");
  }
  if (!isOpenRouterConfigured()) return apiError("aiNotConfigured");

  const messages = await parseMessages(request);
  if (!messages) return apiError("invalidRequest");

  return createUIMessageStreamResponse({
    stream: await streamChat(messages, request.signal),
  });
}

async function parseMessages(request: Request) {
  const text = await request.text();
  if (text.length > CHAT_MAX_BODY_CHARS) return null;

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return null;
  }
  if (typeof body !== "object" || body === null || !("messages" in body)) {
    return null;
  }

  const result = await safeValidateUIMessages({ messages: body.messages });
  if (!result.success || result.data.length > CHAT_MAX_MESSAGES) return null;
  // Only the server sets instructions; a client must not smuggle its own in.
  if (result.data.some((message) => message.role === "system")) return null;

  return result.data;
}

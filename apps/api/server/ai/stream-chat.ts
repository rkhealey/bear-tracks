import "server-only";

import {
  convertToModelMessages,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";

import {
  CHAT_INSTRUCTIONS,
  CHAT_MAX_OUTPUT_TOKENS,
  CHAT_MODEL,
} from "@/constants/ai";
import { CHAT_STREAM_ERROR } from "@/constants/api-errors";
import { reportError } from "@/server/report-error";

import { openrouter } from "./openrouter";

export async function streamChat(
  messages: UIMessage[],
  abortSignal: AbortSignal,
) {
  const result = streamText({
    model: openrouter(CHAT_MODEL),
    instructions: CHAT_INSTRUCTIONS,
    messages: await convertToModelMessages(messages),
    maxOutputTokens: CHAT_MAX_OUTPUT_TOKENS,
    abortSignal,
    onError: ({ error }) => reportError("chat_stream", error),
  });

  return toUIMessageStream({
    stream: result.stream,
    onError: () => CHAT_STREAM_ERROR,
  });
}

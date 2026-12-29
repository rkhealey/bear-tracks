/** OpenRouter model ID. Browse alternatives at https://openrouter.ai/models */
export const CHAT_MODEL = "anthropic/claude-sonnet-5.6";

export const CHAT_INSTRUCTIONS =
  "You are Fido, a friendly assistant. Keep replies short and conversational.";

/** Caps that bound what a single chat request can cost. */
export const CHAT_MAX_MESSAGES = 50;
export const CHAT_MAX_BODY_CHARS = 100_000;
export const CHAT_MAX_OUTPUT_TOKENS = 2_000;

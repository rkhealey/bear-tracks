export const APP_NAME = "Fido";
export const APP_DESCRIPTION = "Fido API and playground";

export const PLAYGROUND_TITLE = "Fido playground";
export const PLAYGROUND_LINKS = [
  {
    href: "/playground/chat",
    label: "Chat",
    description: "The AI bot, streaming through OpenRouter",
  },
  {
    href: "/playground/character",
    label: "Character",
    description: "Rive character animation",
  },
] as const;

export const CHAT_ENDPOINT = "/api/v1/chat";
export const CHAT_TITLE = "Chat";
export const CHAT_INPUT_LABEL = "Message";
export const CHAT_INPUT_PLACEHOLDER = "Say something…";
export const CHAT_SEND = "Send";
export const CHAT_STOP = "Stop";
export const CHAT_ERROR = "That didn't work. Check the server logs.";
export const CHAT_AUTHORS = {
  user: "You",
  assistant: "Fido",
  system: "System",
} as const;

export const CHARACTER_TITLE = "Character";
export const CHARACTER_LABEL = "Animated character";
export const CHARACTER_ERROR = "The animation failed to load.";

import type { FoodPreparation } from "@bear-tracks/shared/photo-analysis";

export const APP_NAME = "Bear Tracks";
export const APP_DESCRIPTION = "Bear Tracks API and playground";

export const PLAYGROUND_TITLE = "Bear Tracks playground";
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
  {
    href: "/playground/photo",
    label: "Photo",
    description: "Find the ingredients in a meal photo, and compare AI models",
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
  assistant: "Bear",
  system: "System",
} as const;

export const CHARACTER_TITLE = "Character";
export const CHARACTER_LABEL = "Animated character";
export const CHARACTER_ERROR = "The animation failed to load.";

export const PHOTO_ENDPOINT = "/api/v1/meals/analyze";
export const PHOTO_TITLE = "Photo";
export const PHOTO_INPUT_LABEL = "Meal photo";
export const PHOTO_MODEL_LABEL = "AI model";
export const PHOTO_ANALYSE = "Analyse photo";
export const PHOTO_ANALYSING = "Analysing…";
export const PHOTO_PREVIEW_ALT = "The photo you chose";
export const PHOTO_UNREADABLE =
  "This browser can't open that file. Use a JPEG, PNG or WebP, or open this page in Safari for iPhone HEIC photos.";
export const PHOTO_ERROR = "That didn't work. Check the server logs.";
export const PHOTO_NO_FOOD = "No food found in this photo.";
export const PHOTO_PLANT = "Plant";
export const PHOTO_ASSUMED = "Assumed, not visible";
export const PHOTO_COST_UNKNOWN = "Cost unknown";
export const PHOTO_PLANT_COUNT = { one: "plant", other: "plants" } as const;
/** "other" has no label, because there's nothing useful to show. */
export const PHOTO_PREPARATIONS: Record<FoodPreparation, string | null> = {
  raw: "Raw",
  cooked: "Cooked",
  fried: "Fried",
  pickled: "Pickled",
  fermented: "Fermented",
  dried: "Dried",
  smoked: "Smoked",
  canned: "Canned",
  other: null,
};

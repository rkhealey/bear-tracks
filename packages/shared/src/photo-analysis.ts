/**
 * How an ingredient was prepared, because it changes the nutrients per 100g.
 * "other" means it doesn't apply, as with cheese or oil, or isn't clear.
 */
export const FOOD_PREPARATIONS = [
  "raw",
  "cooked",
  "fried",
  "pickled",
  "fermented",
  "dried",
  "smoked",
  "canned",
  "other",
] as const;

export type FoodPreparation = (typeof FOOD_PREPARATIONS)[number];

/** What `POST /api/v1/meals/analyze` returns. Suggestions, not saved data. */
export type PhotoAnalysis = {
  foods: PhotoFood[];
  /** Different plants across all the foods. */
  plantCount: number;
  model: string;
  /** What the call cost in US dollars, or null if OpenRouter didn't say. */
  costUsd: number | null;
};

export type PhotoFood = {
  name: string;
  ingredients: PhotoIngredient[];
};

export type PhotoIngredient = {
  name: string;
  preparation: FoodPreparation;
  isPlant: boolean;
  /** False when the AI assumed it from the kind of dish. */
  isVisible: boolean;
  estimatedGrams: number;
};

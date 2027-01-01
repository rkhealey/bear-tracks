import "server-only";

import {
  FOOD_PREPARATIONS,
  type PhotoAnalysis,
} from "@bear-tracks/shared/photo-analysis";
import { generateText, Output } from "ai";
import { z } from "zod";

import {
  PHOTO_INSTRUCTIONS,
  PHOTO_MAX_OUTPUT_TOKENS,
  PHOTO_PROMPT,
  type PhotoModelId,
} from "@/constants/ai";
import { countPlants } from "@/server/meals/count-plants";

import { openrouter } from "./openrouter";

// No min, max or int here: some providers reject those in an output schema.
const analysisSchema = z.object({
  foods: z.array(
    z.object({
      name: z.string(),
      ingredients: z.array(
        z.object({
          name: z.string(),
          preparation: z.enum(FOOD_PREPARATIONS),
          isPlant: z.boolean(),
          isVisible: z.boolean(),
          estimatedGrams: z.number(),
        }),
      ),
    }),
  ),
});

const costSchema = z.object({
  openrouter: z.object({ usage: z.object({ cost: z.number() }) }),
});

type Photo = { data: Uint8Array; mediaType: string };

export async function analyzePhoto(
  photo: Photo,
  model: PhotoModelId,
  abortSignal: AbortSignal,
): Promise<PhotoAnalysis> {
  const { output, finalStep } = await generateText({
    model: openrouter(model, {
      // Meal photos may only go to providers that don't keep or train on them.
      provider: {
        zdr: true,
        data_collection: "deny",
        require_parameters: true,
      },
      // The same for every model, so the comparison is fair.
      reasoning: { effort: "low" },
      usage: { include: true },
    }),
    instructions: PHOTO_INSTRUCTIONS,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: PHOTO_PROMPT },
          { type: "file", mediaType: photo.mediaType, data: photo.data },
        ],
      },
    ],
    output: Output.object({ schema: analysisSchema }),
    maxOutputTokens: PHOTO_MAX_OUTPUT_TOKENS,
    abortSignal,
  });

  const foods = output.foods.map((food) => ({
    ...food,
    ingredients: food.ingredients.map((ingredient) => ({
      ...ingredient,
      estimatedGrams: Math.max(0, Math.round(ingredient.estimatedGrams)),
    })),
  }));
  const cost = costSchema.safeParse(finalStep.providerMetadata);

  return {
    foods,
    plantCount: countPlants(foods),
    model,
    costUsd: cost.success ? cost.data.openrouter.usage.cost : null,
  };
}

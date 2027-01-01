import "server-only";

import type { PhotoFood } from "@bear-tracks/shared/photo-analysis";

/** Counts each plant once, however many foods it appears in. */
export function countPlants(foods: PhotoFood[]) {
  const plants = foods
    .flatMap((food) => food.ingredients)
    .filter((ingredient) => ingredient.isPlant)
    .map((ingredient) => ingredient.name.trim().toLowerCase());

  return new Set(plants).size;
}

import type { PhotoFood } from "@bear-tracks/shared/photo-analysis";

import {
  PHOTO_ASSUMED,
  PHOTO_PLANT,
  PHOTO_PREPARATIONS,
} from "@/constants/playground";

export function PhotoFoodCard({ food }: { food: PhotoFood }) {
  return (
    <article className="rounded-2xl border border-foreground/20 p-5">
      <h3 className="font-medium">{food.name}</h3>
      <ul className="mt-3 flex flex-col gap-3">
        {food.ingredients.map((ingredient, index) => (
          <li key={index} className="flex items-start justify-between gap-4">
            <div>
              <p>{ingredient.name}</p>
              {PHOTO_PREPARATIONS[ingredient.preparation] && (
                <p className="text-sm text-foreground/70">
                  {PHOTO_PREPARATIONS[ingredient.preparation]}
                </p>
              )}
              {!ingredient.isVisible && (
                <p className="text-sm text-foreground/70">{PHOTO_ASSUMED}</p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-3">
              {ingredient.isPlant && (
                <span className="rounded-full bg-foreground/10 px-3 py-1 text-sm">
                  {PHOTO_PLANT}
                </span>
              )}
              <span className="tabular-nums text-foreground/70">
                {ingredient.estimatedGrams}g
              </span>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

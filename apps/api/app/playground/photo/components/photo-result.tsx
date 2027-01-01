import type { PhotoAnalysis } from "@bear-tracks/shared/photo-analysis";

import { PHOTO_MODELS } from "@/constants/ai";
import {
  PHOTO_COST_UNKNOWN,
  PHOTO_NO_FOOD,
  PHOTO_PLANT_COUNT,
} from "@/constants/playground";

import { PhotoFoodCard } from "./photo-food-card";

type PhotoResultProps = {
  analysis: PhotoAnalysis;
  seconds: number;
};

export function PhotoResult({ analysis, seconds }: PhotoResultProps) {
  const { foods, plantCount, model, costUsd } = analysis;
  const modelLabel = PHOTO_MODELS.find(({ id }) => id === model)?.label ?? model;
  const cost =
    costUsd === null ? PHOTO_COST_UNKNOWN : `$${costUsd.toFixed(5)}`;

  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-semibold">
          {plantCount}{" "}
          {plantCount === 1 ? PHOTO_PLANT_COUNT.one : PHOTO_PLANT_COUNT.other}
        </h2>
        <p className="text-foreground/70">
          {modelLabel} · {seconds.toFixed(1)}s · {cost}
        </p>
      </div>
      {foods.length === 0 && <p>{PHOTO_NO_FOOD}</p>}
      {foods.map((food, index) => (
        <PhotoFoodCard key={index} food={food} />
      ))}
    </section>
  );
}

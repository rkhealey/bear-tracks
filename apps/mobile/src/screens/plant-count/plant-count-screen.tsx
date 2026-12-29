import { Text, View } from "react-native";

import {
  PLANT_COUNT_ADD_MEAL,
  PLANT_COUNT_MESSAGES,
  PLANT_COUNT_TITLE,
  plantCountTarget,
} from "@/constants/plant-count";
import { Button } from "@/ui/button";

type PlantCountScreenProps = {
  count: number;
  target: number;
  onAddMeal: () => void;
};

export function PlantCountScreen({
  count,
  target,
  onAddMeal,
}: PlantCountScreenProps) {
  return (
    <View className="flex-1 bg-background pt-safe pb-safe">
      <View className="flex-1 justify-between p-6">
        <Text
          accessibilityRole="header"
          className="text-2xl font-semibold text-foreground"
        >
          {PLANT_COUNT_TITLE}
        </Text>
        <View className="items-center gap-2">
          <Text className="text-8xl font-bold text-foreground">{count}</Text>
          <Text className="text-xl text-foreground/70">
            {plantCountTarget(target)}
          </Text>
          <Text className="text-center text-base text-foreground/70">
            {getMessage(count, target)}
          </Text>
        </View>
        <Button onPress={onAddMeal}>{PLANT_COUNT_ADD_MEAL}</Button>
      </View>
    </View>
  );
}

function getMessage(count: number, target: number) {
  if (count === 0) return PLANT_COUNT_MESSAGES.empty;
  if (count >= target) return PLANT_COUNT_MESSAGES.reached;
  return PLANT_COUNT_MESSAGES.inProgress;
}

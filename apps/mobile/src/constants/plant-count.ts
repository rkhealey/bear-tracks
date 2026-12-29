export const PLANT_COUNT_TITLE = "Plants this week";
export const PLANT_COUNT_ADD_MEAL = "Add a meal";

export const PLANT_COUNT_MESSAGES = {
  empty: "Add your first meal to start counting.",
  inProgress: "Every different plant counts.",
  reached: "You've hit your target for the week!",
} as const;

export const plantCountTarget = (target: number) => `of ${target}`;

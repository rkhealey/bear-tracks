import type { Meta, StoryObj } from "@storybook/react-native-web-vite";
import { fn } from "storybook/test";

import { PlantCountScreen } from "./plant-count-screen";

const meta = {
  component: PlantCountScreen,
  args: { count: 12, target: 30, onAddMeal: fn() },
  parameters: { phone: true },
} satisfies Meta<typeof PlantCountScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InProgress: Story = {};
export const Empty: Story = { args: { count: 0 } };
export const TargetReached: Story = { args: { count: 31 } };

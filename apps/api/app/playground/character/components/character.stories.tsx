import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { CHARACTER_ANIMATION } from "@/constants/character";

import { Character } from "./character";

const meta = {
  component: Character,
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Character>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playing: Story = { args: CHARACTER_ANIMATION };
export const FailedToLoad: Story = {
  args: { ...CHARACTER_ANIMATION, src: "/missing.riv" },
};

import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PHOTO_DEFAULT_MODEL } from "@/constants/ai";

import { PhotoResult } from "./photo-result";

const meta = {
  component: PhotoResult,
  args: {
    seconds: 3.2,
    analysis: {
      model: PHOTO_DEFAULT_MODEL,
      costUsd: 0.00042,
      plantCount: 3,
      foods: [
        {
          name: "Cheese and tomato sandwich",
          ingredients: [
            { name: "wholemeal bread", preparation: "other", isPlant: true, isVisible: true, estimatedGrams: 80 },
            { name: "tomato", preparation: "raw", isPlant: true, isVisible: true, estimatedGrams: 50 },
            { name: "cheddar", preparation: "other", isPlant: false, isVisible: true, estimatedGrams: 30 },
            { name: "cucumber", preparation: "pickled", isPlant: true, isVisible: true, estimatedGrams: 15 },
            { name: "butter", preparation: "other", isPlant: false, isVisible: false, estimatedGrams: 8 },
          ],
        },
      ],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PhotoResult>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Found: Story = {};

export const NoFood: Story = {
  args: {
    analysis: {
      model: PHOTO_DEFAULT_MODEL,
      costUsd: null,
      plantCount: 0,
      foods: [],
    },
  },
};

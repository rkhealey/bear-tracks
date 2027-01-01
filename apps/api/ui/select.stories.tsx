import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Select } from "./select";

const meta = {
  component: Select,
  args: {
    "aria-label": "Example",
    options: [
      { id: "one", label: "Option one" },
      { id: "two", label: "Option two" },
    ],
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { selectSize: "sm" } };
export const Disabled: Story = { args: { disabled: true } };

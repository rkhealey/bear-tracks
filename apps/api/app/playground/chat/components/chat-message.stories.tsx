import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ChatMessage } from "./chat-message";

const meta = {
  component: ChatMessage,
  decorators: [
    (Story) => (
      <div className="flex w-96 flex-col">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ChatMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const User: Story = {
  args: {
    message: {
      id: "1",
      role: "user",
      parts: [{ type: "text", text: "Hello, Bear!" }],
    },
  },
};

export const Assistant: Story = {
  args: {
    message: {
      id: "2",
      role: "assistant",
      parts: [{ type: "text", text: "Hi! What are we building today?" }],
    },
  },
};

import type { UIMessage } from "ai";
import { cva } from "class-variance-authority";

import { CHAT_AUTHORS } from "@/constants/playground";

const bubble = cva("max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3", {
  variants: {
    role: {
      user: "self-end bg-foreground text-background",
      assistant: "self-start bg-foreground/10",
      system: "self-center border border-foreground/20",
    },
  },
});

export function ChatMessage({ message }: { message: UIMessage }) {
  return (
    <div className={bubble({ role: message.role })}>
      <span className="sr-only">{CHAT_AUTHORS[message.role]}</span>
      {message.parts.map((part, index) =>
        part.type === "text" ? <p key={index}>{part.text}</p> : null,
      )}
    </div>
  );
}

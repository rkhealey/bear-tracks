"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";

import { CHAT_ENDPOINT, CHAT_ERROR } from "@/constants/playground";

import { ChatForm } from "./chat-form";
import { ChatMessage } from "./chat-message";

// Goes through the same HTTP endpoint as the native app, so the playground
// exercises the real API.
const transport = new DefaultChatTransport({ api: CHAT_ENDPOINT });

export function Chat() {
  const { messages, sendMessage, status, stop, error } = useChat({ transport });
  const isBusy = status === "submitted" || status === "streaming";

  return (
    <>
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto" role="log">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {error && <p role="alert">{CHAT_ERROR}</p>}
      </div>
      <ChatForm
        isBusy={isBusy}
        onSend={(text) => sendMessage({ text })}
        onStop={stop}
      />
    </>
  );
}

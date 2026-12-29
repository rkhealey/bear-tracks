"use client";

import { type FormEvent, useState } from "react";

import {
  CHAT_INPUT_LABEL,
  CHAT_INPUT_PLACEHOLDER,
  CHAT_SEND,
  CHAT_STOP,
} from "@/constants/playground";
import { Button } from "@/ui/button";
import { TextInput } from "@/ui/text-input";

type ChatFormProps = {
  isBusy: boolean;
  onSend: (text: string) => void;
  onStop: () => void;
};

export function ChatForm({ isBusy, onSend, onStop }: ChatFormProps) {
  const [text, setText] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;
    onSend(trimmed);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <TextInput
        aria-label={CHAT_INPUT_LABEL}
        placeholder={CHAT_INPUT_PLACEHOLDER}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      {isBusy ? (
        <Button key="stop" variant="secondary" onClick={onStop}>
          {CHAT_STOP}
        </Button>
      ) : (
        <Button key="send" type="submit" disabled={!text.trim()}>
          {CHAT_SEND}
        </Button>
      )}
    </form>
  );
}

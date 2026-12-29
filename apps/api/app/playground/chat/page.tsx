import type { Metadata } from "next";

import { CHAT_TITLE } from "@/constants/playground";

import { Chat } from "./components/chat";

export const metadata: Metadata = { title: CHAT_TITLE };

export default function ChatPage() {
  return (
    <main className="mx-auto flex h-dvh w-full max-w-xl flex-col gap-6 px-6 py-8">
      <h1 className="text-2xl font-semibold">{CHAT_TITLE}</h1>
      <Chat />
    </main>
  );
}

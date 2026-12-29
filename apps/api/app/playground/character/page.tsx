import type { Metadata } from "next";

import { CHARACTER_ANIMATION } from "@/constants/character";
import { CHARACTER_TITLE } from "@/constants/playground";

import { Character } from "./components/character";

export const metadata: Metadata = { title: CHARACTER_TITLE };

export default function CharacterPage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 px-6 py-8">
      <h1 className="text-2xl font-semibold">{CHARACTER_TITLE}</h1>
      <Character {...CHARACTER_ANIMATION} />
    </main>
  );
}

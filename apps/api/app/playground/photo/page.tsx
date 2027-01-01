import type { Metadata } from "next";

import { PHOTO_TITLE } from "@/constants/playground";

import { PhotoAnalyser } from "./components/photo-analyser";

export const metadata: Metadata = { title: PHOTO_TITLE };

export default function PhotoPage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 px-6 py-8">
      <h1 className="text-2xl font-semibold">{PHOTO_TITLE}</h1>
      <PhotoAnalyser />
    </main>
  );
}

import Link from "next/link";

import { PLAYGROUND_LINKS, PLAYGROUND_TITLE } from "@/constants/playground";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-6 py-16">
      <h1 className="text-3xl font-semibold">{PLAYGROUND_TITLE}</h1>
      <ul className="flex flex-col gap-3">
        {PLAYGROUND_LINKS.map(({ href, label, description }) => (
          <li key={href}>
            <Link
              href={href}
              className="block rounded-2xl border border-foreground/20 p-5 hover:bg-foreground/5"
            >
              <span className="block font-medium">{label}</span>
              <span className="text-foreground/70">{description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

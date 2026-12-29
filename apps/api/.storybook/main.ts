import { defineMain } from "@storybook/nextjs-vite/node";
import tailwindcss from "@tailwindcss/vite";
import { mergeConfig } from "vite";

export default defineMain({
  framework: "@storybook/nextjs-vite",
  stories: ["../ui/**/*.stories.tsx", "../app/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  staticDirs: ["../public"],
  // Next compiles Tailwind through Turbopack; Storybook runs on Vite, so it
  // needs Tailwind's Vite plugin instead.
  viteFinal: (config) => mergeConfig(config, { plugins: [tailwindcss()] }),
});

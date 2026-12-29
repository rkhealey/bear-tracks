import type { StorybookConfig } from "@storybook/react-native-web-vite";
import tailwindcss from "@tailwindcss/vite";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  framework: {
    name: "@storybook/react-native-web-vite",
    options: {
      modulesToTranspile: ["nativewind", "react-native-css"],
      // Gives React Native components `className`, as Metro does in the app.
      pluginReactOptions: { babel: { presets: ["react-native-css/babel"] } },
    },
  },
  stories: ["../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  viteFinal: (config) =>
    mergeConfig(config, {
      plugins: [tailwindcss()],
      resolve: { tsconfigPaths: true },
    }),
};

export default config;

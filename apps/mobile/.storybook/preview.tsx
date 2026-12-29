import type { Preview } from "@storybook/react-native-web-vite";

import "../src/global.css";
import { PhoneFrame } from "./phone-frame";

const preview: Preview = {
  parameters: { layout: "centered" },
  decorators: [
    // Screens fill a phone. Set `parameters: { phone: true }` on their stories.
    (Story, { parameters }) =>
      parameters.phone ? (
        <PhoneFrame>
          <Story />
        </PhoneFrame>
      ) : (
        <Story />
      ),
  ],
};

export default preview;

import type { Preview } from "@storybook/react";
import { Provider as TooltipProvider } from "@radix-ui/react-tooltip";
import "../src/styles/globals.css";

const preview: Preview = {
  parameters: {
    nextjs: {
      appDirectory: true,
      navigation: { pathname: "/", query: {} }
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#FFFFFF" },
        { name: "muted", value: "#F4F6F8" },
        { name: "dark", value: "#0F172A" }
      ]
    },
    options: {
      storySort: {
        method: "alphabetical",
        order: [
          "Welcome",
          "Foundations",
          [
            "Overview",
            "Colors",
            "Typography",
            "Spacing",
            "Elevation & Shadows",
            "Radius",
            "Iconography",
            "*"
          ],
          "Atoms",
          "Molecules",
          "Organisms",
          "Templates",
          "Icons",
          "*"
        ]
      }
    }
  },
  decorators: [
    (Story) => (
      <TooltipProvider delayDuration={0}>
        <Story />
      </TooltipProvider>
    )
  ],
  tags: ["autodocs"]
};

export default preview;

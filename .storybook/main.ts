import type { StorybookConfig } from "@storybook/nextjs";

process.env.__NEXT_PRIVATE_RENDER_WORKER ??= "storybook";

const config: StorybookConfig = {
  stories: [
    "../src/stories/**/*.mdx",
    "../src/stories/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@chromatic-com/storybook",
    "@storybook/addon-interactions",
    "@storybook/addon-a11y",
    "@storybook/addon-themes"
  ],
  framework: {
    name: "@storybook/nextjs",
    options: {}
  },
  docs: {},
  staticDirs: ["../public"],
  typescript: {
    reactDocgen: "react-docgen-typescript"
  }
};

export default config;

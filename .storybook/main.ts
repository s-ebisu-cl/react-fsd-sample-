import type { StorybookConfig } from '@storybook/react-vite'

// 部品カタログ（Storybook）。対象は「画面から独立して表示できる部品」。
// stories は各部品と同じフォルダに *.stories.tsx として置く。
const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
}

export default config

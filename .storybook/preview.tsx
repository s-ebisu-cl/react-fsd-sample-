import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import type { Preview } from '@storybook/react-vite'

// 全 story をアプリと同じ MUI テーマで包む（見た目を本番と揃える）
const theme = createTheme()

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Story />
      </ThemeProvider>
    ),
  ],
}

export default preview

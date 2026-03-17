import type { Preview } from '@storybook/react-vite'
import '../tailwind.css'

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/
      }
    },
    options: {
      storySort: {
        order: [
          'Documentaion',
          'Base UI',
          'Blocks',
          'Layout',
        ]
      },
      viewMode: 'docs',
    }
  },

  tags: ['autodocs']
}

export default preview

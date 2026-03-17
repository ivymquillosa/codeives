import { AspectRatio } from '@stack/base-ui/aspect-ratio'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta: Meta<typeof AspectRatio> = {
  title: 'Base UI/Aspect Ratio',
  component: AspectRatio,
  args: {
    ratio: 16 / 19
  },
  argTypes: {
    ratio: {
      type: 'number',
      description: 'The desired ratio',
      table: {
        defaultValue: { summary: '1' }
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <AspectRatio className='bg-muted rounded-lg' ratio={16 / 9}>
      <img
        alt='by Drew Beamer'
        className='h-full w-full rounded-lg object-cover dark:brightness-[0.2] dark:grayscale'
        src='https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80'
      />
    </AspectRatio>
  )
}

import { Badge } from '@stack/base-ui/badge'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BadgeCheckIcon } from 'lucide-react'

const meta: Meta<typeof Badge> = {
  title: 'Base UI/Badge',
  component: Badge,
  args: {
    variant: 'default'
  },
  argTypes: {
    variant: {
      control: { type: 'select' },
      description: 'Visual style of the badge.',
      table: {
        defaultValue: { summary: 'default' }
      },
      options: ['default', 'secondary', 'destructive', 'outline']
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Badge'
  }
}

export const Examples: Story = {
  render: () => (
    <div className='flex flex-col items-center gap-2'>
      <div className='flex w-full flex-wrap gap-2'>
        <Badge>Badge</Badge>
        <Badge variant='secondary'>Secondary</Badge>
        <Badge variant='destructive'>Destructive</Badge>
        <Badge variant='outline'>Outline</Badge>
      </div>
      <div className='flex w-full flex-wrap gap-2'>
        <Badge
          className='bg-primary-500 dark:bg-primary-800 text-white'
          variant='secondary'
        >
          <BadgeCheckIcon />
          Verified
        </Badge>
        <Badge className='h-5 min-w-5 rounded-full px-1 font-mono tabular-nums'>
          8
        </Badge>
        <Badge
          className='h-5 min-w-5 rounded-full px-1 font-mono tabular-nums'
          variant='destructive'
        >
          99
        </Badge>
        <Badge
          className='h-5 min-w-5 rounded-full px-1 font-mono tabular-nums'
          variant='outline'
        >
          20+
        </Badge>
      </div>
    </div>
  )
}

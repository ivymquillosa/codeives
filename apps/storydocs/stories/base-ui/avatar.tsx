import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from '@stack/base-ui/avatar'
import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Avatar> = {
  title: 'Base UI/Avatar',
  component: Avatar,
  subcomponents: {
    AvatarFallback,
    AvatarImage
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: args => (
    <Avatar {...args}>
      <AvatarImage alt='@shadcn' src='https://github.com/shadcn.png' />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  )
}

export const Example: Story = {
  render: () => (
    <div className='flex flex-row flex-wrap items-center gap-12'>
      <Avatar>
        <AvatarImage alt='@shadcn' src='https://github.com/shadcn.png' />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar className='rounded-lg'>
        <AvatarImage
          alt='@evilrabbit'
          src='https://github.com/evilrabbit.png'
        />
        <AvatarFallback>ER</AvatarFallback>
      </Avatar>
      <div className='*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale'>
        <Avatar>
          <AvatarImage alt='@shadcn' src='https://github.com/shadcn.png' />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage alt='@leerob' src='https://github.com/leerob.png' />
          <AvatarFallback>LR</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            alt='@evilrabbit'
            src='https://github.com/evilrabbit.png'
          />
          <AvatarFallback>ER</AvatarFallback>
        </Avatar>
      </div>
    </div>
  )
}

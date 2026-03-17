import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@stack/base-ui/alert-dialog'
import { Button } from '@stack/base-ui/button'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta: Meta<typeof AlertDialog> = {
  title: 'Base UI/Alert Dialog',
  component: AlertDialog,
  args: {
    defaultOpen: false
  },
  argTypes: {
    defaultOpen: {
      type: 'boolean',
      description:
        'The open state of the dialog when it is initially rendered. Use when you do not need to control its open state.'
    },
    open: {
      description:
        'The controlled open state of the dialog. Must be used in conjunction with `onOpenChange`.',
      table: {
        type: { summary: 'boolean' }
      }
    },
    onOpenChange: {
      description:
        'Event handler called when the open state of the dialog changes.',
      table: {
        type: { summary: '(open: boolean) => void' }
      }
    }
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: args => (
    <AlertDialog {...args}>
      <AlertDialogTrigger>
        <Button variant='outline'>Show Dialog</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

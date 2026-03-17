import { Button } from '@stack/base-ui/button'
import {
  ButtonGroup,
  ButtonGroupSeparator
} from '@stack/base-ui/button-group'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger
} from '@stack/base-ui/dropdown-menu'
import { Input } from '@stack/base-ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput
} from '@stack/base-ui/input-group'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@stack/base-ui/tooltip'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ArchiveIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  AudioLinesIcon,
  CalendarPlusIcon,
  ClockIcon,
  ListFilterPlusIcon,
  MailCheckIcon,
  MinusIcon,
  MoreHorizontalIcon,
  Plus,
  PlusIcon,
  SearchIcon,
  TagIcon,
  Trash2Icon
} from 'lucide-react'
import { type JSX, useState } from 'react'

const meta = {
  title: 'Base Components/Button Group',
  component: ButtonGroup
} satisfies Meta<typeof ButtonGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: args => (
    <ButtonGroup {...args}>
      <Button>Button 1</Button>
      <Button>Button 2</Button>
    </ButtonGroup>
  )
}

function ButtonGroupDemo(): JSX.Element {
  const [label, setLabel] = useState('personal')
  return (
    <ButtonGroup>
      <ButtonGroup className='hidden sm:flex'>
        <Button aria-label='Go Back' size='icon' variant='outline'>
          <ArrowLeftIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant='outline'>Archive</Button>
        <Button variant='outline'>Report</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant='outline'>Snooze</Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button aria-label='More Options' size='icon' variant='outline'>
              <MoreHorizontalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align='end' className='w-52'>
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <MailCheckIcon />
                Mark as Read
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ArchiveIcon />
                Archive
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <ClockIcon />
                Snooze
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CalendarPlusIcon />
                Add to Calendar
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ListFilterPlusIcon />
                Add to List
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <TagIcon />
                  Label As...
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuRadioGroup
                    onValueChange={setLabel}
                    value={label}
                  >
                    <DropdownMenuRadioItem value='personal'>
                      Personal
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value='work'>
                      Work
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value='other'>
                      Other
                    </DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem variant='destructive'>
                <Trash2Icon />
                Trash
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    </ButtonGroup>
  )
}

export const Example: Story = {
  render: () => <ButtonGroupDemo />
}

export const Orientation: Story = {
  render: () => (
    <ButtonGroup
      aria-label='Media controls'
      className='h-fit'
      orientation='vertical'
    >
      <Button size='icon' variant='outline'>
        <PlusIcon />
      </Button>
      <Button size='icon' variant='outline'>
        <MinusIcon />
      </Button>
    </ButtonGroup>
  )
}

export const Size: Story = {
  render: () => (
    <div className='flex flex-col items-start gap-8'>
      <ButtonGroup>
        <Button size='sm' variant='outline'>
          Small
        </Button>
        <Button size='sm' variant='outline'>
          Button
        </Button>
        <Button size='sm' variant='outline'>
          Group
        </Button>
        <Button size='icon-sm' variant='outline'>
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant='outline'>Default</Button>
        <Button variant='outline'>Button</Button>
        <Button variant='outline'>Group</Button>
        <Button size='icon' variant='outline'>
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button size='lg' variant='outline'>
          Large
        </Button>
        <Button size='lg' variant='outline'>
          Button
        </Button>
        <Button size='lg' variant='outline'>
          Group
        </Button>
        <Button size='icon-lg' variant='outline'>
          <PlusIcon />
        </Button>
      </ButtonGroup>
    </div>
  )
}

export const Nested: Story = {
  render: () => (
    <ButtonGroup>
      <ButtonGroup>
        <Button size='sm' variant='outline'>
          1
        </Button>
        <Button size='sm' variant='outline'>
          2
        </Button>
        <Button size='sm' variant='outline'>
          3
        </Button>
        <Button size='sm' variant='outline'>
          4
        </Button>
        <Button size='sm' variant='outline'>
          5
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button aria-label='Previous' size='icon-sm' variant='outline'>
          <ArrowLeftIcon />
        </Button>
        <Button aria-label='Next' size='icon-sm' variant='outline'>
          <ArrowRightIcon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  )
}

export const Separator: Story = {
  render: () => (
    <ButtonGroup>
      <Button size='sm' variant='secondary'>
        Copy
      </Button>
      <ButtonGroupSeparator />
      <Button size='sm' variant='secondary'>
        Paste
      </Button>
    </ButtonGroup>
  )
}

export const Split: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant='secondary'>Button</Button>
      <ButtonGroupSeparator />
      <Button size='icon' variant='secondary'>
        <Plus />
      </Button>
    </ButtonGroup>
  )
}

export const ButtonGroupInput: Story = {
  render: () => (
    <ButtonGroup>
      <Input placeholder='Search...' />
      <Button aria-label='Search' variant='outline'>
        <SearchIcon />
      </Button>
    </ButtonGroup>
  )
}

function ButtonGroupInputGroupDemo(): JSX.Element {
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  return (
    <ButtonGroup className='[--radius:9999rem]'>
      <ButtonGroup>
        <Button size='icon' variant='outline'>
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <InputGroup>
          <InputGroupInput
            disabled={voiceEnabled}
            placeholder={
              voiceEnabled ? 'Record and send audio...' : 'Send a message...'
            }
          />
          <InputGroupAddon align='inline-end'>
            <Tooltip>
              <TooltipTrigger asChild>
                <InputGroupButton
                  aria-pressed={voiceEnabled}
                  className='data-[active=true]:bg-orange-100 data-[active=true]:text-orange-700 dark:data-[active=true]:bg-orange-800 dark:data-[active=true]:text-orange-100'
                  data-active={voiceEnabled}
                  onClick={() => {
                    setVoiceEnabled(!voiceEnabled)
                  }}
                  size='icon-xs'
                >
                  <AudioLinesIcon />
                </InputGroupButton>
              </TooltipTrigger>
              <TooltipContent>Voice Mode</TooltipContent>
            </Tooltip>
          </InputGroupAddon>
        </InputGroup>
      </ButtonGroup>
    </ButtonGroup>
  )
}

export const ButtonGroupInputGroup: Story = {
  render: () => <ButtonGroupInputGroupDemo />
}

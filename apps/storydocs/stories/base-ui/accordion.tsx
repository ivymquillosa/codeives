import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@stack/base-ui/accordion'
import type { Meta, StoryObj } from '@storybook/react'

const meta : Meta<typeof Accordion> = {
  title: 'Base UI/Accordion',
  component: Accordion,
 
  argTypes: {
    collapsible: {
      type: 'boolean',
      description:
        'When type is `single`, allows closing content when clicking trigger for an open item.',
      defaultValue: { summary: 'false' }
    },
    defaultValue: {
      description:
        'The value of the item to expand when initially rendered and type is `single`. Use when you do not need to control the state of the items.',
      table: {
        type: { summary: 'string[]' },
        defaultValue: { summary: '[]' }
      }
    },
    type: {
      control: 'radio',
      options: ['single', 'multiple'],
      description:
        'Determines whether one or multiple items can be opened at the same time.'
    }
  },
  subcomponents: {
    AccordionItem,
    AccordionTrigger,
    AccordionContent
  }
};

export default meta;
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Accordion',
   args: {
    collapsible: false,
    defaultValue: 'item-1',
    type: 'single'
  },
  render: (props) => (
    <Accordion className='w-full' {...props}>
      <AccordionItem value='item-1'>
        <AccordionTrigger>Product Information</AccordionTrigger>
        <AccordionContent className='flex flex-col gap-4 text-balance'>
          <p>
            Our flagship product combines cutting-edge technology with sleek
            design. Built with premium materials, it offers unparalleled
            performance and reliability.
          </p>
          <p>
            Key features include advanced processing capabilities, and an
            intuitive user interface designed for both beginners and experts.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value='item-2'>
        <AccordionTrigger>Shipping Details</AccordionTrigger>
        <AccordionContent className='flex flex-col gap-4 text-balance'>
          <p>
            We offer worldwide shipping through trusted courier partners.
            Standard delivery takes 3-5 business days, while express shipping
            ensures delivery within 1-2 business days.
          </p>
          <p>
            All orders are carefully packaged and fully insured. Track your
            shipment in real-time through our dedicated tracking portal.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value='item-3'>
        <AccordionTrigger>Return Policy</AccordionTrigger>
        <AccordionContent className='flex flex-col gap-4 text-balance'>
          <p>
            We stand behind our products with a comprehensive 30-day return
            policy. If you&apos;re not completely satisfied, simply return the
            item in its original condition.
          </p>
          <p>
            Our hassle-free return process includes free return shipping and
            full refunds processed within 48 hours of receiving the returned
            item.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

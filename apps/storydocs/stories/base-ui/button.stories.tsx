import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button }  from "@stack/base-ui/button";

const meta: Meta<typeof Button> = {
  title: 'Base UI/Button',
  component: Button,
  argTypes: {
    type: {
      control: 'radio',
      options: ['button', 'submit', 'reset'],
      description: 'The native button type',
      table: {
        defaultValue: { summary: 'button' }
      }
    },
    variant: {
      control: 'select',
      options: [
        'link',
        'default',
        'destructive',
        'outline',
        'secondary',
        'ghost'
      ],
      description: 'Visual style of the button.',
      table: {
        defaultValue: { summary: 'default' }
      }
    },
    size: {
      control: 'radio',
      options: ['default', 'sm', 'lg', 'icon'],
      description: 'Visual size of the button.',
      table: {
        defaultValue: { summary: 'default' }
      }
    }
  }
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  name: "Button",
  args: {
    children: "Hello Button",
    type: "button",
  },
  render: (props) => (
    <Button
      {...props}
      className=""
      onClick={(): void => {
        alert("Hello from Turborepo!");
      }}
    />
  ),
};

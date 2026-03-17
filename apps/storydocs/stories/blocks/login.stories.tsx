import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoginForm }  from "@stack/blocks";

const meta: Meta<typeof LoginForm> = {
  title: 'Blocks/LoginForm',
  component: LoginForm,
};

export default meta;

type Story = StoryObj<typeof LoginForm>;

export const Primary: Story = {
  name: "LoginForm",
  render: () => (
    <div className="flex w-full">
        <div className="m-auto p-14">
            <LoginForm />
        </div>
    </div>
  ),
};

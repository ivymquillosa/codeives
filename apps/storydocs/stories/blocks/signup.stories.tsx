import type { Meta, StoryObj } from "@storybook/react-vite";
import { SignupForm }  from "@stack/blocks";

const meta: Meta<typeof SignupForm> = {
  title: 'Blocks/SignupForm',
  component: SignupForm,
};

export default meta;

type Story = StoryObj<typeof SignupForm>;

export const Primary: Story = {
  name: "SignupForm",
  render: () => (
    <div className="flex w-full">
        <div className="m-auto p-14">
            <SignupForm />
        </div>
    </div>
  ),
};

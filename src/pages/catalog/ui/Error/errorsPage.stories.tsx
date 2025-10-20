import type { Meta, StoryObj } from "@storybook/react";
import ErrorsPage from "./errorsPage";

const meta = {
  title: "Components/SelectList",
  component: ErrorsPage,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ErrorsPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Error404: Story = {
  args: {
    errorType: "404",
  },
};

export const Error500: Story = {
  args: {
    errorType: "500",
  },
};

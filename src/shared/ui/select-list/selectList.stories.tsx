import type { Meta, StoryObj } from "@storybook/react";
import  SelectList from "./selectList";

const meta = {
  title: "Components/SelectList",
  component: SelectList,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SelectList>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
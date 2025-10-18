import type { Meta, StoryObj } from "@storybook/react";
import { Radiogroup } from "./radiogroup.tsx";

const meta: Meta<typeof Radiogroup> = {
  title: "UI/Radiogroup",
  component: Radiogroup,
};

export default meta;

type Story = StoryObj<typeof Radiogroup>;

export const Skills: Story = {
  args: {
    name: "skills",
    options: ["Всё", "Хочу научиться", "Могу научить"],
    selected: "Всё",
  },
};

export const Gender: Story = {
  args: {
    name: "gender",
    options: ["Мужской", "Женский"],
    selected: "Мужской",
    title: "Пол автора",
  },
};

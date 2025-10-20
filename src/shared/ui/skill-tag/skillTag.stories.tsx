import type { Meta, StoryObj } from "@storybook/react";
import { SkillTag } from "./skillTag";

const meta = {
  title: "Components/SkillTag",
  component: SkillTag,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SkillTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Business: Story = {
  args: {
    name: "Маркетинг",
    category: "business",
  },
};

export const Creation: Story = {
  args: {
    name: "Рисование",
    category: "creation",
  },
};

export const Foreign: Story = {
  args: {
    name: "Английский",
    category: "foreign",
  },
};

export const Education: Story = {
  args: {
    name: "Математика",
    category: "education",
  },
};

export const Home: Story = {
  args: {
    name: "Кулинария",
    category: "home",
  },
};

export const Health: Story = {
  args: {
    name: "Йога",
    category: "health",
  },
};

export const AddTag: Story = {
  args: {
    name: "Новый тег",
    category: "addTeg",
  },
};

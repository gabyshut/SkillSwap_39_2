import type { Meta, StoryObj } from "@storybook/react";
import { ListingCard } from "./ListingCard";

const meta: Meta<typeof ListingCard> = {
  title: "Components/ListingCard",
  component: ListingCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ListingCard>;

export const Default: Story = {
  args: {
    image:
      "src/stories/assets/avatar.png",
    userInfo: {
      name: "Иван Петров",
      city: "Москва",
      age: 25,
    },
    skills: ["JavaScript", "React", "CSS"],
    desiredSkills: ["Node.js", "TypeScript"],
  },
};

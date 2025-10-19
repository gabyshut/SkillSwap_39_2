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
    image: "src/stories/assets/avatar.png",
    userInfo: {
      name: "Иван Петров",
      city: "Москва",
      age: "25 лет",
    },
    skills: [
      {
        id: 1,
        name: "Frontend-разработка",
        description: "HTML, CSS, JavaScript и современные фреймворки.",
      },
      {
        id: 1,
        name: "Frontend-разработка",
        description: "HTML, CSS, JavaScript и современные фреймворки.",
      },
      {
        id: 1,
        name: "Frontend-разработка",
        description: "HTML, CSS, JavaScript и современные фреймворки.",
      },
    ],
    desiredSkills: [
      {
        id: 4,
        name: "Photoshop",
      },
      {
        id: 6,
        name: "Грамматика",
      },
      {
        id: 4,
        name: "Photoshop",
      },
      {
        id: 6,
        name: "Грамматика",
      },
    ],
  },
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import { TagList } from "./tagList";

const meta: Meta<typeof TagList> = {
  title: "UI/TagList",
  component: TagList,
};

export default meta;

type Story = StoryObj<typeof TagList>;

export const Default: Story = {
  args: {
    initialFilters: { role: 'teach', gender: 'Женский', skills: [4, 5], location: ['Санкт-Петербург']}
  }
};

export const WithRoleFilter: Story = {
  args: {
    initialFilters: { role: 'learn'}
  }
};

export const WithGenderFilter: Story = {
  args: {
    initialFilters: { gender: 'Мужской'}
  }
};

export const WithSkillsFilter: Story = {
  args: {
    initialFilters: { skills: [1, 3]}
  }
};

export const WithLocationFilter: Story = {
  args: {
    initialFilters: { location: ['Москва', 'Санкт-Петербург']}
  }
};

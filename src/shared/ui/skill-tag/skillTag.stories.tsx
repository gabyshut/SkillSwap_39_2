import type {Meta, StoryObj} from "@storybook/react";
import {SkillTag} from "./skillTag";
import {tagColors} from '../../lib/constants/constants.ts';

const meta = {
  title: "Components/SkillTag",
  component: SkillTag,
  parameters: {
    layout: "centered"
  },
  tags: ["autodocs"]
} satisfies Meta<typeof SkillTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Бизнес и карьера",
    backgroundColor: tagColors["Бизнес и карьера"]
  }
};

export const Business: Story = {
  args: {
    label: "Бизнес и карьера",
    backgroundColor: tagColors["Бизнес и карьера"]
  }
};

export const Art: Story = {
  args: {
    label: "Творчество и искусство",
    backgroundColor: tagColors['Творчество и искусство']
  }
};

export const Language: Story = {
  args: {
    label: "Иностранные языки",
    backgroundColor: tagColors["Иностранные языки"]
  }
};

export const Education: Story = {
  args: {
    label: "Образование и развитие",
    backgroundColor: tagColors["Образование и развитие"]
  }
};

export const Home: Story = {
  args: {
    label: "Дом и уют",
    backgroundColor: tagColors["Дом и уют"]
  }
};

export const Lifestyle: Story = {
  args: {
    label: "Здоровье и лайфстайл",
    backgroundColor: tagColors["Здоровье и лайфстайл"]
  }
};

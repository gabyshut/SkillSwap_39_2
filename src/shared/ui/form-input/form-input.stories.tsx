import type { Meta, StoryObj } from "@storybook/react";
import { FormInput } from "./form-input";

const meta: Meta<typeof FormInput> = {
  title: "UI/FormInput",
  component: FormInput,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Name: Story = {
  args: {
    label: "Имя",
    placeholder: "Введите ваше имя",
    type: "text",
  },
};

export const Email: Story = {
  args: {
    label: "Email",
    placeholder: "Введите email",
    type: "email",
  },
};

export const wrongEmail: Story = {
  args: {
    label: "Email",
    type: "email",
    error: true,
    helperText: "Email уже используется",
    value: "petrov@mail.ru",
  },
};

export const Password: Story = {
  args: {
    label: "Пароль",
    placeholder: "Придумайте надёжный пароль",
    helperText: "Пароль должен содержать не менее 8 знаков",
    type: "password",
  },
};

import type { Meta, StoryObj } from '@storybook/react';
import { ErrorPage } from './errorPage';

const meta: Meta<typeof ErrorPage> = {
  title: 'UI/ErrorPage',
  component: ErrorPage,
};

export default meta;

type Story = StoryObj<typeof ErrorPage>;

export const NotFound: Story = {
  args: {
    title: 'Страница не найдена',
    message: 'К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте позже',
    image: 'src/stories/assets/error404.svg',
  },
};

export const ServerError: Story = {
  args: {
    title: 'На сервере произошла ошибка',
    message: 'Попробуйте позже или вернитесь на главную страницу',
    image: 'src/stories/assets/error500.svg',
  },
};

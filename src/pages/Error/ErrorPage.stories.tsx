import type { Meta, StoryObj } from '@storybook/react';
import ErrorPage from './ErrorPage';

const meta = {
    title: 'Components/SelectList',
    component: ErrorPage,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
} satisfies Meta<typeof ErrorPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Error404: Story = {
    args: {
        errorType: '404',
    },
};

export const Error500: Story = {
    args: {
        errorType: '500',
    },
};

import type { Meta, StoryObj } from '@storybook/react';
import { LikeButton } from './likeButton';

const meta = {
  title: 'Components/LikeButton',
  component: LikeButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof LikeButton>;

export default meta;

export const Default: StoryObj<typeof meta> = {};


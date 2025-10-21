import type { Meta, StoryObj } from '@storybook/react-vite';
import { Provider } from 'react-redux';
import { filterSlice } from /* импорт filterSlice */;
import { FilterList } from /* импорт FilterList*/;
import { configureStore } from '@reduxjs/toolkit';

type FilterPreloadedState = Partial<
    ReturnType<typeof filterSlice.getInitialState>
>;

const makeStore = (preloadedState?: FilterPreloadedState) =>
    configureStore({
        reducer: {
            filter: filterSlice.reducer
        },
        preloadedState: preloadedState
            ? {
                  filter: {
                      ...filterSlice.getInitialState(),
                      ...preloadedState
                  }
              }
            : undefined
    });

const meta: Meta<typeof FilterList> = {
    title: 'Filters/FilterList',
    component: FilterList,
    decorators: [
        (Story, context) => {
            const store = makeStore(context.parameters.preloadedState);
            return (
                <Provider store={store}>
                    <Story />
                </Provider>
            );
        }
    ]
};

export default meta;

type Story = StoryObj<typeof FilterList>;

// --- Истории --- //

export const TwoFilters: Story = {
    parameters: {
        preloadedState: {
            type: 'learn',
            sex: 'male'
        }
    }
};

export const FourFilters: Story = {
    parameters: {
        preloadedState: {
            type: 'teach',
            sex: 'female',
            cities: [0, 2],
            skills: ['video-editing', 'work-life-balance']
        }
    }
};

export const FiveFilters: Story = {
    parameters: {
        preloadedState: {
            type: 'teach',
            sex: 'female',
            cities: [1, 3],
            skills: ['team-management', 'drawing', 'chinese']
        }
    }
};

export const SevenFilters: Story = {
    parameters: {
        preloadedState: {
            type: 'learn',
            sex: 'male',
            cities: [0, 2, 4],
            skills: ['cooking', 'yoga', 'home-finance', 'japanese']
        }
    }
};

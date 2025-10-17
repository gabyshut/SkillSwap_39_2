import React from 'react';
import { CategoryList } from './widgets/category-list/CategoryList';
import { users } from '../public/db/users.json';
import './index.css';

const App: React.FC = () => {
    return (
        <div>
            <header>
                <h1 style={{ visibility: 'hidden' }}>SkillSwap — PM_39_2</h1>
            </header>
            <CategoryList
                items={(users as User[]).slice(0, 3)}
                onClick={() => {}}
                name='Популярное'
            />
            <CategoryList
                items={(users as User[]).slice(2, 5)}
                onClick={() => {}}
                name='Новое'
            />
            <CategoryList
                items={(users as User[]).slice(0, 6)}
                onClick={() => {}}
                name='Рекомендуем'
            />
            <footer>Footer</footer>
        </div>
    );
};

export default App;

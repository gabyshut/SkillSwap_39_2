import { useState } from 'react';

// Временная заглушка данных, пока skills.json пустой
const mockSkills = [
  { id: 1, title: 'JavaScript', category: 'Programming' },
  { id: 2, title: 'Cooking', category: 'Lifestyle' },
  { id: 3, title: 'Python', category: 'Programming' },
];

export const useSearch = () => {
  const [query, setQuery] = useState('');

  const filterData = (data: any[] = mockSkills) => {
    return data.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );
  };

  return { query, setQuery, filterData };
};
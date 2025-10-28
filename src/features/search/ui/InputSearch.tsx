import { useState } from 'react';
import { SearchInput } from '../../../shared/ui/search/search-input';
import { useSearch } from '../model/useSearch';
import { useSearchParams } from 'react-router-dom';

interface InputSearchProps {
  onSearchChange: (query: string) => void;
}

export const InputSearch = ({ onSearchChange }: InputSearchProps) => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('search') || '';
  
  const [query, setQuery] = useState(initialQuery);

  const handleChange = (newQuery: string) => {
    setQuery(newQuery);
    onSearchChange(newQuery);
  };

  return (
    <div>
      <SearchInput
        value={query}
        onChange={handleChange}
        error={query.length > 10 ? 'Слишком длинный запрос' : undefined}
      />
    </div>
  );
};
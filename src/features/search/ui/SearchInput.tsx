import { Input } from '../../../shared/ui/Input';
import { useSearch } from '../model/useSearch';

export const SearchInput = () => {
  const { query, setQuery, filterData } = useSearch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const filtered = filterData();
  console.log('Filtered data:', filtered);

  return (
    <div>
      <Input
        value={query}
        onChange={handleChange}
        placeholder="Искать навык"
        error={query.length > 10 ? 'Слишком длинный запрос' : undefined}
      />
      <div>
        Результаты: {filtered.length} навыков (например: {filtered.map(item => item.title).join(', ')})
      </div>
    </div>
  );
};
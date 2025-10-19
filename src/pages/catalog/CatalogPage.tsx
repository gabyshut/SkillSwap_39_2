import {
    defaultFilterValues,
    type FiltersState,
} from '../../shared/hooks/useFilter';
import { FiltersPanel } from '../../features/filters/ui/FiltersPanel/filtersPanel';
import { CategoryList } from '../../widgets/category-list/CategoryList';
import { users } from '../../../public/db/users.json';
import { useMemo, useState } from 'react';
import { isEqual } from '../../shared/utils/isEqual';

export const CatalogPage = () => {
    const [filters, setFilters] = useState<FiltersState>(defaultFilterValues);

    const filteredUsers = useMemo(() => {
        return users.filter(user => {
            if (filters.gender && user.gender !== filters.gender) return false;

            if (filters.location.length) {
                const isInLocation = filters.location.some(
                    loc => user.location === loc
                );

                if (!isInLocation) return false;
            }

            if (filters.role === 'learn' && filters.skills.length > 0) {
                return user.subcategoriesWantToLearn.some(sub =>
                    filters.skills.includes(sub.id)
                );
            }

            if (filters.role === 'teach' && filters.skills.length > 0) {
                return user.skillCanTeach.some(s =>
                    filters.skills.includes(s.id)
                );
            }

            return true; // если режим "всё"
        });
    }, [users, filters]);

    const isDefaultFilterState = isEqual(defaultFilterValues, filters);

    return (
        <div
            style={{
                display: 'flex',
                gap: '2rem',

                width: '1400px',
            }}
        >
            <FiltersPanel onFiltersChange={setFilters} />

            <div>
                {isDefaultFilterState ? (
                    <>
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
                    </>
                ) : (
                    <CategoryList
                        items={filteredUsers as User[]}
                        name={`Подходящие предложения: ${filteredUsers.length}`}
                        // TODO: add button
                    />
                )}
            </div>
        </div>
    );
};

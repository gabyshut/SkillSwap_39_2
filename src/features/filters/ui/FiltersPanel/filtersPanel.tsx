import style from "../filters.module.css";
import { RoleFilter } from "../RoleFilter.tsx";
import { SkillsFilter } from "../SkillsFilter.tsx";
import Cross from "../../../../../public/assets/icons/cross.svg?react";
import { GenderFilter } from "../GenderFilter.tsx";
import { LocationFilter } from "../LocationFilter.tsx";
import { useFilters } from "../../../../shared/hooks/useFilter.ts";
import { defaultFilterValues } from "../../../../shared/lib/constants/constants.ts";

interface FiltersPanelProps {
  onFiltersChange?: (filters: typeof defaultFilterValues) => void;
}

export const FiltersPanel = ({onFiltersChange}: FiltersPanelProps)  => {
  const { filters, updateFilter } = useFilters(undefined, onFiltersChange);

  const resetFilters = () => {
    updateFilter("role", "Всё");
    updateFilter("gender", "Не имеет значения");
    updateFilter("skills", []);
    updateFilter("location", []);
  };

  const filtersCounter = Object.keys(filters).filter((key) => {
    const value = filters[key as keyof typeof filters];
    const defaultValue = defaultFilterValues[key as keyof typeof filters];

    if (Array.isArray(value)) return value.length > 0;
    return value !== defaultValue;
  }).length;

  return (
    <div className={style.container}>
      <div className={style.header}>
        <h2 className={style.title}>
          Фильтры
          {filtersCounter > 0 && (
            <span className={style.filtersCounter}>({filtersCounter})</span>
          )}
        </h2>
        {filtersCounter > 0 && (
          <button className={style.resetButton} onClick={resetFilters}>
            Сбросить
            <Cross className={style.resetIcon} />
          </button>
        )}
      </div>
      <RoleFilter
        selected={filters.role}
        onChange={(value) => updateFilter("role", value)}
      />
      <SkillsFilter
        selected={filters.skills}
        onChange={(value) => updateFilter("skills", value)}
      />
      <GenderFilter
        selected={filters.gender}
        onChange={(value) => {
          updateFilter("gender", value);
        }}
      />
      <LocationFilter
        selected={filters.location}
        onChange={(value) => {
          updateFilter("location", value);
        }}
      />
    </div>
  );
};

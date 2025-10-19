import { useState } from "react";
import {defaultFilterValues} from '../lib/constants/constants.ts';

interface FiltersState {
  skills: number[];
  location: string[];
  role: string;
  gender: string;
}

export function useFilters(initial?: Partial<FiltersState>, onFiltersChange?: (filters: FiltersState) => void) {
  const [filters, setFilters] = useState<FiltersState>({
    ...defaultFilterValues,
    ...initial
  });

  const updateFilter = <K extends keyof FiltersState>(key: K, value: FiltersState[K]) => {
    setFilters(prev => {
      const newFilters = { ...prev, [key]: value };
      if (onFiltersChange) {
        onFiltersChange(newFilters);
      }
      return newFilters;
    });
  };

  return { filters, updateFilter };
}
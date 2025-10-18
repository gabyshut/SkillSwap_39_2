import { useState } from "react";
import {defaultFilterValues} from '../lib/constants/constants.ts';

interface FiltersState {
  skills: number[];
  location: string[];
  role: string;
  gender: string;
}

export function useFilters(initial?: Partial<FiltersState>) {
  const [filters, setFilters] = useState<FiltersState>({
    ...defaultFilterValues,
    ...initial
  });

  const updateFilter = <K extends keyof FiltersState>(key: K, value: FiltersState[K]) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return { filters, updateFilter };
}
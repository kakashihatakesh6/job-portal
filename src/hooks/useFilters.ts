import { useState } from 'react';
import { FilterState } from '@/types';

const initialFilters: FilterState = {
    search: '',
    location: '',
    employment_type: [],
    job_category: '',
    is_remote: false,
    salary_range: [0, 200000], // Example max
    min_openings: 0,
    created_within_days: null,
};

export function useFilters() {
    const [filters, setFilters] = useState<FilterState>(initialFilters);

    const setFilter = (key: keyof FilterState, value: any) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const resetFilters = () => {
        setFilters(initialFilters);
    };

    const removeFilter = (key: keyof FilterState) => {
        setFilters(prev => ({ ...prev, [key]: initialFilters[key] }));
    };

    return {
        filters,
        setFilter,
        resetFilters,
        removeFilter
    };
}

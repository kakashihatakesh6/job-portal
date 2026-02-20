import { useMemo } from 'react';

export interface UsePaginationProps {
    totalItems: number;
    itemsPerPage: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    siblingCount?: number;
}

export function usePagination({
    totalItems,
    itemsPerPage,
    currentPage,
    onPageChange,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    siblingCount = 1,
}: UsePaginationProps) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const paginationRange = useMemo(() => {
        // Simple implementation for now.
        const range = [];
        for (let i = 1; i <= totalPages; i++) {
            range.push(i);
        }
        return range;
    }, [totalPages]);

    const next = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    const previous = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const goTo = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            onPageChange(page);
        }
    };

    return {
        totalPages,
        next,
        previous,
        goTo,
        canNext: currentPage < totalPages,
        canPrevious: currentPage > 1,
        paginationRange
    };
}

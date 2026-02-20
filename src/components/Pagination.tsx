import { Button } from "@/components/ui/button";
import { UsePaginationProps, usePagination } from "@/hooks/usePagination";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps extends UsePaginationProps { }

export function Pagination(props: PaginationProps) {
    const { next, previous, goTo, canNext, canPrevious, paginationRange, totalPages } = usePagination(props);

    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-center space-x-2 my-8">
            <Button variant="outline" size="icon" onClick={previous} disabled={!canPrevious}>
                <ChevronLeft className="h-4 w-4" />
            </Button>

            {/* 
        In a real app, we would handle truncation for large number of pages.
        For now, we limit the visible pages in logic or just scroll.
        Given API total ~300 (30 pages), we should ideally truncate.
        But simply rendering all 30 buttons might break layout on mobile.
        We'll modify usePagination logic later for truncation or just slice here.
      */}
            <div className="hidden sm:flex space-x-1">
                {paginationRange.slice(0, 5).map((page, index) => (
                    <Button
                        key={index}
                        variant={props.currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => typeof page === 'number' && goTo(page)}
                    >
                        {page}
                    </Button>
                ))}
                {totalPages > 5 && <span className="flex items-end px-2">...</span>}
                {totalPages > 5 && (
                    <Button
                        variant={props.currentPage === totalPages ? "default" : "outline"}
                        size="sm"
                        onClick={() => goTo(totalPages)}
                    >
                        {totalPages}
                    </Button>
                )}
            </div>

            <span className="sm:hidden text-sm">
                Page {props.currentPage} of {totalPages}
            </span>

            <Button variant="outline" size="icon" onClick={next} disabled={!canNext}>
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    );
}

import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';

interface InfiniteScrollTriggerProps {
    callback: () => void;
    hasMore: boolean;
    loading: boolean;
}

export function InfiniteScrollTrigger({ callback, hasMore, loading }: InfiniteScrollTriggerProps) {
    const triggerRef = useInfiniteScroll(callback, hasMore, loading);

    return (
        <div ref={triggerRef} className="h-20 w-full flex items-center justify-center mt-4">
            {loading && (
                <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                    <span className="text-sm text-muted-foreground">Loading more jobs...</span>
                </div>
            )}
            {!hasMore && !loading && (
                <p className="text-muted-foreground text-sm">No more jobs to load.</p>
            )}
        </div>
    );
}

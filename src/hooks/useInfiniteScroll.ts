import { useEffect, useRef } from 'react';

export function useInfiniteScroll(
    callback: () => void,
    hasMore: boolean,
    loading: boolean
) {
    const observer = useRef<IntersectionObserver | null>(null);
    const triggerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (loading) return;
        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && hasMore) {
                callback();
            }
        });

        if (triggerRef.current) observer.current.observe(triggerRef.current);

        return () => {
            if (observer.current) observer.current.disconnect();
        };
    }, [callback, hasMore, loading]);

    return triggerRef;
}

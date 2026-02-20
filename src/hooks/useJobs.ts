import { useState, useEffect, useCallback } from 'react';
import { Job } from '@/types';
import { fetchJobs } from '@/lib/api';

export function useJobs() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    // Removed unused 'page' state
    const [hasMore, setHasMore] = useState(true);
    const [totalJobs, setTotalJobs] = useState(0);

    // Cache pages to avoid refetching
    const [pageCache, setPageCache] = useState<Record<number, Job[]>>({});

    const loadJobs = useCallback(async (pageToLoad: number) => {
        if (pageCache[pageToLoad]) {
            return; // Already cached
        }

        setLoading(true);
        setError(null);
        try {
            const response = await fetchJobs(pageToLoad);
            setPageCache(prev => ({ ...prev, [pageToLoad]: response.data }));
            setJobs(prev => {
                return prev;
            });
            setTotalJobs(response.total);
            setHasMore(!!response.next_page_url);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    }, [pageCache]);

    // Initial load
    useEffect(() => {
        loadJobs(1);
    }, [loadJobs]);

    return {
        jobs: Object.values(pageCache).flat(),
        loading,
        error,
        loadPage: loadJobs,
        pageCache,
        totalJobs,
        hasMore
    };
}

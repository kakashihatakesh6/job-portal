"use client";

import { useEffect, useMemo, useState } from 'react';
import { useJobs } from '@/hooks/useJobs';
import { useFilters } from '@/hooks/useFilters';
import { useDebounce } from '@/hooks/useDebounce';
import { filterJobs, sortJobs } from '@/utils';
import { exportToCSV, exportToPDF } from '@/utils/export';
import { SortOption } from '@/types';
import { FilterSidebar } from '@/components/FilterSidebar';
import { JobCard } from '@/components/JobCard';
import { Pagination } from '@/components/Pagination';
import { InfiniteScrollTrigger } from '@/components/InfiniteScrollTrigger';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { JobCardSkeleton } from '@/components/JobCardSkeleton';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Filter } from 'lucide-react';

export default function Home() {
  const { loading, error, loadPage, hasMore, totalJobs, pageCache } = useJobs();
  const { filters, setFilter, resetFilters, removeFilter } = useFilters();

  const [viewMode, setViewMode] = useState<'pagination' | 'infinite'>('pagination');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState<SortOption>('newest');

  // Debounce search
  const debouncedSearch = useDebounce(filters.search, 500);

  // Determine which jobs to process based on View Mode
  const jobsToProcess = useMemo(() => {
    if (viewMode === 'infinite') {
      // In infinite mode, we use all accumulated jobs
      return Object.values(pageCache).flat();
    } else {
      // In pagination mode, we use the current page's jobs
      return pageCache[currentPage] || [];
    }
  }, [pageCache, viewMode, currentPage]);

  // Apply filters and sort
  const processedJobs = useMemo(() => {
    const activeFilters = { ...filters, search: debouncedSearch };
    let result = filterJobs(jobsToProcess, activeFilters);
    result = sortJobs(result, sortOption);
    return result;
  }, [jobsToProcess, filters, debouncedSearch, sortOption]);

  // Handle Pagination Mode fetching
  useEffect(() => {
    if (viewMode === 'pagination') {
      loadPage(currentPage);
    }
  }, [currentPage, viewMode, loadPage]);

  // Handle Infinite Scroll fetching
  // We need to track the max page loaded to fetch the next one
  const maxLoadedPage = useMemo(() => {
    const pages = Object.keys(pageCache).map(Number);
    return pages.length > 0 ? Math.max(...pages) : 0;
  }, [pageCache]);

  const loadNextPage = () => {
    if (!loading && hasMore) {
      loadPage(maxLoadedPage + 1);
    }
  };

  const toggleViewMode = (checked: boolean) => {
    setViewMode(checked ? 'infinite' : 'pagination');
    if (!checked) {
      setCurrentPage(1);
    }
  };

  return (
    <main className="min-h-screen bg-background pb-12 px-4">
      <div className="container py-8 space-y-8">
        {/* Toolbar */}
        <div className="sticky top-16 z-30 bg-background py-4 -mx-4 px-4 sm:mx-0 sm:px-0 border-b shadow-sm">
          <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight">Find Your Next Job</h1>
              <p className="text-muted-foreground">Browse {totalJobs > 0 ? totalJobs.toLocaleString() : 'thousands of'} jobs from top companies.</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 w-full xl:w-auto">
              <div className="flex items-center space-x-2 bg-muted/50 p-2 rounded-lg border">
                <Label htmlFor="view-mode" className={`text-sm ${viewMode === 'pagination' ? 'text-primary font-medium' : 'text-muted-foreground'}`}>Pagination</Label>
                <Switch id="view-mode" checked={viewMode === 'infinite'} onCheckedChange={toggleViewMode} />
                <Label htmlFor="view-mode" className={`text-sm ${viewMode === 'infinite' ? 'text-primary font-medium' : 'text-muted-foreground'}`}>Infinite Scroll</Label>
              </div>

              <div className="flex gap-2 ml-auto xl:ml-0">
                <Button variant="outline" size="sm" onClick={() => exportToCSV(processedJobs)}>Export CSV</Button>
                <Button variant="outline" size="sm" onClick={() => exportToPDF(processedJobs, filters)}>Export PDF</Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-44 h-[calc(100vh-12rem)] overflow-y-auto pb-8 pr-1 no-scrollbar">
              <FilterSidebar
                filters={filters}
                setFilter={setFilter}
                resetFilters={resetFilters}
                removeFilter={removeFilter}
              />
            </div>
          </div>

          {/* Mobile Filter */}
          <div className="lg:hidden col-span-full">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="w-full"><Filter className="mr-2 h-4 w-4" /> Filters</Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <div className="py-4">
                  <FilterSidebar
                    filters={filters}
                    setFilter={setFilter}
                    resetFilters={resetFilters}
                    removeFilter={removeFilter}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="lg:col-span-9 space-y-6">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-card p-4 rounded-lg border shadow-sm">
              <span className="text-sm font-medium">{processedJobs.length} results shown</span>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <span className="text-sm text-muted-foreground whitespace-nowrap">Sort by:</span>
                <Select value={sortOption} onValueChange={(val) => setSortOption(val as SortOption)}>
                  <SelectTrigger className="w-full sm:w-[200px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="salary_high_low">Salary: High to Low</SelectItem>
                    <SelectItem value="salary_low_high">Salary: Low to High</SelectItem>
                    <SelectItem value="openings_high">Most Openings</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Job Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {loading && processedJobs.length === 0 ? (
                Array.from({ length: 6 }).map((_, i) => <JobCardSkeleton key={i} />)
              ) : processedJobs.length > 0 ? (
                processedJobs.map(job => (
                  <JobCard key={job.id} job={job} onClick={() => { }} />
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-20 text-center bg-muted/10 rounded-lg border border-dashed">
                  <div className="bg-muted rounded-full p-4 mb-4">
                    <Filter className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold">No jobs found</h3>
                  <p className="text-muted-foreground max-w-sm mt-1 mb-4">
                    We couldn't find any jobs matching your current filters. Try adjusting your search criteria.
                  </p>
                  <Button variant="outline" onClick={resetFilters}>Clear All Filters</Button>
                </div>
              )}
            </div>

            {/* Loading Indicator for Infinite Scroll */}
            {viewMode === 'infinite' && (
              <InfiniteScrollTrigger
                callback={loadNextPage}
                hasMore={hasMore}
                loading={loading}
              />
            )}

            {/* Pagination Controls */}
            {viewMode === 'pagination' && (
              <Pagination
                currentPage={currentPage}
                totalItems={totalJobs}
                itemsPerPage={10} // Assuming 10 from API
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

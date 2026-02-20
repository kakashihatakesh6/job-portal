import { Job, FilterState, SortOption } from '@/types';
import { subDays, parseISO, format } from 'date-fns';

export function formatDate(dateString: string): string {
    return format(new Date(dateString), 'MMM d, yyyy');
}

export function filterJobs(jobs: Job[], filters: FilterState): Job[] {
    return jobs.filter(job => {
        // Search (Title, Company, Description)
        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            const matchesSearch =
                job.title.toLowerCase().includes(searchLower) ||
                job.company.toLowerCase().includes(searchLower) ||
                job.description.toLowerCase().includes(searchLower);
            if (!matchesSearch) return false;
        }

        // Location
        if (filters.location) {
            const jobLocation = job.location.toLowerCase();
            const filterLocation = filters.location.toLowerCase();
            if (!jobLocation.includes(filterLocation)) {
                return false;
            }
        }

        // Employment Type
        if (filters.employment_type.length > 0) {
            const jobType = job.employment_type.toLowerCase();
            const matchesType = filters.employment_type.some(filter => {
                const f = filter.toLowerCase();
                // Special handling for Internship matching "Intern"
                if (f === 'internship') return jobType.includes('intern');
                return jobType.includes(f);
            });

            if (!matchesType) return false;
        }

        // Job Category
        if (filters.job_category && job.job_category !== filters.job_category) {
            return false;
        }

        // Remote
        if (filters.is_remote && job.is_remote_work !== 1) {
            return false;
        }

        // Salary Range
        if (filters.salary_range) {
            const [min, max] = filters.salary_range;
            // Check overlap or containment? Usually if job salary is within range.
            // Or if the job's salary range overlaps with the filter range.
            // Let's assume filter is "User budget". Job must match.
            // Simple logic: Job Salary From >= Min AND Job Salary To <= Max
            // Or overlap: (JobMin <= FilterMax) and (JobMax >= FilterMin)
            // Prompt says "Salary range filter". Common UX: "Min Salary" or "Range".
            // Let's use overlap logic for better UX.
            if (job.salary_to < min || job.salary_from > max) {
                return false;
            }
        }

        // Minimum Openings
        if (filters.min_openings > 0 && (job.number_of_opening || 0) < filters.min_openings) {
            return false;
        }

        // Created Within
        if (filters.created_within_days) {
            // API returns date like "Sun, 10/15/2023" which parseISO doesn't handle well
            const createdDate = new Date(job.created_at);
            const cutoffDate = subDays(new Date(), filters.created_within_days);

            // Check if date is valid
            if (!isNaN(createdDate.getTime()) && createdDate < cutoffDate) {
                return false;
            }
        }

        return true;
    });
}

export function sortJobs(jobs: Job[], sort: SortOption): Job[] {
    const sorted = [...jobs];
    switch (sort) {
        case 'newest':
            return sorted.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        case 'oldest':
            return sorted.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
        case 'salary_high_low':
            return sorted.sort((a, b) => b.salary_from - a.salary_from); // Base on starting salary? Or average?
        case 'salary_low_high':
            return sorted.sort((a, b) => a.salary_from - b.salary_from);
        case 'openings_high':
            return sorted.sort((a, b) => (b.number_of_opening || 0) - (a.number_of_opening || 0));
        default:
            return sorted;
    }
}

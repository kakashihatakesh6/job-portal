import { Job, JobApiResponse } from '@/types';

const API_BASE_URL = 'https://jsonfakery.com/jobs/paginated';

export async function fetchJobs(page = 1): Promise<JobApiResponse> {
    try {
        const res = await fetch(`${API_BASE_URL}?page=${page}`, {
            next: { revalidate: 300 } // Cache for 5 minutes
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch jobs: ${res.statusText}`);
        }

        const data = await res.json();

        // Parse qualifications if they are strings (API returns them as stringified JSON)
        const normalizedData: JobApiResponse = {
            ...data,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            data: data.data.map((job: any) => ({
                ...job,
                qualifications: typeof job.qualifications === 'string'
                    ? JSON.parse(job.qualifications)
                    : job.qualifications
            }))
        };

        return normalizedData;
    } catch (error) {
        console.error("Error fetching jobs:", error);
        throw error;
    }
}

export async function fetchJob(id: string): Promise<Job | null> {
    try {
        const res = await fetch('https://jsonfakery.com/jobs', {
            next: { revalidate: 300 }
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch jobs: ${res.statusText}`);
        }

        const data: Job[] = await res.json();
        const job = data.find((j: Job) => j.id === id);

        if (!job) return null;

        return {
            ...job,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            qualifications: typeof job.qualifications === 'string'
                ? JSON.parse(job.qualifications)
                : job.qualifications
        };
    } catch (error) {
        console.error("Error fetching job:", error);
        return null; // Return null instead of throwing to handle not found gracefully
    }
}

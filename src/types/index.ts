export interface Job {
    id: string;
    title: string;
    description: string;
    company: string;
    location: string;
    salary_from: number;
    salary_to: number;
    employment_type: string;
    application_deadline: string;
    qualifications: string[];
    contact: string;
    job_category: string;
    is_remote_work: number;
    number_of_opening: number;
    created_at: string;
    updated_at: string;
}

export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface JobApiResponse {
    current_page: number;
    data: Job[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}

export interface FilterState {
    search: string;
    location: string;
    employment_type: string[];
    job_category: string;
    is_remote: boolean;
    salary_range: [number, number];
    min_openings: number;
    created_within_days: number | null;
}

export type SortOption = 'newest' | 'oldest' | 'salary_high_low' | 'salary_low_high' | 'openings_high';

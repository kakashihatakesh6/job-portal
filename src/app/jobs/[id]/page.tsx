
import { fetchJob } from '@/lib/api';
import { notFound } from 'next/navigation';
import { formatDate } from '@/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BuildingIcon, MapPinIcon, DollarSignIcon, CalendarIcon, BriefcaseIcon, ClockIcon, GlobeIcon, MailIcon, ArrowLeftIcon } from 'lucide-react';
import Link from 'next/link';

interface JobPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function JobPage({ params }: JobPageProps) {
    const { id } = await params;
    const job = await fetchJob(id);

    if (!job) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-background pb-12 px-4">
            {/* Hero Section */}
            <div className="bg-muted/30 border-b">
                <div className="container py-8 md:py-12">
                    <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
                        <ArrowLeftIcon className="w-4 h-4 mr-2" />
                        Back to Jobs
                    </Link>

                    <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between">
                        <div className="space-y-4">
                            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">{job.title}</h1>
                            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                                <div className="flex items-center">
                                    <BuildingIcon className="w-5 h-5 mr-2 text-primary/80" />
                                    <span className="font-medium text-foreground">{job.company}</span>
                                </div>
                                <div className="flex items-center">
                                    <MapPinIcon className="w-5 h-5 mr-2" />
                                    <span>{job.location}</span>
                                </div>
                                <div className="flex items-center">
                                    <BriefcaseIcon className="w-5 h-5 mr-2" />
                                    <span>{job.job_category}</span>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2 pt-2">
                                <Badge variant={job.is_remote_work ? "secondary" : "outline"} className="px-3 py-1 text-sm">
                                    {job.is_remote_work ? "Remote" : "On-site"}
                                </Badge>
                                <Badge variant="outline" className="px-3 py-1 text-sm">{job.employment_type}</Badge>
                                <Badge variant="outline" className="px-3 py-1 text-sm border-primary/20 bg-primary/5 text-primary">
                                    {job.number_of_opening} Openings
                                </Badge>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 min-w-[200px]">
                            <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/20">Apply Now</Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold tracking-tight">Job Description</h2>
                        <div className="prose prose-gray dark:prose-invert max-w-none">
                            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{job.description}</p>
                        </div>
                    </section>

                    {job.qualifications && job.qualifications.length > 0 && (
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold tracking-tight">Qualifications & Requirements</h2>
                            <ul className="grid gap-3">
                                {job.qualifications.map((qual, index) => (
                                    <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-card border shadow-sm">
                                        <div className="mt-1 bg-primary/10 p-1 rounded-full">
                                            <div className="w-2 h-2 rounded-full bg-primary" />
                                        </div>
                                        <span className="text-muted-foreground">{qual}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <Card className="shadow-md border-border/60">
                        <CardHeader className="bg-muted/40 pb-4 border-b">
                            <CardTitle className="text-lg">Job Overview</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-5">
                            <div className="flex items-start gap-3">
                                <div className="bg-primary/10 p-2 rounded-md text-primary">
                                    <DollarSignIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Salary Range</p>
                                    <p className="font-semibold text-lg">${job.salary_from.toLocaleString()} - ${job.salary_to.toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="bg-primary/10 p-2 rounded-md text-primary">
                                    <CalendarIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Application Deadline</p>
                                    <p className="font-medium text-foreground">{formatDate(job.application_deadline)}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="bg-primary/10 p-2 rounded-md text-primary">
                                    <ClockIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Posted On</p>
                                    <p className="font-medium text-foreground">{formatDate(job.created_at)}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="shadow-md border-border/60">
                        <CardHeader className="bg-muted/40 pb-4 border-b">
                            <CardTitle className="text-lg">Contact Information</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <GlobeIcon className="w-4 h-4" />
                                <span className="text-sm">Visit Company Website</span>
                            </div>
                            <div className="flex items-center gap-3 text-muted-foreground">
                                <MailIcon className="w-4 h-4" />
                                <span className="text-sm">{job.contact}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}

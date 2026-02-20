import { Job } from '@/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CalendarIcon, MapPinIcon, BuildingIcon, DollarSignIcon } from 'lucide-react';
import { format } from 'date-fns';

interface JobCardProps {
    job: Job;
    onClick?: () => void;
}

import Link from 'next/link';

export function JobCard({ job, onClick }: JobCardProps) {
    return (
        <Link href={`/jobs/${job.id}`} className="block h-full">
            <Card
                className="hover:shadow-lg transition-all duration-300 cursor-pointer dark:bg-card border-border/50 hover:border-border h-full flex flex-col"
                onClick={onClick}
            >
                <CardHeader className="pb-3">
                    <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                            <CardTitle className="text-xl font-bold line-clamp-2 leading-tight group-hover:text-primary transition-colors">{job.title}</CardTitle>
                            <div className="flex items-center text-muted-foreground">
                                <BuildingIcon className="w-3.5 h-3.5 mr-1.5" />
                                <span className="text-sm font-medium">{job.company}</span>
                            </div>
                        </div>
                        {job.is_remote_work === 1 && (
                            <Badge variant="secondary" className="shrink-0">Remote</Badge>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="flex-grow pb-3">
                    <div className="flex flex-col gap-2.5 text-sm text-muted-foreground/90">
                        <div className="flex items-center">
                            <MapPinIcon className="w-3.5 h-3.5 mr-2 shrink-0" />
                            <span className="truncate">{job.location}</span>
                        </div>
                        <div className="flex items-center">
                            <DollarSignIcon className="w-3.5 h-3.5 mr-2 shrink-0" />
                            <span className="font-semibold text-foreground">${job.salary_from.toLocaleString()} - ${job.salary_to.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center">
                            <CalendarIcon className="w-3.5 h-3.5 mr-2 shrink-0" />
                            <span>Deadline: {format(new Date(job.application_deadline), 'MMM d, yyyy')}</span>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                            {job.description}
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between items-center pt-3 border-t">
                    <Badge variant="outline" className="font-normal">{job.employment_type}</Badge>
                    <Button size="sm" variant="default" className="shadow-sm">Apply Now</Button>
                </CardFooter>
            </Card>
        </Link>
    );
}

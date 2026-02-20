import { FilterState } from '@/types';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import {
    Search, MapPin, Briefcase, Monitor,
    DollarSign, Clock, RotateCcw,
    Filter as FilterIcon
} from 'lucide-react';

interface FilterSidebarProps {
    filters: FilterState;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setFilter: (key: keyof FilterState, value: any) => void;
    resetFilters: () => void;
    removeFilter: (key: keyof FilterState) => void;
}

export function FilterSidebar({ filters, setFilter, resetFilters }: FilterSidebarProps) {
    const handleEmploymentTypeChange = (type: string) => {
        const current = filters.employment_type;
        if (current.includes(type)) {
            setFilter('employment_type', current.filter(t => t !== type));
        } else {
            setFilter('employment_type', [...current, type]);
        }
    };

    const activeFiltersCount = [
        filters.search,
        filters.location,
        filters.employment_type.length > 0,
        filters.job_category,
        filters.is_remote,
        filters.min_openings > 0,
        filters.created_within_days
    ].filter(Boolean).length;

    return (
        <div className="space-y-4 p-5 border rounded-xl bg-card text-card-foreground shadow-sm">
            {/* Header */}
            <div className="flex justify-between items-center pb-2">
                <div className="flex items-center gap-2.5">
                    <div className="p-1.5 bg-primary/10 rounded-md">
                        <FilterIcon className="w-4 h-4 text-primary" />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight">Filters</h2>
                </div>
                {activeFiltersCount > 0 && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetFilters}
                        className="h-8 px-2.5 text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    >
                        <RotateCcw className="w-3 h-3 mr-1.5" />
                        Reset
                    </Button>
                )}
            </div>

            <Separator className="bg-border/50" />

            {/* Primary Filters (Always Visible) */}
            <div className="space-y-4 pt-2">
                <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground tracking-wider flex items-center gap-1.5">
                        <Search className="w-3.5 h-3.5" />
                        Keywords
                    </Label>
                    <Input
                        placeholder="Job title, company..."
                        value={filters.search}
                        onChange={(e) => setFilter('search', e.target.value)}
                        className="h-9 bg-background/50 focus:bg-background transition-colors"
                    />
                </div>

                <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-muted-foreground tracking-wider flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        Location
                    </Label>
                    <Input
                        placeholder="City, state, or zip"
                        value={filters.location}
                        onChange={(e) => setFilter('location', e.target.value)}
                        className="h-9 bg-background/50 focus:bg-background transition-colors"
                    />
                </div>
            </div>

            <Separator className="bg-border/50 my-2" />

            {/* Accordion Filters */}
            <Accordion type="multiple" defaultValue={["type", "category", "salary"]} className="w-full">

                {/* Employment Type - Using Badges */}
                <AccordionItem value="type" className="border-b-0">
                    <AccordionTrigger className="py-3 hover:no-underline hover:text-primary pt-0">
                        <span className="text-sm font-semibold flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-muted-foreground" />
                            Employment Type
                        </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 pt-1">
                        <div className="flex flex-wrap gap-2">
                            {['Full-Time', 'Part-Time', 'Contract', 'Internship'].map((type) => {
                                const isSelected = filters.employment_type.includes(type);
                                return (
                                    <Badge
                                        key={type}
                                        variant={isSelected ? "default" : "outline"}
                                        className={`cursor-pointer px-3 py-1 text-xs transition-all ${isSelected
                                            ? 'shadow-sm hover:bg-primary/90'
                                            : 'hover:bg-muted hover:text-foreground text-muted-foreground bg-background/50'
                                            }`}
                                        onClick={() => handleEmploymentTypeChange(type)}
                                    >
                                        {type}
                                    </Badge>
                                );
                            })}
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Job Category */}
                <AccordionItem value="category" className="border-b-0">
                    <AccordionTrigger className="py-3 hover:no-underline hover:text-primary">
                        <span className="text-sm font-semibold flex items-center gap-2">
                            <Monitor className="w-4 h-4 text-muted-foreground" />
                            Category
                        </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 pt-1">
                        <Select
                            value={filters.job_category}
                            onValueChange={(val) => setFilter('job_category', val === 'all' ? '' : val)}
                        >
                            <SelectTrigger className="h-9 bg-background/50">
                                <SelectValue placeholder="Select Category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                <SelectItem value="DevOps Engineer">DevOps Engineer</SelectItem>
                                <SelectItem value="Back-end Developer">Back-end Developer</SelectItem>
                                <SelectItem value="Front-end Developer">Front-end Developer</SelectItem>
                                <SelectItem value="Full-stack Developer">Full-stack Developer</SelectItem>
                                <SelectItem value="Mobile App Developer">Mobile App Developer</SelectItem>
                                <SelectItem value="UI/UX Designer">UI/UX Designer</SelectItem>
                                <SelectItem value="QA Engineer">QA Engineer</SelectItem>
                                <SelectItem value="Security Engineer">Security Engineer</SelectItem>
                            </SelectContent>
                        </Select>
                    </AccordionContent>
                </AccordionItem>

                {/* Salary Range */}
                <AccordionItem value="salary" className="border-b-0">
                    <AccordionTrigger className="py-3 hover:no-underline hover:text-primary">
                        <span className="text-sm font-semibold flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-muted-foreground" />
                            Salary Range
                        </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 pt-2 px-1">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-muted-foreground">Min</span>
                                <span className="font-mono font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                                    ${filters.salary_range[0].toLocaleString('en-US')} - ${filters.salary_range[1].toLocaleString('en-US')}
                                </span>
                                <span className="text-muted-foreground">Max</span>
                            </div>
                            <Slider
                                defaultValue={[0, 200000]}
                                value={filters.salary_range}
                                max={200000}
                                step={1000}
                                onValueChange={(val) => setFilter('salary_range', val as [number, number])}
                                className="py-1"
                            />
                        </div>
                    </AccordionContent>
                </AccordionItem>

                {/* Posted Within */}
                <AccordionItem value="posted" className="border-b-0">
                    <AccordionTrigger className="py-3 hover:no-underline hover:text-primary">
                        <span className="text-sm font-semibold flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            Posted Within
                        </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 pt-1">
                        <Select
                            value={filters.created_within_days ? filters.created_within_days.toString() : 'all'}
                            onValueChange={(val) => setFilter('created_within_days', val === 'all' ? null : parseInt(val))}
                        >
                            <SelectTrigger className="h-9 bg-background/50">
                                <SelectValue placeholder="Any time" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Any time</SelectItem>
                                <SelectItem value="7">Last 7 Days</SelectItem>
                                <SelectItem value="30">Last 30 Days</SelectItem>
                            </SelectContent>
                        </Select>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <Separator className="bg-border/50 mb-4" />

            {/* Remote Only Toggle */}
            <div className="flex items-center justify-between py-2 px-2 rounded-lg bg-secondary/30 border border-border/50 hover:bg-secondary/50 transition-colors">
                <Label htmlFor="remote-mode" className="text-sm font-medium flex items-center gap-2 cursor-pointer">
                    <Monitor className="w-4 h-4 text-primary" />
                    Remote Only
                </Label>
                <Switch
                    id="remote-mode"
                    checked={filters.is_remote}
                    onCheckedChange={(checked) => setFilter('is_remote', checked)}
                />
            </div>
        </div>
    );
}

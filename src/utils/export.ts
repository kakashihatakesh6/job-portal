import { Job, FilterState } from '@/types';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { format } from 'date-fns';

export function exportToCSV(jobs: Job[]) {
    const headers = ['Title', 'Company', 'Location', 'Salary From', 'Salary To', 'Employment Type', 'Job Category', 'Remote', 'Openings', 'Created At'];
    const csvContent = [
        headers.join(','),
        ...jobs.map(job => [
            `"${job.title.replace(/"/g, '""')}"`,
            `"${job.company.replace(/"/g, '""')}"`,
            `"${job.location.replace(/"/g, '""')}"`,
            job.salary_from,
            job.salary_to,
            `"${job.employment_type}"`,
            `"${job.job_category}"`,
            job.is_remote_work ? 'Yes' : 'No',
            job.number_of_opening || 0,
            `"${job.created_at}"`
        ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `jobs_export_${format(new Date(), 'yyyy-MM-dd')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

export function exportToPDF(jobs: Job[], filters: FilterState) {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text('Filtered Job Results', 14, 20);

    // Filters Section
    doc.setFontSize(10);
    doc.text('Applied Filters:', 14, 30);
    let y = 35;
    if (filters.search) { doc.text(`Search: ${filters.search}`, 20, y); y += 5; }
    if (filters.location) { doc.text(`Location: ${filters.location}`, 20, y); y += 5; }
    if (filters.employment_type.length > 0) { doc.text(`Type: ${filters.employment_type.join(', ')}`, 20, y); y += 5; }
    if (filters.job_category) { doc.text(`Category: ${filters.job_category}`, 20, y); y += 5; }
    if (filters.is_remote) { doc.text(`Remote Only: Yes`, 20, y); y += 5; }

    // Table
    const tableColumn = ["Title", "Company", "Location", "Salary", "Type", "Remote"];
    const tableRows = jobs.map(job => [
        job.title,
        job.company,
        job.location,
        `${job.salary_from} - ${job.salary_to}`,
        job.employment_type,
        job.is_remote_work ? 'Yes' : 'No',
    ]);

    autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: y + 5,
        theme: 'grid',
        styles: { fontSize: 8 },
        headStyles: { fillColor: [22, 160, 133] },
    });

    // Footer
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        const dateStr = format(new Date(), 'PPpp');
        doc.text(`Generated on: ${dateStr} | Total Results: ${jobs.length}`, 14, doc.internal.pageSize.height - 10);
        doc.text(`Page ${i} of ${pageCount}`, doc.internal.pageSize.width - 25, doc.internal.pageSize.height - 10);
    }

    doc.save(`jobs_export_${format(new Date(), 'yyyy-MM-dd')}.pdf`);
}

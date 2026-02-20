
<div align="center">
  <h1 align="center">Job Portal</h1>
  <p align="center"><strong>A modern, responsive job listing application built with Next.js 16</strong></p>
  <div align="center">
    <img src="https://img.shields.io/badge/next.js-16.1.6-black?style=flat-square&logo=next.js" alt="Next.js">
    <img src="https://img.shields.io/badge/react-19.0.0-blue?style=flat-square&logo=react" alt="React">
    <img src="https://img.shields.io/badge/tailwindcss-4.0.0-teal?style=flat-square&logo=tailwind-css" alt="Tailwind CSS">
    <img src="https://img.shields.io/badge/typescript-5.0-blue?style=flat-square&logo=typescript" alt="TypeScript">
  </div>
</div>

<br/>

## ✨ Overview

**Job Portal** is a feature-rich web application designed to help users browse, search, and filter job listings effectively. Built with a focus on performance and user experience, it leverages Server Side Rendering (SSR) for optimal SEO and fast load times.

## 🚀 Key Features

- **Comprehensive Job Listings**: Browse a paginated list of jobs with infinite scroll capabilities.
- **Detailed Job Views**: View full job descriptions, requirements, and company details on dedicated pages (`/jobs/[id]`).
- **Advanced Filtering**: Filter jobs by:
    - Keywords (Title, Company)
    - Location
    - Employment Type (Full-time, Part-time, Contract, Internship)
    - Job Category
    - Salary Range
    - Posting Date
    - Remote / On-site status
- **Smart Sorting**: Sort listings by newest, oldest, salary, or number of openings.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices.
- **Dark Mode Support**: Seamless theme switching for better accessibility.

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (Radix UI)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Date Handling**: [date-fns](https://date-fns.org/)
- **Data Source**: Mock data via [jsonfakery.com](https://jsonfakery.com/)

## 🏁 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kakashihatakesh6/job-portal.git
   cd job-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
job-portal/
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── jobs/[id]/        # Dynamic job details page
│   │   ├── page.tsx          # Homepage with job listings
│   │   └── layout.tsx        # Root layout
│   ├── components/           # Reusable React components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── JobCard.tsx       # Individual job display
│   │   ├── FilterSidebar.tsx # Filtering interface
│   │   └── ...
│   ├── hooks/                # Custom React hooks (useJobs)
│   ├── lib/                  # API utilities
│   ├── types/                # TypeScript interfaces
│   └── utils/                # Helper functions
├── public/                   # Static assets
└── ...
```

## 📄 License

This project is licensed under the MIT License.

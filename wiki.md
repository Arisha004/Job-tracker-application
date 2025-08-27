# Project Summary
The Job Application Tracker is a web application designed to streamline the job application process for users. It enables efficient management of job applications, allowing users to add, edit, and delete entries while providing insights into their job search progress. Built with React, TypeScript, and Tailwind CSS, the application offers a responsive and user-friendly experience, helping users stay organized and informed throughout their job search journey. Recent enhancements include improved export functionality and deployment options.

# Project Module Description
- **Dashboard:** Displays a list of saved job applications, including company name, job title, application status, and applied date.
- **Add Job Page:** A form for entering new job applications with fields for company name, job title, status (Applied, Interviewing, Offer, Rejected), application date, and notes.
- **Job Details Page:** Shows full details of a selected job application, allowing users to edit or delete the entry. Includes an eye button for viewing job details, applicable for both manually added and imported jobs.
- **Import/Export Functionality:** Users can import job applications from various JSON formats and export their job applications to a JSON file. Improved validation and error handling are now in place.
- **Search & Filter:** Allows users to search and filter job applications based on various criteria.
- **Quick Status Change:** Enables users to quickly change job statuses directly from the dashboard using a green rotate icon.

# Directory Tree
```
shadcn-ui/
├── README.md
├── components.json
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── App.css
│   ├── App.tsx
│   ├── components/
│   │   ├── JobCard.tsx
│   │   └── Layout.tsx
│   ├── contexts/
│   │   └── JobContext.tsx
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── pages/
│   │   ├── AddJob.tsx
│   │   ├── Dashboard.tsx
│   │   ├── JobDetails.tsx
│   │   └── NotFound.tsx
│   ├── types/
│   │   └── job.ts
│   ├── index.css
│   ├── main.tsx
│   ├── vite-env.d.ts
│   └── vite.config.ts
├── tailwind.config.ts
├── template_config.json
├── tsconfig.app.json
├── tsconfig.json
└── tsconfig.node.json
```

# File Description Inventory
- **README.md:** Project overview and instructions.
- **package.json:** Project dependencies and scripts.
- **src/App.tsx:** Main application component, including routing.
- **src/components/Layout.tsx:** Layout component for consistent UI structure.
- **src/components/JobCard.tsx:** Displays individual job application details; includes the eye button for viewing job details.
- **src/contexts/JobContext.tsx:** Context API for managing job application states; updated to improve job import logic and fix TypeScript errors.
- **src/pages/AddJob.tsx:** Form for adding new job applications.
- **src/pages/Dashboard.tsx:** Main dashboard displaying job applications.
- **src/pages/JobDetails.tsx:** Displays detailed information for selected job applications, synchronized with imported jobs.

# Technology Stack
- **Frontend:** React.js, TypeScript, Tailwind CSS
- **State Management:** Context API
- **Routing:** React Router
- **Testing:** Jest (implied from test cases)

# Usage
To start using the Job Application Tracker:
1. Install dependencies:
   ```bash
   pnpm i
   ```
2. Start the development server:
   ```bash
   pnpm run dev
   ```
3. Build for production:
   ```bash
   pnpm run build
   ```

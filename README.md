
# JobFlow

**Your job search, organised.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Status](https://img.shields.io/badge/Status-In_Development-orange)

## Overview

JobFlow is a full-stack job application management platform designed to help job seekers organise applications, track interviews, monitor progress and manage their job search from a centralised dashboard.

The project aims to provide a modern, responsive and accessible user experience while demonstrating practical full-stack software development skills.

## Project Status

JobFlow is currently under active development.

The frontend foundation, design system, responsive application layout, client-side routing and dashboard interface have been implemented.

The dashboard currently uses fictional mock data and simulated asynchronous requests. Backend API development, database integration and authentication are the next major development milestones.

## Implemented Features

### Application Layout and Navigation

- Responsive desktop sidebar and mobile navigation
- Shared application header and layout
- Client-side routing with React Router
- Active navigation indicators
- Custom 404 Not Found page
- Route-level lazy loading
- React Suspense loading boundaries

### Dashboard

- Personalised welcome section
- Job application statistics
- Application activity bar chart
- Application status distribution chart
- Recent applications table
- Upcoming interviews overview
- Responsive dashboard layout
- Loading skeletons
- Empty and error states
- Retry functionality
- Background refresh feedback
- Cached asynchronous data retrieval with TanStack Query

### Design System

- Reusable buttons, cards and status badges
- Reusable loading, empty and error components
- Tailwind CSS v4 design tokens
- Locally hosted Inter variable font
- Consistent typography, spacing and colour palette
- Keyboard focus indicators
- Semantic HTML and accessibility considerations
- Reduced-motion support

## Planned Features

- User registration and authentication
- Secure session management
- Job application creation, editing and deletion
- Persistent application status tracking
- Drag-and-drop Kanban board
- Interview scheduling and management
- Search, filtering and sorting
- Advanced job search analytics
- Account settings and preferences
- REST API integration
- PostgreSQL database persistence
- Automated unit, integration and end-to-end testing
- Production deployment

## Technology Stack

### Frontend

| Technology | Purpose |
| --- | --- |
| React | User interface development |
| TypeScript | Static typing |
| Vite | Development server and build tooling |
| Tailwind CSS v4 | Styling and design system |
| React Router | Client-side routing |
| TanStack Query | Asynchronous server state management and caching |
| Recharts | Dashboard charts and data visualisation |
| Axios | HTTP requests |
| React Hook Form | Form management |
| Zod | Schema validation |
| Lucide React | Interface icons |
| Inter | Locally hosted variable font |

Axios, React Hook Form and Zod are installed in preparation for API integration and form development.

### Backend

| Technology | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express | REST API framework |
| TypeScript | Static typing |
| PostgreSQL | Planned relational database |
| Prisma | Planned database ORM |
| JSON Web Tokens | Planned authentication |
| bcryptjs | Password hashing |
| Zod | Request validation |
| Helmet | HTTP security headers |
| CORS | Cross-origin request configuration |
| dotenv | Environment variable management |

The backend dependencies have been established. API implementation and database integration are upcoming development milestones.

### Development Tools

- Git
- GitHub
- ESLint
- npm
- Visual Studio Code
- Chrome Developer Tools
- Lighthouse

## Project Architecture

JobFlow uses a monorepo structure containing two independent npm applications.

```text
jobflow/
|-- client/
|   |-- public/
|   |-- src/
|   |   |-- assets/
|   |   |-- components/
|   |   |   |-- applications/
|   |   |   |-- dashboard/
|   |   |   |-- interviews/
|   |   |   |-- layout/
|   |   |   `-- ui/
|   |   |-- constants/
|   |   |-- context/
|   |   |-- data/
|   |   |-- hooks/
|   |   |-- lib/
|   |   |-- pages/
|   |   |-- schemas/
|   |   |-- services/
|   |   |-- types/
|   |   |-- utils/
|   |   |-- App.tsx
|   |   |-- index.css
|   |   `-- main.tsx
|   |-- package.json
|   `-- package-lock.json
|-- server/
|   |-- package.json
|   `-- package-lock.json
|-- .gitattributes
|-- .gitignore
|-- CONTRIBUTING.md
`-- README.md
```

Some directories are currently empty and will appear in Git as implementation progresses.

### Frontend Responsibilities

| Directory | Responsibility |
| --- | --- |
| components/dashboard | Dashboard-specific presentation |
| components/layout | Application layout and navigation |
| components/ui | Reusable interface components |
| constants | Shared application configuration |
| data | Temporary mock datasets |
| hooks | Reusable React hooks and query logic |
| lib | Third-party library configuration |
| pages | Route-level components |
| schemas | Planned validation schemas |
| services | Data retrieval and future API integration |
| types | TypeScript domain models |
| utils | Data processing and formatting |

### Dashboard Data Flow

The current dashboard separates presentation, asynchronous state management and data retrieval.

```text
DashboardPage
    |
    v
useDashboard
    |
    v
Dashboard Service
    |
    v
Mock Data and Dashboard Utilities
```

The mock service will be replaced with real API requests as backend development progresses.

## Getting Started

### Prerequisites

- Node.js compatible with the installed Vite version
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Pedroju29/jobflow.git
cd jobflow
```

### 2. Install frontend dependencies

```bash
cd client
npm ci
```

### 3. Start the frontend development server

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

The dashboard can currently be used without a running backend because it retrieves simulated data.

### 4. Install backend dependencies

From the project root:

```bash
cd server
npm ci
```

Backend startup instructions will be added once the Express server and database configuration are implemented.

## Available Frontend Scripts

Run these commands from the client directory.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |
| `npx tsc -b` | Run TypeScript build-mode validation |
| `npm audit` | Review known dependency vulnerabilities |

### Preview the Production Build

```bash
npm run build
npm run preview
```

Open http://localhost:4173 in your browser.

## Performance and Accessibility

JobFlow incorporates performance and accessibility considerations throughout development.

### Lighthouse Baseline

The following results were recorded during a local Lighthouse audit of the production preview after implementing the dashboard.

| Category | Score |
| --- | ---: |
| Performance | 93/100 |
| Accessibility | 100/100 |
| Best Practices | 96/100 |
| SEO | 91/100 |

### Performance Metrics

| Metric | Result |
| --- | ---: |
| First Contentful Paint (FCP) | 1.4 s |
| Largest Contentful Paint (LCP) | 2.8 s |
| Total Blocking Time (TBT) | 180 ms |
| Cumulative Layout Shift (CLS) | 0 |
| Speed Index | 2.2 s |

These results represent a local laboratory audit, not real-world production measurements. Scores may vary depending on hardware, browser configuration, network conditions and future application changes.

An automated accessibility score does not establish full WCAG compliance.

### Performance Optimisations

- Route-level code splitting using React.lazy
- Suspense boundaries for lazy-loaded pages
- TanStack Query caching
- Locally hosted variable fonts
- Dashboard loading skeletons
- Reserved chart dimensions
- Disabled unnecessary chart animations
- Responsive component layouts

### Production Bundle Baseline

| Asset | Size | Gzipped |
| --- | ---: | ---: |
| Main JavaScript | 298.12 kB | 94.12 kB |
| Dashboard JavaScript | 484.49 kB | 135.41 kB |
| CSS | 27.50 kB | 6.45 kB |

The production build generates eight JavaScript chunks.

Route-level code splitting allows dashboard-specific code to be loaded separately from other page modules.

### Quality Validation

The following checks passed at the dashboard development milestone:

- ESLint validation
- TypeScript compilation
- Vite production build
- npm dependency audit
- Production dependency audit

Both dependency audits reported zero known vulnerabilities at the time of testing.

## Development Roadmap

- [x] 01 - Project setup
- [x] 02 - Frontend configuration and design system
- [x] 03 - Git and GitHub configuration
- [x] 04 - Application layout and routing
- [x] 05 - Dashboard interface with mock data
- [ ] 06 - Backend API configuration
- [ ] 07 - Database and Prisma integration
- [ ] 08 - Authentication and authorisation
- [ ] 09 - Job application management
- [ ] 10 - Kanban board
- [ ] 11 - Interview management
- [ ] 12 - Analytics and advanced features
- [ ] 13 - Automated testing and quality assurance
- [ ] 14 - Production deployment
- [ ] 15 - Portfolio and project documentation

## Development Practices

JobFlow follows an incremental development approach with an emphasis on:

- Reusable components
- Separation of concerns
- Type safety
- Responsive design
- Accessibility
- Secure development practices
- Maintainable project architecture
- Asynchronous state management
- Evidence-based performance optimisation
- Dependency version locking
- Feature branch development
- Conventional Commits
- Pull request reviews
- Regression testing

Development workflow and contribution guidelines are documented in [CONTRIBUTING.md](CONTRIBUTING.md).

## Learning Objectives

This project is designed to strengthen practical experience in:

- Modern React application development
- TypeScript and reusable component architecture
- Responsive dashboard development
- Data visualisation
- Client and server state management
- Asynchronous loading and error handling
- Frontend performance optimisation
- Web accessibility
- REST API development
- Relational database design
- Authentication and authorisation
- Testing and debugging
- Version control and deployment

## Author

**Pedro**

GitHub: [Pedroju29](https://github.com/Pedroju29)

---

JobFlow - Built to make the job search more organised.

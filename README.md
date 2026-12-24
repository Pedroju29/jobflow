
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

The frontend foundation, design system, dependency setup and version control configuration have been established. Application features and backend functionality will be implemented incrementally.

## Planned Features

- User registration and authentication
- Personal job search dashboard
- Job application management
- Application status tracking
- Drag-and-drop Kanban board
- Interview scheduling and management
- Search, filtering and sorting
- Job search analytics
- Responsive layouts
- Accessible user interface
- Secure API and database integration

## Technology Stack

### Frontend

| Technology | Purpose |
| --- | --- |
| React | User interface development |
| TypeScript | Static typing |
| Vite | Development server and build tooling |
| Tailwind CSS v4 | Styling and design system |
| React Router | Client-side routing |
| TanStack Query | Server state management |
| Axios | HTTP requests |
| React Hook Form | Form management |
| Zod | Schema validation |
| Lucide React | Interface icons |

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

### Development Tools

- Git
- GitHub
- ESLint
- npm
- Visual Studio Code

## Project Architecture

JobFlow uses a monorepo structure containing two independent npm applications.

```text
jobflow/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   └── package.json
├── server/
│   └── package.json
├── .gitattributes
├── .gitignore
└── README.md
```

Some directories are currently empty and will appear in Git as implementation progresses.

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
| npm run dev | Start the development server |
| npm run build | Create a production build |
| npm run lint | Run ESLint |
| npm run preview | Preview the production build |

## Development Roadmap

- [x] Project setup
- [x] Frontend configuration
- [x] Tailwind CSS design system
- [x] Git and GitHub configuration
- [ ] Application layout and routing
- [ ] Dashboard interface
- [ ] Backend API configuration
- [ ] Database and Prisma integration
- [ ] Authentication and authorisation
- [ ] Job application management
- [ ] Kanban board
- [ ] Interview management
- [ ] Analytics and advanced features
- [ ] Automated testing
- [ ] Production deployment

## Development Practices

JobFlow follows an incremental development approach with an emphasis on:

- Reusable components
- Separation of concerns
- Type safety
- Responsive design
- Accessibility
- Secure development practices
- Maintainable project architecture
- Conventional Commits

## Learning Objectives

This project is designed to strengthen practical experience in:

- Modern React application development
- TypeScript and reusable component architecture
- REST API development
- Relational database design
- Authentication and authorisation
- Client and server state management
- Testing and debugging
- Version control and deployment

## Author

**Pedro**

GitHub: [Pedroju29](https://github.com/Pedroju29)

---

JobFlow — Built to make the job search more organised.

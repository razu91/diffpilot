# DiffPilot

**An AI-powered local code review tool.**

DiffPilot is a developer-focused tool designed to analyze Git changes and provide structured, AI-assisted code review feedback.

The goal is to help developers identify potential bugs, code quality issues, security concerns, and improvement opportunities before merging their changes.

> **Project Status:** Early Development

## Project Goals

- Integrate with local Git repositories.
- Compare branches and extract code diffs.
- Analyze code changes using AI providers.
- Generate structured code review findings.
- Maintain review history.
- Support configurable review rules.

## Planned Features

- [ ] Local Git repository integration
- [ ] Branch comparison and diff extraction
- [ ] AI-powered code review
- [ ] Structured review findings
- [ ] Review history
- [ ] Custom review rules
- [ ] Multiple AI provider support
- [ ] Suggested code improvements

## Tech Stack

| Category | Technology |
|---|---|
| Backend | Node.js, Express 5 |
| Language | TypeScript |
| Frontend | Next.js, React |
| Database | PostgreSQL |
| Validation | Zod |
| Package Manager | pnpm |
| Containerization | Docker, Docker Compose |
| Testing | Vitest (planned) |

## Architecture

DiffPilot follows a **Modular Monolith** architecture with a monorepo structure.

The application is initially designed to run locally, with separate frontend and backend applications.

### Project Structure

```text
diffpilot/
├── apps/
│   ├── api/          # Express backend
│   └── web/          # Next.js frontend
├── packages/        # Shared packages
├── docker-compose.yml
├── pnpm-workspace.yaml
├── package.json
├── pnpm-lock.yaml
└── .env.example
```

## Prerequisites

Make sure you have the following installed:

- Node.js 24+
- pnpm 12+
- Docker
- Docker Compose

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/razu91/diffpilot.git

cd diffpilot
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Update the `.env` file according to your local environment.

### 4. Start PostgreSQL

```bash
docker compose up -d db
```

Check database health:

```bash
docker compose ps
```

### 5. Start the application

```bash
pnpm dev
```

The development servers will be available at:

| Application | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://127.0.0.1:4000 |
| API Health Check | http://127.0.0.1:4000/api/health |

## Development Commands

Run both frontend and backend:

```bash
pnpm dev
```

Run backend only:

```bash
pnpm dev:api
```

Run frontend only:

```bash
pnpm dev:web
```

Run TypeScript checks:

```bash
pnpm typecheck
```

Build applications:

```bash
pnpm build
```

## Development Roadmap

1. Project initialization and monorepo setup
2. Git integration engine
3. Branch comparison and diff extraction
4. Review engine and structured findings
5. AI provider abstraction
6. AI-assisted code review
7. Review history and persistence
8. Testing, security hardening, and documentation

## Design Principles

- Modular and maintainable architecture
- Type safety throughout the application
- Secure local repository access
- Safe Git process execution
- Input validation and error handling
- Automated testing
- Clear separation of responsibilities

## License

License not yet selected. All rights are currently reserved by the project author.

---

**DiffPilot is currently under active development.** Features and architecture may evolve as the project progresses.
# DevCareer Portal

Initial repository scaffold for the DevCareer Portal modular monolith.

## Structure

```text
backend/
  DevCareer.sln
  src/
    DevCareer.Api/
    DevCareer.SharedKernel/
    DevCareer.Identity/
    DevCareer.Modules.JobTracker/
    DevCareer.Modules.Learning/
    DevCareer.Modules.Portfolio/
    DevCareer.Infrastructure/
  tests/
    DevCareer.UnitTests/
    DevCareer.IntegrationTests/
    DevCareer.ArchitectureTests/
frontend/
  devcareer-portal-ui/
docker-compose.yml
README.md
```

## Prerequisites

- .NET SDK 8.0+
- Node.js 22+
- npm 10+
- Docker Desktop or Docker Engine with Compose

## Local Setup

### 1. Start SQL Server

```bash
docker compose up -d sqlserver
```

Database defaults:

- Server: `localhost,1433`
- Database: `DevCareerDb`
- Username: `sa`
- Password: `Your_strong_Password123`

### 2. Restore and build the backend

```bash
dotnet restore backend/DevCareer.sln
dotnet build backend/DevCareer.sln
```

### 3. Run the backend API

```bash
dotnet run --project backend/src/DevCareer.Api
```

Default local URLs from launch settings:

- `http://localhost:5063`
- `https://localhost:7213`
- Health endpoint: `http://localhost:5063/api/health`

### 4. Install frontend dependencies

```bash
cd frontend/devcareer-portal-ui
npm install
```

### 5. Run the Angular frontend

```bash
npm start
```

Expected local URL:

- `http://localhost:4200`

## Notes

- This pass sets up repository structure only. Business modules, persistence, authentication flows, and feature pages are intentionally left as placeholders.
- The backend includes module registration extension points so future work can be added without reshaping the solution.
- Swagger/OpenAPI is intentionally deferred for a later feature pass so the initial scaffold stays dependency-light and buildable in this environment.
- The frontend includes the requested `core`, `shared`, `features`, and `layout` folder structure with a basic portal shell and auth placeholders.

## Key Commands

```bash
# Database
docker compose up -d sqlserver

# Backend
dotnet build backend/DevCareer.sln
dotnet run --project backend/src/DevCareer.Api

# Frontend
cd frontend/devcareer-portal-ui
npm install
npm start
```

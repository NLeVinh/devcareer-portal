# DevCareer Portal - Project Brief

## 1. Project Overview

DevCareer Portal is a personal web-based platform designed for a .NET developer to manage job applications, technical interview preparation, and personal portfolio content in one unified portal.

The project is intended to be both a real personal productivity tool and a technical practice project for revising modern .NET development knowledge.

The system will be built as a modular monolith using ASP.NET Core and Angular. Each major business area will be organized as a separate module, but all modules will run inside one backend application and one frontend portal.

## 2. Main Objectives

The project has three main goals:

1. Build a practical personal career management portal.
2. Revise and apply important .NET developer knowledge.
3. Create a portfolio-quality project that demonstrates backend, frontend, database, architecture, testing, and deployment skills.

## 3. Tech Stack

### Backend

* ASP.NET Core 8 Web API
* C#
* Entity Framework Core
* SQL Server
* JWT Authentication
* Refresh Token Authentication
* Clean Architecture
* Modular Monolith
* FluentValidation
* MediatR
* Serilog
* Hangfire
* xUnit
* Docker Compose

### Frontend

* Angular
* TypeScript
* Angular Router
* Reactive Forms
* Angular Material or Tailwind CSS
* RxJS
* HTTP Interceptors
* Route Guards

### Database

* SQL Server
* Entity Framework Core Migrations
* Multiple database schemas by module

### DevOps / Local Development

* Docker Compose
* SQL Server container
* Backend API container
* Angular frontend container or local dev server
* Environment-based configuration

## 4. Architecture Direction

The project should follow a Modular Monolith architecture.

The application should have one backend host application, but the domain should be divided into clear modules.

Initial modules:

1. Identity Module
2. Job Tracker Module
3. Learning Module
4. Portfolio Module
5. Shared Kernel
6. Infrastructure Layer

The purpose is to keep the system simple enough for personal development while still maintaining strong separation of concerns.

## 5. Backend Solution Structure

Recommended solution structure:

```text
DevCareerPortal/
│
├── backend/
│   ├── DevCareer.sln
│   │
│   ├── src/
│   │   ├── DevCareer.Api/
│   │   ├── DevCareer.SharedKernel/
│   │   ├── DevCareer.Identity/
│   │   ├── DevCareer.Modules.JobTracker/
│   │   ├── DevCareer.Modules.Learning/
│   │   ├── DevCareer.Modules.Portfolio/
│   │   └── DevCareer.Infrastructure/
│   │
│   └── tests/
│       ├── DevCareer.UnitTests/
│       ├── DevCareer.IntegrationTests/
│       └── DevCareer.ArchitectureTests/
│
├── frontend/
│   └── devcareer-portal-ui/
│
├── docker-compose.yml
├── README.md
├── PROJECT_BRIEF.md
├── ARCHITECTURE.md
└── CODEX_TASKS.md
```

## 6. Backend Project Responsibilities

### DevCareer.Api

Responsible for:

* Application startup
* Dependency injection registration
* Middleware pipeline
* Swagger configuration
* Authentication configuration
* API endpoint exposure
* Global exception handling
* CORS configuration

### DevCareer.SharedKernel

Responsible for:

* BaseEntity
* AuditableEntity
* Result pattern
* Domain events
* Common interfaces
* Common enums
* Common value objects

### DevCareer.Identity

Responsible for:

* User entity
* Role entity
* Login
* Register
* JWT token generation
* Refresh token
* Password hashing
* User profile
* Authorization policies

### DevCareer.Modules.JobTracker

Responsible for:

* Company management
* Job application management
* Interview schedule management
* HR/contact person management
* Job-related notes
* Job-related documents
* Job status pipeline

### DevCareer.Modules.Learning

Responsible for:

* Technical topic management
* Interview question bank
* Answers
* Flashcards
* Review sessions
* Confidence score
* Mock interview question generation

### DevCareer.Modules.Portfolio

Responsible for:

* Portfolio profile
* Developer projects
* Technical skills
* Work experiences
* Education
* Blog posts
* Public portfolio page content

### DevCareer.Infrastructure

Responsible for:

* EF Core DbContext
* SQL Server configuration
* Repository implementations
* Unit of Work
* Email service
* File storage service
* Background job configuration
* Logging
* External service integrations

## 7. Database Design Direction

Use one SQL Server database with multiple schemas.

Database name:

```text
DevCareerDb
```

Schemas:

```text
identity
job_tracker
learning
portfolio
shared
```

Example tables:

```text
identity.Users
identity.Roles
identity.RefreshTokens

job_tracker.Companies
job_tracker.JobApplications
job_tracker.Interviews
job_tracker.ContactPersons
job_tracker.JobDocuments
job_tracker.JobNotes

learning.Topics
learning.Questions
learning.Answers
learning.Flashcards
learning.ReviewSessions
learning.ReviewResults

portfolio.PortfolioProfiles
portfolio.Projects
portfolio.Skills
portfolio.Experiences
portfolio.Educations
portfolio.BlogPosts
```

## 8. Main Modules

### 8.1 Job Tracker Module

This module helps the user manage the job application process.

Core features:

* Create, update, delete, and view companies
* Create, update, delete, and view job applications
* Track application status
* Store job description
* Store salary range
* Store work location
* Store work mode: Onsite, Hybrid, Remote
* Store HR or contact person information
* Manage interview schedules
* Add notes after interviews
* Upload CV, JD, or related documents
* Filter applications by status, company, skill, and date

Main statuses:

```text
Draft
Applied
HRScreening
TechnicalInterview
FinalInterview
Offer
Rejected
Withdrawn
```

Suggested entities:

```text
Company
JobApplication
Interview
ContactPerson
JobNote
JobDocument
JobSkillRequirement
```

### 8.2 Learning Module

This module helps the user revise technical knowledge for .NET developer interviews.

Core features:

* Manage topics
* Manage technical questions
* Manage answers
* Attach questions to topics
* Mark question difficulty
* Track confidence level
* Random interview question mode
* Flashcard mode
* Review session history
* Identify weak topics

Suggested topics:

```text
C#
OOP
SOLID
LINQ
Entity Framework Core
SQL Server
RESTful API
JWT Authentication
Middleware
Dependency Injection
Design Patterns
Angular
RxJS
System Design
Docker
```

Suggested entities:

```text
Topic
Question
Answer
Flashcard
ReviewSession
ReviewResult
```

### 8.3 Portfolio Module

This module helps the user manage personal portfolio content.

Core features:

* Manage portfolio profile
* Manage personal projects
* Manage technical skills
* Manage work experiences
* Manage education
* Manage blog posts
* Mark featured projects
* Prepare public portfolio data

Suggested entities:

```text
PortfolioProfile
Project
Skill
Experience
Education
BlogPost
```

## 9. Shared Features

The following features may be shared across modules:

* Authentication
* Authorization
* Tags
* Notes
* File upload
* Audit fields
* Search
* Pagination
* Sorting
* Filtering
* Dashboard statistics
* Notifications
* Email service
* Background jobs

## 10. Frontend Portal Structure

The Angular app should be structured as a portal UI.

Recommended route structure:

```text
/auth/login
/auth/register

/dashboard

/job-tracker/applications
/job-tracker/applications/:id
/job-tracker/companies
/job-tracker/interviews
/job-tracker/contacts

/learning/topics
/learning/questions
/learning/flashcards
/learning/review-sessions
/learning/mock-interview

/portfolio/profile
/portfolio/projects
/portfolio/skills
/portfolio/experiences
/portfolio/blog-posts

/settings
```

Recommended Angular structure:

```text
src/app/
│
├── core/
│   ├── auth/
│   ├── guards/
│   ├── interceptors/
│   ├── services/
│   └── models/
│
├── shared/
│   ├── components/
│   ├── pipes/
│   ├── directives/
│   └── validators/
│
├── features/
│   ├── dashboard/
│   ├── job-tracker/
│   ├── learning/
│   └── portfolio/
│
└── layout/
    ├── shell/
    ├── sidebar/
    ├── topbar/
    └── breadcrumb/
```

## 11. Dashboard Requirements

The dashboard should show useful personal career metrics.

Initial dashboard cards:

* Total job applications
* Applications by status
* Upcoming interviews
* Questions to review today
* Weakest learning topics
* Portfolio completion percentage
* Recent notes
* Recent activities

## 12. API Design Guidelines

Use RESTful API conventions.

Examples:

```text
GET    /api/job-tracker/companies
GET    /api/job-tracker/companies/{id}
POST   /api/job-tracker/companies
PUT    /api/job-tracker/companies/{id}
DELETE /api/job-tracker/companies/{id}

GET    /api/job-tracker/applications
GET    /api/job-tracker/applications/{id}
POST   /api/job-tracker/applications
PUT    /api/job-tracker/applications/{id}
PATCH  /api/job-tracker/applications/{id}/status
DELETE /api/job-tracker/applications/{id}

GET    /api/learning/topics
GET    /api/learning/questions
POST   /api/learning/questions
POST   /api/learning/review-sessions

GET    /api/portfolio/projects
POST   /api/portfolio/projects
PUT    /api/portfolio/projects/{id}
DELETE /api/portfolio/projects/{id}
```

Use query parameters for filtering, searching, sorting, and paging.

Example:

```text
GET /api/job-tracker/applications?status=TechnicalInterview&page=1&pageSize=10&sortBy=createdAt&sortDirection=desc
```

## 13. Coding Guidelines

General rules:

* Use clear naming.
* Keep each module isolated.
* Avoid putting business logic inside controllers.
* Use DTOs for API input and output.
* Use FluentValidation for request validation.
* Use EF Core configuration classes.
* Use async/await for database operations.
* Use cancellation tokens where appropriate.
* Use global exception handling.
* Use Result pattern for application use cases.
* Avoid exposing EF Core entities directly from API responses.
* Write unit tests for application logic.
* Write integration tests for important API endpoints.

## 14. Authentication Requirements

Authentication should include:

* Register
* Login
* JWT access token
* Refresh token
* Logout
* Get current user profile

JWT should be sent from Angular using an HTTP interceptor.

Protected routes should use Angular route guards.

## 15. Initial MVP Scope

The first MVP should not include all advanced features.

MVP 1 should include:

### Backend

* Solution setup
* SQL Server connection
* EF Core setup
* Basic Identity module
* JWT login/register
* Job Tracker module
* Company CRUD
* Job Application CRUD
* Interview CRUD
* Pagination, filtering, sorting
* Swagger

### Frontend

* Angular project setup
* Login page
* Register page
* Main portal layout
* Sidebar navigation
* Dashboard page
* Company list/create/edit
* Job application list/create/edit
* Interview list/create/edit

### DevOps

* Docker Compose with SQL Server
* Backend local run configuration
* Frontend local run configuration
* README setup instructions

## 16. Later Roadmap

After MVP 1, continue with:

### MVP 2 - Learning Hub

* Topic CRUD
* Question CRUD
* Answer management
* Random question mode
* Review history
* Confidence score

### MVP 3 - Portfolio CMS

* Profile management
* Skill CRUD
* Project CRUD
* Experience CRUD
* Blog post CRUD
* Public portfolio page

### MVP 4 - Cross-module Features

* Extract skills from job descriptions
* Suggest learning topics based on job requirements
* Suggest portfolio projects for a selected job application
* Dashboard integration across all modules

### MVP 5 - Advanced Technical Features

* Hangfire reminders
* Email notifications
* File upload
* Redis caching
* Audit logs
* Unit tests
* Integration tests
* CI/CD pipeline
* Dockerized deployment

## 17. First Task for Codex

Start by generating the initial repository structure.

Requirements:

1. Create the backend solution under `/backend`.
2. Create the ASP.NET Core 8 Web API project.
3. Create class library projects for:

   * DevCareer.SharedKernel
   * DevCareer.Identity
   * DevCareer.Modules.JobTracker
   * DevCareer.Modules.Learning
   * DevCareer.Modules.Portfolio
   * DevCareer.Infrastructure
4. Add proper project references.
5. Create the Angular project under `/frontend/devcareer-portal-ui`.
6. Create a basic Docker Compose file with SQL Server.
7. Add a README with local setup instructions.
8. Do not implement business features yet.
9. Keep the code buildable.
10. After implementation, provide the commands to run backend, frontend, and database locally.

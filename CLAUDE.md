# Repository Architecture & Guidelines

## Root & Infrastructure
- Monorepo containing .NET Backend (`/server`) and Frontend (`/client`).
- Docker Compose handles local environment setup.

## Backend Rules (`/server`)
- **Framework**: .NET 9 / C# 13 Web API (`Aurelia.API`).
- **Architecture**: Clean Architecture (API, Application, Domain, Infrastructure).
- **Libraries & Tools**: Entity Framework Core 9, FluentValidation, BCrypt.Net, JWT Bearer Auth, Swashbuckle (Swagger).
- **Quality & Performance Standards**:
  - Enforce C# 13 standards (Primary Constructors, Collection Expressions, Lock object, Ref structs).
  - Use Result pattern / CQRS where appropriate instead of throwing control-flow exceptions.
  - EF Core 9 rules: Always use `.AsNoTracking()` for read queries, evaluate generated SQL for performance, avoid N+1 queries.
  - Strict code reviews: check for proper `CancellationToken` propagation, async/await traps, and allocation-heavy logic.

## Frontend Rules (`/client`)
- TypeScript / Modern SPA.
- Keep components modular and maintain strict type safety aligned with API DTOs.
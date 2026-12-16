# NordicTrails

**NordicTrails** is a full-stack hiking trail and wild-camping platform built with a distributed .NET microservices backend and a modern React & TypeScript frontend. Users can explore Scandinavian trails, view elevation and GPX route data, read and submit community reviews, and manage trail reservations or passes.

---

## Architecture & Tech Stack

### Frontend (`frontend/nordicTrailFE`)
- **Framework:** React with TypeScript
- **Data Fetching & Caching:** TanStack Query
- **Routing & Geospatial:** GPX parsing and interactive trail/weather visualization helpers

### Backend (`backend/src`)
- **Framework:** ASP.NET Core (.NET) Microservices Architecture
- **Services:**
  - `NordicTrails.Catalog.Api` – Trail catalog, GPX file storage, and Stripe checkout/webhook integration
  - `NordicTrails.Comunity.Api` – Community reviews, ratings, and user interactions
- **Data & Storage:**
  - **Azure SQL & Entity Framework Core** – Relational trail and booking data
  - **Azure Cosmos DB** – NoSQL document storage for community reviews
  - **Azure Blob Storage** – Hosting GPX tracks and trail media assets
- **Authentication & Security:** Duende IdentityServer (OIDC / OAuth 2.0)

### DevOps & Tooling
- **CI/CD:** GitHub Actions
- **Version Control:** Git (multi-branch workflow)

---

## Project Structure

```text
NordicTrailsApp/
├── backend/
│   └── src/
│       ├── NordicTrails.Catalog.Api/           # Trail catalog & Stripe payment endpoints
│       ├── NordicTrails.Catalog.Persistence/   # EF Core & Azure Blob Storage repositories
│       └── NordicTrails.Comunity.Api/          # Cosmos DB review service
├── frontend/
│   └── nordicTrailFE/                          # React + TypeScript single-page application
├── docs/                                       # Architecture notes & project documentation
└── .github/                                    # CI/CD workflows

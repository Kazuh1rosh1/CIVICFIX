# CivicFix — GitHub Release, Documentation & Deployment Plan

Prepare **CivicFix** for an official GitHub release and production deployment by adding a complete open-source documentation suite, multi-target deployment configurations, automated GitHub Actions CI/CD workflows, and linking your existing GitHub repository directly into the project metadata and UI.

### User Review & Critical Decisions

> [!IMPORTANT]
> **Linking Your Existing GitHub Repository**: To link your existing GitHub repository across the project (`package.json`, `README.md` badges, quick-clone commands, and a GitHub repository link in the app footer), please share your **GitHub repository URL** (e.g., `https://github.com/your-username/civicfix`) in the chat or when approving this plan. Until provided, we will configure clean, ready-to-use repository placeholders and git push instructions so you can push or connect immediately.

- **Deployment & CI/CD Targets**: We will include automated **GitHub Actions workflows** for continuous verification (TypeScript lint + Vite build) and **GitHub Pages** deployment, alongside zero-config files for **Vercel/Netlify** and a multi-stage **Dockerfile** for Google Cloud Run.
- **Open-Source License & Governance**: Defaulting to the standard **MIT License** (`LICENSE`), along with `CONTRIBUTING.md`, `CHANGELOG.md` (v1.0.0 release notes), and GitHub issue/PR templates.
- **In-App Release & Repository Integration**: Add a clean release version indicator (`v1.0.0`) and a direct link to the GitHub repository in the application footer.

---

### 1. Overview & Core Concept

- **What It Does**: Equips the **CivicFix** municipal hazard reporting and dispatch platform with production-grade repository documentation, automated build/release pipelines, containerization, and direct repository linking.
- **Target Audience / Persona**: Open-source contributors, municipal IT teams deploying CivicFix, and hackathon/portfolio reviewers inspecting the repository on GitHub.
- **Key Value**: Enables one-command local onboarding, automated deployment on push to `main`, clear documentation of the Dynamic Severity Engine and Google Street View integration, and seamless connection to your existing GitHub remote.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Developer / Reviewer Onboarding (GitHub README)**: Visitors landing on your GitHub repository see a structured architectural overview, badges, feature highlights, mathematical breakdown of the Dynamic Severity Formula, environment setup instructions (`VITE_GOOGLE_MAPS_API_KEY`), and one-click deployment guides.
  2. **Automated Release & Deployment Pipeline**: Pushing to the `main` branch automatically triggers TypeScript validation, production bundle compilation, and static hosting deployment.
  3. **In-App Repository & Version Access**: Users and evaluators browsing the live **CivicFix** web app can view the release version (`v1.0.0`) and click the GitHub repository link in the footer to inspect the source code and release notes.
- **Visual Identity & Theme**:
  - Preserves the strict **CivicFix** municipal design language (`#FAFAFA` canvas, `#A51C30` high-hazard crimson, `#F4BB44` warning amber, `#1B1212` structural ink, and `Plus Jakarta Sans` + `IBM Plex Mono` tabular typography).
  - Follows the Top Bar Contract and Zero-Pill metadata discipline—adding only a quiet, clean text link to the GitHub repository and release tag in the footer.

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1: Multi-Target Deployment Readiness (GitHub Pages + Vercel + Cloud Run)**
  - *Chosen Approach*: Configure a GitHub Actions workflow for automated CI and GitHub Pages publishing, a `vercel.json` SPA rewrite configuration, and a production `Dockerfile` + `.dockerignore`.
  - *Why*: Ensures the repository deploys cleanly out of the box whether hosted as a static SPA on GitHub Pages/Vercel or as a containerized service on Google Cloud Run.
  - *Alternatives Considered*: Supporting only a single host, which limits portability if you connect the GitHub repo to different hosting providers.
- **Decision 2: Relative Base Path Compatibility for GitHub Pages**
  - *Chosen Approach*: Configure Vite build settings so assets resolve reliably both at a root domain (`/`) and under a GitHub Pages repository subpath (`/<repo-name>/`).
  - *Why*: Prevents broken asset or script links when deploying to `https://<username>.github.io/<repo-name>/`.

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

#### Architecture & Release Pipeline Diagram

```
┌──────────────────────────────────────────────────────────────────────────┐
│                     CivicFix GitHub Repository (v1.0.0)                  │
├───────────────────────────────┬──────────────────────────────────────────┤
│  Documentation & Governance   │         CI/CD & Deployment Targets       │
│  ┌─────────────────────────┐  │  ┌────────────────────────────────────┐  │
│  │ README.md               │  │  │ GitHub Actions CI & Release        │  │
│  │ - Architecture & Badges │  │  │ - TypeScript Lint (tsc --noEmit)   │  │
│  │ - Severity Engine Math  │  │  │ - Vite Production Build            │  │
│  │ - Maps & Env Setup      │  │  │ - GitHub Pages Auto-Deploy         │  │
│  └─────────────────────────┘  │  └────────────────────────────────────┘  │
│  ┌─────────────────────────┐  │  ┌────────────────────────────────────┐  │
│  │ CHANGELOG.md (v1.0.0)   │  │  │ Cloud & Static Host Configs        │  │
│  │ CONTRIBUTING.md         │  │  │ - Multi-stage Dockerfile (Nginx)   │  │
│  │ LICENSE (MIT)           │  │  │ - SPA Routing (vercel.json)        │  │
│  │ Issue & PR Templates    │  │  │ - Git Remote Push Helper Script    │  │
│  └─────────────────────────┘  │  └────────────────────────────────────┘  │
└───────────────────────────────┴─────────────────────┬────────────────────┘
                                                      │
                                                      ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                     CivicFix Web Application Runtime                     │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │ App Shell & Footer                                                 │  │
│  │ - Displays v1.0.0 Release Version & Direct GitHub Repository Link  │  │
│  │ - Citizen Reporting Portal (Split 2D Map + 360° Street View)       │  │
│  │ - City Dispatch Dashboard (Cluster Synthesis & Dynamic Severity)   │  │
│  └────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

#### Interactive Component & State Mapping

- **Package & Release Metadata**: Standardize `package.json` with `"name": "civicfix"`, `"version": "1.0.0"`, `repository`, `homepage`, and `bugs` fields pointing to your GitHub repository.
- **README & Documentation Suite**:
  - `README.md`: Comprehensive project overview, live demo links, feature breakdown (Citizen Portal, Live Duplicate Interception, Multimodal AI Verification, 360° Google Street View, Dynamic Severity Formula, and AI Dispatch Briefs), local setup, environment variables, and git remote connection instructions.
  - `CHANGELOG.md`: Detailed `v1.0.0` initial release documentation.
  - `CONTRIBUTING.md` & `LICENSE`: Open-source contribution guidelines and MIT license.
  - GitHub Issue & Pull Request templates for structured bug reports and feature requests.
- **In-App Footer Repository Link**: Update the application footer with the `v1.0.0` release identifier and an interactive link to the GitHub repository.

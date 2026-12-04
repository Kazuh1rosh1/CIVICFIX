# CivicFix — Municipal Hazard Reporting & Dispatch Synthesis Platform

[![Release](https://img.shields.io/badge/release-v1.0.0-A51C30?style=flat-square)](https://github.com/Kazuh1rosh1/CIVICFIX/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-1B1212?style=flat-square)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square)](https://www.typescriptlang.org/)
[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=flat-square)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.3-06B6D4?style=flat-square)](https://tailwindcss.com/)
[![Google Maps Platform](https://img.shields.io/badge/Google_Maps-Street_View_360°-F4BB44?style=flat-square)](https://developers.google.com/maps)

**CivicFix** is a production-ready municipal public works intake, duplicate cluster synthesis, and emergency dispatch web application. It bridges citizen hazard reporting with real-time duplicate interception, multimodal quality verification, live **360° Google Street View** inspection, and a dynamic urgency scoring engine for public works crews.

---

## ✨ Key Capabilities

### 1. Citizen Reporting Portal (`Report a Hazard`)
- **Interactive GIS Cross-Street Grid & 360° Street View**: Citizens select an intersection using a synchronized split-screen **2D Vector GIS Map (`AdvancedMarker`)** and **Live 360° Google Street View Panorama** (`StreetViewPanorama` + `StreetViewService`) to verify the exact lane, curb, and storm drain before submitting.
- **Live Duplicate Interception Banner**: When a citizen selects a location with existing active reports (such as *5th Ave & Elm St*), CivicFix intercepts the submission with a warning banner (`#F4BB44`) showing the synthesized cluster headline and offers two actions:
  - **Confirm / +1 This Issue**: Attaches the citizen's corroboration to the existing incident cluster, boosting priority without flooding dispatchers with duplicate tickets.
  - **Report as Different Issue**: Proceeds as a separate standalone ticket.
- **Multimodal AI Spam & Defect Moderation**: Evaluates uploaded hazard photos and descriptions in real time. Includes one-click demo presets (*Real Pothole*, *Severe Submerged Crater*, *Drainage/Flooding*, and *Spam/Selfie*). Non-infrastructure photos trigger an immediate inline rejection card (`#A51C30`) with vision confidence diagnostics.

### 2. City Dispatch & Operations Command (`City Dispatch Dashboard`)
- **Live Operations Telemetry**: Tabular-numeral metrics bar tracking **Total Citizen Reports**, **Active Hazard Clusters**, **Critical Priority Count** (Urgency > 70), and **Resolved Today**.
- **Grouped Clusters View (Recommended)**:
  - Aggregates individual citizen submissions by normalized location and hazard category.
  - Displays a dynamic **1–100 Urgency Score Badge** (`#A51C30` for Critical > 70, `#F4BB44` for Elevated 40–70) and a **Critical Hazard Spike** alert tag when 3+ reports arrive in rapid succession.
  - **AI Municipal Dispatch Synthesis Brief**: Automatically synthesizes directional context, landmarks, incident progression notes, required public works squad, heavy equipment package, and immediate traffic safety mitigation directives.
  - **Embedded 360° Live Street View Verification**: Dispatchers can toggle an interactive 360° Street View panorama inside any cluster card to inspect lane geometry and curb access prior to crew deployment.
  - **Crew Deployment & Spike Simulation**: Includes an interactive **Crew Dispatch Modal** for assigning field units and a **Simulate Citizen Spike (+1)** control to test dynamic severity escalation live.
- **Raw Feed View**: Chronological audit log of every individual citizen report with search, category filtering, and verification badges.

---

## 🧮 Dynamic Severity & Cluster Synthesis Engine

CivicFix computes a real-time **Urgency Score** ($1\text{–}100$) for every incident cluster using a logarithmic corroboration curve and burst spike bonus:

$$\text{Urgency} = \min\left(100,\ \text{round}\left(\text{BaseScore} \times \left(1 + \log_2(N)\right) + \text{BurstBonus}\right)\right)$$

- **$\text{BaseScore}$**: Calibrated by hazard category (`Pothole: 28`, `Drainage/Flooding: 32`, `Fallen Debris: 26`, `Broken Streetlight: 22`) plus modifiers for reported tire/rim damage ($+6$) and standing water depth masking ($+4$).
- **$N$ ($\text{ReportCount}$)**: Total corroborated citizen reports attached to the cluster.
- **$\text{BurstBonus}$**: Adds $+15$ and triggers the **Critical Hazard Spike** badge when $N \ge 3$ reports occur within a short window.

---

## 🎨 Design & Brand Tokens

| Token Role | Hex Value | Visual Application |
| :--- | :--- | :--- |
| **Canvas / App Background** | `#FAFAFA` | Clean neutral municipal workspace background |
| **Primary Action / High Hazard** | `#A51C30` | Emergency crimson CTAs, Critical Urgency (>70), AI Moderation Rejection |
| **Secondary Accent / Warning** | `#F4BB44` | Duplicate Interception Alert Banner, Elevated Urgency (40–70) |
| **Text, Icons & Borders** | `#1B1212` | High-contrast ink typography, structural hairlines (`#1B1212/10`) |
| **Card Surfaces** | `#FFFFFF` | Pure white single-elevation cards with soft shadows |
| **Typography** | `Plus Jakarta Sans` & `IBM Plex Mono` | Crisp display headers paired with `tabular-nums` telemetry figures |

---

## 🚀 Quick Start & Local Development

### Prerequisites
- **Node.js** `>= 20.x` and **npm** `>= 10.x`
- A **Google Maps Platform API Key** with the **Maps JavaScript API** enabled (for live 2D vector maps and 360° Street View panoramas).

### 1. Clone the Repository
```bash
git clone https://github.com/Kazuh1rosh1/CIVICFIX.git
cd civicfix
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and add your Google Maps API key:
```bash
cp .env.example .env
```

Edit `.env`:
```dotenv
VITE_GOOGLE_MAPS_API_KEY="YOUR_GOOGLE_MAPS_API_KEY"
```

### 4. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build & Type-Check for Production
```bash
npm run lint
npm run build
npm run preview
```

---

## 🔗 Connecting & Pushing to Your Existing GitHub Repository

If you are exporting or syncing this workspace to your existing GitHub repository (`https://github.com/<your-username>/<your-repo>.git`), run:

```bash
git init
git add .
git commit -m "release: CivicFix v1.0.0 production release"
git branch -M main
git remote add origin https://github.com/Kazuh1rosh1/CIVICFIX.git
git push -u origin main
```

You can also click the **GitHub Release & Deploy** button in the CivicFix application footer to customize your repository URL and copy pre-filled terminal commands.

---

## 🌐 Deployment Guides

### Option A: Automated GitHub Pages Deployment (Included)
This repository includes a pre-configured GitHub Actions workflow at `.github/workflows/deploy.yml`:
1. In your GitHub repository, navigate to **Settings → Secrets and variables → Actions** and add a repository secret named `VITE_GOOGLE_MAPS_API_KEY`.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to the `main` branch — GitHub Actions will automatically run `npm run lint`, compile the production bundle via `npm run build`, and publish to GitHub Pages.

### Option B: Vercel / Netlify
- **Vercel**: Import your GitHub repository into Vercel. `vercel.json` is pre-configured for SPA routing and asset caching. Set `VITE_GOOGLE_MAPS_API_KEY` in your Vercel Project Environment Variables.
- **Netlify**: Set the build command to `npm run build` and publish directory to `dist`.

### Option C: Docker & Google Cloud Run
Build and run the multi-stage production container (Node 22 Alpine builder + Nginx Alpine static server on port `8080`):
```bash
docker build --build-arg VITE_GOOGLE_MAPS_API_KEY="YOUR_KEY" -t civicfix:1.0.0 .
docker run -p 8080:8080 civicfix:1.0.0
```

---

## 📄 License & Terms

- Distributed under the **MIT License**. See [`LICENSE`](./LICENSE) for details.
- Google Maps & Street View integration complies with the [Google Maps Platform Terms of Service](https://cloud.google.com/maps-platform/terms).

# CivicFix — Municipal Hazard Reporting & Dispatch Synthesis Platform

[![Release](https://img.shields.io/badge/release-v1.0.0-A51C30?style=flat-square)](https://github.com/Kazuh1rosh1/CIVICFIX/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-1B1212?style=flat-square)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=flat-square)](https://www.typescriptlang.org/)
[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=flat-square)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.3-06B6D4?style=flat-square)](https://tailwindcss.com/)
[![Google Maps Platform](https://img.shields.io/badge/Google_Maps-Street_View_360°-F4BB44?style=flat-square)](https://developers.google.com/maps)

---

## 1. Project Overview

**CivicFix** is a responsive single-page municipal public works reporting, duplicate cluster synthesis, and emergency dispatch web application. Designed for modern civic operations, it eliminates duplicate 311 ticket overload by intercepting overlapping citizen hazard reports in real time, verifying defect photos with multimodal moderation, providing interactive **360° Google Street View** inspection, and calculating dynamic urgency scores to prioritize public works crew dispatch.

---

## 2. Core Features

### Citizen Reporting Portal (`Report a Hazard`)
- **Interactive Cross-Street GIS Map & Live 360° Street View**: Citizens select an intersection via a synchronized split-screen **2D Vector GIS Map (`AdvancedMarker`)** and **360° Google Street View Panorama** (`StreetViewPanorama` & `StreetViewService`) with view mode toggles (*Split Map + Street View*, *Street View Only*, *2D Map Only*) and 90° camera rotation.
- **Live Duplicate Interception Banner**: Selecting a location with active reports triggers an instant interception alert (`#F4BB44`) displaying the synthesized incident summary and two workflow actions:
  - **Confirm / +1 This Issue**: Corroborates the existing cluster, escalates the dynamic urgency score, and prevents duplicate ticket creation.
  - **Report as Different Issue**: Bypasses interception to file an independent hazard report.
- **Multimodal Spam & Quality Verification**: Inspects uploaded photos and descriptions against municipal defect standards. Includes one-click test presets (*Load Real Pothole Photo*, *Load Severe Crater Photo*, *Load Flooding Photo*, and *Load Spam/Selfie Photo*). Non-hazard images trigger an inline moderation rejection card (`#A51C30`).

### City Dispatch & Admin Dashboard (`City Dispatch Dashboard`)
- **Operations Telemetry Bar**: Real-time tabular metrics for *Total Citizen Reports*, *Active Hazard Clusters*, *Critical Priority Count* (Urgency > 70), and *Resolved Today*.
- **Grouped Clusters View (Recommended)**:
  - Ranks incident clusters by **Dynamic Urgency Score ($1\text{–}100$)**:
    $$\text{Urgency} = \min\left(100,\ \text{round}\left(\text{BaseScore} \times \left(1 + \log_2(N)\right) + \text{BurstBonus}\right)\right)$$
  - Flags clusters receiving $3+$ rapid reports with a **Critical Hazard Spike** badge (`#A51C30`).
  - **AI Municipal Dispatch Synthesis Brief**: Generates directional context, landmark references, progression notes, recommended public works squad, heavy equipment checklist, and immediate safety mitigation directives.
  - **Embedded 360° Street View Verification**: Toggleable 360° panorama inside each cluster card for remote field assessment before rolling trucks.
  - **Interactive Dispatch & Simulation**: Deploy specialized squads via the **Crew Dispatch Modal**, resolve clusters, or click **Simulate Citizen Spike (+1)** to test real-time urgency escalation.
- **Raw Feed View**: Searchable, filterable chronological table of all individual citizen submissions and verification statuses.

---

## 3. Tech Stack

- **Frontend Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling & Design System**: Tailwind CSS v4 (`#FAFAFA` canvas, `#A51C30` emergency crimson, `#F4BB44` warning amber, `#1B1212` structural ink, `Plus Jakarta Sans` & `IBM Plex Mono` tabular numerals)
- **Geospatial & Street View**: Google Maps JavaScript API (`@vis.gl/react-google-maps`, `AdvancedMarker`, `StreetViewPanorama`, `StreetViewService`)
- **Icons**: Lucide React (`lucide-react`)
- **CI/CD & Containerization**: GitHub Actions (`.github/workflows/deploy.yml`), Docker (Node 22 Alpine + Nginx Alpine), Vercel (`vercel.json`)

---

## 4. Setup & Installation

### Prerequisites
- **Node.js** `>= 20.x` and **npm** `>= 10.x`
- A **Google Maps Platform API Key** with the **Maps JavaScript API** enabled.

### Step-by-Step Local Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Kazuh1rosh1/CIVICFIX.git
   cd CIVICFIX
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Copy `.env.example` to `.env` and add your Google Maps Platform API key:
   ```bash
   cp .env.example .env
   ```
   Update `.env`:
   ```dotenv
   VITE_GOOGLE_MAPS_API_KEY="YOUR_GOOGLE_MAPS_API_KEY"
   ```

4. **Start the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Type-Check & Build for Production**
   ```bash
   npm run lint
   npm run build
   npm run preview
   ```

---

## 5. Usage Guide

1. **Evaluating the City Dispatch Dashboard**:
   - Launch the app to inspect the pre-loaded **5th Ave & Elm St** pothole cluster (4 grouped reports, **Urgency 88/100**, *Critical Hazard Spike*).
   - Pan and rotate the embedded **360° Live Street View** panel or expand the **Citizen Evidence Feed** tray to inspect individual citizen photos and tire-damage logs.
   - Click **Simulate Citizen Spike (+1)** to watch the Dynamic Severity Engine recalculate urgency and update the AI Dispatch Brief in real time, or click **Dispatch Crew** to assign an asphalt response unit.
2. **Testing Citizen Reporting & Duplicate Interception**:
   - Switch to **Report a Hazard** in the top navigation bar.
   - Select **5th Ave & Elm St** (with category *Pothole*) to trigger the **Live Duplicate Interception Banner** (`#F4BB44`). Click **Confirm / +1 This Issue** to corroborate the cluster.
   - Click **⚠️ Load Spam/Selfie Photo** under Quick Test Photos to test the **AI Moderation Rejection** workflow (`#A51C30`).

---

## 6. License & Terms

- Licensed under the **MIT License** — see [`LICENSE`](./LICENSE) for full details.
- All sample hazard illustrations in `src/utils/sampleImages.ts` are original inline SVG vector graphics created for this project.
- Google Maps and Street View features are subject to the [Google Maps Platform Terms of Service](https://cloud.google.com/maps-platform/terms).

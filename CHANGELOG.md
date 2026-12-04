# Changelog

All notable changes to **CivicFix** ([`Kazuh1rosh1/CIVICFIX`](https://github.com/Kazuh1rosh1/CIVICFIX)) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-12-04

### Added
- **Citizen Hazard Reporting Portal**:
  - Support for four core municipal hazard categories: *Pothole*, *Broken Streetlight*, *Fallen Debris*, and *Drainage/Flooding*.
  - Interactive GIS Cross-Street Grid synced with a 2D Vector Google Map (`AdvancedMarker`) and live **360° Google Street View Panorama** (`StreetViewPanorama` + `StreetViewService`).
  - Live Duplicate Interception Banner (`#F4BB44`) when selecting a location with open reports, enabling one-click **Confirm / +1 This Issue** corroboration or independent submission.
  - Multimodal AI Spam & Defect Moderation with instant demo test presets (*Real Pothole*, *Severe Crater*, *Drainage/Flooding*, and *Spam/Selfie* rejection).
- **City Dispatch & Operations Command Dashboard**:
  - Real-time KPI telemetry bar with tabular numerals for *Total Reports*, *Active Clusters*, *Critical Priority Count*, and *Resolved Today*.
  - **Grouped Clusters View**: Dynamic Urgency Score ($1\text{–}100$) computed via logarithmic report corroboration and burst spike bonus ($\text{BaseScore} \times (1 + \log_2(N)) + \text{BurstBonus}$).
  - **AI Municipal Dispatch Synthesis Brief**: Automated directional context, landmarks, escalation analysis, public works crew recommendations, equipment packages, and immediate traffic mitigation directives.
  - Embedded **360° Live Street View** toggle inside every incident cluster card for remote dispatcher field verification.
  - Interactive **Crew Dispatch Modal**, **Simulate Citizen Spike (+1)** trigger, and **Raw Feed View** with search and category filters.
- **GitHub Release & Deployment Suite**:
  - Automated GitHub Actions CI & GitHub Pages deployment pipeline (`.github/workflows/deploy.yml`).
  - Multi-stage production `Dockerfile` (Node 22 + Nginx Alpine) for Google Cloud Run and container platforms.
  - `vercel.json` configuration for zero-config Vercel static deployment.
  - In-app **GitHub Release & Deploy Modal** linked directly to `https://github.com/Kazuh1rosh1/CIVICFIX`.

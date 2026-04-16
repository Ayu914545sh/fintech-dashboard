# Fintech Investment Dashboard

A highly interactive and data-rich web dashboard designed for investors and corporates. This project simulates complex backend infrastructure entirely on the frontend, featuring dynamic recommendations, realistic simulated latency handling, state management, and bespoke UI styling.

## Overview

This project was built under the constraint of **Zero Backend APIs**. All data fetches, filters, sorting heuristics, and scoring systems are processed dynamically with artificial network delays through local data lakes to accurately mirror production frontend experiences.

### Key Features
- **Investor & Corporate Portals**: Dedicated modules for exploring specific opportunities or viewing high-level analytical breakdowns.
- **Service-Layer Simulation**: Standardized `dealService` and `investorService` that enforce `300ms` Promise-based delays, guaranteeing robust loading-state testing.
- **Smart Recommendation Engine**: A built in `dealScoring` utility dynamically assigns a "Match Score" out of 100 on every rendering cycle, allowing users to rank the 60+ mock deals based on Risk and ROI affinities.
- **Persistent Interactions**: Simulates basic authenticated actions—favoriting deals persists directly onto Browser `localStorage` via the "My Interests" system.
- **Heavy Data Vis**: Deploys `Recharts` for interactive Pie, Bar, and multi-node Line models monitoring projected deal ROI and aggregate funding.
- **Modern Bespoke UI**: Designed entirely without framework boilerplate like Tailwind. Employs pure modular CSS logic enforcing strict Dark Neo-Fintech constraints and layout micro-interactions.

## Architecture

- **Next.js (App Router)**: Core scaffolding, leveraging dynamic routing for the `/deals/[id]` visualization module.
- **Redux Toolkit**: Acts as the global application store intercepting all asynchronous queries and enforcing stable caching to prevent UI-thrashing.
- **Lucide Icons & Recharts**: Provides clean, professional SVG metrics.

## Getting Started

### Installation
1. Clone the repository
2. Install dependencies:
```bash
npm install
```

### Running Locally
To run the development server locally:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

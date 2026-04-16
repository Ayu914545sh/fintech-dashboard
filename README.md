# Fintech Investment Dashboard

A highly interactive and data-rich web dashboard designed for investors and corporates. This project simulates complex backend infrastructure entirely on the frontend, featuring dynamic recommendations, simulated latency handling, state management, and bespoke UI styling.

## 1. Architecture Explanation

This project is built on the **Next.js App Router**, maximizing React Server Components capabilities where possible while isolating client-side interactivity correctly. 

- **Frontend Framework**: Next.js 14 utilizing the App Router methodology for heavily structured internal domain routing (`/deals`, `/corporate`, `/interests`).
- **State Management**: **Redux Toolkit** abstracts away the complexity of keeping UI components synchronized with the simulated backend data. This ensures the Dashboard Overview and Deal Explorer always share a single source of truth without passing heavy props around.
- **Styling**: Engineered with **Pure Vanilla CSS Modules** paired with a global CSS variable registry. We avoided heavy utility frameworks (like Tailwind) to ensure the DOM tree remained clean and the layout highly bespoke and handcrafted.
- **Charts**: **Recharts** handles data visualization, providing extremely performant SVG-based React graph components.

## 2. Data Flow Design

Because the assignment specifically requested **No Backend APIs**, all standard networking practices have been flawlessly mirrored on the client:

1. **The Data Lake**: We generated massive local datasets (`deals.json` with 60 entities and `investors.json` with 15 entities) representing the database.
2. **The Service Layer**: Files like `dealService.ts` act as exact 1:1 replicas of an Axios/Fetch service model. They import the raw JSON, apply data manipulations (searches, risk filters, sorting), and then force a **300ms asynchronous Promise resolution delay** to perfectly mimic HTTP network payload constraints.
3. **The Reducer Pipeline**: `dealsSlice.ts` uses Redux Toolkit's `createAsyncThunk`. It dispatches an action to the `dealService`, transitions its state to `loading=true`, awaits the simulated Promise, and finally commits the payload to the persistent Redux store.
4. **The UI Consumption**: The Next.js components listen via `useAppSelector`. When the data finally resolves, the React components re-render smoothly with the newly fetched data.

## 3. Optimization Strategies

Rendering 60+ complex data cards with filtering heuristics can crash browser frames if manipulated poorly. I implemented several crucial optimization routes:

- **Input Debouncing**: Search bars are wrapped in a custom `useDebounce(..., 150ms)` hook. It restricts the app from firing Redux actions upon every keystroke, saving massive amounts of calculation power.
- **Memoization (`useMemo`)**: Financial calculations tracking ROI averages and funding totals are mathematically expensive. They are wrapped in `useMemo` so they only recalculate when the exact Redux payload changes, not when internal React parent components re-render visually.
- **Client-Side Recommendation Offloading**: The Deal Match rating logic (`dealScoring.ts`) is detached from the API fetch. It generates rankings statically on the client immediately after data ingestion, heavily saving 'backend' calculation loops.

---

## Deployment Links
- **Vercel Deploy**: [https://fintech-dashboard-ashy.vercel.app](https://fintech-dashboard-ashy.vercel.app)

## Getting Started Locally

```bash
# 1. Install dependencies:
npm install

# 2. Run the development environment:
npm run dev
```
Navigate to [http://localhost:3000](http://localhost:3000) to view the application locally.

# Repo Context — The Technical Translator

Summary of all 8 reference repositories used to generate course content.

---

## Company Repos (Artemis Analytics)

### artemis-dbt
- **Purpose:** Data transformation layer for the Artemis analytics platform
- **Tech Stack:** dbt (SQL + Jinja2), Snowflake data warehouse
- **Architecture:** 6,600+ files — models (staging, facts, dimensions, metrics), macros (reusable SQL), schema YAML files
- **Key Files:**
  - `models/__global__schema.yml` — Global column definitions (fee metrics, revenue types)
  - `macros/upack/unpack_json_array.sql` — Jinja2 macro for dynamic SQL generation
  - `dbt_project.yml` — Project config (materialization, vars, seeds)
- **Role in Pipeline:** Transforms raw blockchain data (from Flipside, Dune, Goldsky) into structured analytics tables

### artemis-backend (gokustats-back-end)
- **Purpose:** Django REST API serving analytics data to the frontend dashboard
- **Tech Stack:** Python, Django, PostgreSQL + Snowflake, Heroku deployment
- **Architecture:** 2,694 files — Django apps, URL routing (v1/v2), middleware stack, auth layers
- **Key Files:**
  - URL routing files (urls_v1.py, urls_v2.py)
  - Auth middleware (multi-tier: API keys, JWT, session)
  - Django models (ORM mapping to database tables)
  - Middleware stack (Sentry, Datadog, request tracing)
- **Role in Pipeline:** Serves transformed data from Snowflake/PostgreSQL via REST APIs

### artemis-frontend (artemis-dashboard-frontend)
- **Purpose:** Customer-facing analytics dashboard
- **Tech Stack:** React/Next.js, TypeScript
- **Architecture:** 1,715 files — pages, components, hooks, API integration
- **Key Files:** Component structure, state management patterns, API fetching hooks
- **Role in Pipeline:** Displays charts, tables, metrics from the backend API

### How They Connect
```
Raw Blockchain Data
       ↓
   artemis-dbt (transforms with SQL + Jinja2)
       ↓
   Snowflake / PostgreSQL
       ↓
   artemis-backend (serves via Django REST API)
       ↓
   artemis-frontend (displays in React dashboard)
```

---

## Personal Repos (Anthony Lin)

### artemis-dcf-calculator
- **Purpose:** Interactive DCF (Discounted Cash Flow) valuation calculator
- **Tech Stack:** Vite + React 19 + TypeScript, Tailwind CSS, SWR for data fetching
- **Key Files:**
  - `src/App.tsx` — Main state orchestration with useState hooks
  - `src/lib/dcf.ts` — Core DCF engine (calculateDCF, getGrowthRate, sensitivity matrix)
  - `src/lib/tickers.ts` — Artemis-supported ticker list
  - `src/hooks/useArtemisFinancials.ts` — SWR hooks for Artemis financial data
- **Data Source:** Artemis data-svc API (prices, income statements, balance sheets, cash flows)
- **Architecture:** Two-phase revenue model with Gordon Growth terminal value

### artemis-mstr-calculator
- **Purpose:** MicroStrategy BTC Treasury calculator with coverage analysis
- **Tech Stack:** Vite + React 18 + TypeScript, Tailwind CSS, SWR
- **Key Files:**
  - `src/App.tsx` — Calculator logic with DebtItem/PrefItem interfaces, INITIAL_DEBT/INITIAL_PREF arrays
  - `src/hooks/useMSTRData.ts` — BTC price/holdings from MicroStrategy API
  - `src/hooks/usePreferredPrices.ts` — Yahoo Finance preferred stock prices
  - `src/lib/constants.ts` — Coverage thresholds, preferred yields, API endpoints
- **Features:** 4 tabs (MSTR/Strive calculators + sensitivity), editable totals, live preferred prices

### DAT-Monitor
- **Purpose:** Digital Asset Treasury monitoring dashboard (tracks public company crypto holdings)
- **Tech Stack:** Vanilla JavaScript ES modules (no build tools), Python scraper
- **Key Files:**
  - `js/app.js` — Hash-based router with switch statement
  - `js/services/data-store.js` — Central state management
  - `js/services/api.js` — Artemis + CoinGecko API with fallback chain
  - `scraper/parser.py` — Keyword-scoring classifier (SHARE_BUYBACK vs TOKEN_HOLDING)
  - `scraper/config.py` — Keywords, HoldingClassification enum
- **Architecture:** No build tools, ES modules, hash-based routing, ApexCharts for visualization

### Dat-partnership-map
- **Purpose:** Interactive map of DAT (Digital Asset Treasury) DeFi partnerships
- **Tech Stack:** Single HTML file with React via CDN + Babel
- **Key Files:**
  - `index.html` — Complete app: partnership data, filtering by token (ETH/SOL/HYPE), category grouping
- **Notable:** Uses `useMemo` for filtered/grouped views, inline partnership database (~50 entries)

### artemis-seo-engine
- **Purpose:** SEO content generation engine for Artemis
- **Tech Stack:** FastAPI (Python backend) + Next.js (frontend)
- **Key Files:** FastAPI routes, SQLAlchemy models, Next.js pages
- **Architecture:** Backend generates SEO content, frontend serves it

---

## Project Progression (September 2025 → February 2026)

1. **Dat-partnership-map** — Simplest: single HTML file, React via CDN, hardcoded data
2. **DAT-Monitor** — Full-stack vanilla JS: routing, state, scraper, API fallbacks, no build tools
3. **artemis-dcf-calculator** — Modern React: Vite, TypeScript, SWR, complex financial calculations
4. **artemis-mstr-calculator** — Evolved: multi-tab, live API data, sensitivity analysis, editable inputs
5. **artemis-seo-engine** — Backend + frontend: FastAPI + Next.js, database models, API design

This progression shows growth from "single file, hardcoded data" to "multi-service architecture with live data."

# Automation Projects Dashboard

An interactive dashboard for exploring and analyzing over 500 automation projects. It includes key performance metrics, a filterable data explorer, rich visualizations, a hardware-accelerated scroll background, and functionality to export data into a standalone HTML file.

## Table of Contents
- [Directory Structure](#directory-structure)
- [Directories & Files](#directories--files)
  - [Root Directory](#root-directory)
  - [src/ (Source Code)](#src-source-code)
  - [public/ (Static Assets)](#public-static-assets)
- [Usage Notes](#usage-notes)
- [Best Practices for Contributing](#best-practices-for-contributing)

---

## Directory Structure

```text
automation-projects-dashboard/
├── public/
│   ├── frames/
│   │   └── ezgif-frame-*.jpg
│   ├── automation_projects.csv
│   ├── rpa_database_2026.csv
│   └── dataStream.js
├── src/
│   ├── App.tsx
│   ├── data.ts
│   ├── exporter.ts
│   ├── index.css
│   ├── main.tsx
│   └── ScrollBackground.tsx
├── .env.example
├── .gitignore
├── index.html
├── metadata.json
├── package-lock.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Directories & Files

### Root Directory
**Purpose:** Contains the core configuration files for the build environment, dependencies, TypeScript compiler, and Vite development server.

| File | Description | Dependencies |
|------|-------------|--------------|
| `package.json` | Defines project metadata, NPM scripts (`dev`, `build`, `lint`), and manages dependencies like React, Vite, TailwindCSS, and Framer Motion. | N/A |
| `vite.config.ts` | Configuration for the Vite bundler, defining the local dev server and React plugins. | Relies on `package.json` for Vite plugins. |
| `tsconfig.json` | Configures the TypeScript compiler options for strict typing across the codebase. | Applied to all `.ts` and `.tsx` files in `src/`. |
| `index.html` | The main HTML template. It serves as the single-page application entry point where Vite injects the React DOM. | Mounts `src/main.tsx` inside the `#root` div. |
| `metadata.json` | Internal configuration/metadata defining project capabilities. | N/A |
| `.env.example` | Template for required environment variables. | N/A |

### `src/` (Source Code)
**Purpose:** Contains the entire front-end React codebase. This includes all UI components, state management, styling, and application logic.

| File | Description | Dependencies |
|------|-------------|--------------|
| `App.tsx` | The monolithic core React component containing the dashboard layout, tabs, KPI cards, tables, and modal viewports. | Uses `data.ts`, `ScrollBackground.tsx`, `index.css`, and Framer Motion. |
| `ScrollBackground.tsx` | Renders a fluid, canvas-based background animation that responds to the user's scroll position. | Consumes images from `public/frames/`. |
| `main.tsx` | The React bootstrap file that mounts the `<App />` into the DOM. | Renders into `index.html`. |
| `index.css` | Global stylesheet integrating Tailwind CSS directives and custom utility classes. | Used across all components. |
| `data.ts` | Defines TypeScript interfaces (e.g., `Project` model) for structural typing of the project records. | Used strictly for type-checking in `App.tsx`. |
| `exporter.ts` | Houses logic (e.g., `generateSingleHTML`) for compiling filtered dataset subsets into downloadable static HTML or CSV files. | Executed via export actions inside `App.tsx`. |

### `public/` (Static Assets)
**Purpose:** Hosts static files that do not require processing by Vite's bundler. These files are served directly at the root URL path.

| File/Directory | Description | Dependencies |
|----------------|-------------|--------------|
| `frames/` | Directory containing over a hundred sequentially numbered images (`ezgif-frame-001.jpg`, etc.). | Preloaded and drawn onto the canvas in `ScrollBackground.tsx`. |
| `automation_projects.csv` | Primary dataset containing hundreds of project records. | Fetched and parsed by `dataStream.js`. |
| `rpa_database_2026.csv` | Secondary/legacy dataset available for processing. | Fetched and parsed by `dataStream.js`. |
| `dataStream.js` | The telemetry pipeline engine. Simulates live data ingress and acts as an optimized CSV parser for the vendor spreadsheets. | Consumed asynchronously by `App.tsx` on mount. |

---

## Usage Notes

### Environment Setup
1. Ensure you have **Node.js** (v18+) installed.
2. Clone the repository and install dependencies using `npm install`.
3. If necessary, duplicate `.env.example` into a local `.env` file to configure specific environment variables.

### Running Locally
To spin up the development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
The application will default to `http://localhost:3000`. 

### Production Build
To create a minified, optimized production bundle:
```bash
npm run build
```
Vite will output the compiled application into a `dist/` directory.

### UI & Animation Notes
- **Framer Motion** is used extensively to provide hardware-accelerated animations on the Dashboard KPI cards, tab switching, and modal drop-ins. 
- Ensure that you are cautious with DOM nesting in `App.tsx`, as invalid JSX structures within `AnimatePresence` or nested `<motion.div>` tags can cause severe compilation errors.
- **Client-Side Only**: This repository operates strictly on the client side. Data virtualization is banned; instead, the table utilizes standard array slicing techniques (pagination) to maintain high performance.

---

## Best Practices for Contributing

> [!WARNING] 
> **JSX Structural Integrity**: When modifying `App.tsx`, pay extremely close attention to the balance of your `<div>`, `<motion.div>`, and `<>...</>` tags. Due to the monolithic nature of the file, a single unbalanced tag can break the entire component tree.

1. **Keep Vocabulary Accessible**: Avoid overly technical terms in the UI. For instance, prefer "Live Data" over "Telemetry" and "Diagnostics" over "System Check" to maintain user-friendly navigation.
2. **Prioritize Aesthetics**: This dashboard emphasizes modern visual excellence. Ensure any new components respect the existing Tailwind classes, dark mode configurations, glassmorphism aesthetics, and hover micro-interactions.
3. **Strict Client-Side Operations**: Do not introduce any server-side rendering logic or backend endpoints. All CSV parsing, downloading, filtering, and state management must remain safely in the browser.
4. **TypeScript Definitions**: When introducing new data structures, ensure they are properly documented with TypeScript interfaces inside `src/data.ts`.
5. **No Data Virtualization**: For any new lists or tables, do not use packages like `react-window`. Utilize standard pagination logic.

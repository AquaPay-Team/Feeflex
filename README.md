# FeeFlex Frontend

EdTech + FinTech web platform connecting students/parents, tutors, coaching institutes, and platform administrators.

## Tech Stack

- React.js (ES6+ JavaScript, `.jsx` / `.js`)
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React

## Architecture

FeeFlex follows a **Feature-Based Modular Architecture** with clear separation of concerns:

- `src/components/`: Globally reusable UI, form, navigation, feedback, and common components.
- `src/layouts/`: Portal and public page shell layouts (`Public`, `Auth`, `Dashboard`, `Parent`, `Tutor`, `Institute`, `Admin`).
- `src/features/`: Domain-isolated business modules (e.g., `authentication`, `tutor-discovery`, `payments`, `installments`, `settlements`).
- `src/pages/`: Route-level page entry folders grouped by portal (`public`, `auth`, `parent`, `tutor`, `institute`, `admin`).
- `src/routes/`: Centralized routing configuration, guards, and router setup.
- `src/services/`: Base API client, endpoint definitions, and domain service modules.
- `src/hooks/`, `src/context/`, `src/constants/`, `src/utils/`, `src/helpers/`, `src/data/`, `src/config/`, `src/styles/`: Shared cross-cutting infrastructure.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview production build

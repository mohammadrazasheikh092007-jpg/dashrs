# DashRS - Portfolio Dashboard Foundation

DashRS is a modern, premium, full-stack portfolio dashboard build with **React (Vite)**, **Tailwind CSS v4**, **React Router v6**, and **Framer Motion**. It features a glassmorphic interface, dynamic dark/light theme options, responsive sidebar navigation, and modular files built for expansion.

## Tech Stack
- **Frontend Core**: React 19 (Vite)
- **Styling**: Tailwind CSS v4 (native `@tailwindcss/vite` configuration)
- **Routing**: React Router Dom v6
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Class Utilities**: `clsx`, `tailwind-merge`

## Folder Structure
```
dashRS/
├── index.html              # Main HTML entry point
├── package.json            # Configuration and script files
├── vite.config.js          # Vite config with Tailwind v4 setup
└── src/
    ├── App.jsx             # React Router routing manager
    ├── index.css           # Tailwind CSS directives and custom variables
    ├── main.jsx            # React root mount entry point
    ├── components/         # Reusable UI components (Sidebar, Navbar)
    ├── contexts/           # State contexts (ThemeContext for theme persistence)
    ├── hooks/              # Custom React hooks (useTheme)
    ├── layouts/            # Layout shells (MainLayout with sidebar drawer)
    ├── pages/              # Dashboard pages (Dashboard, Projects, Analytics, Settings)
    └── utils/              # Development helper functions (cn class merger)
```

## Running the Project

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) (v18+ recommended) and `npm` installed on your machine.

### Installation
Once Node.js is installed, navigate to the project directory in your terminal and run:
```bash
npm install
```

### Run Local Development Server
To launch the hot-reloading development server locally:
```bash
npm run dev
```

### Build Production Bundle
To build the compiled, optimized static bundle for deployment:
```bash
npm run build
```
This will compile assets into the `dist/` directory, ready to be served by Node.js/Express, Netlify, Vercel, or Firebase hosting.

---

## Future Integrations Outline
This foundation was built to scale into a full-stack system:
1. **Node.js & Express**: Connect to backend controllers by mapping fetch/axios endpoints in `src/pages/Settings.jsx` or creating a unified service client.
2. **MongoDB**: Store project items and traffic logs in Atlas. Use Express Mongoose controllers to feed data to `/api/projects`.
3. **Firebase Auth**: Integrate dynamic login/logout structures utilizing client tokens on top of routes.

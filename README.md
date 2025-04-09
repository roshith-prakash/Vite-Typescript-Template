# ⚡ React + Vite + TypeScript Starter Template

A modern and lightweight starter template for building React applications using [Vite](https://vite.dev/) and TypeScript, bundled with a carefully selected stack of essential libraries and tools.

---

## ✨ Features

- ⚡ **Vite** – Blazing fast build tool for modern web projects.
- ⚛️ **React** – Component-based UI library.
- 🧠 **TypeScript** – Static typing for safer and scalable development.
- 📡 **Axios** – Promise-based HTTP client.
- 🔄 **TanStack Query** – Powerful data fetching and caching.
- 💨 **Tailwind CSS** – Utility-first CSS framework.
- 🧩 **ShadCN** – Beautifully styled UI components built on Radix UI.
- 🧭 **React Router DOM** – Declarative routing for React apps.

---

## 📦 Preinstalled Packages

| Package                 | Purpose                            |
| ----------------------- | ---------------------------------- |
| `axios`                 | For HTTP requests                  |
| `@tanstack/react-query` | Data fetching, caching, mutations  |
| `tailwindcss`           | Utility-first CSS styling          |
| `shadcn/ui`             | Pre-built accessible UI components |
| `react-router-dom`      | Routing between pages/components   |

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/roshith-prakash/Vite-Typescript-Template.git
cd vite-typescript-template
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Start Development Server

```bash
npm run dev
# or
yarn dev
```

---

## 🛠️ Available Scripts

| Script    | Description                           |
| --------- | ------------------------------------- |
| `dev`     | Starts local development server       |
| `build`   | Builds the project for production     |
| `preview` | Previews the production build locally |
| `lint`    | Runs ESLint (if configured)           |

---

## 🗂️ Project Structure

```
src/
│
├── assets/         # Static assets like images, fonts, etc.
├── components/     # Reusable UI components
├── data/           # Static or mock data
├── functions/      # Reusable business logic
├── lib/            # ShadCN UI configuration and setup
├── pages/          # Route-level components/pages
├── utils/          # Utility functions and helpers
│
├── App.tsx         # Root component
├── main.tsx        # Entry point
├── index.css       # Global styles (Tailwind base)
├── vite-env.d.ts   # Vite environment typings
```

---

## 📚 Learn More

- [Vite Documentation](https://vite.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Docs](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TanStack Query](https://tanstack.com/query/latest)
- [ShadCN UI](https://ui.shadcn.com/)
- [React Router](https://reactrouter.com/)

---

## 🧪 Optional Enhancements

- Add ESLint + Prettier for linting and code formatting
- Setup absolute imports using `tsconfig.paths.json`
- Add authentication with libraries like `firebase` or `clerk`
- Integrate a global state manager like Zustand or Jotai if needed

---

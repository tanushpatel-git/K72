<!--
  Author: Tanush Patel (urf Tlux)
  Repository: https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react
-->

# React + Vite Starter

A minimal, production‑ready starter template that combines **React** with **Vite**.  
It ships with hot‑module replacement (HMR), a sensible ESLint configuration, and ready‑to‑go scripts for development, building, and previewing.

## ✨ Features

- ⚡️ **Vite** – lightning‑fast dev server and optimized builds
- ⚛️ **React** – latest version with JSX support
- 🔧 **ESLint** – pre‑configured with recommended rules for React
- 📦 **Zero‑config** – start coding immediately; no extra setup required
- 🛠️ **Two official Vite React plugins** available:
  - **[@vitejs/plugin-react]** – uses **Babel** (or **oxc** with `rolldown-vite`) for Fast Refresh
  - **[@vitejs/plugin-react-swc]** – uses **SWC** for Fast Refresh (smaller bundle, faster compile)

## 📦 Plugins Overview

| Plugin | Fast Refresh Engine | Docs |
|--------|--------------------|------|
| `@vitejs/plugin-react` | Babel (or oxc) | <https://github.com/vitejs/vite-plugin-react> |
| `@vitejs/plugin-react-swc` | SWC | <https://github.com/vitejs/vite-plugin-react-swc> |

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.18.0 (see `package-lock.json` for exact engine requirements)
- **npm** (or **yarn** / **pnpm**)  

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/your-repo.git
cd your-repo

# Install dependencies
npm install
# or using Yarn
# yarn install
# or using PNPM
# pnpm install
```

### Development

```bash
npm run dev
```

Open <http://localhost:5173> (or the URL shown in the terminal) to see the app with hot‑module replacement.

### Build for Production

```bash
npm run build
```

The optimized files are emitted to the `dist/` directory.

### Preview the Production Build

```bash
npm run preview
```

Runs a local static server that serves the contents of `dist/`.

## 📐 ESLint Configuration

The template includes a solid ESLint setup for React projects.  
If you plan to ship a production‑grade application, consider enabling **type‑aware linting** with TypeScript:

- Check out the **TypeScript** template: <https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts>
- Add `typescript-eslint` and adjust the config accordingly.

## 🧩 React Compiler (Optional)

The **React Compiler** (aka `@react-compiler/react-compiler`) is **not** enabled by default because it can impact dev and build performance.  
If you need the compiler for its performance gains in production, follow the official guide:

<https://react.dev/learn/react-compiler/installation>

## 📜 Scripts Overview

| Script | Description |
|--------|-------------|
| `dev` | Starts Vite in development mode with HMR |
| `build` | Generates a production‑ready build in `dist/` |
| `preview` | Serves the `dist/` folder locally for testing |
| `lint` | Runs ESLint on the source files |

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to open a pull request or file an issue on the repository.

## 📄 License

This project is licensed under the **MIT License** – see the [LICENSE](LICENSE) file for details.
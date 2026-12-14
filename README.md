# Moto4

Car marketplace front-end (React, Redux Toolkit, MUI, Fluent UI), bundled with [Vite](https://vite.dev).

Originally bootstrapped with Create React App. CRA is deprecated and pins vulnerable tooling
(webpack-dev-middleware 5.x, node-sass/tar), so the project was migrated to Vite.

Requires Node.js 20.19+ or 22.12+.

- `npm start` (or `npm run dev`) - dev server at http://localhost:3000
- `npm run build` - production build into `build/`
- `npm run preview` - serve the production build

If a host (Vercel, Netlify) used the "Create React App" preset, switch it to Vite;
the build command is `npm run build` and the output folder is still `build`.

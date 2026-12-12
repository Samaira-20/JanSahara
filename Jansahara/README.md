# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Added community features

This update adds Blood Donor Finder, Volunteer Portal, Community Help Requests, and Lost & Found pages. Entries are stored in this browser's localStorage for demonstration only; they are not shared with other users or emergency services. A backend and authenticated data service are required for real multi-user use.


## Error Handling

JanSahara includes a reusable Error Boundary component to handle unexpected errors during React component rendering.

### Error Boundary
- Prevents the entire application from crashing due to errors in child components.
- Displays a fallback message when a rendering error occurs.
- Provides a reload button to recover from the error.
- Uses React lifecycle methods to detect and handle errors.

### Production Build

To create an optimized production build, run:

npm run build

To run the project locally:

npm run dev

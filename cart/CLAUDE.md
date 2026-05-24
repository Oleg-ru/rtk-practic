# CLAUDE.md
This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Run Tests**: `npm test` or `npm test -- <test-file>`

## High-Level Code Architecture
- **React Components**: Located in the `src/components` directory.
- **Utility Functions**: Located in the `src/utils` directory.
- **TypeScript Configurations**: Two `tsconfig.json` files are present (`tsconfig.node.json` and `tsconfig.app.json`).
- **Vite Plugins**: Using [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) or [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc).

## ESLint Configuration
- **Type-Aware Linting**: Use `tseslint.configs.recommendedTypeChecked` for basic type-aware lint rules.
- **Strict Type Checking**: Use `tseslint.configs.strictTypeChecked` for stricter rules.
- **Stylistic Rules**: Optionally add `tseslint.configs.stylisticTypeChecked` for stylistic guidelines.
- **React Specific Linting**: Install and configure [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom).

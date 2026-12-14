import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

// ESLint flat config (Next 16 removed `next lint` and .eslintrc support).
const config = [
  ...nextCoreWebVitals,
  {
    ignores: ['.next/**', 'musicanna/**', 'public/**', 'node_modules/**'],
  },
];

export default config;

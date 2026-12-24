import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';

export default [
  { ignores: ['dist', '.astro', 'node_modules', 'test-results', 'playwright-report'] },
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  { rules: { 'no-control-regex': 'off', eqeqeq: ['error', 'smart'], 'no-var': 'error', 'prefer-const': 'error' } },
];

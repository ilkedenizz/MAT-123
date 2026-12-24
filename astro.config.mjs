import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

// GitHub Pages'te site ve alt klasör, .github/workflows/deploy.yml tarafından
// `--site` ve `--base` ile verilir. Yerelde kök adres (/) kullanılır.
export default defineConfig({
  trailingSlash: 'always',
  integrations: [preact()],
  devToolbar: { enabled: false },
});

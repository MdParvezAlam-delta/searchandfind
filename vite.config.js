import { defineConfig } from 'vite';

export default defineConfig({
  // Use the automatic JSX runtime so components don't need `import React`.
  esbuild: { jsx: 'automatic' },
});

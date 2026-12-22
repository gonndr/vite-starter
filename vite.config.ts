import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    mockReset: true,
  },
  plugins: [react()],
  resolve: { tsconfigPaths: true },
});

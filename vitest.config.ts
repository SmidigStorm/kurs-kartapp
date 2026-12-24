import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: { include: ['{contract,backend,frontend}/src/**/*.test.{ts,tsx}'] },
});

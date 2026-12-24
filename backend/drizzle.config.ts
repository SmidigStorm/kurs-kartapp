import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite',
  schema: './src/incidents/table.ts',
  out: './drizzle',
});

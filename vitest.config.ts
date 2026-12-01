import { defineConfig } from 'vitest/config'

// The balance simulation is slow and only prints stats, so it runs only via `npm run balance`.
export default defineConfig({
  test: {
    include: process.env.BALANCE ? [process.env.BALANCE_FILE ?? 'tests/balance.sim.test.ts'] : ['tests/**/*.test.ts'],
    exclude: process.env.BALANCE ? [] : ['tests/**/*.sim.test.ts', 'node_modules/**'],
  },
})

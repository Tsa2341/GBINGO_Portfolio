import { defineConfig, devices } from "@playwright/test";

const port = 3200;
const testDb = process.env.E2E_DB_NAME ?? "gbingo_test";

export const e2eEnv = {
  E2E_DB_NAME: testDb,
  NEXT_DIST_DIR: ".next-e2e",
  DATABASE_URL: process.env.E2E_DATABASE_URL ?? `postgres://${process.env.USER}@localhost:5432/${testDb}`,
  PAYLOAD_SECRET: "e2e-secret-not-for-production-0123456789",
  ADMIN_EMAIL: "e2e-admin@example.test",
  ADMIN_PASSWORD: "e2e-admin-password-123",
  NEXT_PUBLIC_SITE_URL: "https://www.example.test",
  NEXT_PUBLIC_GA_ID: "G-E2ETEST000",
  NEXT_PUBLIC_GTM_ID: "",
  NEXT_PUBLIC_CLARITY_ID: "",
  NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: "e2e-google-verification",
  S3_BUCKET: "",
  EMAIL_PROVIDER: "",
};

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] }, testIgnore: /mobile\.spec\.ts/ },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /mobile\.spec\.ts/ },
  ],
  webServer: {
    command: `pnpm test:e2e:db && pnpm build && pnpm start -p ${port}`,
    url: `http://localhost:${port}`,
    timeout: 300_000,
    reuseExistingServer: false,
    env: e2eEnv,
  },
});

import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  fullyParallel: false,
  timeout: 45000,
  use: { baseURL: "http://localhost:3107", channel: "chrome", headless: true },
  // Isolate production verification from the user's running development server.
  webServer: {
    command: "npm exec -- serve out -l 3107",
    url: "http://localhost:3107",
    reuseExistingServer: false,
    timeout: 30000,
  },
  reporter: "list",
});

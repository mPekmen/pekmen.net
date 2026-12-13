import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4385";

export default defineConfig({
  testDir: "./tests/browser",
  workers: 1,
  forbidOnly: true,
  reporter: "list",
  use: {
    baseURL,
    channel: "chrome",
    serviceWorkers: "block",
    actionTimeout: 5000,
  },
  webServer: {
    command: "node tests/browser-server.mjs",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60000,
  },
});

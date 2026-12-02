import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    // SUT: Website Toko Roti (Laravel). Jalankan dengan: php artisan serve
    baseUrl: 'http://localhost:8000',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 8000,
    video: true,
    screenshotOnRunFailure: true,
    retries: { runMode: 1, openMode: 0 },
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
  },
});

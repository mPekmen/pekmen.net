# Browser regression tests

Run `npm ci`, `npm run build`, then `npm run test:browser` with Node 22 or newer and Google Chrome installed. Rebuild after changing the site. The GitHub Actions Ubuntu runner supplies Chrome.

Playwright starts the built Worker on 127.0.0.1:4385 using Wrangler in local mode. A fresh directory under ignored `test-results/` contains a test-only configuration and a D1 database initialized from the Studio migrations. The server does not copy .dev.vars or use the deployed database. No development server is needed.

The suite blocks external browser requests and real API calls. Contact delivery is simulated. Booking uses a fixed browser date and the offline schedule, stopping at validation. No email or calendar event is created.

To run one scenario after building, use `npm run test:browser -- --grep "tr mobile"`. For layout failures, the test step identifies the sitemap path and the test name gives the viewport width.

# Studio website operations

## Local setup

Use Node 26 and npm. Keep the environment file private. No credentials are needed to explore the site locally.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. Copy .env.example to .env.local only for overrides. Use test data. Local enquiries are stored in data/enquiries.sqlite by default. Set BTB_DATA_DIR to a private absolute folder outside any web root or shared drive before collecting personal data. Run `node scripts/enquiries.mjs` to list local records or supply a reference to read one. Protect the output.

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install firefox webkit
npm test
node scripts/check-update.mjs
```

Install Chrome and Edge separately. The main Chrome tests use a temporary SQLite directory with mail disabled. They cover all public pages, accessibility, menus, gallery, film, forms, package choices, rate limiting and offline behavior. The worker upgrade test uses an isolated local fixture.

For the browser matrix, run `npm run start -- --hostname 127.0.0.1 --port 3234` after building. In another terminal run `node scripts/check-release.mjs`. Set REVIEW_URL to the test origin and ENGINES to a comma separated subset of chrome,edge,firefox,webkit as needed. The install check uses `node scripts/check-install.mjs` with REVIEW_URL set to the same origin. Use test origins only. It installs and removes the app in disposable browser profiles. For a protected deployment, supply REVIEW_COOKIE as a temporary private curl cookie jar for that exact host. Never commit it. Test physical iOS separately.

## Hosted preview

The Next.js app uses the App Router, Node functions, npm ci and npm run build. Vercel handles the output directory. Use a separate protected review project and verify its target before sharing. Vercel can mark the first deployment of a new project as production. Inspect the deployment target and aliases. Keep the review toolbar disabled to avoid injecting a script outside the site policy. No client domain is needed. Never promote the preview or change DNS without approval.

When VERCEL_ENV is preview the booking page labels the form for sample data. The server checks the same fields, origin, request size, service and duration as the real form. A valid request returns a test reference without writing personal information or sending mail. Do not enter real contact data. Search indexing is disabled on preview builds.

## Production gate

1. Supply a dedicated, managed PostgreSQL database in the production environment. Use a trusted TLS certificate and a pooled endpoint. Run [schema.sql](schema.sql) as the database owner. Give the application only the necessary select, insert and notification update privileges. Keep tables outside any publicly exposed data API.
2. Configure DATABASE_URL as a private production secret. Hosted submissions fail closed without storage. SQLite is for local use only. The server calculates package prices and limits stored submissions to four per email per fifteen minutes and sixty total per minute.
3. Provide SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and SMTP_FROM through the host. Use an authenticated sender with TLS. The address in content/site.ts receives notifications. Without mail credentials, durable storage still records enquiries. Monitor pending, disabled and failed notifications. Confirm ownership, retention, deletion, backups and incident procedures.
4. Test the real database and sender on an isolated staging service with approved test recipients. Verify a reference, the stored amount, failure recovery and delivery before enabling public traffic. Match the function region to the database. Configure platform request limits. The content policy restricts external resources and frames but permits inline framework scripts and styles.
5. Confirm prices, terms, response times, role availability, campaign figures, client permissions, media rights and cofounder copy. Verify the public domain and intended canonical URLs. Check physical Safari and Android before launch. Keep an approved earlier deployment for rollback.

## App installation and updates

On HTTPS in Chrome or Edge, use the install action in the address bar or the site footer when offered. In Safari on iPhone, choose Share, Add to Home Screen, then Open as Web App when available. Preview access may require Vercel sign in. Use the final approved origin for customer installations.

The worker checks online content first. Immutable Next assets use the cache first. Named public pages can be reopened offline after a controlled visit. The offline page handles unavailable navigation. Forms need a connection and submissions are never queued. The worker skips API calls, video ranges, server component requests and non GET requests. Bump the cache name in public/sw.js and the test expectation in tests/install.spec.ts when changing the cache policy. Close older tabs to activate an update. The worker clears only its own older caches.

## Content checks

The service descriptions, contact channels, headline figures and client quotations follow the [agency website](https://www.behindthebuild.in/). Performance figures are studio claims. Nikhil Vinay Morampudi identified himself as a cofounder in a [public LinkedIn launch post visible in the activity feed](https://se.linkedin.com/in/swati-bhattu). A [Consistency.AI announcement in a public professional feed](https://in.linkedin.com/in/revanth-konakalla-035a8331b) describes his social media role. These are reposted activity feeds and may require login. No portrait or additional founder names were inferred.

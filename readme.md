# Nishant Creations

## Accounts and studio content

Install dependencies with `npm ci`. Add the account settings from [.env.example](.env.example) to `.env.local` and your deployment’s encrypted environment. Existing ticketing, payment, and submission settings are separate.

- **MongoDB** – Use the Atlas connection string for a rotated database password. Grant the database user read and write access to `MONGODB_DB`, including index creation. The app uses transactions on a replica set to keep account records consistent.
- **Origin and signing secret** – Set `BETTER_AUTH_URL` to the public HTTPS origin in production and the exact origin used locally. Generate a unique secret with `openssl rand -hex 32`.
- **Email** – Verify a sender domain in Resend. Set `RESEND_API_KEY` and `AUTH_EMAIL_FROM` to the sending key and an address on that domain. This is optional and enables email verification and password reset. Without an email sender, password registration can still be used for ordinary accounts. Automatic Google linking and studio access require a verified email.
- **Google** – Create a web OAuth client and set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. Register `https://nishantcreations.com/api/auth/callback/google` as an authorized redirect URI, and `http://localhost:3000/api/auth/callback/google` for local testing. Set the OAuth consent screen audience for the intended users.
- **Administrators** – Admin accounts live in a separate store (`studioUser`) from website users and cannot be created through any web form. Seed the single administrator once with `npm run seed:admin` (prompts for email and a hidden password; nothing is stored in env files or printed). The command refuses to run again. Sign in at the unlisted `/studio-access/login` page.

Run `npm run dev` for local development or `npm run build` to check the production build. Visitors can browse without an account. Same-email Google sign-in links to an existing verified account if Google hosts the mailbox. When Google uses an externally hosted address, sign in with the site password and connect Google from `/account` once. Both methods then use the same profile.

The studio editor manages navigation, homepage and main page copy, project pages, book records, team, distribution partners, event copy, and legal pages. Changes are validated and published from the studio dashboard. Built-in content stays in place until replaced, and the editor can restore the built-in version. Changes to external sites, app code, account permissions, ticket inventory, payment prices and provider credentials are managed in their respective systems.

## Requests and catalogue

- `/contact` opens support tickets for signed-in visitors. They can see and reply to their own conversations from their account. The Studio dashboard can reply and update ticket status.
- `/submissions` explains the publishing process. `/submit/form` sends the entry directly to the Studio manuscript inbox. Authors can follow review status and replies in their accounts.
- `/catalogue` and `/catalogue/[id]` render the book data from the content editor. `/products` links to the product pages, including the existing Explore and Cozy Colony routes. The existing `/books` bookstore redirect is preserved.

GitHub holds the source, and Vercel runs the existing Next.js application. The inboxes use the existing MongoDB and in-app replies, so they don’t require a separate help desk, mail queue, or hosting service.


## Content management

Books, projects, product pages, team members, partners and all website copy are stored in MongoDB and edited from the admin panel (`/admin`). Run `npm run seed:content` once to import the starting content from `scripts/seed/content.json`; it never overwrites existing records.

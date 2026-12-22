# Jeet Padia — Freelance Portfolio V2

A single-page Next.js App Router portfolio with a React repair lab and a MongoDB-backed contact form.

## Local development

Use Node.js 22 and npm. Install the dependencies with `npm ci`. If you already have a MongoDB connection string in `.env`, keep it. For a fresh checkout, copy `.env.example` to `.env` and set `MONGODB_URI`.

Run `npm run dev` and open [localhost:3000](http://localhost:3000).

## Let’s Talk

The form sends JSON to `POST /api/contact`. The server validates the fields and inserts one document into the `enquiries` collection with `name`, `email`, `service`, `projectLink`, `message` and a server-generated `createdAt` date. The form clears after an acknowledged write. Visitors can also use the direct email link. The form does not send email notifications.

- `MONGODB_URI` is the preferred connection string. The original `MONOGO_URI` spelling also works.
- The database name comes from `MONGODB_DB` if set, then the URI path, then the default `portfolio`.
- Keep these settings server-side. Leave `.env` out of version control.
- The database account needs permission to insert into the chosen collection. The server must be able to reach the cluster.

## Checks

- `npm test` exercises the route with mocked writes, including invalid input and database failures.
- `node --env-file=.env scripts/check-db.js` pings the configured database without writing any documents.
- `npm run build` creates a production build. Run `npm start` to preview it.

## Deploy to Vercel

Choose the Next.js framework preset and use the default build and output settings. Clear any previous static-site overrides for the build command and the `public` output directory. Set the MongoDB environment variables in the project settings before deploying.

## Editing the portfolio

- `app/page.jsx` contains the sections, services, projects and contact links.
- `app/components/` contains the header, interactive repair lab and contact form.
- `app/layout.jsx` defines the page metadata. The styles are in `app/globals.css`.
- `lib/enquiry.js` defines service options, field limits and validation.
- `app/api/contact/route.js` handles submissions using the connection pool in `lib/mongodb.js`.

The repair lab and project visuals are illustrative. The original design drew inspiration from [Open Design](https://github.com/nexu-io/open-design).

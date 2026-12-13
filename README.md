# Saloni Muttha — Portfolio

A dark-mode portfolio for Saloni Muttha, Senior Graphic Designer. The site is built with Astro, Tailwind CSS, and an embedded Sanity Studio. It is ready to deploy on Vercel’s free plan.

Until Sanity environment variables are connected, the site renders with built-in sample projects, services, and profile content.

## Local setup

You need Node.js 22.23.4 or newer.

```bash
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Connect Sanity

1. Create a free project at [sanity.io/manage](https://www.sanity.io/manage), or run:

```bash
npx sanity init
```

When prompted, choose the existing project files if asked, use the `production` dataset, and keep the Studio embedded in this app.

2. Copy the project ID into `.env`:

```bash
PUBLIC_SANITY_PROJECT_ID=your_project_id
PUBLIC_SANITY_DATASET=production
PUBLIC_SANITY_API_VERSION=2026-03-01
```

3. In [sanity.io/manage](https://www.sanity.io/manage), open the project and go to **API → CORS origins**. Add:

- `http://localhost:4321`
- your production URL, for example `https://your-site.vercel.app`

Enable **Allow credentials** for each origin.

4. Restart the dev server and open [http://localhost:4321/studio](http://localhost:4321/studio).

The Studio sidebar shows only:

- **About & Profile** — name, bio, photo, resume, contact details, and availability
- **Portfolio Projects** — case studies, galleries, and featured work
- **Services & Offerings** — services, deliverables, and timelines

Create the **About & Profile** document once. It is a singleton, so there is only one profile record.

### Invite Saloni as an editor

1. Open the project in [sanity.io/manage](https://www.sanity.io/manage).
2. Go to **Members**.
3. Invite Saloni’s Google email address.
4. Assign the **Editor** role so she can update content without changing project settings.

She can then sign in at `https://your-site.vercel.app/studio` with that Google account.

## Contact form

The inquiry form uses [Web3Forms](https://web3forms.com), which is free and sends submissions to an inbox without a custom backend.

1. Create an access key at [web3forms.com](https://web3forms.com) using the email address that should receive inquiries.
2. Add it to `.env`:

```bash
PUBLIC_WEB3FORMS_ACCESS_KEY=your_access_key
```

3. Add the same variable in Vercel.

If the key is not set, the form opens the visitor’s email app with the inquiry filled in.

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the project in [vercel.com](https://vercel.com).
3. Add these environment variables:

- `PUBLIC_SANITY_PROJECT_ID`
- `PUBLIC_SANITY_DATASET`
- `PUBLIC_SANITY_API_VERSION`
- `PUBLIC_WEB3FORMS_ACCESS_KEY`

4. Deploy.

The site uses on-demand rendering, so published Sanity edits appear on the next page load without a manual rebuild. The embedded Studio is available at `/studio`.

After the first deploy, add the Vercel URL to Sanity CORS origins as described above.

## Scripts

```bash
npm run dev
npm run build
npm run preview
```

## Project structure

- `src/pages` — Home, Work, About, Services, Contact, and project detail routes
- `src/sanity` — Studio schemas and the simplified sidebar
- `src/lib` — Sanity queries and fallback content
- `sanity.config.ts` — embedded Studio configuration

# Jabed Iqbal Joy — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Tailwind CSS v4. It has light and dark themes and a working contact form (Resend). There is no database.

- **Live site:** https://jabediqbaljoy-portfolio.vercel.app
- **Screenshots:** TODO: add screenshots
- **Tech stack:** Next.js, TypeScript, Tailwind CSS, Resend

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run lint    # ESLint
npm run build   # production build
npm run start   # serve the production build
```

## Edit your content

All content lives in **`src/data/profile.ts`**: name, nickname, summary, socials, skills, experience, education, contests and awards. It is fully typed, so your editor will flag mistakes.

- **Social links:** replace the `your-username` placeholders in `socials`. Set a link to `""` to hide its icon.
- **Skills:** each skill takes a `name` and an `icon` key. To add a new logo, add its simple-icons export to `src/components/ui/BrandIcon.tsx` and its key to the `SkillIcon` type.
- **Experience / education:** use `bullets` for a list or `paragraphs` for plain text. `tags` renders the chips. The first item opens by default.
- **Projects:** add an object to the `projects` array. Each project renders as its own card in the order listed. Buttons for `githubUrl`, `liveUrl` and `videoUrl` show only when set, and `demoRequestSubject` adds a "Request demo" email button. Add `screenshots` (`{ path, alt }`) to show a two-column gallery with a click-to-enlarge view. Put the images under `public/projects/<project>/`, made from demo data only.
- **Resume:** replace `public/Jabed-Iqbal-Joy-Resume.pdf` with your latest PDF. `resumeUrl` and `resumeFileName` in `profile.ts` control the link and the downloaded file name.
- **Awards:** add `certificate: { path, alt }` to show a "View certificate" button that opens the image enlarged (put images in `public/awards/`), and/or `url` for a "View post" link.
- **Contests:** set `rank` to show a number in the badge. Leave it out to show a code icon. `url` turns the name into a link.
- **Profile photo:** add `public/profile.jpg` and rebuild. Until then the avatar shows the initials.
- **Cover images:** `public/cover-light.webp` and `public/cover-dark.webp` (924×140) for wider screens, and `public/cover-light-mbl.webp` and `public/cover-dark-mbl.webp` (390×140) for phones under 480px.
- **Colours:** theme tokens are CSS variables in `src/app/globals.css` (`:root` for light, `.dark` for dark).

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes, for the form | API key from [resend.com/api-keys](https://resend.com/api-keys) |
| `CONTACT_TO_EMAIL` | yes, for the form | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | no | Sender address. Defaults to `Portfolio <onboarding@resend.dev>` |
| `NEXT_PUBLIC_SITE_URL` | recommended | Public URL used for the sitemap, robots.txt and Open Graph. On Vercel it falls back to the production domain |

Without `RESEND_API_KEY` or `CONTACT_TO_EMAIL`, the form shows a friendly error that points visitors to your email.

> Resend's test sender `onboarding@resend.dev` only delivers to the email address of your Resend account. To send from your own address, verify a domain in Resend and set `CONTACT_FROM_EMAIL`, for example `Portfolio <hello@yourdomain.com>`.

The form validates input on both the client and the server, and has a hidden honeypot field to filter out spam bots. Each sent email has its reply-to address set to the visitor's email, so you can reply directly.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com/new](https://vercel.com/new), import the repository. Vercel detects Next.js automatically.
3. Under **Settings → Environment Variables**, add `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and optionally `CONTACT_FROM_EMAIL` and `NEXT_PUBLIC_SITE_URL`.
4. Deploy. Redeploy after you change environment variables.

The page, sitemap, robots.txt and favicon are prerendered as static files. Only `/api/contact` runs on the server. If you ever want a fully static export (`output: "export"`), the contact route can't be included, so you would need to point the form at an external form service instead.

## Project structure

```
src/
├── app/
│   ├── layout.tsx          Font, SEO metadata, no-flash theme script
│   ├── page.tsx            Page sections and JSON-LD
│   ├── globals.css         Tailwind and theme tokens
│   ├── icon.svg            Favicon
│   ├── sitemap.ts, robots.ts
│   └── api/contact/route.ts  Sends mail via Resend
├── components/             One component per section, plus ui/ primitives
├── data/profile.ts         All content
└── lib/contact.ts          Shared form validation
```

## License

Copyright (c) 2026 Jabed Iqbal Joy. All rights reserved. See [LICENSE](LICENSE).

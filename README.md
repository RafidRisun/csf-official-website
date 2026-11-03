This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.s

## Contact form and Sanity

The `/stay-connected` form saves messages to Sanity through a server action.
Set `SANITY_API_WRITE_TOKEN` in `.env.local` and in the production hosting
environment to a Sanity API token with write access to the configured dataset.
Restart the server after changing environment variables. Never use a
`NEXT_PUBLIC_` prefix for this token.

Sign in at `/studio` and open **Contact submissions** to read messages, newest
first. Received fields are read-only; staff can delete submissions when needed.
This integration stores messages; it does not send email notifications.

Submissions use `contactSubmissions.<uuid>` document IDs. Sanity requires
authentication to read IDs containing a dot, even in a public dataset
([Sanity access rules](https://www.sanity.io/docs/content-lake/ids)). Keep this
prefix and the Studio restrictions on creation, duplication, and publishing.
Do not copy submissions into ordinary public document IDs or public site content.

The form validates input on the server, caps field lengths, and uses a hidden
honeypot for basic spam filtering. It reports storage errors without clearing
the visitor's message. To run the submission tests, use `npm run test:contact`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
"# csf-official-website"

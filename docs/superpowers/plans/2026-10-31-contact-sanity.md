# Contact Form Sanity Integration Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement these tasks in this session.

**Goal:** Store messages from `/stay-connected` in Sanity and let staff read them in `/studio`.

**Architecture:** Use a Next.js Server Action and the existing server-side write token. Store submissions under `contactSubmissions.<uuid>` IDs, which require authentication even in a public dataset. Add a read-only Studio inbox ordered newest first; disable creation, duplication, and publishing of submissions.

**Tech Stack:** Next.js 16.3.8, React 19, Sanity 6, `@sanity/client`, Node test runner.

**Spec:** The user's request to integrate the existing contact form with Sanity; preserve its current fields and layout.

## Global Constraints

- Follow the installed Next.js forms, Server Actions, and environment variable documentation.
- Keep tokens, raw errors, and saved documents out of action responses.
- Validate required strings, email format, and maximum field lengths on the server.
- Reject malformed fields and ignore additional client-supplied document properties.
- Use a hidden honeypot as basic spam protection; do not save those submissions.
- Keep entered values on failure; clear them after a confirmed save.
- Do not change existing page-content queries or expose submissions through public content.

## Review Focus

- Whitespace-only required fields, uploaded files, duplicate fields, and oversized text must not be saved.
- Missing credentials and Sanity failures must return safe, useful errors.
- Submission IDs must contain a private path and no personal data.
- Studio must not offer actions that could copy messages into public document IDs.
- Pending and error feedback must be accessible and prevent accidental repeat clicks.

### Task 1: Submission action and tests

**Files:** `app/stay-connected/actions.ts`, `lib/contact-form.ts`, `tests/contact-form.test.ts`, `package.json`.

- [ ] Write tests for accepted messages, normalization, invalid input, spam, missing token, and storage errors.
- [ ] Run the tests and observe failure before implementation.
- [ ] Implement `submitContactMessage(previousState: ContactFormState, formData: FormData): Promise<ContactFormState>` with an allowlisted payload and private UUID.
- [ ] Run `npm run test:contact`; expect zero failures.

### Task 2: Studio inbox and form feedback

**Files:** `sanity/schemaTypes/contactSubmission.ts`, `sanity/schemaTypes/index.ts`, `sanity/structure.ts`, `sanity.config.ts`, `app/stay-connected/PageContent.tsx`, `.env.example`, `README.md`.

- [ ] Test the compiled submission schema and Studio action/template restrictions.
- [ ] Add read-only submission fields and a newest-first inbox; remove unsafe document actions and creation templates.
- [ ] Connect `useActionState`, field errors, input limits, pending feedback, and the honeypot to the current form.
- [ ] Document the runtime write token and where staff can read messages.
- [ ] Run contact/CMS tests, lint, TypeScript, schema validation, production build, and route tests.
- [ ] Verify a synthetic submission end to end, confirm unauthenticated reads omit it, and remove the synthetic record.

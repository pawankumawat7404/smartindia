# Smart Compress

A Vercel-friendly file compression and conversion web app built with Next.js, TypeScript, Tailwind CSS, and modern SaaS UI design.

## Features

- Image compression for JPG, PNG, WEBP, and AVIF
- PDF compression with mode selection and target size controls
- Video compression abstraction built for provider-based processing
- Image to PDF conversion with page layout controls
- Secure, privacy-first handling and temporary file flow
- Responsive dashboard and tool pages

## Required dependencies

Core packages include:

- next
- react
- react-dom
- tailwindcss
- zod
- react-hook-form
- lucide-react
- clsx
- tailwind-merge
- jszip
- jspdf
- vitest

## Environment variables

Copy `.env.example` to `.env.local` and configure your environment values for deployment and storage.

## Setup instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
3. Start the app:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`

## Production and Vercel deployment

1. Push the project to GitHub.
2. Import it into Vercel.
3. Set the environment variables from `.env.example`.
4. Deploy using the default Next.js build settings.

## Known platform limitations

- Heavy video processing should use a dedicated worker or cloud service because serverless environments like Vercel are not ideal for long-running media tasks.
- The app includes a provider abstraction so a future FFmpeg, Cloudinary, AWS, Cloud Run, or Railway workflow can replace the current browser-side placeholder behavior without changing the interface.

## Testing

Run:

```bash
npm test
```

## Notes

The project is intentionally structured around reusable utilities, validation, and provider abstractions so it can scale beyond a prototype and remain maintainable in production.

# Linghuraj Periyaswamy Ramani — Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss)](https://tailwindcss.com/)

A personal portfolio presenting my work in artificial intelligence, computer vision, generative AI, and software engineering. It brings together selected projects, patents, certifications, education, and ways to get in touch.

## What’s inside

- **Portfolio homepage** with an introduction, skills, certifications, projects, patents, education, GitHub profile, and contact details.
- **Project case studies** with background, approach, architecture, challenges, results, and technology stack.
- **Interactive terminal** for exploring portfolio information through simple commands.
- **Responsive interface** with dark and light themes, motion effects, and accessible navigation.
- **GitHub API route** for retrieving public profile and repository information.
- **Optional Resend integration** for delivering messages through the contact API.
- **Vercel Analytics and Speed Insights** for production site measurements.

## Selected work

| Project | Focus |
| --- | --- |
| EchoSight | Offline edge-AI prototype built during the European Defense Tech Hackathon in Paris |
| InteriorDiffusion | Layout-preserving interior image editing with generative AI |
| AI-BlindAssist | Computer vision and speech assistance for visually impaired users |
| Pedestrian-Aware Traffic Signals | Computer vision applied to pedestrian-aware traffic management |
| Cattle Behavior Detection | Computer vision for livestock behavior monitoring |
| Car Rental Management System | Booking, rental tracking, and administration |
| Smart Classroom | Student progress tracking and learner-support workflows |
| Sentiment Analysis | NLP-based text sentiment analysis |

The project pages include the details and links available for each project. Missing demo links are intentionally not shown.

## Tech stack

- **Framework:** Next.js App Router, React, TypeScript
- **Styling:** Tailwind CSS 4, shadcn, Base UI, Radix UI
- **Motion and icons:** Framer Motion, Lucide React
- **Themes:** next-themes
- **Deployment and observability:** Vercel, Vercel Analytics, Vercel Speed Insights
- **Optional services:** GitHub REST API, Resend

## Run locally

### Prerequisites

- Node.js 20.9 or newer
- Corepack enabled

This repository uses `pnpm-lock.yaml`. Use pnpm 10 to install from the checked-in lockfile:

```bash
corepack pnpm@10.30.3 install --frozen-lockfile
corepack pnpm@10.30.3 dev
```

Open [http://localhost:3000](http://localhost:3000).

### Useful commands

```bash
# Start the development server
corepack pnpm@10.30.3 dev

# Create an optimized production build
corepack pnpm@10.30.3 build

# Serve the production build locally
corepack pnpm@10.30.3 start
```

## Configuration

The site can run without API credentials. Add a `.env.local` file in the project root only when enabling the optional integrations:

```dotenv
# Optional: authenticate GitHub API requests and raise the public API rate limit
GITHUB_TOKEN=

# Optional: deliver contact API submissions with Resend
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

Keep real credentials out of source control. When `RESEND_API_KEY` is configured, set a sender address authorized by your Resend account. Without it, the contact API does not deliver email.

## Updating portfolio content

Most portfolio content is centralized in [`lib/portfolio-data.ts`](./lib/portfolio-data.ts):

- Update profile details, social links, and introductory copy in `profile` and `about`.
- Edit skills in `skillGroups`.
- Add or update project records in `projects`. Each project has a generated detail page at `/projects/<slug>`.
- Add credentials in `certifications` and patent records in `patents`.
- Update education and profile highlights in `education` and `achievements`.

Place project images in `public/projects/` and reference them with a root-relative path such as `/projects/my-project.png`. If an image or verified project URL is unavailable, the site uses a visual fallback or omits that action rather than linking to a placeholder.

## Deploying to Vercel

1. Import this Git repository into Vercel, or connect it in the project’s **Settings → Git** page.
2. Set the production branch to the branch you want to publish (commonly `main`).
3. Add any required environment variables in **Settings → Environment Variables**.
4. Deploy. Future pushes to the configured production branch trigger production deployments; pushes to other branches normally create preview deployments.

The project uses the Next.js framework preset and does not require a custom build command.

## Project structure

```text
app/
  api/                 GitHub and contact API routes
  projects/[slug]/     Generated project case studies
  terminal/            Interactive portfolio terminal
components/
  sections/            Homepage sections
lib/
  portfolio-data.ts    Portfolio content and shared data types
public/
  projects/            Project preview images
```

The existing `public/resume.pdf` file is retained but is no longer linked from the site.

## Contact

- **Email:** [linghurajpr@gmail.com](mailto:linghurajpr@gmail.com)
- **GitHub:** [github.com/linghurajpr](https://github.com/linghurajpr)
- **LinkedIn:** [linkedin.com/in/linghuraj-p-r](https://www.linkedin.com/in/linghuraj-p-r)

# Noah Finney - Portfolio

My personal portfolio, presenting my software development experience, technical skills, projects and contact details.

**Live site:** [noahfinney.com](https://noahfinney.com)

## Built with

- React and TypeScript
- Vite and TanStack Router with file-based routing
- Tailwind CSS
- Motion for animation
- Radix UI for accessible dialog behaviour
- Docker and Caddy for production hosting
- GitHub Actions for automated deployment

This is a client-rendered static site. It does not need an API server, database or environment variables to run locally.

## Run locally

Local development requires Node.js 22.12 or newer and pnpm. The Docker build uses Node.js 22 and pnpm 10.17.1.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

The development server runs at [localhost:3000](http://localhost:3000).

## Run with Docker

The Dockerfile builds the site with Node.js and pnpm, then serves the production files with Caddy.

```bash
docker build -t portfolio .
docker run --rm -p 127.0.0.1:8080:80 portfolio
```

The production build is served at [localhost:8080](http://localhost:8080). The `pnpm dev` command provides hot reload during development.

The standalone container runs without Traefik. Compose includes the live site's routing and analytics services.

## Build and checks

```bash
pnpm build                 # Build the static site into dist/
pnpm preview               # Preview the production build locally
pnpm lint                  # Run ESLint
pnpm exec tsc --noEmit      # Check TypeScript
pnpm check                 # Check formatting
pnpm format                # Apply formatting and ESLint fixes
```

There is currently no automated test suite configured in the repository.

## Project structure

```text
src/
  components/
    sections/              # About, skills, experience, projects and contact
    ui/                    # Dialog primitives
    customMouse.tsx        # Animated custom cursor
    sidebar.tsx            # Desktop navigation and mobile drawer
    sidebarBackground.tsx  # Water and bubble effects
  routes/                  # File-based routes and application layout
  styles.css               # Global styles and CSS animations
public/
  cursor/                  # Cursor PNG assets
  headshot.png
```

TanStack Router generates `src/routeTree.gen.ts` from the files in `src/routes/`.

## Design

I built the interface around a blue palette, animated water effects, a subtle CRT overlay and a Wii-inspired cursor. Touch devices use the native cursor, and reduced-motion preferences skip the introduction and decorative animation. The custom cursor only appears after its images have loaded and a mouse position is available.

## Deployment

GitHub Actions builds and deploys pushes to `main` using the repository's dedicated self-hosted Linux runner. Docker builds the static assets and Caddy serves them behind Traefik with HTTPS.

The production setup is documented in [DEPLOYMENT.md](DEPLOYMENT.md).

I use self-hosted GoatCounter for production analytics, with a private dashboard
and a small expandable privacy notice below Contact. The
[analytics notes](DEPLOYMENT.md#private-analytics) cover the setup and recorded
events. Local development does not load analytics.

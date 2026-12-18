import { useReducedMotion } from '../../hooks/useReducedMotion'
import { AnimatePresence, motion, useIsPresent } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi'
import { trackEvent } from '../../analytics'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog'

type Project = {
  id: string
  name: string
  image: string
  imageAlt: string
  imageWidth?: number
  imageHeight?: number
  repository?: string
  liveUrl?: string
  pipelineComparison?: boolean
  description: string
  details: string[]
}

const projects: Project[] = [
  {
    id: 'schools-trusts',
    name: 'Organisation Dashboard',
    image: '/images/schools-trusts-preview-blurred.png',
    imageWidth: 1920,
    imageHeight: 993,
    imageAlt:
      'Organisation dashboard showing trust membership, sub-organisations, tool usage and daily active users',
    description:
      'An organisation management dashboard I developed within an existing education platform to support schools and multi-academy trusts. It brings together user management, organisation settings and usage analytics, with different functionality for teachers, school administrators and trust leaders.',
    details: [
      'I modelled the relationship between trusts, schools and their members in PostgreSQL. Role-based access controls and row-level security restrict which organisations and administrative actions each user can access, while keeping the everyday teaching experience straightforward.',
      'The dashboard combines a React and Next.js interface with GraphQL queries and PostgreSQL analytics views. Event tracking supports usage reports and audit trails; I applied data minimisation and pseudonymised identifiers, and indexed event data to support responsive reporting.',
      'I tested the integration between events, database views and API responses, alongside Jest utility tests and Playwright user journeys. Security tests checked protected routes and permissions, including browser coverage across Chromium, Firefox and WebKit. Feedback from education colleagues and peer review informed the iterations before release.',
    ],
  },
  {
    id: 'maths-studio',
    name: 'Maths Studio',
    image: '/images/maths-studio-preview.webp',
    imageAlt:
      'Maths worksheet editor showing visual addition questions and an inspector panel',
    description:
      'An AI-powered maths worksheet studio I developed within Mantiq Learn, an existing education platform. Teachers can generate questions and visual activities, edit individual question blocks, save resources and export worksheets for classroom use.',
    details: [
      'Rather than relying on AI-generated images, I designed a typed worksheet schema and a reusable React and SVG rendering engine for Concrete, Pictorial and Abstract learning. This gave us greater control over mathematical accuracy, consistency and scalability, while keeping the generated content editable.',
      'The feature combines React and TypeScript with FastAPI and PostgreSQL JSONB storage, with ownership enforced through row-level security. Unit tests cover answer comparison, including equivalent fractions and mixed numbers, while Playwright tests verify teacher-facing workflows.',
      'I worked with colleagues and education stakeholders throughout requirements gathering, design, development and testing. Their feedback helped shape the editing studio, differentiated difficulty, worksheet storage and export.',
    ],
  },
  {
    id: 'ci-cd',
    name: 'CI/CD Optimisation',
    image: '/images/ci-cd-preview.webp',
    imageWidth: 1920,
    imageHeight: 570,
    imageAlt:
      'Actual GitHub Actions deployment run showing two services built and deployed successfully',
    pipelineComparison: true,
    description:
      'I improved the GitHub Actions and Docker deployment pipeline at Mantiq Learn to reduce unnecessary rebuilds and make releases safer. Small changes were rebuilding the entire stack, leaving developers waiting for services that had not changed.',
    details: [
      'I investigated workflow logs and Dockerfiles to find where time was being spent. Even a frontend label change triggered a FastAPI build that took around 11 minutes. I reorganised Dockerfile layers so dependency installation could be cached separately from application changes, and updated the workflow to build only affected services.',
      'I also addressed a deployment reliability issue: a failed database migration could previously be followed by deployment of application code that depended on it. I made later stages depend on migrations succeeding, or being skipped when no database changes were needed.',
      'I validated the changes by running the workflow and checking the resulting images and deployments. The documented optimised run built only two of six services, reducing wasted work and shortening the feedback loop for the team.',
    ],
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    image: '/images/portfolio-preview.webp',
    imageAlt: "Screenshot of Noah Finney's portfolio homepage",
    repository: 'https://github.com/nfinneyy/portfolio',
    description:
      'I designed and built this portfolio with React, TypeScript and Tailwind CSS, using Motion for animation and TanStack Router for navigation. It brings together my professional experience, technical skills and contact details in a responsive interface.',
    details: [
      'The site runs in Docker behind Traefik, with a GitHub Actions workflow that builds and deploys updates through a self-hosted runner.',
    ],
  },
  {
    id: 'barbershop',
    name: 'Barbershop',
    image: '/images/barbershop-preview.webp',
    imageAlt: 'Screenshot of the mock barbershop homepage',
    repository: 'https://github.com/nfinneyy/barbersite',
    liveUrl: 'https://barber.noahfinney.com',
    description:
      'A mock barbershop website I built with Astro, TypeScript and Tailwind CSS, backed by Supabase. Visitors can choose a service, check available appointments and complete a booking without creating an account.',
    details: [
      'The booking backend uses PostgreSQL constraints and transactional checks to prevent overlapping appointments. It also includes safe retries, rate limits, row-level security and optional SMS confirmations through Twilio.',
      'I self-host the site and its booking backend with Docker on my home server as a portfolio demonstration.',
    ],
  },
]

const projectBackground = {
  borderRadius: '3.5% / 6.222222%',
  backgroundImage:
    'linear-gradient(145deg, var(--color-blue-700), var(--color-blue-950))',
}

const captionShade = {
  background:
    'linear-gradient(to top, rgb(8 15 40 / 92%), rgb(8 15 40 / 40%) 32%, transparent 65%)',
}

function ProjectThumbnail({
  project,
  decorative = false,
}: {
  project: Project
  decorative?: boolean
}) {
  return (
    <img
      src={project.image}
      alt={decorative ? '' : project.imageAlt}
      width={project.imageWidth ?? 1920}
      height={project.imageHeight ?? 1080}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="h-full w-full object-cover"
    />
  )
}

function PipelineComparison() {
  const workflows = [
    {
      title: 'Before',
      steps: [
        'Push a change',
        'Rebuild all six services',
        'Upload application code',
        'Run database migrations',
        'Deploy application',
      ],
      note: 'Unchanged services kept being rebuilt. Deployment would continue even when a migration failed.',
    },
    {
      title: 'After',
      steps: [
        'Push a change',
        'Detect affected services',
        'Check migrations',
        'Build changed services',
        'Deploy application',
      ],
      note: 'Docker layers are now cached. The documented run built two of six services. Deployment requires migrations to succeed, or be skipped when unnecessary.',
    },
  ]

  return (
    <figure className="my-8">
      <div
        className="space-y-8 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        role="region"
        aria-label="Before and after deployment workflow"
        tabIndex={0}
      >
        {workflows.map(({ title, steps, note }) => (
          <div key={title} className="min-w-[46rem]">
            <h3 className="mb-5 text-2xl font-black tracking-tight text-blue-950">
              {title}
            </h3>
            <ol className="grid grid-cols-5 gap-6">
              {steps.map((step, index) => (
                <li
                  key={step}
                  className="relative flex min-h-20 items-center justify-center rounded-lg border-2 border-blue-950 bg-blue-100/50 px-3 py-4 text-center leading-relaxed text-blue-950"
                >
                  {step}
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-6 top-1/2 w-6 -translate-y-1/2 text-xl"
                    >
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-5 leading-relaxed text-blue-950/75">{note}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-6 text-sm leading-relaxed text-blue-950/75">
        Simplified workflow comparison. The screenshot above shows an actual
        deployment run from my project report.
      </figcaption>
    </figure>
  )
}

function ProjectDialogSurface({
  project,
  imageRef,
}: {
  project: Project
  imageRef: RefObject<HTMLSpanElement | null>
}) {
  const thumbnailRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const isPresent = useIsPresent()
  const [settled, setSettled] = useState(false)
  const [bounds, setBounds] = useState<{
    image: DOMRect
  } | null>(null)

  // Keep the image transition outside the scrolling panel to avoid clipping.
  useLayoutEffect(() => {
    const updateBounds = () => {
      const image = thumbnailRef.current?.getBoundingClientRect()
      if (image) setBounds({ image })
    }
    updateBounds()
    const observer = new ResizeObserver(updateBounds)
    if (thumbnailRef.current) observer.observe(thumbnailRef.current)
    window.addEventListener('resize', updateBounds)
    window.addEventListener('scroll', updateBounds, true)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateBounds)
      window.removeEventListener('scroll', updateBounds, true)
    }
  }, [])

  const imagePosition = () => {
    const rect = imageRef.current?.getBoundingClientRect()
    if (!rect) return {}
    return {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    }
  }

  return (
    <DialogContent forceMount asChild>
      <motion.div layoutRoot>
        <motion.div
          layoutScroll
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.18 }}
          style={{ scrollbarGutter: 'stable' }}
          className="max-h-[85dvh] overflow-y-auto rounded-[2rem] border-4 border-blue-950 bg-blue-50 p-5 shadow-2xl sm:p-10"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <DialogTitle asChild>
              <motion.h2
                layoutId={`${project.id}-title`}
                layout="position"
                transition={{
                  duration: reducedMotion ? 0 : 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="min-w-0 whitespace-nowrap text-[clamp(1rem,4vw,1.875rem)] font-black leading-none tracking-tight text-blue-950"
              >
                {project.name}
              </motion.h2>
            </DialogTitle>
            <DialogClose
              className="shrink-0 rounded-full p-2 text-blue-950 transition-colors hover:bg-blue-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500"
              aria-label="Close project"
            >
              <FiX className="size-7" aria-hidden="true" />
            </DialogClose>
          </div>
          <div
            ref={thumbnailRef}
            className="mb-6 aspect-video"
            style={{
              aspectRatio: `${project.imageWidth ?? 1920} / ${project.imageHeight ?? 1080}`,
            }}
          >
            <div
              className="h-full overflow-hidden border-4 border-blue-950"
              style={{
                ...projectBackground,
                visibility: settled && isPresent ? 'visible' : 'hidden',
              }}
            >
              <ProjectThumbnail project={project} />
            </div>
          </div>

          <DialogDescription className="max-w-2xl text-lg leading-relaxed text-blue-950/75">
            {project.description}
          </DialogDescription>
          {project.pipelineComparison && <PipelineComparison />}
          {project.details.map((detail) => (
            <p
              key={detail}
              className="mt-4 max-w-2xl leading-relaxed text-blue-950/75"
            >
              {detail}
            </p>
          ))}
          {(project.liveUrl || project.repository) && (
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border-2 border-blue-950 bg-blue-950 px-4 py-2 font-bold text-white transition-colors hover:border-blue-800 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 active:border-blue-700 active:bg-blue-700"
                >
                  Visit live site
                  <FiExternalLink className="size-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {project.repository && (
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border-2 border-blue-950 px-4 py-2 font-bold text-blue-950 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 active:bg-blue-200"
                >
                  <FiGithub className="size-5" aria-hidden="true" />
                  View source on GitHub
                  <FiExternalLink className="size-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          )}
        </motion.div>
        {bounds && (
          <>
            <motion.div
              aria-hidden="true"
              initial={
                reducedMotion
                  ? { ...imagePosition(), opacity: 0 }
                  : imagePosition()
              }
              animate={{
                left: bounds.image.left,
                top: bounds.image.top,
                width: bounds.image.width,
                height: bounds.image.height,
                opacity: 1,
              }}
              variants={{ collapsed: imagePosition }}
              exit={reducedMotion ? { opacity: 0 } : 'collapsed'}
              onAnimationComplete={() => {
                if (isPresent) setSettled(true)
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none fixed overflow-hidden border-4 border-blue-950"
              style={{
                ...projectBackground,
                visibility: settled && isPresent ? 'hidden' : 'visible',
              }}
            >
              <ProjectThumbnail project={project} decorative />
              <motion.div
                aria-hidden="true"
                className="absolute inset-0"
                style={captionShade}
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 1 }}
                transition={{ duration: reducedMotion ? 0 : 0.4 }}
              />
            </motion.div>
          </>
        )}
      </motion.div>
    </DialogContent>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const reducedMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const imageRef = useRef<HTMLSpanElement>(null)
  const [contentPresent, setContentPresent] = useState(false)

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen)
        if (nextOpen) {
          setContentPresent(true)
          trackEvent(
            `open-project-${project.id}`,
            `Open project: ${project.name}`,
          )
        }
      }}
    >
      <DialogTrigger asChild>
        <button
          type="button"
          className="group block w-full rounded-2xl text-left outline-none focus-visible:ring-4 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
          aria-label={`Open ${project.name} project`}
        >
          <span
            ref={imageRef}
            className="@container relative block aspect-video border-4 border-blue-950"
            style={projectBackground}
          >
            <span
              className="relative block h-full overflow-hidden"
              style={{
                borderRadius: 'inherit',
                opacity: contentPresent ? 0 : 1,
              }}
            >
              <ProjectThumbnail project={project} decorative />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={captionShade}
              />
            </span>
            {!open && (
              <motion.span
                layoutId={`${project.id}-title`}
                layout="position"
                transition={{
                  duration: reducedMotion ? 0 : 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute bottom-5 left-5 inline-block whitespace-nowrap text-[clamp(0.875rem,4.8cqw,1.875rem)] font-black leading-none tracking-tight text-white sm:bottom-6 sm:left-6"
                style={{ zIndex: contentPresent ? 10001 : undefined }}
              >
                {project.name}
              </motion.span>
            )}
          </span>
        </button>
      </DialogTrigger>

      <DialogPortal forceMount>
        <AnimatePresence onExitComplete={() => setContentPresent(false)}>
          {open && (
            <DialogOverlay key={`${project.id}-overlay`} asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.35 }}
              />
            </DialogOverlay>
          )}

          {open && (
            <ProjectDialogSurface
              key={`${project.id}-content`}
              project={project}
              imageRef={imageRef}
            />
          )}
        </AnimatePresence>
      </DialogPortal>
    </Dialog>
  )
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="px-5 py-16 sm:px-10 sm:py-20 xl:px-16 2xl:px-24"
    >
      <h2
        id="projects-heading"
        className="mb-14 text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950"
      >
        Projects
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

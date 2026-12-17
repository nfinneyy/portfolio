import { useReducedMotion } from '../../hooks/useReducedMotion'
import { AnimatePresence, motion, useIsPresent } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi'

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
  repository?: string
  liveUrl?: string
  description: string
  details: string[]
}

const projects: Project[] = [
  {
    id: 'maths-studio',
    name: 'Maths Studio',
    image: '/images/maths-studio-preview.webp',
    imageAlt:
      'Maths worksheet editor showing visual addition questions and an inspector panel',
    description:
      'An AI-powered maths worksheet studio I developed within Mantiq Learn, an existing education platform. Teachers generate questions and visual activities, edit individual question blocks in React, save their resources and export worksheets for classroom use.',
    details: [
      'I designed a typed worksheet schema and a reusable React and SVG rendering engine for Concrete, Pictorial and Abstract learning. AI responses are validated as structured data before rendering, keeping mathematical diagrams under application control.',
      'Automated unit tests cover answer comparison, including equivalent fractions, mixed numbers and incorrect answers. Playwright tests exercise teacher-facing journeys. The feature combines a React and TypeScript interface with FastAPI and PostgreSQL JSONB storage, with ownership enforced through row-level security.',
      'My contribution covered requirements, design, implementation, testing and iterative delivery of this feature within the wider team. Stakeholder feedback shaped the editing studio, differentiated difficulty, worksheet storage and export.',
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
      width={1920}
      height={1080}
      loading="lazy"
      decoding="async"
      draggable={false}
      className="h-full w-full object-cover"
    />
  )
}

function ProjectDialogSurface({
  project,
  imageRef,
  captionRef,
}: {
  project: Project
  imageRef: RefObject<HTMLSpanElement | null>
  captionRef: RefObject<HTMLSpanElement | null>
}) {
  const thumbnailRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLSpanElement>(null)
  const reducedMotion = useReducedMotion()
  const isPresent = useIsPresent()
  const [settled, setSettled] = useState(false)
  const [bounds, setBounds] = useState<{
    image: DOMRect
    title: DOMRect
  } | null>(null)

  // The floating image and title sit outside the scrolling panel so they can
  // return to the card without being clipped by the dialog's edges.
  useLayoutEffect(() => {
    const updateBounds = () => {
      const image = thumbnailRef.current?.getBoundingClientRect()
      const title = titleRef.current?.getBoundingClientRect()
      if (image && title) setBounds({ image, title })
    }
    updateBounds()
    window.addEventListener('resize', updateBounds)
    window.addEventListener('scroll', updateBounds, true)
    return () => {
      window.removeEventListener('resize', updateBounds)
      window.removeEventListener('scroll', updateBounds, true)
    }
  }, [])

  const sourceTransform = (source: HTMLElement | null, target: DOMRect) => {
    const rect = source?.getBoundingClientRect()
    if (!rect) return { x: 0, y: 0, scaleX: 1, scaleY: 1 }
    return {
      x: rect.left + rect.width / 2 - (target.left + target.width / 2),
      y: rect.top + rect.height / 2 - (target.top + target.height / 2),
      scaleX: rect.width / target.width,
      scaleY: rect.height / target.height,
    }
  }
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
  const captionTransform = () =>
    bounds ? sourceTransform(captionRef.current, bounds.title) : {}

  return (
    <DialogContent forceMount>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.18 }}
        className="max-h-[85dvh] overflow-y-auto rounded-[2rem] border-4 border-blue-950 bg-blue-50 p-5 shadow-2xl sm:p-10"
      >
        <div className="mb-4 flex justify-end">
          <DialogClose
            className="rounded-full p-2 text-blue-950 transition-colors hover:bg-blue-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500"
            aria-label="Close project"
          >
            <FiX className="size-7" aria-hidden="true" />
          </DialogClose>
        </div>
        <div ref={thumbnailRef} className="mb-8 aspect-video">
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
        <DialogTitle
          className="text-4xl font-black leading-none tracking-tight text-blue-950"
          style={{ opacity: settled && isPresent ? 1 : 0 }}
        >
          <span ref={titleRef} className="inline-block">
            {project.name}
          </span>
        </DialogTitle>
        <DialogDescription className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-950/75">
          {project.description}
        </DialogDescription>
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
          <motion.div
            aria-hidden="true"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { ...captionTransform(), color: '#ffffff' }
            }
            animate={{
              x: 0,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              opacity: 1,
              color: '#172554',
            }}
            variants={{
              collapsed: () => ({ ...captionTransform(), color: '#ffffff' }),
            }}
            exit={reducedMotion ? { opacity: 0 } : 'collapsed'}
            transition={{
              duration: reducedMotion ? 0 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none fixed text-4xl font-black leading-none tracking-tight text-blue-950"
            style={{
              left: bounds.title.left,
              top: bounds.title.top,
              width: bounds.title.width,
              height: bounds.title.height,
              visibility: settled && isPresent ? 'hidden' : 'visible',
            }}
          >
            {project.name}
          </motion.div>
        </>
      )}
    </DialogContent>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const reducedMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const imageRef = useRef<HTMLSpanElement>(null)
  const captionRef = useRef<HTMLSpanElement>(null)
  const [contentPresent, setContentPresent] = useState(false)

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen)
        if (nextOpen) setContentPresent(true)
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
            className="relative block aspect-video overflow-hidden border-4 border-blue-950"
            style={projectBackground}
          >
            <span
              className="block h-full"
              style={{ opacity: contentPresent ? 0 : 1 }}
            >
              <ProjectThumbnail project={project} decorative />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={captionShade}
              />
            </span>
            <span
              ref={captionRef}
              className="absolute bottom-5 left-5 inline-block text-2xl font-black leading-none tracking-tight text-white sm:bottom-6 sm:left-6 sm:text-3xl"
              style={{ opacity: contentPresent ? 0 : 1 }}
            >
              {project.name}
            </span>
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
              captionRef={captionRef}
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

      <div className="grid max-w-6xl grid-cols-1 gap-6 xl:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

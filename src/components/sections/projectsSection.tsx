import {
  AnimatePresence,
  motion,
  useIsPresent,
  useReducedMotion,
} from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { FiX } from 'react-icons/fi'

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

const staticBackground = {
  backgroundColor: '#202a32',
}

const portfolioBackground = {
  backgroundImage:
    'linear-gradient(145deg, var(--color-blue-700), var(--color-blue-950))',
}

const emptyChannels = Array.from({ length: 3 }, (_, index) => index)

function PortfolioThumbnail() {
  return (
    <div className="flex h-full items-center justify-center bg-blue-950/20">
      <span className="text-3xl font-black text-white sm:text-6xl">
        Portfolio
      </span>
    </div>
  )
}

function ProjectDialogSurface({
  triggerRef,
}: {
  triggerRef: RefObject<HTMLButtonElement | null>
}) {
  const thumbnailRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const isPresent = useIsPresent()
  const [settled, setSettled] = useState(false)
  const [bounds, setBounds] = useState<DOMRect | null>(null)

  // The floating thumbnail is outside the scrolling panel, so it can travel
  // back to the card without being clipped by the dialog's edges.
  useLayoutEffect(() => {
    const updateBounds = () => {
      const rect = thumbnailRef.current?.getBoundingClientRect()
      if (rect) setBounds(rect)
    }
    updateBounds()
    window.addEventListener('resize', updateBounds)
    window.addEventListener('scroll', updateBounds, true)
    return () => {
      window.removeEventListener('resize', updateBounds)
      window.removeEventListener('scroll', updateBounds, true)
    }
  }, [])

  const cardTransform = () => {
    const card = triggerRef.current?.getBoundingClientRect()
    if (!card || !bounds) return { x: 0, y: 0, scaleX: 1, scaleY: 1 }
    return {
      x: card.left + card.width / 2 - (bounds.left + bounds.width / 2),
      y: card.top + card.height / 2 - (bounds.top + bounds.height / 2),
      scaleX: card.width / bounds.width,
      scaleY: card.height / bounds.height,
    }
  }

  return (
    <DialogContent forceMount>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.18 }}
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
        <div ref={thumbnailRef} className="mb-8 aspect-video rounded-2xl">
          <div
            className="h-full overflow-hidden rounded-2xl border-4 border-blue-950"
            style={{
              ...portfolioBackground,
              visibility: settled && isPresent ? 'visible' : 'hidden',
            }}
          >
            <PortfolioThumbnail />
          </div>
        </div>
        <DialogTitle className="text-4xl font-black tracking-tight text-blue-950">
          Portfolio
        </DialogTitle>
        <DialogDescription className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-950/75">
          A personal portfolio for showcasing my experience, technology stack,
          and selected projects.
        </DialogDescription>
      </motion.div>
      {bounds && (
        <motion.div
          aria-hidden="true"
          initial={reducedMotion ? { opacity: 0 } : cardTransform()}
          animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1 }}
          variants={{ collapsed: cardTransform }}
          exit={reducedMotion ? { opacity: 0 } : 'collapsed'}
          onAnimationComplete={() => {
            if (isPresent) setSettled(true)
          }}
          transition={{
            duration: reducedMotion ? 0.1 : 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none fixed overflow-hidden rounded-2xl border-4 border-blue-950"
          style={{
            ...portfolioBackground,
            left: bounds.left,
            top: bounds.top,
            width: bounds.width,
            height: bounds.height,
            visibility: settled && isPresent ? 'hidden' : 'visible',
          }}
        >
          <PortfolioThumbnail />
        </motion.div>
      )}
    </DialogContent>
  )
}

export function ProjectsSection() {
  const [portfolioOpen, setPortfolioOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  return (
    <section
      id="projects"
      className=" px-5 py-16 sm:px-10 sm:py-20 xl:px-16 2xl:px-24"
    >
      <h2 className="mb-14 text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950">
        Projects
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4 2xl:gap-7">
        <Dialog open={portfolioOpen} onOpenChange={setPortfolioOpen}>
          <DialogTrigger asChild>
            <motion.button
              ref={triggerRef}
              className="group relative aspect-video overflow-hidden rounded-2xl border-4 border-slate-300 bg-blue-950 outline-none transition-transform hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-blue-500"
              style={portfolioBackground}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 28,
              }}
              whileTap={{ scale: 0.97 }}
              aria-label="Open Portfolio project"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/20%),transparent_45%)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-black tracking-tight text-white drop-shadow-lg sm:text-2xl">
                  Portfolio
                </span>
              </div>
            </motion.button>
          </DialogTrigger>

          <DialogPortal forceMount>
            <AnimatePresence>
              {portfolioOpen && (
                <DialogOverlay key="portfolio-overlay" asChild forceMount>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  />
                </DialogOverlay>
              )}

              {portfolioOpen && (
                <ProjectDialogSurface
                  key="portfolio-content"
                  triggerRef={triggerRef}
                />
              )}
            </AnimatePresence>
          </DialogPortal>
        </Dialog>

        {emptyChannels.map((channel) => (
          <div
            key={channel}
            className="relative aspect-video overflow-hidden rounded-2xl border-4 border-slate-400"
            style={staticBackground}
            role="img"
            aria-label="Empty project channel"
          >
            <div className="project-static-noise absolute -inset-4" />
            <div className="project-static-scanlines absolute inset-0" />
            <div className="project-static-sweep absolute inset-x-0 h-20" />
            <span className="absolute inset-0 z-10 flex items-center justify-center text-xl font-black uppercase tracking-[0.2em] text-black/55 sm:text-2xl">
              Project
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

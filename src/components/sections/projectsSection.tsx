import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useState } from 'react'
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

const emptyChannels = Array.from({ length: 7 }, (_, index) => index)

export function ProjectsSection() {
  const [portfolioOpen, setPortfolioOpen] = useState(false)

  return (
    <section
      id="projects"
      className=" px-5 py-16 sm:px-10 sm:py-20 xl:px-16 2xl:px-24"
    >
      <h2 className="mb-14 text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950">
        Projects
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4 2xl:gap-7">
        <LayoutGroup id="projects">
          <Dialog open={portfolioOpen} onOpenChange={setPortfolioOpen}>
            <DialogTrigger asChild>
              <motion.button
                layoutId="portfolio-channel"
                className="group relative aspect-video overflow-hidden rounded-2xl border-4 border-slate-300 bg-blue-950 outline-none transition-transform hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-blue-500"
                style={portfolioBackground}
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

            <AnimatePresence>
              {portfolioOpen && (
                <DialogPortal forceMount>
                  <DialogOverlay asChild forceMount>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    />
                  </DialogOverlay>

                  <DialogContent asChild forceMount>
                    <motion.div
                      layoutId="portfolio-channel"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 28,
                      }}
                      className="max-h-[85dvh] overflow-y-auto rounded-[2rem] border-4 border-blue-950 bg-blue-50 p-5 shadow-2xl sm:p-10"
                    >
                      <DialogClose
                        className="absolute right-5 top-5 rounded-full p-2 text-blue-950 transition-colors hover:bg-blue-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500"
                        aria-label="Close project"
                      >
                        <FiX className="size-7" aria-hidden="true" />
                      </DialogClose>

                      <div
                        className="mb-8 aspect-video overflow-hidden rounded-2xl border-4 border-blue-950"
                        style={portfolioBackground}
                      >
                        <div className="flex h-full items-center justify-center bg-blue-950/20">
                          <span className="text-3xl font-black text-white sm:text-6xl">
                            Portfolio
                          </span>
                        </div>
                      </div>

                      <DialogTitle className="pr-12 text-4xl font-black tracking-tight text-blue-950">
                        Portfolio
                      </DialogTitle>
                      <DialogDescription className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-950/75">
                        A personal portfolio for showcasing my experience,
                        technology stack, and selected projects.
                      </DialogDescription>
                    </motion.div>
                  </DialogContent>
                </DialogPortal>
              )}
            </AnimatePresence>
          </Dialog>
        </LayoutGroup>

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

import { useReducedMotion } from '../../hooks/useReducedMotion'
import { motion } from 'motion/react'
import type { Variants } from 'motion/react'
import { useState } from 'react'

const title = 'Hello, I am Noah Finney'

const letterVariants: Variants = {
  static: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: { duration: 0 },
  },
  hidden: { opacity: 0, y: 34, rotate: -8, scale: 0.7 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 470, damping: 13, mass: 0.65 },
  },
}

const copyVariants: Variants = {
  static: { opacity: 1, x: 0, transition: { duration: 0 } },
  hidden: { opacity: 0, x: -42 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
}

const fadeVariants: Variants = {
  static: { opacity: 1, transition: { duration: 0 } },
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
}

export function AboutSection({
  skipIntro = false,
  onIntroComplete,
}: {
  skipIntro?: boolean
  onIntroComplete?: () => void
}) {
  const reducedMotion = useReducedMotion()
  const immediate = skipIntro || reducedMotion
  const [titleComplete, setTitleComplete] = useState(skipIntro)
  const [subtitleComplete, setSubtitleComplete] = useState(skipIntro)

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="flex flex-col items-start justify-between gap-10 px-5 pb-16 pt-24 2xl:flex-row sm:px-10 sm:py-20 xl:px-16 2xl:px-24"
    >
      <div className="min-w-0 max-w-4xl">
        <motion.h1
          id="about-heading"
          className="mb-7 flex flex-wrap text-[clamp(2.5rem,5vw,6rem)] font-black leading-[0.98] tracking-tight text-blue-950"
          initial={immediate ? false : 'hidden'}
          animate={immediate ? 'static' : 'visible'}
          transition={{
            staggerChildren: immediate ? 0 : 0.045,
            delayChildren: immediate ? 0 : 0.18,
          }}
          aria-label={title}
          onAnimationComplete={() => setTitleComplete(true)}
        >
          {title.split(' ').map((word, wordIndex) => (
            <span key={wordIndex} className="mr-[0.28em] inline-flex">
              {word.split('').map((character, index) => (
                <motion.span
                  key={`${character}-${index}`}
                  variants={letterVariants}
                  className={character === ' ' ? 'w-[0.28em]' : 'inline-block'}
                  aria-hidden="true"
                >
                  {character === ' ' ? '\u00a0' : character}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="mb-8 text-xl font-semibold uppercase tracking-[0.16em] text-blue-700 sm:text-2xl"
          initial={immediate ? false : 'hidden'}
          animate={immediate ? 'static' : titleComplete ? 'visible' : 'hidden'}
          variants={copyVariants}
          onAnimationComplete={() => {
            if (titleComplete) {
              setSubtitleComplete(true)
              onIntroComplete?.()
            }
          }}
        >
          Full stack developer
        </motion.p>

        <motion.div
          className="max-w-2xl space-y-5 text-lg leading-relaxed text-blue-950/75 sm:text-xl"
          initial={immediate ? false : 'hidden'}
          animate={
            immediate ? 'static' : subtitleComplete ? 'visible' : 'hidden'
          }
          variants={fadeVariants}
        >
          <p>
            I build thoughtful digital experiences from the first idea to the
            final pixel. I like clean interfaces, useful products, and code that
            feels as good to work in as it does to use.
          </p>
          <p>
            My experience includes full-time software development at Mantiq Labs
            and industry placements in business intelligence and digital
            content. I completed a Level 4 Software Developer Apprenticeship
            with a Merit.
          </p>
          <p>
            Explore my technical skills, experience and projects below, or get
            in touch to discuss a development opportunity.
          </p>
          <a
            href="/Noah-Finney-CV.pdf"
            download="Noah-Finney-CV.pdf"
            className="inline-flex items-center rounded-lg bg-blue-950 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            Download CV (PDF)
          </a>
        </motion.div>
      </div>

      <motion.img
        src="/headshot.png"
        alt="Noah Finney"
        className="order-first mx-auto size-40 shrink-0 rounded-full object-cover shadow-2xl ring-8 ring-white sm:size-48 2xl:order-last 2xl:mx-0 2xl:size-64 2xl:ring-12"
        initial={immediate ? false : { opacity: 0, scale: 0.86, y: 18 }}
        animate={
          immediate || subtitleComplete
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.86, y: 18 }
        }
        transition={{ duration: reducedMotion ? 0 : 0.8, ease: 'easeOut' }}
      />
    </section>
  )
}

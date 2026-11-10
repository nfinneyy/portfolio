import { motion } from 'motion/react'
import type { Variants } from 'motion/react'
import { useState } from 'react'

const title = 'Hello, I am Noah Finney'

const letterVariants: Variants = {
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
  hidden: { opacity: 0, x: -42 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
}

const fadeVariants: Variants = {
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
  const [titleComplete, setTitleComplete] = useState(skipIntro)
  const [subtitleComplete, setSubtitleComplete] = useState(skipIntro)

  return (
    <section
      id="about"
      className="flex flex-col items-start justify-between gap-10 px-5 pb-16 pt-24 2xl:flex-row sm:px-10 sm:py-20 xl:px-16 2xl:px-24"
    >
      <div className="min-w-0 max-w-4xl">
        <motion.div
          className="mb-7 flex flex-wrap text-[clamp(2.5rem,5vw,6rem)] font-black leading-[0.98] tracking-tight text-blue-950"
          initial={skipIntro ? false : 'hidden'}
          animate="visible"
          transition={{ staggerChildren: 0.045, delayChildren: 0.18 }}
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
        </motion.div>

        <motion.p
          className="mb-8 text-xl font-semibold uppercase tracking-[0.16em] text-blue-700 sm:text-2xl"
          initial={skipIntro ? false : 'hidden'}
          animate={titleComplete ? 'visible' : 'hidden'}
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
          initial={skipIntro ? false : 'hidden'}
          animate={subtitleComplete ? 'visible' : 'hidden'}
          variants={fadeVariants}
        >
          <p>
            I build thoughtful digital experiences from the first idea to the
            final pixel. I like clean interfaces, useful products, and code that
            feels as good to work in as it does to use.
          </p>
          <p>Take a look around to see what I have been making lately.</p>
          <p>
            {' '}
            lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a
            diam lectus. Sed sit amet ipsum mauris. Maecenas congue ligula ac
            quam viverra nec consectetur ante hendrerit. Donec et mollis dolor.
            Praesent et diam eget libero egestas mattis sit amet vitae augue.
            Nam tincidunt congue enim, ut porta lorem lacinia consectetur. Donec
            ut libero sed arcu vehicula ultricies a non tortor. Lorem ipsum
            dolor sit amet, consectetur adipiscing elit. Aenean ut gravida
            lorem. Ut turpis felis, pulvinar a semper sed, adipiscing id dolor.
          </p>
        </motion.div>
      </div>

      <motion.img
        src="/headshot.png"
        alt="Noah Finney"
        className="order-first mx-auto size-40 shrink-0 rounded-full object-cover shadow-2xl ring-8 ring-white sm:size-48 2xl:order-last 2xl:mx-0 2xl:size-64 2xl:ring-12"
        initial={skipIntro ? false : { opacity: 0, scale: 0.86, y: 18 }}
        animate={
          subtitleComplete
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.86, y: 18 }
        }
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </section>
  )
}

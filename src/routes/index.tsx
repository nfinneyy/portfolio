import { useReducedMotion } from '../hooks/useReducedMotion'
import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { useState } from 'react'

import { AboutSection } from '../components/sections/aboutSection'
import { ContactSection } from '../components/sections/contactSection'
import { ExperienceSection } from '../components/sections/experienceSection'
import { ProjectsSection } from '../components/sections/projectsSection'
import { TechStackSection } from '../components/sections/techStackSection'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const reducedMotion = useReducedMotion()
  const [skipIntro] = useState(() => window.location.hash !== '')
  const [introComplete, setIntroComplete] = useState(skipIntro)

  return (
    <main>
      <AboutSection
        skipIntro={skipIntro || !!reducedMotion}
        onIntroComplete={() => setIntroComplete(true)}
      />

      <motion.div
        initial={skipIntro || reducedMotion ? false : { opacity: 0 }}
        animate={{
          opacity: introComplete || skipIntro || reducedMotion ? 1 : 0,
        }}
        transition={{ duration: reducedMotion ? 0 : 0.8, ease: 'easeOut' }}
      >
        <TechStackSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </motion.div>
    </main>
  )
}

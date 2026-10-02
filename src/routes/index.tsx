import { createFileRoute } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { useState } from 'react'

import { AboutSection } from '../components/sections/aboutSection'
import { ContactSection } from '../components/sections/contactSection'
import { ExperienceSection } from '../components/sections/experienceSection'
import { ProjectsSection } from '../components/sections/projectsSection'
import { TechStackSection } from '../components/sections/techStackSection'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const [introComplete, setIntroComplete] = useState(false)

  return (
    <main>
      <AboutSection onIntroComplete={() => setIntroComplete(true)} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <TechStackSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
      </motion.div>
    </main>
  )
}

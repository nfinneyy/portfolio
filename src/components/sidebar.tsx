import { useReducedMotion } from '../hooks/useReducedMotion'
import { SidebarBackground } from './sidebarBackground'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { FiMenu, FiX } from 'react-icons/fi'

function SidebarButton({
  to,
  rotate = 0,
  children,
  active,
  onNavigate,
}: {
  to: string
  rotate: number
  children: React.ReactNode
  active: boolean
  onNavigate: () => void
}) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.span
      initial={{ rotate: rotate }}
      whileHover={
        reducedMotion
          ? undefined
          : {
              scale: 1.15,
              y: -6,
              rotate: rotate - 2,
            }
      }
      transition={{
        type: 'spring',
        stiffness: 350,
        damping: 9,
      }}
      className="relative w-fit max-w-full text-4xl font-bold"
    >
      <a
        href={to}
        aria-current={active ? 'location' : undefined}
        onClick={onNavigate}
        className="sidebar-link relative isolate inline-block text-blue-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white"
      >
        {children}
      </a>
    </motion.span>
  )
}

const navigationItems = [
  { id: 'about', label: 'About Me', rotate: -2 },
  { id: 'tech-stack', label: 'Tech Stack', rotate: 2 },
  { id: 'experience', label: 'Experience', rotate: 2 },
  { id: 'projects', label: 'Projects', rotate: -2 },
  { id: 'contact', label: 'Contact', rotate: 2 },
]

function SidebarLinks({
  activeSection,
  onNavigate,
}: {
  activeSection: string
  onNavigate: (id: string) => void
}) {
  return (
    <nav
      aria-label="Main navigation"
      className="flex flex-col gap-5 lg:-space-y-1 lg:gap-4"
    >
      {navigationItems.map(({ id, label, rotate }) => (
        <SidebarButton
          key={id}
          to={`/#${id}`}
          rotate={rotate}
          active={activeSection === id}
          onNavigate={() => onNavigate(id)}
        >
          {label}
        </SidebarButton>
      ))}
    </nav>
  )
}

export function Sidebar() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const sections = navigationItems
        .map(({ id }) => document.getElementById(id))
        .filter((section): section is HTMLElement => section !== null)
      if (!sections.length) return

      const readingLine = Math.min(window.innerHeight * 0.35, 240)
      let current = sections[0].id
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine) {
          current = section.id
        }
      }
      // The last section may be too short to reach the reading line.
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2
      ) {
        current = sections[sections.length - 1].id
      }
      setActiveSection(current)
    }
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)
    window.addEventListener('load', scheduleUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
      window.removeEventListener('load', scheduleUpdate)
    }
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <>
      <aside
        aria-label="Site navigation"
        className="sticky top-0 z-40 hidden h-screen w-80 shrink-0 lg:block"
      >
        <SidebarBackground>
          <SidebarLinks
            activeSection={activeSection}
            onNavigate={setActiveSection}
          />
        </SidebarBackground>
      </aside>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label="Open navigation"
            className="fixed right-5 top-5 z-50 rounded-full bg-blue-950 p-3 text-blue-100 shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 lg:hidden"
          >
            <FiMenu className="size-6" aria-hidden="true" />
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="drawer-overlay fixed inset-0 z-[10000] bg-blue-950/45 backdrop-blur-sm" />
          <Dialog.Content
            aria-describedby={undefined}
            className="mobile-drawer fixed inset-y-0 right-0 z-[10001] h-dvh w-[min(20rem,calc(100%-3rem))] outline-none"
          >
            <Dialog.Title className="sr-only">Navigation</Dialog.Title>
            <SidebarBackground edge="left">
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close navigation"
                  className="absolute right-5 top-5 rounded-full p-3 text-blue-100 focus-visible:outline-2 focus-visible:outline-blue-200"
                >
                  <FiX className="size-6" aria-hidden="true" />
                </button>
              </Dialog.Close>
              <SidebarLinks
                activeSection={activeSection}
                onNavigate={(id) => {
                  setActiveSection(id)
                  setOpen(false)
                }}
              />
            </SidebarBackground>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}

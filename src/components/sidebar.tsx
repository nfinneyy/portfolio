import { useReducedMotion } from '../hooks/useReducedMotion'
import { SidebarBackground } from './sidebarBackground'
import { motion } from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { trackEvent } from '../analytics'

const navigationItems = [
  { id: 'about', label: 'About Me', rotate: -2 },
  { id: 'tech-stack', label: 'Tech Stack', rotate: 2 },
  { id: 'experience', label: 'Experience', rotate: 2 },
  { id: 'projects', label: 'Projects', rotate: -2 },
  { id: 'contact', label: 'Contact', rotate: 2 },
]

type SelectionBounds = {
  x: number
  y: number
  width: number
  height: number
  rotate: number
}

function SidebarLinks({
  activeSection,
  onNavigate,
}: {
  activeSection: string
  onNavigate: (id: string) => void
}) {
  const reducedMotion = useReducedMotion()
  const navRef = useRef<HTMLElement>(null)
  const [selection, setSelection] = useState<SelectionBounds | null>(null)

  useLayoutEffect(() => {
    const nav = navRef.current
    const item = nav?.querySelector<HTMLElement>(
      `[data-nav-item="${activeSection}"]`,
    )
    if (!nav || !item) return
    const measure = () => {
      setSelection({
        x: item.offsetLeft - 8,
        y: item.offsetTop - 4,
        width: item.offsetWidth + 16,
        height: item.offsetHeight + 8,
        rotate:
          navigationItems.find(({ id }) => id === activeSection)?.rotate ?? 0,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    observer.observe(item)
    return () => observer.disconnect()
  }, [activeSection])

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="relative isolate flex flex-col gap-5 lg:-space-y-1 lg:gap-4"
    >
      {selection && (
        <motion.div
          aria-hidden="true"
          className="nav-selection pointer-events-none absolute left-0 top-0 -z-10 bg-white"
          initial={false}
          animate={selection}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 450, damping: 35 }
          }
        />
      )}
      {navigationItems.map(({ id, label, rotate }) => (
        <span
          key={id}
          data-nav-item={id}
          className="relative w-fit max-w-full text-4xl font-bold"
          style={{ transform: `rotate(${rotate}deg)` }}
        >
          <a
            href={`/#${id}`}
            aria-current={activeSection === id ? 'location' : undefined}
            onClick={() => onNavigate(id)}
            className="sidebar-link relative inline-block text-blue-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white"
          >
            {label}
          </a>
        </span>
      ))}
      <a
        href="/Noah-Finney-CV.pdf"
        download="Noah-Finney-CV.pdf"
        className="sidebar-link relative inline-flex w-fit max-w-full items-center gap-2 text-3xl font-bold text-blue-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white"
        style={{ transform: 'rotate(-2deg)' }}
      >
        Download CV
        <FiArrowUpRight className="size-8 shrink-0" aria-hidden="true" />
      </a>
    </nav>
  )
}

export function Sidebar() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const pendingNavigation = useRef<string | null>(null)
  const navigationTimeout = useRef<number | undefined>(undefined)

  const navigate = (id: string) => {
    pendingNavigation.current = id
    setActiveSection(id)
    window.clearTimeout(navigationTimeout.current)
    // Also release when the link points to the current position and no scroll fires.
    navigationTimeout.current = window.setTimeout(() => {
      pendingNavigation.current = null
    }, 3000)
  }

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (pendingNavigation.current) return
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
    const finishNavigation = () => {
      window.clearTimeout(navigationTimeout.current)
      pendingNavigation.current = null
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const scheduleUpdate = () => {
      if (pendingNavigation.current) {
        const target = document.getElementById(pendingNavigation.current)
        if (target) {
          const padding =
            parseFloat(
              getComputedStyle(document.documentElement).scrollPaddingTop,
            ) || 0
          const destination = Math.max(
            0,
            Math.min(
              target.getBoundingClientRect().top + window.scrollY - padding,
              document.documentElement.scrollHeight - window.innerHeight,
            ),
          )
          // A pause mid-scroll is not completion: release only at the destination.
          if (Math.abs(window.scrollY - destination) <= 2) finishNavigation()
        }
        return
      }
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        [
          'ArrowUp',
          'ArrowDown',
          'PageUp',
          'PageDown',
          'Home',
          'End',
          ' ',
        ].includes(event.key)
      ) {
        finishNavigation()
      }
    }
    const handleHashChange = () => {
      if (
        pendingNavigation.current &&
        window.location.hash !== `#${pendingNavigation.current}`
      ) {
        finishNavigation()
      } else {
        scheduleUpdate()
      }
    }
    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('scrollend', scheduleUpdate)
    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('wheel', finishNavigation, { passive: true })
    window.addEventListener('touchstart', finishNavigation, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('load', scheduleUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(navigationTimeout.current)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('scrollend', scheduleUpdate)
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('wheel', finishNavigation)
      window.removeEventListener('touchstart', finishNavigation)
      window.removeEventListener('keydown', handleKeyDown)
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
          <SidebarLinks activeSection={activeSection} onNavigate={navigate} />
        </SidebarBackground>
      </aside>
      <Dialog.Root
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen)
          if (nextOpen) trackEvent('open-navigation', 'Open mobile navigation')
        }}
      >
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
                  navigate(id)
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

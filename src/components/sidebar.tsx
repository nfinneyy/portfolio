import { SidebarBackground } from './sidebarBackground'
import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { useRef, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

function SidebarButton({
  to,
  rotate = 0,
  children,
}: {
  to: string
  rotate: number
  children: React.ReactNode
}) {
  return (
    <motion.span
      initial={{ rotate: rotate }}
      whileHover={{
        scale: 1.15,
        y: -6,
        rotate: rotate - 2,
      }}
      transition={{
        type: 'spring',
        stiffness: 350,
        damping: 9,
      }}
      className={`text-blue-200 text-4xl font-bold hover:text-black transition-colors`}
    >
      <Link to={to}>{children}</Link>
    </motion.span>
  )
}

export function Sidebar() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  return (
    <header className="sticky top-0 z-40 shrink-0 lg:h-screen lg:w-80">
      <div className="flex h-16 items-center justify-between bg-blue-950 px-5 text-blue-100 lg:hidden">
        <a href="#about" className="font-bold" onClick={() => setOpen(false)}>
          Noah Finney
        </a>
        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="portfolio-navigation"
          className="rounded-lg p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-200"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX className="size-6" /> : <FiMenu className="size-6" />}
        </button>
      </div>
      <nav
        id="portfolio-navigation"
        aria-label="Main navigation"
        className={`${open ? 'block' : 'hidden'} max-h-[calc(100dvh-4rem)] overflow-y-auto shadow-xl lg:block lg:max-h-none lg:overflow-visible lg:shadow-none`}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setOpen(false)
            toggleRef.current?.focus()
          }
        }}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a')) {
            setOpen(false)
            if (window.matchMedia('(width < 64rem)').matches) {
              toggleRef.current?.focus()
            }
          }
        }}
      >
        <SidebarBackground>
          <SidebarButton to="/#about" rotate={-2}>
            About Me
          </SidebarButton>
          <SidebarButton to="/#tech-stack" rotate={2}>
            Tech Stack
          </SidebarButton>
          <SidebarButton to="/#experience" rotate={2}>
            Experience
          </SidebarButton>
          <SidebarButton to="/#projects" rotate={-2}>
            Projects
          </SidebarButton>
          <SidebarButton to="/#contact" rotate={2}>
            Contact
          </SidebarButton>
        </SidebarBackground>
      </nav>
    </header>
  )
}

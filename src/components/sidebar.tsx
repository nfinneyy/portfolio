import { SidebarBackground } from './sidebarBackground'
import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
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

function SidebarLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav
      aria-label="Main navigation"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest('a')) onNavigate?.()
      }}
      className="flex flex-col gap-5 lg:-space-y-1 lg:gap-4"
    >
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
    </nav>
  )
}

export function Sidebar() {
  const [open, setOpen] = useState(false)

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
      <aside className="sticky top-0 z-40 hidden h-screen w-80 shrink-0 lg:block">
        <SidebarBackground>
          <SidebarLinks />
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
              <SidebarLinks onNavigate={() => setOpen(false)} />
            </SidebarBackground>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}

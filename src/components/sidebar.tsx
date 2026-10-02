import { SidebarBackground } from './sidebarBackground'
import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'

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
  return (
    <div className="relative h-screen w-80">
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
    </div>
  )
}

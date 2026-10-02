import { motion, useTime, useTransform } from 'framer-motion'
import { useId } from 'react'

// Move overlapping ripples down the edge at a steady speed, without keyframes.
function waterPath(time: number) {
  const phase = (time / 6000) * Math.PI * 2
  let path = 'M0 0'

  for (let y = 10; y <= 1000; y += 10) {
    const position = y / 1000
    const taper = Math.min(1, y / 100, (1000 - y) / 100)
    const envelope = taper * taper * (3 - 2 * taper)
    const ripple =
      22 * Math.sin(position * Math.PI * 4 - phase) +
      7 * Math.sin(position * Math.PI * 8 - phase * 2 + 0.8)
    const x = envelope * (42 + ripple)
    path += ` L${x.toFixed(3)} ${y}`
  }

  return `${path} Z`
}

export function SidebarBackground({ children }: { children: React.ReactNode }) {
  const gradientId = useId()
  const time = useTime()
  const wavePath = useTransform(time, waterPath)

  return (
    <aside
      className="relative h-screen w-80"
      style={{
        backgroundImage:
          'linear-gradient(to bottom in srgb, var(--color-blue-950), var(--color-blue-800))',
      }}
    >
      <div className="relative z-10 p-10 flex flex-col -space-y-1 gap-4">
        {children}
      </div>

      <svg
        className="absolute left-full top-0 h-full w-18"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="0"
            y2="1000"
            colorInterpolation="sRGB"
          >
            <stop offset="0%" stopColor="var(--color-blue-950)" />
            <stop offset="100%" stopColor="var(--color-blue-800)" />
          </linearGradient>
        </defs>
        {/* fills the straight gap before the curved border starts */}
        <rect x="0" y="0" width="20" height="1000" fill="white" />

        {/* white curved border */}
        <motion.path d={wavePath} fill="white" transform="translate(20 0)" />

        {/* actual water */}
        <motion.path d={wavePath} fill={`url(#${gradientId})`} />
      </svg>
    </aside>
  )
}

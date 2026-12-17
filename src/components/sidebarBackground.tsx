import { useReducedMotion } from '../hooks/useReducedMotion'
import { motion, useTime, useTransform } from 'motion/react'
import { useId } from 'react'
import type { CSSProperties } from 'react'

// Stable variation keeps the bubbles from jumping when the sidebar re-renders.
const bubbles = Array.from({ length: 18 }, (_, index) => ({
  size: 10 + ((index * 37 + 13) % 47),
  left: 4 + ((index * 43 + 7) % 83),
  duration: 12 + ((index * 7) % 17),
  delay: -((index * 11 + 3) % 29),
  drift: ((index * 17) % 49) - 24,
}))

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

export function SidebarBackground({
  children,
  edge = 'right',
}: {
  children: React.ReactNode
  edge?: 'left' | 'right'
}) {
  const gradientId = useId()
  const reducedMotion = useReducedMotion()
  const time = useTime()
  const wavePath = useTransform(time, (value) =>
    waterPath(reducedMotion ? 0 : value),
  )

  return (
    <div
      className="relative h-full w-full"
      style={{
        backgroundImage:
          'linear-gradient(to bottom in srgb, var(--color-blue-950), var(--color-blue-800))',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {bubbles.map((bubble, index) => (
          <span
            key={index}
            className="sidebar-bubble absolute rounded-full bg-blue-200/20"
            style={
              {
                width: bubble.size,
                height: bubble.size,
                left: `${bubble.left}%`,
                '--bubble-duration': `${bubble.duration}s`,
                '--bubble-delay': `${bubble.delay}s`,
                '--bubble-drift': `${bubble.drift}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="relative z-10 h-full overflow-y-auto px-6 pb-10 pt-24 lg:p-10">
        {children}
      </div>

      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 h-full w-12 lg:w-18 ${edge === 'left' ? 'right-full -scale-x-100' : 'left-full'}`}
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
    </div>
  )
}

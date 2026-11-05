import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

type CursorState = 'default' | 'pointer' | 'grab'

export function CustomCursor() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const [cursorState, setCursorState] = useState<CursorState>('default')

  const springX = useSpring(x, {
    stiffness: 700,
    damping: 40,
  })

  const springY = useSpring(y, {
    stiffness: 700,
    damping: 40,
  })

  useEffect(() => {
    const handleMouseMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x.set(event.clientX)
      y.set(event.clientY)

      const target = event.target as HTMLElement

      if (target.closest('a, button, [role="button"]')) {
        setCursorState('pointer')
      } else if (target.closest('[data-cursor="grab"]')) {
        setCursorState('grab')
      } else {
        setCursorState('default')
      }
    }

    window.addEventListener('pointermove', handleMouseMove)

    return () => {
      window.removeEventListener('pointermove', handleMouseMove)
    }
  }, [x, y])

  const cursorImages = {
    default: '/cursor/wii-cursor.png',
    pointer: '/cursor/wii-pointer.png',
    grab: '/cursor/wii-grab.png',
  }

  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[10002] h-10 w-10"
      style={{
        x: springX,
        y: springY,
      }}
      animate={{
        scale: cursorState === 'pointer' ? 1.15 : 1,
        rotate: cursorState === 'pointer' ? -6 : 0,
      }}
      transition={{
        type: 'spring',
        stiffness: 500,
        damping: 25,
      }}
    >
      <motion.img
        key={cursorState}
        src={cursorImages[cursorState]}
        alt=""
        className="h-full w-full"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.12 }}
      />
    </motion.div>
  )
}

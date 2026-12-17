import { useReducedMotion } from '../hooks/useReducedMotion'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

type CursorState = 'default' | 'pointer' | 'grab'

const cursorImages = {
  default: '/cursor/wii-cursor.png',
  pointer: '/cursor/wii-pointer.png',
  grab: '/cursor/wii-grab.png',
}

export function CustomCursor() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const reducedMotion = useReducedMotion()
  const [imagesReady, setImagesReady] = useState(false)
  const [cursorState, setCursorState] = useState<CursorState>('default')

  const springX = useSpring(x, { stiffness: 700, damping: 40 })
  const springY = useSpring(y, { stiffness: 700, damping: 40 })

  useEffect(() => {
    let cancelled = false
    const images = Object.values(cursorImages).map((src) => {
      return new Promise<void>((resolve, reject) => {
        const image = new Image()
        image.onload = () => resolve()
        image.onerror = () => reject(new Error('Cursor image unavailable'))
        image.src = src
      })
    })

    // Keep the native cursor until every state has a usable image.
    Promise.all(images).then(
      () => {
        if (!cancelled) setImagesReady(true)
      },
      () => {
        if (!cancelled) setImagesReady(false)
      },
    )
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!imagesReady || reducedMotion) return

    const desktop = window.matchMedia('(hover: hover) and (pointer: fine)')
    let active = false
    const deactivate = () => {
      active = false
      document.documentElement.classList.remove('custom-cursor-active')
    }
    const handleMouseMove = (event: PointerEvent) => {
      const target = event.target
      if (
        !desktop.matches ||
        event.pointerType !== 'mouse' ||
        !(target instanceof Element) ||
        target.closest(
          'input, textarea, select, [contenteditable]:not([contenteditable="false"])',
        )
      ) {
        deactivate()
        return
      }

      x.set(event.clientX)
      y.set(event.clientY)
      if (!active) {
        springX.jump(event.clientX)
        springY.jump(event.clientY)
      }

      if (target.closest('a, button, [role="button"]')) {
        setCursorState('pointer')
      } else if (target.closest('[data-cursor="grab"]')) {
        setCursorState('grab')
      } else {
        setCursorState('default')
      }

      active = true
      document.documentElement.classList.add('custom-cursor-active')
    }

    window.addEventListener('pointermove', handleMouseMove)
    window.addEventListener('blur', deactivate)
    document.documentElement.addEventListener('pointerleave', deactivate)
    document.addEventListener('visibilitychange', deactivate)
    desktop.addEventListener('change', deactivate)
    return () => {
      deactivate()
      window.removeEventListener('pointermove', handleMouseMove)
      window.removeEventListener('blur', deactivate)
      document.documentElement.removeEventListener('pointerleave', deactivate)
      document.removeEventListener('visibilitychange', deactivate)
      desktop.removeEventListener('change', deactivate)
    }
  }, [imagesReady, reducedMotion, springX, springY, x, y])

  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[10002] h-10 w-10"
      style={{ x: springX, y: springY }}
      animate={{
        scale: cursorState === 'pointer' ? 1.15 : 1,
        rotate: cursorState === 'pointer' ? -6 : 0,
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
    >
      <img
        src={cursorImages[cursorState]}
        alt=""
        className="h-full w-full"
        onError={() => {
          document.documentElement.classList.remove('custom-cursor-active')
          setImagesReady(false)
        }}
      />
    </motion.div>
  )
}

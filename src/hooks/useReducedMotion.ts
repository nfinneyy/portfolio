import { useEffect, useState } from 'react'

const query = '(prefers-reduced-motion: reduce)'

// Subscribe explicitly so a preference change also updates running animations.
export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setReducedMotion(media.matches)
    media.addEventListener('change', update)
    update()
    return () => media.removeEventListener('change', update)
  }, [])

  return reducedMotion
}

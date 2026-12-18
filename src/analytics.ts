type AnalyticsEvent = {
  path: string
  title: string
  event: true
}

declare global {
  interface Window {
    goatcounter?: { count?: (event?: AnalyticsEvent) => void }
  }
}

const pendingEvents: AnalyticsEvent[] = []
let enabled = false
let optedOut = false

export function isAnalyticsDisabled() {
  try {
    return optedOut || localStorage.getItem('skipgc') === 't'
  } catch {
    return optedOut
  }
}

export function disableAnalytics() {
  optedOut = true
  enabled = false
  pendingEvents.length = 0
  try {
    localStorage.setItem('skipgc', 't')
    return true
  } catch {
    return false
  }
}

export function trackEvent(path: string, title: string) {
  if (!enabled || isAnalyticsDisabled()) return
  const event: AnalyticsEvent = { path, title, event: true }
  try {
    if (window.goatcounter?.count) window.goatcounter.count(event)
    else if (pendingEvents.length < 50) pendingEvents.push(event)
  } catch {
    // Analytics must never interrupt navigation or dialog interactions.
  }
}

export function initAnalytics() {
  if (
    enabled ||
    isAnalyticsDisabled() ||
    !import.meta.env.PROD ||
    !['noahfinney.com', 'www.noahfinney.com'].includes(location.hostname)
  ) {
    return
  }
  enabled = true

  const script = document.createElement('script')
  script.src = '/count.js'
  script.async = true
  script.dataset.goatcounter = '/count'
  // Link events are handled below, including links rendered inside portals.
  script.dataset.goatcounterSettings = JSON.stringify({
    no_events: true,
    no_onload: true,
  })
  script.onload = () => {
    if (!enabled || isAnalyticsDisabled()) return
    window.goatcounter?.count?.()
    for (const event of pendingEvents.splice(0)) {
      trackEvent(event.path, event.title)
    }
  }
  script.onerror = () => {
    pendingEvents.length = 0
    enabled = false
  }
  document.head.appendChild(script)

  const trackLink = (event: MouseEvent) => {
    if (event.type === 'auxclick' && event.button !== 1) return
    if (!(event.target instanceof Element)) return
    const link = event.target.closest('a[href]')
    if (!(link instanceof HTMLAnchorElement)) return
    const url = new URL(link.href)
    const source = link.closest('section')?.id || 'navigation'

    if (
      url.pathname === '/Noah-Finney-CV.pdf' &&
      url.origin === location.origin
    ) {
      trackEvent(`download-cv-${source}`, `CV download (${source})`)
    } else if (url.protocol === 'mailto:') {
      trackEvent('click-email', 'Email link')
    } else if (url.origin === location.origin && url.hash) {
      trackEvent(
        `navigate-${url.hash.slice(1)}`,
        `Navigate to ${url.hash.slice(1)}`,
      )
    } else if (url.protocol === 'https:' || url.protocol === 'http:') {
      // Exclude query strings and fragments from analytics event names.
      const destination = `${url.hostname}${url.pathname}`
      trackEvent(`click-link-${destination}`, `Link: ${destination}`)
    }
  }
  document.addEventListener('click', trackLink, true)
  document.addEventListener('auxclick', trackLink, true)
}

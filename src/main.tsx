import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  scrollRestoration: true,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const rootElement = document.getElementById('app')!

// Count arrivals on the live site, not local development or section navigation.
if (
  import.meta.env.PROD &&
  ['noahfinney.com', 'www.noahfinney.com'].includes(window.location.hostname)
) {
  const script = document.createElement('script')
  script.src = '/count.js'
  script.async = true
  script.dataset.goatcounter = '/count'
  script.dataset.goatcounterSettings = JSON.stringify({ no_events: true })
  document.head.appendChild(script)
}

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(<RouterProvider router={router} />)
}

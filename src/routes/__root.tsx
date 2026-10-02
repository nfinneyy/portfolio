import { Link, Outlet, createRootRoute } from '@tanstack/react-router'

import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import '../styles.css'

import { Sidebar } from '../components/sidebar'
import { CustomCursor } from '../components/customMouse'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <CustomCursor />
      <div className="crt-overlay" aria-hidden="true" />
      <div className="flex min-h-screen w-full bg-blue-100">
        <div className="sticky top-0 h-screen shrink-0">
          <Sidebar />
        </div>
        <div className="flex-1 ml-10">
          <Outlet />
        </div>
      </div>
      <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'TanStack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </>
  )
}

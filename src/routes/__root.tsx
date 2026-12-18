import { Outlet, createRootRoute } from '@tanstack/react-router'

import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import '../styles.css'

import { Sidebar } from '../components/sidebar'
import { CustomCursor } from '../components/customMouse'
import { PrivacyNotice } from '../components/privacyNotice'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <CustomCursor />
      <div className="crt-overlay" aria-hidden="true" />
      <div className="flex min-h-screen w-full flex-col bg-blue-100 lg:flex-row">
        <Sidebar />
        <div className="min-w-0 flex-1 lg:ml-10">
          <Outlet />
          <PrivacyNotice />
        </div>
      </div>
      {import.meta.env.DEV && (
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
      )}
    </>
  )
}

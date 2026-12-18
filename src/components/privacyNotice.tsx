import { useState } from 'react'
import { disableAnalytics, isAnalyticsDisabled } from '../analytics'

export function PrivacyNotice() {
  const [disabled, setDisabled] = useState(isAnalyticsDisabled)
  const [sessionOnly, setSessionOnly] = useState(false)

  return (
    <footer className="px-5 pb-8 text-sm text-blue-950/75 sm:px-10 xl:px-16 2xl:px-24">
      <details className="max-w-xl">
        <summary className="w-fit cursor-pointer rounded-sm py-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
          Privacy
        </summary>
        <div className="mt-2 space-y-3 leading-relaxed">
          <p>
            I use GoatCounter to collect website usage and device statistics to
            help improve this site. No tracking cookies are used, and IP
            addresses are not retained in the analytics database.
          </p>
          <p>
            <button
              type="button"
              disabled={disabled}
              onClick={() => {
                setSessionOnly(!disableAnalytics())
                setDisabled(true)
              }}
              className="cursor-pointer underline underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 disabled:cursor-default"
            >
              {disabled ? 'Analytics disabled' : 'Disable analytics'}
            </button>{' '}
            ·{' '}
            <a
              href="https://www.goatcounter.com/help/privacy?utm_source=chatgpt.com"
              className="underline underline-offset-4 hover:text-blue-950"
            >
              More information
            </a>
          </p>
          {sessionOnly && (
            <p role="status">
              Analytics are disabled for this page. Your browser blocked saving
              this preference, so it will not persist after a reload.
            </p>
          )}
        </div>
      </details>
    </footer>
  )
}

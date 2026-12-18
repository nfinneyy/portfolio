export function PrivacyNotice() {
  return (
    <footer className="px-5 pb-8 text-sm text-blue-950/75 sm:px-10 xl:px-16 2xl:px-24">
      <details className="max-w-xl">
        <summary className="w-fit cursor-pointer rounded-sm py-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
          Privacy
        </summary>
        <div className="mt-2 space-y-3 leading-relaxed">
          <p>
            I use self-hosted GoatCounter to understand how this portfolio is
            used. It counts page visits, project and navigation dialog opens,
            link clicks and CV download clicks. It also records referring sites,
            browser and device information, language, screen size and
            approximate location. Analytics data stays on my server.
          </p>
          <p>
            The analytics use no cookies or browser storage. IP addresses are
            processed briefly to estimate unique visits and location, but are
            not saved in the analytics database.
          </p>
          <p>
            Read{' '}
            <a
              href="https://www.goatcounter.com/help/privacy"
              className="underline underline-offset-4 hover:text-blue-950"
            >
              how GoatCounter handles visitor data
            </a>{' '}
            or{' '}
            <a
              href="mailto:noahfinney06@gmail.com"
              className="underline underline-offset-4 hover:text-blue-950"
            >
              email me
            </a>{' '}
            with any privacy questions.
          </p>
        </div>
      </details>
    </footer>
  )
}

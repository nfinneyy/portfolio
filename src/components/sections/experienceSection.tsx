const milestones = [
  { name: 'Endon High School', dates: '2017–2022' },
  { name: 'NSCG', dates: '2022–2024' },
  { name: 'GivEducation', dates: 'September 2024–2026' },
  { name: 'Jam Mantiq Learn', dates: 'January 2026–Present' },
]

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="flex  flex-col justify-center px-5 py-16 sm:px-10 sm:py-20 xl:px-16 2xl:px-24"
    >
      <h2 className="mb-16 text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950">
        Experience
      </h2>

      <div className="relative">
        <div
          className="absolute bottom-2 left-[0.4375rem] top-2 w-1 rounded-full bg-blue-800 xl:bottom-auto xl:left-[12.5%] xl:right-[12.5%] xl:top-[0.4375rem] xl:h-1 xl:w-auto"
          aria-hidden="true"
        />

        <ol className="relative grid gap-12 xl:grid-cols-4 xl:gap-8">
          {milestones.map(({ name, dates }) => (
            <li
              key={`${name}-${dates}`}
              className="relative pl-10 xl:pl-0 xl:pt-12 xl:text-center"
            >
              <span
                className="absolute left-0 top-0 size-4 rounded-full border-4 border-blue-800 bg-blue-100 xl:left-1/2 xl:-translate-x-1/2"
                aria-hidden="true"
              />

              <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-blue-700">
                {dates}
              </p>
              <h3 className="text-2xl font-black text-blue-950">{name}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

type Milestone = {
  name: string
  dates: string
  qualification?: string
  description?: string
  placements?: { name: string; dates: string; description: string }[]
}

const milestones: Milestone[] = [
  {
    name: 'Endon High School',
    dates: '2017–2022',
    description:
      'Achieved 11 GCSEs, including Computer Science (8), Maths (7), English Language (7) and English Literature (7).',
  },
  {
    name: 'Newcastle College',
    dates: '2022–2024',
    qualification:
      'T Level in Digital Production, Design and Development · Distinction',
    description:
      'Built a zoo and hotel website with booking systems and adjustable text sizes for my final project. Achieved an A overall in my first year, including an A* in the employer project, and completed two industry placements.',
    placements: [
      {
        name: 'Citizens Advice Bureau · Social Media Placement',
        dates: 'October 2022–July 2023',
        description:
          'Created and scheduled social media content, using analytics to improve timing. Worked with Canva, SilverStripe and SEO techniques to support website traffic.',
      },
      {
        name: 'Blue Bay Travel · Business Intelligence Placement',
        dates: 'November 2023–July 2024',
        description:
          'Used Parsio and a Flask webhook to extract email invoice data into Google BigQuery. Queried and verified customer data with SQL and JSON, collaborating with developers and analysts on dashboards for internal teams.',
      },
    ],
  },
  {
    name: 'Newcastle College',
    dates: '2024–October 2026',
    qualification: 'Level 4 Software Developer Apprenticeship · Merit',
    description:
      'Completed the BCS Software Developer Standard, combining full-time employment with structured learning in software design, development, testing, version control and stakeholder communication.',
  },
  { name: 'GivEducation', dates: 'September 2024–2026' },
  { name: 'Mantiq Learn', dates: 'January 2026–Present' },
]

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="flex flex-col justify-center px-5 py-16 sm:px-10 sm:py-20 xl:px-16 2xl:px-24"
    >
      <h2 className="mb-16 text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950">
        Experience
      </h2>

      <ol className="relative max-w-4xl space-y-12 before:absolute before:bottom-2 before:left-[0.4375rem] before:top-2 before:w-1 before:rounded-full before:bg-blue-800">
        {milestones.map(
          ({ name, dates, qualification, description, placements }) => (
            <li key={`${name}-${dates}`} className="relative pl-8 sm:pl-10">
              <span
                className="absolute left-0 top-0 size-4 rounded-full border-4 border-blue-800 bg-blue-100"
                aria-hidden="true"
              />
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-blue-700">
                {dates}
              </p>
              <h3 className="text-2xl font-black text-blue-950">{name}</h3>
              {qualification && (
                <p className="mt-2 font-bold leading-relaxed text-blue-900">
                  {qualification}
                </p>
              )}
              {description && (
                <p className="mt-3 max-w-3xl leading-relaxed text-blue-950/75">
                  {description}
                </p>
              )}
              {placements && (
                <ul
                  className="mt-6 space-y-5 border-l-2 border-blue-300 pl-4 sm:pl-5"
                  aria-label="T Level industry placements"
                >
                  {placements.map((placement) => (
                    <li key={placement.name}>
                      <h4 className="font-bold text-blue-950">
                        {placement.name}
                      </h4>
                      <p className="mt-1 text-sm font-semibold text-blue-700">
                        {placement.dates}
                      </p>
                      <p className="mt-2 leading-relaxed text-blue-950/75">
                        {placement.description}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ),
        )}
      </ol>
    </section>
  )
}

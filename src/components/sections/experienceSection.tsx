type Milestone = {
  name: string
  dates: string
  role?: string
  summary: string
  qualification?: string
  description: string
  highlights?: string[]
}

const professionalExperience: Milestone[] = [
  {
    name: 'Mantiq Labs',
    dates: 'September 2024–Present',
    role: 'Apprentice Software Developer',
    summary:
      'Built production web applications, teacher tools and organisational dashboards.',
    description:
      'Combined full-time software development with my Level 4 apprenticeship, covering software design, development, testing, version control and stakeholder communication. Joined GivEducation in September 2024, now Giv AI Labs under the Mantiq Labs branding. Mantiq Learn is a website product of the company.',
    highlights: [
      'React, TypeScript and backend development',
      'Improved build and deployment workflows',
    ],
  },
  {
    name: 'Blue Bay Travel',
    dates: 'November 2023–July 2024',
    role: 'Business Intelligence placement',
    summary: 'Automated invoice processing and reporting.',
    description:
      'Used Parsio and a Flask webhook to extract email invoice data into Google BigQuery. Queried and verified customer data with SQL and JSON, collaborating with developers and analysts on dashboards for internal teams.',
  },
  {
    name: 'Citizens Advice Bureau',
    dates: 'October 2022–July 2023',
    role: 'Social media placement',
    summary: 'Created content and supported website SEO.',
    description:
      'Created and scheduled social media content, using analytics to improve timing. Worked with Canva, SilverStripe and SEO techniques to support website traffic.',
  },
]

const education: Milestone[] = [
  {
    name: 'Newcastle College',
    dates: '2024–October 2026',
    role: 'Level 4 Software Developer Apprenticeship',
    summary: 'Merit.',
    qualification: 'BCS Software Developer Standard · Merit',
    description:
      'Completed my Level 4 Software Developer Apprenticeship with Newcastle College alongside full-time employment at GivEducation, achieving a Merit. Combined structured learning with software design, development, testing, version control and stakeholder communication.',
  },
  {
    name: 'Newcastle College',
    dates: '2022–2024',
    role: 'T Level in Digital Production, Design and Development',
    summary: 'Distinction.',
    description:
      'Achieved an A overall in my first year, with an A in exams and an A* in the employer project. Graduated with a Distinction and completed two industry placements.',
  },
  {
    name: 'Endon High School',
    dates: '2017–2022',
    summary: '11 GCSEs',
    description:
      'Achieved 11 GCSEs, including Computer Science (8), Maths (7), English Language (7) and English Literature (7).',
  },
]

function ExperienceTimeline({
  id,
  title,
  milestones,
}: {
  id: string
  title: string
  milestones: Milestone[]
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className="min-w-0">
      <h3
        id={`${id}-heading`}
        className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-black leading-tight tracking-tight text-blue-900 after:mt-4 after:block after:h-1.5 after:w-32 after:bg-blue-700"
      >
        {title}
      </h3>
      <ol className="relative mt-10 ml-3 space-y-10 pb-4 before:absolute before:inset-y-3 before:left-0 before:w-[3px] before:bg-blue-700 sm:mt-12 sm:space-y-12">
        {milestones.map(
          ({
            name,
            dates,
            role,
            summary,
            qualification,
            description,
            highlights,
          }) => (
            <li key={`${name}-${dates}`} className="relative pl-8 sm:pl-10">
              <span
                className="absolute -left-[10.5px] top-1 size-6 rounded-full border-[5px] border-blue-700 bg-blue-100"
                aria-hidden="true"
              />
              <p className="mb-1 text-sm font-extrabold uppercase tracking-[0.06em] text-blue-700 sm:text-base xl:text-lg">
                {dates}
              </p>
              <h4 className="text-[clamp(1.65rem,2.5vw,2.5rem)] font-black leading-[1.15] tracking-tight text-blue-950">
                {name}
              </h4>
              {role && (
                <p className="mt-1 text-lg font-bold leading-snug text-blue-700 sm:text-xl xl:text-2xl">
                  {role}
                </p>
              )}
              <p className="mt-2 text-base leading-relaxed text-blue-950/85 xl:text-lg">
                {summary}
              </p>
              {highlights && (
                <ul className="mt-2 space-y-1 text-base leading-relaxed text-blue-950/85 xl:text-lg">
                  {highlights.map((highlight) => (
                    <li key={highlight} className="flex items-baseline gap-3">
                      <span
                        className="relative -top-px size-2.5 shrink-0 rounded-full bg-blue-700"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
              {qualification && (
                <p className="mt-3 text-base font-bold leading-relaxed text-blue-900">
                  {qualification}
                </p>
              )}
              <p className="mt-3 text-base leading-relaxed text-blue-950/85 xl:text-lg">
                {description}
              </p>
            </li>
          ),
        )}
      </ol>
    </section>
  )
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="px-5 py-16 sm:px-10 sm:py-20 xl:px-16 2xl:px-24"
    >
      <h2
        id="experience-heading"
        className="mb-10 text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950 sm:mb-12"
      >
        Experience
      </h2>
      <div className="grid items-start gap-y-14 xl:grid-cols-[1.15fr_1fr] xl:gap-x-12 2xl:gap-x-16">
        <ExperienceTimeline
          id="professional"
          title="Professional Experience"
          milestones={professionalExperience}
        />
        <ExperienceTimeline
          id="education"
          title="Education"
          milestones={education}
        />
      </div>
    </section>
  )
}

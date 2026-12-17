import { useState } from 'react'
import type { CSSProperties } from 'react'

type Milestone = {
  name: string
  dates: string
  summary?: string
  qualification?: string
  description?: string
  featured?: boolean
}

const entries: Milestone[] = [
  {
    name: 'Endon High School',
    summary: '11 GCSEs, including Computer Science at grade 8.',
    dates: '2017\u20132022',
    description:
      'Achieved 11 GCSEs, including Computer Science (8), Maths (7), English Language (7) and English Literature (7).',
  },
  {
    name: 'Newcastle College',
    summary:
      'T Level in Digital Production, Design and Development. Distinction.',
    dates: '2022\u20132024',
    qualification:
      'T Level in Digital Production, Design and Development \u00b7 Distinction',
    description:
      'Achieved an A overall in my first year, with an A in exams and an A* in the employer project. Graduated with a Distinction and completed two industry placements.',
  },
  {
    name: 'Citizens Advice Bureau',
    summary: 'Social media placement as part of my T Level.',
    dates: 'October 2022\u2013July 2023',
    description:
      'Created and scheduled social media content, using analytics to improve timing. Worked with Canva, SilverStripe and SEO techniques to support website traffic.',
  },
  {
    name: 'Blue Bay Travel',
    summary: 'Business intelligence placement as part of my T Level.',
    dates: 'November 2023\u2013July 2024',
    description:
      'Used Parsio and a Flask webhook to extract email invoice data into Google BigQuery. Queried and verified customer data with SQL and JSON, collaborating with developers and analysts on dashboards for internal teams.',
  },
  {
    name: 'Mantiq Labs',
    featured: true,
    summary:
      'Full-time software development at Giv AI Labs, formerly GivEducation.',
    dates: 'September 2024\u2013Present',
    description:
      'Combined full-time software development with my Level 4 apprenticeship, covering software design, development, testing, version control and stakeholder communication. Joined GivEducation in September 2024, now Giv AI Labs under the Mantiq Labs branding. Mantiq Learn is a website product of the company.',
  },
]

const education: Milestone[] = [
  entries[0],
  entries[1],
  {
    name: 'Newcastle College',
    dates: '2024\u2013October 2026',
    summary: 'Level 4 Software Developer Apprenticeship. Merit.',
    qualification: 'BCS Software Developer Standard \u00b7 Merit',
    description:
      'Completed my Level 4 Software Developer Apprenticeship with Newcastle College alongside full-time employment at GivEducation, achieving a Merit. Combined structured learning with software design, development, testing, version control and stakeholder communication.',
  },
]

const professionalExperience: Milestone[] = [entries[2], entries[3], entries[4]]

function ExperienceTimeline({
  id,
  title,
  milestones,
}: {
  id: string
  title: string
  milestones: Milestone[]
}) {
  const [expanded, setExpanded] = useState<number | null>(null)
  return (
    <section aria-labelledby={`${id}-heading`}>
      <h3
        id={`${id}-heading`}
        className="mb-8 text-2xl font-black tracking-tight text-blue-900 sm:text-3xl"
      >
        {title}
      </h3>
      <ol className="relative space-y-10 before:absolute before:bottom-2 before:left-[0.4375rem] before:top-2 before:w-1 before:rounded-full before:bg-blue-800 xl:grid xl:grid-cols-3 xl:gap-x-6 xl:gap-y-8 xl:space-y-0 xl:before:bottom-auto xl:before:left-[16.6667%] xl:before:right-[16.6667%] xl:before:h-1 xl:before:w-auto">
        {milestones.map(
          (
            { name, dates, summary, qualification, description, featured },
            index,
          ) => (
            <li
              key={`${name}-${dates}`}
              className="relative pl-8 sm:pl-10 xl:contents"
              style={{ '--timeline-column': index + 1 } as CSSProperties}
            >
              <div className="relative xl:col-[var(--timeline-column)] xl:row-start-1 xl:pt-10 xl:text-center">
                <span
                  className={`absolute -left-8 top-0 size-4 rounded-full border-4 border-blue-800 ${featured ? 'bg-blue-800' : 'bg-blue-100'} sm:-left-10 xl:left-1/2 xl:-translate-x-1/2`}
                  aria-hidden="true"
                />
                <div>
                  <p className="mb-2 text-sm font-bold uppercase tracking-[0.1em] text-blue-700">
                    {dates}
                  </p>
                  <h4
                    className={`${featured ? 'text-2xl sm:text-[1.625rem] xl:text-2xl' : 'text-xl sm:text-2xl xl:text-xl'} font-black text-blue-950`}
                  >
                    {name}
                  </h4>
                  {featured && (
                    <span
                      aria-hidden="true"
                      className="mt-2 block h-0.5 w-44 max-w-full rounded-full bg-blue-600 xl:mx-auto"
                    />
                  )}
                  {summary && (
                    <p className="mt-3 text-sm leading-relaxed text-blue-950/75">
                      {summary}
                    </p>
                  )}
                  {description && (
                    <button
                      type="button"
                      aria-expanded={expanded === index}
                      aria-controls={`${id}-details-${index}`}
                      onClick={() =>
                        setExpanded(expanded === index ? null : index)
                      }
                      className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-bold text-blue-800 underline decoration-blue-300 underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      {expanded === index ? 'Less detail' : 'More detail'}
                      <span aria-hidden="true">
                        {expanded === index ? '\u2212' : '+'}
                      </span>
                      <span className="sr-only">
                        {' '}
                        about {name}, {dates}
                      </span>
                    </button>
                  )}
                </div>
              </div>
              {description && (
                <div
                  id={`${id}-details-${index}`}
                  hidden={expanded !== index}
                  className="mt-4 rounded-2xl border border-blue-300 bg-white/50 p-5 xl:col-span-3 xl:row-start-2 xl:mt-0 xl:p-8"
                >
                  <h5 className="text-lg font-black text-blue-950">{name}</h5>
                  <p className="mt-1 text-sm font-semibold text-blue-700">
                    {dates}
                  </p>
                  {qualification && (
                    <p className="mt-3 font-bold leading-relaxed text-blue-900">
                      {qualification}
                    </p>
                  )}
                  <p className="mt-3 max-w-3xl leading-relaxed text-blue-950/75">
                    {description}
                  </p>
                </div>
              )}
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
        className="mb-12 text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950"
      >
        Experience
      </h2>
      <div className="space-y-16 sm:space-y-20">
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

import type { IconType } from 'react-icons'
import {
  FaAws,
  FaBucket,
  FaDatabase,
  FaMasksTheater,
  FaServer,
} from 'react-icons/fa6'
import {
  SiAstro,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFramer,
  SiGithubactions,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiVitest,
} from 'react-icons/si'
import { TbApi } from 'react-icons/tb'

type Technology = {
  name: string
  icon: IconType
}

type TechnologyColumn = {
  title: string
  technologies: Technology[]
}

const columns = [
  {
    title: 'Frontend',
    technologies: [
      { name: 'React', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Astro', icon: SiAstro },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Motion', icon: SiFramer },
    ],
  },
  {
    title: 'Backend',
    technologies: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'REST APIs', icon: TbApi },
    ],
  },
  {
    title: 'Cloud',
    technologies: [
      { name: 'AWS', icon: FaAws },
      { name: 'ECS', icon: FaServer },
      { name: 'RDS', icon: FaDatabase },
      { name: 'S3', icon: FaBucket },
      { name: 'Supabase', icon: SiSupabase },
    ],
  },
  {
    title: 'DevOps & Testing',
    technologies: [
      { name: 'GitHub Actions', icon: SiGithubactions },
      { name: 'Docker', icon: SiDocker },
      { name: 'Terraform', icon: SiTerraform },
      { name: 'Vitest', icon: SiVitest },
      { name: 'Playwright', icon: FaMasksTheater },
    ],
  },
] satisfies TechnologyColumn[]

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="px-5 py-16 sm:px-10 sm:py-20 xl:px-16 2xl:px-24"
    >
      <h2
        id="tech-stack-heading"
        className="mb-14 text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950"
      >
        Tech Stack
      </h2>

      <div className="grid xl:grid-cols-2">
        {columns.map(({ title, technologies }) => (
          <article
            key={title}
            className="min-w-0 border-blue-400/40 py-8 first:pt-0 not-last:border-b sm:py-10 xl:py-10 xl:odd:border-r xl:odd:pr-8 xl:even:pl-8 xl:[&:nth-child(2)]:pt-0 xl:[&:nth-last-child(-n+2)]:border-b-0 2xl:odd:pr-10 2xl:even:pl-10"
          >
            <h3 className="text-xl font-black uppercase tracking-wide text-blue-900 sm:text-2xl">
              {title}
            </h3>

            <ul className="mt-6 flex flex-wrap gap-3 sm:mt-7 sm:gap-4">
              {technologies.map(({ name, icon: Icon }) => (
                <li
                  key={name}
                  className="flex min-w-0 max-w-full items-center gap-3 rounded-2xl border border-blue-400 bg-white/70 px-4 py-3 text-base font-bold text-blue-950 shadow-[0_2px_0_0_rgb(30_64_175_/_0.16)] sm:gap-4 sm:px-5 sm:text-lg"
                >
                  <Icon
                    className="size-7 shrink-0 text-blue-700 sm:size-8"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words">{name}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

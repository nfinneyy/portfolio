import type { IconType } from 'react-icons'
import { FaAws, FaBucket, FaDatabase, FaServer } from 'react-icons/fa6'
import {
  SiDocker,
  SiExpress,
  SiFramer,
  SiGithubactions,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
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
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Framer Motion', icon: SiFramer },
    ],
  },
  {
    title: 'Backend',
    technologies: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'REST APIs', icon: TbApi },
      { name: 'Express', icon: SiExpress },
    ],
  },
  {
    title: 'Cloud',
    technologies: [
      { name: 'AWS', icon: FaAws },
      { name: 'ECS', icon: FaServer },
      { name: 'RDS', icon: FaDatabase },
      { name: 'S3', icon: FaBucket },
    ],
  },
  {
    title: 'CI / CD',
    technologies: [
      { name: 'GitHub Actions', icon: SiGithubactions },
      { name: 'Docker', icon: SiDocker },
      { name: 'Terraform', icon: SiTerraform },
      { name: 'Vitest', icon: SiVitest },
    ],
  },
] satisfies TechnologyColumn[]

export function TechStackSection() {
  return (
    <section id="tech-stack" className="px-10 py-24 sm:px-16 lg:px-24">
      <h2 className="mb-14 text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950">
        Tech Stack
      </h2>

      <div className="grid min-h-[32rem] overflow-hidden rounded-3xl border-4-50 sm:grid-cols-2 xl:grid-cols-4">
        {columns.map(({ title, technologies }) => (
          <article
            key={title}
            className="flex min-h-80 flex-col border-transparent p-7 not-last:border-b-4 sm:[&:nth-child(odd)]:border-r-4 sm:[&:nth-child(3)]:border-b-0 xl:min-h-[32rem] xl:not-last:border-r-4 xl:not-last:border-b-0"
          >
            <h3 className="text-2xl font-black uppercase tracking-wide text-blue-900">
              {title}
            </h3>

            <ul className="mt-8 space-y-3">
              {technologies.map(({ name, icon: Icon }) => (
                <li
                  key={name}
                  className="flex items-center gap-3 text-lg font-bold text-blue-950 bg-white rounded-lg p-4"
                >
                  <Icon
                    className="size-7 shrink-0 text-blue-700"
                    aria-hidden="true"
                  />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

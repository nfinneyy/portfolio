import type { IconType } from 'react-icons'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { MdEmail } from 'react-icons/md'

type ContactLink = {
  label: string
  detail: string
  href: string
  icon: IconType
  external?: boolean
}

const contactLinks = [
  {
    label: 'Email',
    detail: 'noahfinney06@gmail.com',
    href: 'mailto:noahfinney06@gmail.com',
    icon: MdEmail,
  },
  {
    label: 'LinkedIn',
    detail: 'Noah Finney',
    href: 'https://www.linkedin.com/in/noah-finney-9a528b389/',
    icon: FaLinkedin,
    external: true,
  },
  {
    label: 'GitHub',
    detail: 'See what I am building',
    href: 'https://github.com/weeboo',
    icon: FaGithub,
    external: true,
  },
] satisfies ContactLink[]

export function ContactSection() {
  return (
    <section
      id="contact"
      className="flex flex-col justify-center px-10 py-24 sm:px-16 lg:px-24"
    >
      <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950">
        Contact
      </h2>
      <p className="mb-16 mt-5 max-w-xl text-lg leading-relaxed text-blue-950/70 sm:text-xl">
        Have an idea, opportunity, or just want to say hello?
      </p>

      <div className="flex flex-wrap items-start gap-12 sm:gap-16 lg:gap-24">
        {contactLinks.map(({ label, detail, href, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            className="group flex min-w-36 flex-col items-center text-center text-blue-950 outline-none"
          >
            <Icon
              className="size-20 transition-transform duration-200 group-hover:-translate-y-2 group-hover:scale-110 group-focus-visible:-translate-y-2 group-focus-visible:scale-110 sm:size-24"
              aria-hidden="true"
            />
            <span className="mt-5 text-xl font-black">{label}</span>
            <span className="mt-1 text-sm font-semibold text-blue-950/65">
              {detail}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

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
    detail: 'nfinneyy',
    href: 'https://github.com/nfinneyy',
    icon: FaGithub,
    external: true,
  },
] satisfies ContactLink[]

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="flex flex-col justify-center px-5 py-16 sm:px-10 sm:py-20 xl:px-16 2xl:px-24"
    >
      <h2
        id="contact-heading"
        className="text-[clamp(2.5rem,6vw,5rem)] font-black leading-none tracking-tight text-blue-950"
      >
        Contact
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-3">
        {contactLinks.map(({ label, detail, href, icon: Icon, external }) => (
          <a
            key={label}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            className="group flex min-w-0 flex-col items-center text-center text-blue-950 outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-4"
          >
            <Icon
              className="size-20 transition-transform duration-200 group-hover:-translate-y-2 group-hover:scale-110 group-focus-visible:-translate-y-2 group-focus-visible:scale-110 sm:size-24"
              aria-hidden="true"
            />
            <span className="mt-5 text-xl font-black">{label}</span>
            <span className="mt-1 break-all text-sm font-semibold text-blue-950/65">
              {detail}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

import { ArrowRight, ArrowUpRight, Briefcase, FlaskConical, Wrench, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Card = {
  number: string;
  Icon: LucideIcon;
  title: string;
  description: string;
  link: string;
  href: string;
};

const cards: Card[] = [
  {
    number: "01",
    Icon: Briefcase,
    title: "Explore Opportunities",
    description:
      "Discover fellowships, internships and research opportunities across our partner network.",
    link: "View Openings",
    href: "#programmes",
  },
  {
    number: "02",
    Icon: FlaskConical,
    title: "Join Research Projects",
    description:
      "Work alongside researchers and engineers on practical hardware and intelligent systems.",
    link: "Explore Projects",
    href: "#projects",
  },
  {
    number: "03",
    Icon: Wrench,
    title: "Become a Contributor",
    description:
      "Share technical knowledge, develop solutions and build a portfolio of meaningful work.",
    link: "Start Contributing",
    href: "#contributors",
  },
  {
    number: "04",
    Icon: Users,
    title: "Connect With Mentors",
    description:
      "Learn from experienced professionals and academic mentors through technical guidance.",
    link: "Meet Mentors",
    href: "#programmes",
  },
];

export default function ParticipateSection() {
  return (
    <section
      id="participate"
      className="relative overflow-hidden border-b border-outline-subtle bg-warm-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-olive-lime" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary-forest">
                Get Involved
              </span>
            </div>
            <h2 className="font-headline text-4xl font-semibold leading-tight tracking-tight text-deep-forest sm:text-5xl">
              Be Part of What
              <br />
              <span className="text-secondary-green">Comes Next.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-muted-text">
            Ideas become meaningful when people build them together. Find your place in our research and innovation ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ number, Icon, title, description, link, href }) => (
            <article
              key={number}
              className="group relative flex min-h-[330px] flex-col overflow-hidden rounded-xl border border-outline-subtle bg-pure-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary-forest/40 hover:shadow-xl hover:shadow-deep-forest/5"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-light-sage text-primary-forest transition-colors duration-300 group-hover:bg-primary-forest group-hover:text-on-primary-forest">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <span className="font-mono text-sm tracking-wider text-outline-subtle transition-colors group-hover:text-olive-lime">
                  / {number}
                </span>
              </div>

              <div className="mt-10">
                <h3 className="max-w-[220px] font-headline text-2xl font-semibold leading-tight text-deep-forest">
                  {title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-text">{description}</p>
              </div>

              <div className="mt-auto pt-8">
                <a
                  href={href}
                  className="inline-flex items-center gap-3 border-b border-outline-subtle pb-2 text-sm font-semibold text-primary-forest transition-all duration-300 group-hover:gap-5 group-hover:border-primary-forest"
                >
                  {link}
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>

              <div className="pointer-events-none absolute -bottom-12 -right-12 h-28 w-28 rounded-full border border-light-sage transition-transform duration-500 group-hover:scale-150" />
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-outline-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-text">
            Different skills. Shared curiosity. One innovation ecosystem.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-forest transition-colors hover:text-secondary-green"
          >
            Have a collaboration idea?
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

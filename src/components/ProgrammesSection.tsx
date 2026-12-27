import { ArrowRight } from "lucide-react";

export default function ProgrammesSection() {
  return (
    <section id="programmes" className="bg-deep-forest text-on-deep-forest py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start mb-gutter-xl">
          <div className="lg:col-span-6">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-highlight-green">Structured Pathways</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-pure-white mt-gutter-xs">Innovation Programmes</h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant mt-gutter-md max-w-prose text-pretty">
              Four structured cohorts designed to move promising ideas from lab notebooks to tested industrial prototypes.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-outline-dark">
              <img src="images/image_9.png" alt="Engineering fellows presenting hardware prototypes at an academic exhibition" className="w-full h-56 object-cover" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">

          <article className="bg-primary-forest rounded-md p-gutter-xl border border-outline-dark flex flex-col justify-between gap-gutter-lg">
            <div>
              <div className="flex items-center justify-between gap-gutter-sm mb-gutter-sm">
                <span className="font-mono text-mono-sm text-highlight-green">6-Month Cohort</span>
                <span className="rounded-full bg-olive-lime text-on-olive-lime px-gutter-sm py-gutter-xs font-label text-label-sm">Applications Open</span>
              </div>
              <h3 className="font-headline text-headline-md text-pure-white">Student Innovation Fellowship</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-sm text-pretty">
                Full lab access, component grants, and weekly engineering reviews for undergraduate and postgraduate builders.
              </p>
            </div>
            <div className="flex items-center justify-between pt-gutter-md border-t border-outline-dark">
              <span className="font-mono text-mono-sm text-highlight-green">Next Intake: Jan 2027</span>
              <a href="#participate" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-olive-lime hover:text-highlight-green">
                <span>Apply Now</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="bg-primary-forest rounded-md p-gutter-xl border border-outline-dark flex flex-col justify-between gap-gutter-lg">
            <div>
              <div className="flex items-center justify-between gap-gutter-sm mb-gutter-sm">
                <span className="font-mono text-mono-sm text-highlight-green">12-Month Track</span>
                <span className="rounded-full bg-secondary-green text-pure-white px-gutter-sm py-gutter-xs font-label text-label-sm">Rolling Review</span>
              </div>
              <h3 className="font-headline text-headline-md text-pure-white">Research Programme</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-sm text-pretty">
                Co-authored academic-industry research in autonomous systems, power electronics, and sustainable materials.
              </p>
            </div>
            <div className="flex items-center justify-between pt-gutter-md border-t border-outline-dark">
              <span className="font-mono text-mono-sm text-highlight-green">Faculty &amp; PhD Track</span>
              <a href="#participate" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-olive-lime hover:text-highlight-green">
                <span>Submit Proposal</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="bg-primary-forest rounded-md p-gutter-xl border border-outline-dark flex flex-col justify-between gap-gutter-lg">
            <div>
              <div className="flex items-center justify-between gap-gutter-sm mb-gutter-sm">
                <span className="font-mono text-mono-sm text-highlight-green">8-Week Sprint</span>
                <span className="rounded-full bg-olive-lime text-on-olive-lime px-gutter-sm py-gutter-xs font-label text-label-sm">3 Active Briefs</span>
              </div>
              <h3 className="font-headline text-headline-md text-pure-white">Industry Challenge</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-sm text-pretty">
                Solve live industrial automation and telemetry briefs issued directly by AddAuto Technology engineering teams.
              </p>
            </div>
            <div className="flex items-center justify-between pt-gutter-md border-t border-outline-dark">
              <span className="font-mono text-mono-sm text-highlight-green">Team Entries (2–4)</span>
              <a href="#participate" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-olive-lime hover:text-highlight-green">
                <span>View Briefs</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="bg-primary-forest rounded-md p-gutter-xl border border-outline-dark flex flex-col justify-between gap-gutter-lg">
            <div>
              <div className="flex items-center justify-between gap-gutter-sm mb-gutter-sm">
                <span className="font-mono text-mono-sm text-highlight-green">Ongoing Advisory</span>
                <span className="rounded-full bg-secondary-green text-pure-white px-gutter-sm py-gutter-xs font-label text-label-sm">45+ Mentors</span>
              </div>
              <h3 className="font-headline text-headline-md text-pure-white">Technical Mentorship</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-sm text-pretty">
                Structured PCB, CAD, and systems-architecture critiques from senior industrial researchers and alumni leads.
              </p>
            </div>
            <div className="flex items-center justify-between pt-gutter-md border-t border-outline-dark">
              <span className="font-mono text-mono-sm text-highlight-green">Bi-Weekly Reviews</span>
              <a href="#participate" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-olive-lime hover:text-highlight-green">
                <span>Request Mentor</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";

export default function ContributorsSection() {
  return (
    <section id="contributors" className="bg-warm-ivory text-primary-text py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-outline-subtle bg-light-sage">
              <img
                src="images/image_8.png"
                alt="Portrait of Ananya Deshmukh, Lead Robotics Fellow"
                className="w-full h-96 lg:h-[440px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div>
              <span className="font-mono text-mono-sm uppercase tracking-widest text-primary-forest">Contributor Recognition</span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-text mt-gutter-xs">Ananya Deshmukh</h2>
              <p className="font-body text-title-md text-primary-forest mt-gutter-xs">
                Lead Robotics Fellow · IIT Pune Partner Cohort
              </p>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Architected the modular suspension and ROS2 navigation stack for the AgriBot Field Rover, mentoring 14 undergraduate contributors across three partner universities.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md bg-light-sage rounded-md p-gutter-lg">
              <div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">Expertise</span>
                <p className="font-body text-title-md text-primary-text mt-gutter-xs">ROS2, Kinematics, Embedded C++</p>
              </div>
              <div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">Contributions</span>
                <p className="font-body text-title-md text-primary-text mt-gutter-xs tabular-nums">5 Projects · 3 Papers</p>
              </div>
              <div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">Recognition</span>
                <p className="font-body text-title-md text-primary-text mt-gutter-xs">2026 Innovation Gold Medal</p>
              </div>
            </div>

            <div>
              <a href="#contributors" className="inline-flex items-center gap-gutter-sm rounded-full bg-primary-forest text-on-primary-forest px-gutter-xl py-gutter-sm font-label text-label-lg hover:bg-secondary-green transition-colors duration-state-change">
                <span>View All Contributors</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, FlaskConical, Network, GraduationCap, Leaf } from "lucide-react";

export default function MissionSection() {
  return (
    <section id="mission" className="bg-primary-forest text-on-primary-forest">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">

        <div className="lg:col-span-6 px-gutter-lg py-section-sm lg:px-gutter-xl lg:py-section-lg flex flex-col justify-center gap-gutter-lg">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-highlight-green">Our Purpose</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-pure-white mt-gutter-xs">Our Mission</h2>
          </div>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            We bridge the gap between university theory and industrial deployment by giving emerging engineers access to real hardware, senior mentorship, and open research challenges.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <FlaskConical size={22} className="text-olive-lime shrink-0" aria-hidden="true" />
                <h3 className="font-body text-title-md text-pure-white">Applied Research First</h3>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">Every project begins with a peer-reviewed problem statement.</p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <Network size={22} className="text-olive-lime shrink-0" aria-hidden="true" />
                <h3 className="font-body text-title-md text-pure-white">Open Collaboration</h3>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant text-balance">Cross-campus teams share schematics, benchmarks, and lab notes.</p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <GraduationCap size={22} className="text-olive-lime shrink-0" aria-hidden="true" />
                <h3 className="font-body text-title-md text-pure-white">Guided Mentorship</h3>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">Weekly technical reviews with AddAuto Technology engineers.</p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <Leaf size={22} className="text-olive-lime shrink-0" aria-hidden="true" />
                <h3 className="font-body text-title-md text-pure-white">Sustainable Impact</h3>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">Engineering designed for longevity, repairability, and ecological care.</p>
            </div>
          </div>

          <div className="pt-gutter-sm">
            <a href="#programmes" className="inline-flex items-center gap-gutter-sm rounded-full bg-olive-lime text-on-olive-lime px-gutter-xl py-gutter-md font-label text-label-lg transition-colors duration-state-change hover:bg-highlight-green">
              <span>Learn More</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[340px] lg:min-h-[540px]">
          <img src="images/image_7.png" alt="Senior mentor and engineering students examining a mechatronic prototype at a lab workbench" className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  );
}

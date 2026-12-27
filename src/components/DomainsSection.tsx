import { ArrowRight } from "lucide-react";

export default function DomainsSection() {
  return (
    <section id="domains" className="bg-warm-ivory text-primary-text py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-primary-forest">Research Verticals</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-text mt-gutter-xs text-balance">Explore Innovation</h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            Multidisciplinary laboratories uniting hardware prototyping, embedded telemetry, and applied intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">

          <a href="#projects" className="group flex flex-col bg-pure-white rounded-md overflow-hidden border border-outline-subtle transition-transform duration-surface-enter hover:-translate-y-1 h-full">
            <div className="h-48 overflow-hidden bg-light-sage">
              <img src="images/image_3.png" alt="Researchers working on computer vision and edge AI hardware" className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105" />
            </div>
            <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
              <div>
                <h3 className="font-body text-title-lg text-primary-text group-hover:text-primary-forest">AI &amp; Intelligent Systems</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs text-pretty">Edge computer vision, predictive diagnostics, and autonomous decision pipelines.</p>
              </div>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-primary-forest pt-gutter-sm">
                <span>12 Active Labs</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </div>
          </a>

          <a href="#projects" className="group flex flex-col bg-pure-white rounded-md overflow-hidden border border-outline-subtle transition-transform duration-surface-enter hover:-translate-y-1 h-full">
            <div className="h-48 overflow-hidden bg-light-sage">
              <img src="images/image_4.png" alt="Precision articulated robotic arm on an optical breadboard" className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105" />
            </div>
            <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
              <div>
                <h3 className="font-body text-title-lg text-primary-text group-hover:text-primary-forest">Robotics &amp; Automation</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs text-pretty">Kinematic manipulators, field rovers, and precision industrial mechatronics.</p>
              </div>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-primary-forest pt-gutter-sm">
                <span>14 Active Labs</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </div>
          </a>

          <a href="#projects" className="group flex flex-col bg-pure-white rounded-md overflow-hidden border border-outline-subtle transition-transform duration-surface-enter hover:-translate-y-1 h-full">
            <div className="h-48 overflow-hidden bg-light-sage">
              <img src="images/image_5.png" alt="Custom green PCB circuit board and oscilloscope probes" className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105" />
            </div>
            <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
              <div>
                <h3 className="font-body text-title-lg text-primary-text group-hover:text-primary-forest">IoT &amp; Embedded Systems</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs text-pretty">Custom multi-layer PCBs, real-time firmware, and low-power sensor meshes.</p>
              </div>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-primary-forest pt-gutter-sm">
                <span>9 Active Labs</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </div>
          </a>

          <a href="#projects" className="group flex flex-col bg-pure-white rounded-md overflow-hidden border border-outline-subtle transition-transform duration-surface-enter hover:-translate-y-1 h-full">
            <div className="h-48 overflow-hidden bg-light-sage">
              <img src="images/image_6.png" alt="Engineering students testing solar environmental sensors outdoors" className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105" />
            </div>
            <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
              <div>
                <h3 className="font-body text-title-lg text-primary-text group-hover:text-primary-forest">Sustainable Engineering</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs text-pretty">Solar microgrids, precision agriculture telemetry, and clean-tech hardware.</p>
              </div>
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-primary-forest pt-gutter-sm">
                <span>7 Active Labs</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

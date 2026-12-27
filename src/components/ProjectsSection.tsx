import { ArrowRight } from "lucide-react";

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-light-sage text-primary-text py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-primary-forest">Engineering Case Studies</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-text mt-gutter-xs">Featured Projects</h2>
          </div>
          <a href="#projects" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary-forest hover:text-secondary-green">
            <span>View All 42 Projects</span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        {/* Featured project */}
        <article className="bg-deep-forest text-on-deep-forest rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-gutter-xl">
          <div className="lg:col-span-7 min-h-[280px] lg:min-h-[380px]">
            <img src="images/image_2.png" alt="AgriBot Autonomous Field Rover in a green field research testbed" className="w-full h-full object-cover" />
          </div>
          <div className="lg:col-span-5 p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="inline-flex items-center rounded-full bg-olive-lime text-on-olive-lime px-gutter-sm py-gutter-xs font-label text-label-sm">
                  Flagship · Field Testing
                </span>
                <span className="font-mono text-mono-sm text-highlight-green">Robotics &amp; Automation</span>
              </div>
              <h3 className="font-headline text-headline-md text-pure-white">
                AgriBot Autonomous Multi-Terrain Field Rover
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                Solar-assisted 6-wheel rover equipped with LiDAR SLAM and soil-moisture probes for autonomous precision crop monitoring across uneven terrain.
              </p>
            </div>
            <div className="pt-gutter-md border-t border-outline-dark flex items-center justify-between gap-gutter-md">
              <div>
                <span className="block font-label text-label-sm text-highlight-green">14 Contributors</span>
                <span className="font-body text-body-md text-dark-on-surface-variant">Lead: Ananya Deshmukh &amp; Team</span>
              </div>
              <a href="#projects" className="inline-flex items-center gap-gutter-xs rounded-full bg-olive-lime text-on-olive-lime px-gutter-lg py-gutter-md font-label text-label-lg hover:bg-highlight-green transition-colors duration-state-change shrink-0">
                <span>View Project</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">

          <article className="bg-pure-white rounded-md overflow-hidden border border-outline-subtle flex flex-col justify-between h-full">
            <div>
              <img src="images/image_5.png" alt="EdgeSense Industrial Vibration Node PCB" className="w-full h-44 object-cover" />
              <div className="p-gutter-lg">
                <div className="flex items-center justify-between gap-gutter-sm mb-gutter-sm">
                  <span className="font-mono text-mono-sm text-primary-forest">IoT &amp; Embedded</span>
                  <span className="rounded-full bg-light-sage text-primary-text px-gutter-sm py-gutter-xs font-label text-label-sm">Deployed</span>
                </div>
                <h3 className="font-body text-title-lg text-primary-text">EdgeSense Vibration Node</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs text-pretty">
                  Sub-watt triaxial accelerometer node for predictive bearing fault detection on CNC spindles.
                </p>
              </div>
            </div>
            <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-subtle flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">8 Contributors</span>
              <a href="#projects" className="font-label text-label-lg text-primary-forest hover:text-secondary-green inline-flex items-center gap-gutter-xs">
                <span>View Project</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="bg-pure-white rounded-md overflow-hidden border border-outline-subtle flex flex-col justify-between h-full">
            <div>
              <img src="images/image_6.png" alt="SolarGrid Micro-Inverter Array" className="w-full h-44 object-cover" />
              <div className="p-gutter-lg">
                <div className="flex items-center justify-between gap-gutter-sm mb-gutter-sm">
                  <span className="font-mono text-mono-sm text-primary-forest">Sustainable Eng.</span>
                  <span className="rounded-full bg-light-sage text-primary-text px-gutter-sm py-gutter-xs font-label text-label-sm">Peer Review</span>
                </div>
                <h3 className="font-body text-title-lg text-primary-text">SolarGrid Micro-Inverter</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs text-pretty">
                  Modular DC-AC micro-inverter topology achieving 96.4% peak conversion efficiency in rural labs.
                </p>
              </div>
            </div>
            <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-subtle flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">11 Contributors</span>
              <a href="#projects" className="font-label text-label-lg text-primary-forest hover:text-secondary-green inline-flex items-center gap-gutter-xs">
                <span>View Project</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="bg-pure-white rounded-md overflow-hidden border border-outline-subtle flex flex-col justify-between h-full">
            <div>
              <img src="images/image_3.png" alt="VisionQC PCB Defect Inspector" className="w-full h-44 object-cover" />
              <div className="p-gutter-lg">
                <div className="flex items-center justify-between gap-gutter-sm mb-gutter-sm">
                  <span className="font-mono text-mono-sm text-primary-forest">AI &amp; Systems</span>
                  <span className="rounded-full bg-light-sage text-primary-text px-gutter-sm py-gutter-xs font-label text-label-sm">Active Lab</span>
                </div>
                <h3 className="font-body text-title-lg text-primary-text">VisionQC PCB Inspector</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs text-pretty">
                  Real-time optical solder-joint inspection pipeline running quantized models on embedded NPU.
                </p>
              </div>
            </div>
            <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-subtle flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">6 Contributors</span>
              <a href="#projects" className="font-label text-label-lg text-primary-forest hover:text-secondary-green inline-flex items-center gap-gutter-xs">
                <span>View Project</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

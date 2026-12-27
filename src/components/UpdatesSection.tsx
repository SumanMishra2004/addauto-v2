import { ArrowRight } from "lucide-react";

export default function UpdatesSection() {
  return (
    <section id="updates" className="bg-warm-ivory text-primary-text py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-primary-forest">Journal &amp; Events</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-text mt-gutter-xs">Research &amp; Community Updates</h2>
          </div>
          <a href="#updates" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary-forest hover:text-secondary-green">
            <span>All Publications &amp; News</span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">

          <article className="bg-pure-white rounded-md overflow-hidden border border-outline-subtle flex flex-col h-full">
            <img src="images/image_4.png" alt="IEEE Robotics paper publication" className="w-full h-40 object-cover" />
            <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
              <div>
                <div className="flex items-center justify-between gap-gutter-xs mb-gutter-xs">
                  <span className="font-label text-label-sm text-primary-forest uppercase">Research Highlight</span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">Dec 04, 2026</span>
                </div>
                <h3 className="font-body text-title-md text-primary-text">Adaptive Torque Control in 6-DOF Field Arms</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">Accepted at IEEE ICRA Workshop with open-source firmware benchmarks.</p>
              </div>
            </div>
          </article>

          <article className="bg-pure-white rounded-md overflow-hidden border border-outline-subtle flex flex-col h-full">
            <img src="images/image_5.png" alt="EdgeSense V2 hardware release" className="w-full h-40 object-cover" />
            <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
              <div>
                <div className="flex items-center justify-between gap-gutter-xs mb-gutter-xs">
                  <span className="font-label text-label-sm text-primary-forest uppercase">Project Update</span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">Nov 28, 2026</span>
                </div>
                <h3 className="font-body text-title-md text-primary-text">EdgeSense V2 Passes 1,000-Hour Thermal Trial</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">Rev-B telemetry board validated across three partner manufacturing floors.</p>
              </div>
            </div>
          </article>

          <article className="bg-pure-white rounded-md overflow-hidden border border-outline-subtle flex flex-col h-full">
            <img src="images/image_7.png" alt="New university lab partnerships" className="w-full h-40 object-cover" />
            <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
              <div>
                <div className="flex items-center justify-between gap-gutter-xs mb-gutter-xs">
                  <span className="font-label text-label-sm text-primary-forest uppercase">Community News</span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">Nov 19, 2026</span>
                </div>
                <h3 className="font-body text-title-md text-primary-text">Four New Partner Campuses Join 2027 Cohort</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">Expanding shared fabrication labs in Bengaluru, Pune, and Chennai.</p>
              </div>
            </div>
          </article>

          <article className="bg-pure-white rounded-md overflow-hidden border border-outline-subtle flex flex-col h-full">
            <img src="images/image_9.png" alt="Winter Engineering Symposium" className="w-full h-40 object-cover" />
            <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
              <div>
                <div className="flex items-center justify-between gap-gutter-xs mb-gutter-xs">
                  <span className="font-label text-label-sm text-primary-forest uppercase">Upcoming Event</span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">Jan 18, 2027</span>
                </div>
                <h3 className="font-body text-title-md text-primary-text">Winter Hardware &amp; Research Symposium</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">Live prototype demonstrations, poster sessions, and mentor roundtables.</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

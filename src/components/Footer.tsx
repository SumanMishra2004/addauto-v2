export default function Footer() {
  return (
    <footer id="footer" className="bg-deep-forest text-on-deep-forest border-t border-outline-dark pt-section-sm pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-section-sm">

          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-8 h-8 rounded-DEFAULT bg-primary-forest border border-outline-dark flex items-center justify-center text-olive-lime">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3L4 8V16L12 21L20 16V8L12 3Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
                  <path d="M12 8V16M8 10L12 12.5L16 10" stroke="#C1D78A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-headline text-title-lg text-pure-white">AddAuto Innovation</span>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm text-pretty">
              An academic-industry research and engineering ecosystem empowering emerging talent to build real-world automation, robotics, and sustainable systems.
            </p>
            <div className="pt-gutter-xs">
              <span className="font-mono text-mono-sm text-highlight-green">Parent Organisation:</span>
              <a href="#footer" className="font-label text-label-lg text-olive-lime hover:text-highlight-green ml-gutter-xs">AddAuto Technology</a>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-highlight-green mb-gutter-xs">Quick Links</h3>
            <a href="#top" className="font-body text-body-md text-dark-on-surface-variant hover:text-pure-white">Home</a>
            <a href="#mission" className="font-body text-body-md text-dark-on-surface-variant hover:text-pure-white">About Us</a>
            <a href="#domains" className="font-body text-body-md text-dark-on-surface-variant hover:text-pure-white">Domains</a>
            <a href="#footer" className="font-body text-body-md text-dark-on-surface-variant hover:text-pure-white">Partner With Us</a>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-highlight-green mb-gutter-xs">Ecosystem</h3>
            <a href="#programmes" className="font-body text-body-md text-dark-on-surface-variant hover:text-pure-white">Programmes &amp; Fellowships</a>
            <a href="#projects" className="font-body text-body-md text-dark-on-surface-variant hover:text-pure-white">Projects Directory</a>
            <a href="#updates" className="font-body text-body-md text-dark-on-surface-variant hover:text-pure-white">Research Publications</a>
            <a href="#contributors" className="font-body text-body-md text-dark-on-surface-variant hover:text-pure-white">Contributors &amp; Mentors</a>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-sm uppercase tracking-wider text-highlight-green mb-gutter-xs">Contact</h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">research@addautoinnovation.org</p>
            <p className="font-body text-body-md text-dark-on-surface-variant">Bengaluru &amp; Pune Research Hubs</p>
            <div className="flex items-center gap-gutter-md pt-gutter-sm">
              <a href="#footer" className="font-label text-label-sm text-highlight-green hover:text-olive-lime">LinkedIn</a>
              <a href="#footer" className="font-label text-label-sm text-highlight-green hover:text-olive-lime">GitHub</a>
              <a href="#footer" className="font-label text-label-sm text-highlight-green hover:text-olive-lime">IEEE Collabratec</a>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-outline-dark flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-body text-label-sm text-dark-on-surface-variant">© 2026 AddAuto Innovation. An initiative of AddAuto Technology.</p>
          <div className="flex items-center gap-gutter-lg">
            <a href="#footer" className="font-label text-label-sm text-dark-on-surface-variant hover:text-pure-white">Research Ethics</a>
            <a href="#footer" className="font-label text-label-sm text-dark-on-surface-variant hover:text-pure-white">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

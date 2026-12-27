import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="relative bg-deep-forest text-on-deep-forest overflow-hidden">
      <img
        src="images/image_10.png"
        alt="Collaborative engineering and robotics innovation studio"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="relative max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-section-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
        <div className="max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-widest text-highlight-green">Join the Builders</span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-pure-white mt-gutter-xs text-balance">
            Small Contributions Today. Breakthrough Innovations Tomorrow.
          </h2>
        </div>
        <div className="shrink-0">
          <a href="#participate" className="inline-flex items-center gap-gutter-sm rounded-full bg-olive-lime text-on-olive-lime px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-highlight-green transition-colors duration-state-change">
            <span>Become a Contributor</span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

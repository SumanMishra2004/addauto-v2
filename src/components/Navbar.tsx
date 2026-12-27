"use client";

import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-pure-white border-b border-outline-subtle sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          {/* AddAuto "A" mark — orange on white */}
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect width="36" height="36" rx="6" fill="#EEEEF2" />
            <path d="M18 7L8 28H13.5L18 17.5L22.5 28H28L18 7Z" fill="#F56A0A" />
            <path d="M12.5 22H23.5" stroke="#F56A0A" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-[15px] text-primary-text tracking-tight">AddAuto</span>
            <span className="text-[11px] text-muted-text tracking-wide">automation</span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav
          aria-label="Primary navigation"
          className={`
            ${mobileMenuOpen ? "flex" : "hidden"}
            absolute left-0 right-0 top-16 z-50 flex-col gap-4 border-b border-outline-subtle bg-pure-white px-6 py-5
            lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0
          `}
        >
          <a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            className="relative font-medium text-sm text-primary-text after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary-text"
          >
            Home
          </a>
          <a href="#mission" className="font-medium text-sm text-muted-text hover:text-primary-text transition-colors">About</a>
          <a href="#programmes" className="font-medium text-sm text-muted-text hover:text-primary-text transition-colors">Our Pillars</a>
          <a href="#participate" className="font-medium text-sm text-muted-text hover:text-primary-text transition-colors">Partnerships</a>
          <a href="#footer" className="font-medium text-sm text-muted-text hover:text-primary-text transition-colors">Contact</a>
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#participate"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary-forest text-white px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary-green"
          >
            Let&apos;s Talk
            <ArrowRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-outline-subtle text-primary-text"
          >
            {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

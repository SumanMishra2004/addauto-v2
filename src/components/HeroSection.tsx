
"use client";

import Image from "next/image";
import {
  ArrowRight,
  FlaskConical,
  Handshake,
  Lightbulb,
} from "lucide-react";
import EngineeringOverlay from "@/components/EngineeringOverlay";

const trustItems = [
  { icon: FlaskConical, label: "Research-driven" },
  { icon: Handshake, label: "Industry-connected" },
  { icon: Lightbulb, label: "Innovation-focused" },
];

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="
        relative isolate flex
        h-[calc(100svh-var(--site-header-height,64px))]
        w-full flex-col overflow-hidden
        bg-cover bg-center bg-no-repeat
        lg:bg-none lg:bg-white
        lg:min-h-[calc(100svh-var(--site-header-height,64px))] lg:h-auto lg:justify-center
      "
      style={{ backgroundImage: "url('/mobileb.png')" }}
    >
      {/* Mobile backdrop — white wash so text stays readable over the bg image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-white/70 lg:hidden"
      />

      {/* Mobile bottom-right overlay — extra scrim so subject stays visible */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-2/3 w-2/3 lg:hidden"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, rgba(255,255,255,0.55) 0%, transparent 70%)",
        }}
      />
      <div
        className="
          pointer-events-none absolute inset-y-0 right-0
          hidden w-[67%] overflow-hidden lg:block
        "
        aria-hidden="true"
      >
        <Image
          src="/Minimal Robotics Workshop Hero Scene.png"
          alt=""
          fill
          priority
          sizes="67vw"
          className="
            object-cover object-[82%_center]
            scale-[1.08]
          "
        />
      </div>

      {/* Blend image into the white content area */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-y-0 left-[32%]
          z-[1] hidden w-[25%] lg:block
          bg-gradient-to-r
          from-white via-white/90 to-transparent
        "
      />

      {/* Engineering blueprint decorations — upper-right empty area */}
      <EngineeringOverlay />

      {/* LEFT CONTENT */}
      <div
        className="
          relative z-10 flex w-full flex-col
          justify-center px-6 py-12
          sm:px-10
          lg:min-h-[calc(100svh-var(--site-header-height,64px))]
          lg:w-[59%] lg:px-[4.2vw]
          lg:py-10
        "
      >
        <div className="w-full max-w-[760px]">

          {/* Eyebrow */}
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className="
              text-[11px] font-semibold uppercase
              tracking-[0.17em] text-muted-text
              sm:text-xs
            ">
              hi Innovation
            </span>

            <span className="text-primary-forest">•</span>

            <span className="
              text-[11px] font-semibold uppercase
              tracking-[0.17em] text-muted-text
              sm:text-xs
            ">
              Research
            </span>

            <span className="text-primary-forest">•</span>

            <span className="
              text-[11px] font-semibold uppercase
              tracking-[0.17em] text-muted-text
              sm:text-xs
            ">
              Collaboration
            </span>

            <span className="
              ml-2 hidden h-px w-14 bg-outline-subtle sm:block
            " />
          </div>

          {/* Main heading */}
          <h1
            id="hero-title"
            className="
              font-headline font-bold text-primary-text
              text-[clamp(3rem,5.6vw,6.5rem)]
              leading-[0.99]
              tracking-[-0.055em]
              text-balance
            "
          >
            Turning Ideas
            <br />

            Into{" "}
            <span className="italic text-primary-forest">
              Real-World
            </span>

            <br />

            Innovation.
          </h1>

          {/* Description */}
          <p className="
            mt-7 max-w-[540px]
            text-[15px] leading-[1.7]
            text-muted-text
            sm:text-base
            lg:text-[clamp(15px,1.05vw,18px)]
          ">
            We bridge research, engineering and industry to
            transform promising ideas into meaningful
            technologies and practical solutions.
          </p>

          {/* Buttons */}
          <div className="
            mt-8 flex flex-wrap items-center gap-4
          ">
            <a
              href="#projects"
              className="
                inline-flex min-h-[54px] items-center gap-3
                rounded-full bg-primary-forest
                px-8 py-3.5 text-sm font-semibold text-white
                transition-all duration-300
                hover:bg-secondary-green hover:shadow-lg
              "
            >
              Explore AddAuto
              <ArrowRight size={17} />
            </a>

            <a
              href="#participate"
              className="
                inline-flex min-h-[54px] items-center gap-3
                rounded-full border border-primary-text
                px-8 py-3.5 text-sm font-semibold
                text-primary-text transition-all duration-300
                hover:bg-light-sage
              "
            >
              Partner With Us
              <ArrowRight size={17} />
            </a>
          </div>

          {/* Trust indicators */}
          <div className="
            mt-11 flex flex-wrap items-center
            gap-x-5 gap-y-4
            border-t border-outline-subtle pt-6
            lg:border-t-0 lg:pt-0
          ">
            {trustItems.map(({ icon: Icon, label }, index) => (
              <div
                key={label}
                className="flex items-center gap-2.5"
              >
                <Icon
                  size={21}
                  strokeWidth={1.6}
                  className="shrink-0 text-primary-text"
                />

                <span className="
                  whitespace-nowrap text-xs font-medium
                  text-primary-text sm:text-sm
                ">
                  {label}
                </span>

                {index !== trustItems.length - 1 && (
                  <span className="
                    ml-3 hidden h-8 w-px
                    bg-outline-subtle sm:block
                  " />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>


    </section>
  );
}

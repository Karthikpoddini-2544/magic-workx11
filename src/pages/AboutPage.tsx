import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  ABOUT_CONTENT,
  FOUNDERS,
  HOW_WE_WORK,
  SITE_META,
  WHO_WE_WORK_WITH,
  WHY_MAGIC_WORKX,
} from '../data/siteContent';
import aboutStudioImg from '../assets/about-studio.jpg';

const FOUNDER_TONES: Record<
  (typeof FOUNDERS)[number]['tone'],
  { panel: string; monogram: string; index: string; border: string; footer: string }
> = {
  forest: {
    panel: 'bg-[#183B32]',
    monogram: 'text-[#F5F0E6]',
    index: 'text-[#D4926B]',
    border: 'border-[#183B32]',
    footer: 'border-[#F5F0E6]/15 text-[#A9B7A5]',
  },
  copper: {
    panel: 'bg-[#B87550]',
    monogram: 'text-[#F5F0E6]',
    index: 'text-[#F5F0E6]/90',
    border: 'border-[#B87550]',
    footer: 'border-[#F5F0E6]/25 text-[#F5F0E6]/90',
  },
  sage: {
    panel: 'bg-[#A9B7A5]',
    monogram: 'text-[#183B32]',
    index: 'text-[#183B32]',
    border: 'border-[#8D9E89]',
    footer: 'border-[#183B32]/15 text-[#202421]/80',
  },
  charcoal: {
    panel: 'bg-[#202421]',
    monogram: 'text-[#F5F0E6]',
    index: 'text-[#D4926B]',
    border: 'border-[#202421]',
    footer: 'border-[#F5F0E6]/15 text-[#A9B7A5]',
  },
};

export const AboutPage: React.FC = () => {
  return (
    <>
      {/* 1. FOREST GREEN STUDIO HERO */}
      <section className="bg-[#183B32] text-[#F5F0E6] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#D4926B] mb-5">
                Magic Workx · About
              </p>
              <h1 className="font-display font-medium tracking-[-0.04em] leading-[0.98] text-[clamp(2.7rem,5.8vw,5rem)] overflow-hidden">
                <span className="page-hero-line block">
                  {ABOUT_CONTENT.heading}
                </span>
              </h1>
              <p className="mt-7 text-[1.06rem] sm:text-[1.12rem] leading-[1.72] text-[#BAC5B7] max-w-[44ch]">
                {ABOUT_CONTENT.description}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  to="/contact"
                  className="mw-btn-primary bg-[#B87550] text-[#F5F0E6] text-[0.92rem] px-6 py-3 hover:bg-[#F5F0E6] hover:text-[#183B32]"
                >
                  Work with us
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  className="editorial-link text-[0.9rem] font-medium text-[#F5F0E6]"
                >
                  Explore services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 reveal-image">
              <figure className="overflow-hidden border border-[#2E594D] bg-[#122D26]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={aboutStudioImg}
                    alt="Minimalist creative director worktable with cotton sketchbook, matte black pen, and terracotta and charcoal swatches"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    loading="eager"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-4 py-3 border-t border-[#2E594D] font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#A9B7A5]">
                  <span>{SITE_META.tagline}</span>
                  <span className="text-[#D4926B]">Hyderabad · India</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WARM IVORY — FOUNDERS MONOGRAPH */}
      <section className="bg-[#F5F0E6] text-[#202421] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-16 reveal-block">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#B87550] mb-4">
                Leadership
              </p>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-[clamp(2.2rem,4.6vw,3.75rem)] text-[#183B32]">
                The founders behind Magic Workx
              </h2>
            </div>
            <p className="lg:col-span-5 text-[1rem] leading-[1.65] text-[#4F5750] max-w-[40ch] lg:justify-self-end">
              You talk to the people who run the studio.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FOUNDERS.map((member) => {
              const tone = FOUNDER_TONES[member.tone];
              return (
                <article
                  key={member.id}
                  className="reveal-block group flex flex-col"
                >
                  <div
                    className={`relative aspect-[4/5] w-full border ${tone.border} ${tone.panel} p-6 flex flex-col justify-between overflow-hidden transition-transform duration-500 group-hover:-translate-y-1`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[0.72rem] tracking-[0.16em] ${tone.index}`}
                      >
                        {member.index}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          member.tone === 'copper'
                            ? 'bg-[#F5F0E6]/80'
                            : member.tone === 'sage'
                            ? 'bg-[#183B32]'
                            : 'bg-[#B87550]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="my-auto pt-4">
                      <span
                        aria-hidden="true"
                        className={`block font-display font-medium tracking-[-0.06em] leading-none text-[clamp(4.5rem,7vw,6.25rem)] ${tone.monogram} transition-transform duration-500 group-hover:scale-[1.04] origin-left`}
                      >
                        {member.initials}
                      </span>
                    </div>

                    <div
                      className={`pt-4 border-t font-mono text-[0.65rem] uppercase tracking-[0.16em] ${tone.footer}`}
                    >
                      {SITE_META.brandName}
                    </div>
                  </div>

                  <div className="pt-5 pb-3 border-b border-[#D2C9BA]">
                    <h3 className="font-display font-medium text-[1.38rem] tracking-[-0.02em] text-[#183B32]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[0.9rem] text-[#4F5750]">
                      {member.role}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SOFT SAGE WASH — WHY MAGIC WORKX */}
      <section className="bg-[#E6EBE3] text-[#202421] py-20 sm:py-24 lg:py-28 border-y border-[#C3CEC0]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4 reveal-block">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#B87550] mb-4">
                Why choose us
              </p>
              <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-[clamp(2rem,3.6vw,3rem)] text-[#183B32]">
                {WHY_MAGIC_WORKX.heading}
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.6] text-[#4F5750] max-w-[34ch]">
                {WHY_MAGIC_WORKX.subtitle}
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-[#C3CEC0] border-y border-[#C3CEC0]">
                {WHY_MAGIC_WORKX.pillars.map((pillar) => (
                  <li
                    key={pillar.index}
                    className="reveal-block group grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-7 px-2 sm:px-4 transition-colors duration-300 hover:bg-[#F5F0E6]/75"
                  >
                    <span className="sm:col-span-1 font-mono text-[0.75rem] text-[#B87550] pt-1">
                      {pillar.index}
                    </span>
                    <h3 className="sm:col-span-4 font-display font-medium text-[1.35rem] tracking-[-0.02em] text-[#183B32] transition-transform duration-300 group-hover:translate-x-1">
                      {pillar.title}
                    </h3>
                    <p className="sm:col-span-7 text-[0.96rem] leading-[1.65] text-[#4F5750]">
                      {pillar.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEEP CHARCOAL — HOW WE WORK TIMELINE */}
      <section className="bg-[#202421] text-[#F5F0E6] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-block">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#D4926B] mb-3">
                Process
              </p>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.05] text-[clamp(2rem,3.8vw,3.2rem)]">
                {HOW_WE_WORK.heading}
              </h2>
            </div>
            <p className="text-[1rem] text-[#A9B7A5] max-w-[38ch]">
              {HOW_WE_WORK.subtitle}
            </p>
          </div>

          <div className="relative h-[1px] w-full bg-[#39403B] mb-10 overflow-hidden">
            <div className="process-progress-line h-full w-full bg-[#B87550] origin-left" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {HOW_WE_WORK.steps.map((step) => (
              <article key={step.index} className="reveal-block">
                <span className="font-mono text-[0.74rem] tracking-[0.14em] text-[#D4926B] mb-4 block">
                  STEP {step.index}
                </span>
                <h3 className="font-display font-medium text-[1.7rem] tracking-[-0.025em] text-[#F5F0E6] mb-3">
                  {step.title}
                </h3>
                <p className="text-[0.95rem] leading-[1.65] text-[#BAC5B7]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WARM IVORY — WHO WE WORK WITH DIRECTORY GRID */}
      <section className="bg-[#F5F0E6] text-[#202421] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-block">
            <h2 className="font-display font-medium tracking-[-0.03em] text-[clamp(1.85rem,3vw,2.6rem)] text-[#183B32]">
              {WHO_WE_WORK_WITH.heading}
            </h2>
            <p className="text-[0.98rem] text-[#4F5750]">
              {WHO_WE_WORK_WITH.subtitle}
            </p>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-4 border-t border-[#D2C9BA] pt-8">
            {WHO_WE_WORK_WITH.sectors.map((sector, idx) => (
              <li
                key={sector}
                className="reveal-block flex items-baseline gap-2.5 border-b border-[#D2C9BA]/70 pb-3.5 text-[0.95rem] text-[#183B32]"
              >
                <span className="font-mono text-[0.66rem] text-[#B87550]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{sector}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

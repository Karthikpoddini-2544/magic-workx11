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
  aubergine: {
    panel: 'bg-[#241629]',
    monogram: 'text-[#F1EAE5]',
    index: 'text-[#D09AA8]',
    border: 'border-[#241629]',
    footer: 'border-[#F1EAE5]/15 text-[#C9BDB7]',
  },
  plum: {
    panel: 'bg-[#49344C]',
    monogram: 'text-[#F1EAE5]',
    index: 'text-[#D09AA8]',
    border: 'border-[#49344C]',
    footer: 'border-[#F1EAE5]/15 text-[#D6CCC6]',
  },
  rose: {
    panel: 'bg-[#B98291]',
    monogram: 'text-[#241629]',
    index: 'text-[#241629]',
    border: 'border-[#B98291]',
    footer: 'border-[#241629]/20 text-[#241629]/85',
  },
  charcoal: {
    panel: 'bg-[#29252B]',
    monogram: 'text-[#F1EAE5]',
    index: 'text-[#D09AA8]',
    border: 'border-[#29252B]',
    footer: 'border-[#F1EAE5]/15 text-[#C9BDB7]',
  },
};

export const AboutPage: React.FC = () => {
  return (
    <>
      {/* 1. DEEP AUBERGINE STUDIO HERO */}
      <section className="bg-[#241629] text-[#F1EAE5] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#D09AA8] mb-5">
                Magic Workx · About
              </p>
              <h1 className="font-display font-medium tracking-[-0.04em] leading-[0.98] text-[clamp(2.7rem,5.8vw,5rem)] overflow-hidden">
                <span className="page-hero-line block">
                  {ABOUT_CONTENT.heading}
                </span>
              </h1>
              <p className="mt-7 text-[1.06rem] sm:text-[1.12rem] leading-[1.72] text-[#D6CCC6] max-w-[44ch]">
                {ABOUT_CONTENT.description}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  to="/contact"
                  className="mw-btn-primary bg-[#B98291] text-[#241629] text-[0.92rem] px-6 py-3 hover:bg-[#F1EAE5]"
                >
                  Work with us
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  className="editorial-link text-[0.9rem] font-medium text-[#F1EAE5]"
                >
                  Explore services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 reveal-image">
              <figure className="overflow-hidden border border-[#49344C] bg-[#1A101E]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={aboutStudioImg}
                    alt="Minimalist creative director worktable with cotton sketchbook, matte black pen, and swatches"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    loading="eager"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-4 py-3 border-t border-[#49344C] font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#C9BDB7]">
                  <span>{SITE_META.tagline}</span>
                  <span className="text-[#D09AA8]">Hyderabad · India</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOFT IVORY — FOUNDERS MONOGRAPH */}
      <section className="bg-[#F1EAE5] text-[#29252B] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-16 reveal-block">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#B98291] mb-4">
                Leadership
              </p>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-[clamp(2.2rem,4.6vw,3.75rem)] text-[#241629]">
                The founders behind Magic Workx
              </h2>
            </div>
            <p className="lg:col-span-5 text-[1rem] leading-[1.65] text-[#594D5A] max-w-[40ch] lg:justify-self-end">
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
                          member.tone === 'rose'
                            ? 'bg-[#241629]'
                            : 'bg-[#B98291]'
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

                  <div className="pt-5 pb-3 border-b border-[#C9BDB7]">
                    <h3 className="font-display font-medium text-[1.38rem] tracking-[-0.02em] text-[#241629]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[0.9rem] text-[#594D5A]">
                      {member.role}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MUTED STONE WASH — WHY MAGIC WORKX */}
      <section className="bg-[#E9E1DC] text-[#29252B] py-20 sm:py-24 lg:py-28 border-y border-[#C9BDB7]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4 reveal-block">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#B98291] mb-4">
                Why choose us
              </p>
              <h2 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-[clamp(2rem,3.6vw,3rem)] text-[#241629]">
                {WHY_MAGIC_WORKX.heading}
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.6] text-[#594D5A] max-w-[34ch]">
                {WHY_MAGIC_WORKX.subtitle}
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-[#C9BDB7] border-y border-[#C9BDB7]">
                {WHY_MAGIC_WORKX.pillars.map((pillar) => (
                  <li
                    key={pillar.index}
                    className="reveal-block group grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-7 px-2 sm:px-4 transition-colors duration-300 hover:bg-[#F1EAE5]/80"
                  >
                    <span className="sm:col-span-1 font-mono text-[0.75rem] text-[#B98291] pt-1">
                      {pillar.index}
                    </span>
                    <h3 className="sm:col-span-4 font-display font-medium text-[1.35rem] tracking-[-0.02em] text-[#241629] transition-transform duration-300 group-hover:translate-x-1">
                      {pillar.title}
                    </h3>
                    <p className="sm:col-span-7 text-[0.96rem] leading-[1.65] text-[#594D5A]">
                      {pillar.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CHARCOAL — HOW WE WORK TIMELINE */}
      <section className="bg-[#29252B] text-[#F1EAE5] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-block">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#D09AA8] mb-3">
                Process
              </p>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.05] text-[clamp(2rem,3.8vw,3.2rem)]">
                {HOW_WE_WORK.heading}
              </h2>
            </div>
            <p className="text-[1rem] text-[#C9BDB7] max-w-[38ch]">
              {HOW_WE_WORK.subtitle}
            </p>
          </div>

          <div className="relative h-[1px] w-full bg-[#49344C] mb-10 overflow-hidden">
            <div className="process-progress-line h-full w-full bg-[#B98291] origin-left" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {HOW_WE_WORK.steps.map((step) => (
              <article key={step.index} className="reveal-block">
                <span className="font-mono text-[0.74rem] tracking-[0.14em] text-[#D09AA8] mb-4 block">
                  STEP {step.index}
                </span>
                <h3 className="font-display font-medium text-[1.7rem] tracking-[-0.025em] text-[#F1EAE5] mb-3">
                  {step.title}
                </h3>
                <p className="text-[0.95rem] leading-[1.65] text-[#D6CCC6]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SOFT IVORY — WHO WE WORK WITH DIRECTORY GRID */}
      <section className="bg-[#F1EAE5] text-[#29252B] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-block">
            <h2 className="font-display font-medium tracking-[-0.03em] text-[clamp(1.85rem,3vw,2.6rem)] text-[#241629]">
              {WHO_WE_WORK_WITH.heading}
            </h2>
            <p className="text-[0.98rem] text-[#594D5A]">
              {WHO_WE_WORK_WITH.subtitle}
            </p>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-4 border-t border-[#C9BDB7] pt-8">
            {WHO_WE_WORK_WITH.sectors.map((sector, idx) => (
              <li
                key={sector}
                className="reveal-block flex items-baseline gap-2.5 border-b border-[#C9BDB7]/70 pb-3.5 text-[0.95rem] text-[#241629]"
              >
                <span className="font-mono text-[0.66rem] text-[#B98291]">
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

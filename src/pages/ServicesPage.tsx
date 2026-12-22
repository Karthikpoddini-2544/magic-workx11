import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  HOW_WE_WORK,
  SERVICES,
  SERVICES_SECTION,
} from '../data/siteContent';
import digitalImg from '../assets/service-digital.jpg';
import brandingImg from '../assets/service-branding.jpg';
import webImg from '../assets/service-web.jpg';
import careerImg from '../assets/work-resume.jpg';
import staffingImg from '../assets/service-staffing.jpg';
import eventsImg from '../assets/service-events.jpg';

export const ServicesPage: React.FC = () => {
  const [digital, branding, web, career, staffing, events] = SERVICES;

  const contactHref = (option: string) =>
    `/contact?service=${encodeURIComponent(option)}`;

  const jumpToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* 1. DEEP AUBERGINE EDITORIAL PAGE HEADER */}
      <section className="bg-[#241629] text-[#F1EAE5] pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#D09AA8] mb-5">
                Magic Workx · Services
              </p>
              <h1 className="font-display font-medium tracking-[-0.045em] leading-[0.94] text-[clamp(2.9rem,6.8vw,6rem)] overflow-hidden">
                <span className="page-hero-line block">
                  {SERVICES_SECTION.heading}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <p className="text-[1.06rem] sm:text-[1.15rem] leading-[1.68] text-[#D6CCC6] max-w-[44ch]">
                {SERVICES_SECTION.intro}
              </p>
            </div>
          </div>

          {/* Quick-jump horizontal service strip */}
          <div className="mt-12 pt-6 border-t border-[#49344C] flex flex-wrap gap-2.5">
            {SERVICES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpToService(s.id)}
                className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#F1EAE5]/90 border border-[#49344C] px-3.5 py-2 rounded-full transition-colors duration-300 hover:bg-[#B98291] hover:text-[#241629] hover:border-[#B98291] cursor-pointer"
              >
                <span className="text-[#D09AA8]">{s.index}</span>
                <span>{s.homeTitle}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SERVICE 01 — DIGITAL MARKETING (SOFT IVORY) */}
      <section
        id={digital.id}
        className="scroll-mt-20 bg-[#F1EAE5] text-[#29252B] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 reveal-block">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#B98291]">
                  {digital.index}
                </span>
                <span className="h-[1px] w-8 bg-[#C9BDB7]" aria-hidden="true" />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#594D5A]">
                  {digital.homeSummary}
                </span>
              </div>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.03] text-[clamp(2.1rem,4.2vw,3.5rem)] text-[#241629]">
                {digital.title}
              </h2>
              <p className="mt-4 text-[1.15rem] text-[#594D5A] leading-[1.5]">
                {digital.tagline}
              </p>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-[#C9BDB7] pt-6">
                {digital.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.94rem] text-[#29252B]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B98291]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={contactHref(digital.contactOption)}
                className="mt-9 group mw-btn-primary bg-[#241629] text-[#F1EAE5] text-[0.92rem] px-6 py-3 hover:bg-[#49344C]"
              >
                {digital.ctaLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <div className="lg:col-span-6 reveal-image">
              <div className="overflow-hidden border border-[#C9BDB7] bg-[#E8DFDA] group">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={digitalImg}
                    alt={digital.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICE 02 — DESIGN & BRANDING (MUTED STONE WASH) */}
      <section
        id={branding.id}
        className="scroll-mt-20 bg-[#E9E1DC] text-[#29252B] py-20 sm:py-24 lg:py-28 border-y border-[#C9BDB7]"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 reveal-image">
              <div className="overflow-hidden border border-[#C9BDB7] bg-[#F1EAE5] group">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={brandingImg}
                    alt="Creative branding workspace displaying embossed soft ivory stationery, rich plum and dusty rose swatches, and grid layout sheets"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 lg:pl-4 reveal-block">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#B98291]">
                  {branding.index}
                </span>
                <span className="h-[1px] w-8 bg-[#B0A29B]" aria-hidden="true" />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#594D5A]">
                  {branding.homeSummary}
                </span>
              </div>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.03] text-[clamp(2.1rem,4.2vw,3.5rem)] text-[#241629]">
                {branding.title}
              </h2>
              <p className="mt-4 text-[1.15rem] text-[#594D5A] leading-[1.5]">
                {branding.tagline}
              </p>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-[#C9BDB7] pt-6">
                {branding.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.94rem] text-[#29252B]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#49344C]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={contactHref(branding.contactOption)}
                className="mt-9 group mw-btn-primary bg-[#B98291] text-[#241629] text-[0.92rem] px-6 py-3 hover:bg-[#241629] hover:text-[#F1EAE5]"
              >
                {branding.ctaLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICE 03 — WEBSITES & TECHNOLOGY (DEEP AUBERGINE) */}
      <section
        id={web.id}
        className="scroll-mt-20 bg-[#241629] text-[#F1EAE5] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 reveal-block">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#D09AA8]">
                  {web.index}
                </span>
                <span className="h-[1px] w-8 bg-[#49344C]" aria-hidden="true" />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#C9BDB7]">
                  {web.homeSummary}
                </span>
              </div>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-[clamp(2.2rem,4.6vw,3.9rem)]">
                {web.title}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
              <p className="text-[1.15rem] text-[#D6CCC6] lg:text-right">
                {web.tagline}
              </p>
              <Link
                to={contactHref(web.contactOption)}
                className="group mw-btn-primary bg-[#F1EAE5] text-[#241629] text-[0.92rem] px-6 py-3 hover:bg-[#B98291] hover:text-[#241629]"
              >
                {web.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="reveal-image overflow-hidden border border-[#49344C] bg-[#1A101E] group">
            <div className="aspect-[16/9] max-h-[540px] w-full overflow-hidden">
              <img
                src={webImg}
                alt="Dark aluminum laptop and slim tablet displaying minimalist website interface layouts in ivory, deep aubergine, and dusty rose"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4 gap-x-6 reveal-block">
            {web.deliverables.map((item) => (
              <li
                key={item}
                className="border-t border-[#49344C] pt-3.5 text-[0.89rem] text-[#D6CCC6] leading-[1.45]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. SERVICES 04 & 05 — ASYMMETRIC DIPTYCH (SOFT IVORY CANVAS) */}
      <section className="bg-[#F1EAE5] text-[#29252B] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* 04 Career Development — Rich Plum Plaque with Relevant Editorial Visual */}
            <article
              id={career.id}
              className="scroll-mt-24 lg:col-span-5 reveal-block bg-[#49344C] text-[#F1EAE5] flex flex-col justify-between overflow-hidden group"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#5B435E]">
                <img
                  src={careerImg}
                  alt={career.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              <div className="p-8 sm:p-10 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#D09AA8]">
                      {career.index}
                    </span>
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#C9BDB7]">
                      Individuals
                    </span>
                  </div>
                  <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.06] text-[clamp(1.95rem,3.3vw,2.65rem)]">
                    {career.title}
                  </h2>
                  <p className="mt-3 text-[1.05rem] text-[#D6CCC6]">
                    {career.tagline}
                  </p>

                  <ul className="mt-7 divide-y divide-[#5B435E] border-y border-[#5B435E]">
                    {career.deliverables.map((item) => (
                      <li
                        key={item}
                        className="py-2.5 text-[0.94rem] text-[#F1EAE5]/90 flex items-center justify-between"
                      >
                        <span>{item}</span>
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#B98291]"
                          aria-hidden="true"
                        />
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={contactHref(career.contactOption)}
                  className="mt-8 self-start mw-btn-primary bg-[#B98291] text-[#241629] text-[0.92rem] px-6 py-3 hover:bg-[#F1EAE5]"
                >
                  {career.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>

            {/* 05 Staffing for Companies — Stone-bordered Studio Block */}
            <article
              id={staffing.id}
              className="scroll-mt-24 lg:col-span-7 reveal-block bg-[#E9E1DC] border border-[#C9BDB7] flex flex-col justify-between overflow-hidden group"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#C9BDB7]">
                <img
                  src={staffingImg}
                  alt={staffing.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              <div className="p-8 sm:p-10 lg:p-12 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#B98291]">
                      {staffing.index}
                    </span>
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#594D5A]">
                      Teams & Companies
                    </span>
                  </div>
                  <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.06] text-[clamp(1.95rem,3.3vw,2.75rem)] text-[#241629]">
                    {staffing.title}
                  </h2>
                  <p className="mt-3 text-[1.05rem] text-[#594D5A]">
                    {staffing.tagline}
                  </p>

                  <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-[#C9BDB7] pt-6">
                    {staffing.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[0.94rem] text-[#29252B]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B98291]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={contactHref(staffing.contactOption)}
                  className="mt-9 self-start mw-btn-primary bg-[#241629] text-[#F1EAE5] text-[0.92rem] px-6 py-3 hover:bg-[#49344C]"
                >
                  {staffing.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. SERVICE 06 — SURPRISE EVENTS, GIFTS & EVENT PLANNING (CHARCOAL) */}
      <section
        id={events.id}
        className="scroll-mt-20 bg-[#29252B] text-[#F1EAE5] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 reveal-block">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#D09AA8]">
                  {events.index}
                </span>
                <span className="h-[1px] w-8 bg-[#49344C]" aria-hidden="true" />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#C9BDB7]">
                  Celebrations & Gifting
                </span>
              </div>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.05] text-[clamp(2rem,3.8vw,3.1rem)]">
                {events.title}
              </h2>
              <p className="mt-4 text-[1.12rem] text-[#D6CCC6] leading-[1.5]">
                {events.tagline}
              </p>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-[#49344C] pt-6">
                {events.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.94rem] text-[#F1EAE5]/88"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B98291]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={contactHref(events.contactOption)}
                className="mt-9 mw-btn-primary bg-[#B98291] text-[#241629] text-[0.92rem] px-6 py-3 hover:bg-[#F1EAE5]"
              >
                {events.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 reveal-image">
              <div className="overflow-hidden border border-[#49344C] bg-[#332E36] group">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={eventsImg}
                    alt={events.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. COMPACT PROCESS STRIP */}
      <section className="bg-[#F1EAE5] text-[#29252B] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal-block">
            <h2 className="font-display font-medium tracking-[-0.03em] text-[clamp(1.75rem,3vw,2.4rem)] text-[#241629]">
              {HOW_WE_WORK.heading}
            </h2>
            <Link
              to="/about"
              className="editorial-link text-[0.9rem] font-medium text-[#241629]"
            >
              More about our process
              <ArrowUpRight className="h-4 w-4 text-[#B98291]" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#C9BDB7] pt-8">
            {HOW_WE_WORK.steps.map((step) => (
              <div key={step.index} className="reveal-block">
                <span className="font-mono text-[0.7rem] tracking-[0.14em] text-[#B98291]">
                  {step.index}
                </span>
                <h3 className="mt-1 font-display font-medium text-[1.35rem] text-[#241629]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[0.88rem] leading-[1.55] text-[#594D5A]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

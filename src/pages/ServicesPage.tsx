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
      {/* 1. FOREST GREEN EDITORIAL PAGE HEADER */}
      <section className="bg-[#183B32] text-[#F5F0E6] pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#D4926B] mb-5">
                Magic Workx · Services
              </p>
              <h1 className="font-display font-medium tracking-[-0.045em] leading-[0.94] text-[clamp(2.9rem,6.8vw,6rem)] overflow-hidden">
                <span className="page-hero-line block">
                  {SERVICES_SECTION.heading}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <p className="text-[1.06rem] sm:text-[1.15rem] leading-[1.68] text-[#BAC5B7] max-w-[44ch]">
                {SERVICES_SECTION.intro}
              </p>
            </div>
          </div>

          {/* Quick-jump horizontal service strip */}
          <div className="mt-12 pt-6 border-t border-[#2E594D] flex flex-wrap gap-2.5">
            {SERVICES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpToService(s.id)}
                className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#F5F0E6]/90 border border-[#2E594D] px-3.5 py-2 rounded-full transition-colors duration-300 hover:bg-[#B87550] hover:border-[#B87550] cursor-pointer"
              >
                <span className="text-[#D4926B]">{s.index}</span>
                <span>{s.homeTitle}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SERVICE 01 — DIGITAL MARKETING (WARM IVORY) */}
      <section
        id={digital.id}
        className="scroll-mt-20 bg-[#F5F0E6] text-[#202421] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 reveal-block">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#B87550]">
                  {digital.index}
                </span>
                <span className="h-[1px] w-8 bg-[#D2C9BA]" aria-hidden="true" />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#4F5750]">
                  {digital.homeSummary}
                </span>
              </div>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.03] text-[clamp(2.1rem,4.2vw,3.5rem)] text-[#183B32]">
                {digital.title}
              </h2>
              <p className="mt-4 text-[1.15rem] text-[#4F5750] leading-[1.5]">
                {digital.tagline}
              </p>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-[#D2C9BA] pt-6">
                {digital.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.94rem] text-[#202421]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87550]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={contactHref(digital.contactOption)}
                className="mt-9 group mw-btn-primary bg-[#183B32] text-[#F5F0E6] text-[0.92rem] px-6 py-3 hover:bg-[#B87550]"
              >
                {digital.ctaLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <div className="lg:col-span-6 reveal-image">
              <div className="overflow-hidden border border-[#D2C9BA] bg-[#ECE5D8] group">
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

      {/* 3. SERVICE 02 — DESIGN & BRANDING (SOFT SAGE WASH) */}
      <section
        id={branding.id}
        className="scroll-mt-20 bg-[#E6EBE3] text-[#202421] py-20 sm:py-24 lg:py-28 border-y border-[#C3CEC0]"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 reveal-image">
              <div className="overflow-hidden border border-[#C3CEC0] bg-[#F5F0E6] group">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={brandingImg}
                    alt={branding.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 lg:pl-4 reveal-block">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#B87550]">
                  {branding.index}
                </span>
                <span className="h-[1px] w-8 bg-[#A9B7A5]" aria-hidden="true" />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#4F5750]">
                  {branding.homeSummary}
                </span>
              </div>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.03] text-[clamp(2.1rem,4.2vw,3.5rem)] text-[#183B32]">
                {branding.title}
              </h2>
              <p className="mt-4 text-[1.15rem] text-[#4F5750] leading-[1.5]">
                {branding.tagline}
              </p>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-[#C3CEC0] pt-6">
                {branding.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.94rem] text-[#202421]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#183B32]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={contactHref(branding.contactOption)}
                className="mt-9 group mw-btn-primary bg-[#B87550] text-[#F5F0E6] text-[0.92rem] px-6 py-3 hover:bg-[#183B32]"
              >
                {branding.ctaLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICE 03 — WEBSITES & TECHNOLOGY (DEEP FOREST GREEN) */}
      <section
        id={web.id}
        className="scroll-mt-20 bg-[#183B32] text-[#F5F0E6] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 reveal-block">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#D4926B]">
                  {web.index}
                </span>
                <span className="h-[1px] w-8 bg-[#2E594D]" aria-hidden="true" />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#A9B7A5]">
                  {web.homeSummary}
                </span>
              </div>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-[clamp(2.2rem,4.6vw,3.9rem)]">
                {web.title}
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col lg:items-end gap-5">
              <p className="text-[1.15rem] text-[#BAC5B7] lg:text-right">
                {web.tagline}
              </p>
              <Link
                to={contactHref(web.contactOption)}
                className="group mw-btn-primary bg-[#F5F0E6] text-[#183B32] text-[0.92rem] px-6 py-3 hover:bg-[#B87550] hover:text-[#F5F0E6]"
              >
                {web.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="reveal-image overflow-hidden border border-[#2E594D] bg-[#122D26] group">
            <div className="aspect-[16/9] max-h-[540px] w-full overflow-hidden">
              <img
                src={webImg}
                alt={web.imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4 gap-x-6 reveal-block">
            {web.deliverables.map((item) => (
              <li
                key={item}
                className="border-t border-[#2E594D] pt-3.5 text-[0.89rem] text-[#BAC5B7] leading-[1.45]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. SERVICES 04 & 05 — ASYMMETRIC DIPTYCH (WARM IVORY CANVAS) */}
      <section className="bg-[#F5F0E6] text-[#202421] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* 04 Career Development — Deep Forest Plaque */}
            <article
              id={career.id}
              className="scroll-mt-24 lg:col-span-5 reveal-block bg-[#183B32] text-[#F5F0E6] p-8 sm:p-10 lg:p-12 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#D4926B]">
                    {career.index}
                  </span>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#A9B7A5]">
                    Individuals
                  </span>
                </div>
                <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.06] text-[clamp(1.95rem,3.3vw,2.75rem)]">
                  {career.title}
                </h2>
                <p className="mt-3 text-[1.05rem] text-[#BAC5B7]">
                  {career.tagline}
                </p>

                <ul className="mt-8 divide-y divide-[#2E594D] border-y border-[#2E594D]">
                  {career.deliverables.map((item) => (
                    <li
                      key={item}
                      className="py-3 text-[0.94rem] text-[#F5F0E6]/90 flex items-center justify-between"
                    >
                      <span>{item}</span>
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#B87550]"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={contactHref(career.contactOption)}
                className="mt-9 self-start mw-btn-primary bg-[#B87550] text-[#F5F0E6] text-[0.92rem] px-6 py-3 hover:bg-[#F5F0E6] hover:text-[#183B32]"
              >
                {career.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </article>

            {/* 05 Staffing for Companies — Sage-bordered Studio Block */}
            <article
              id={staffing.id}
              className="scroll-mt-24 lg:col-span-7 reveal-block bg-[#E6EBE3] border border-[#C3CEC0] flex flex-col justify-between overflow-hidden group"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#C3CEC0]">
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
                    <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#B87550]">
                      {staffing.index}
                    </span>
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#4F5750]">
                      Teams & Companies
                    </span>
                  </div>
                  <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.06] text-[clamp(1.95rem,3.3vw,2.75rem)] text-[#183B32]">
                    {staffing.title}
                  </h2>
                  <p className="mt-3 text-[1.05rem] text-[#4F5750]">
                    {staffing.tagline}
                  </p>

                  <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-[#C3CEC0] pt-6">
                    {staffing.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[0.94rem] text-[#202421]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87550]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={contactHref(staffing.contactOption)}
                  className="mt-9 self-start mw-btn-primary bg-[#183B32] text-[#F5F0E6] text-[0.92rem] px-6 py-3 hover:bg-[#B87550]"
                >
                  {staffing.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. SERVICE 06 — SURPRISE EVENTS, GIFTS & EVENT PLANNING (DEEP CHARCOAL) */}
      <section
        id={events.id}
        className="scroll-mt-20 bg-[#202421] text-[#F5F0E6] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 reveal-block">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-[0.75rem] tracking-[0.16em] text-[#D4926B]">
                  {events.index}
                </span>
                <span className="h-[1px] w-8 bg-[#39403B]" aria-hidden="true" />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#A9B7A5]">
                  Celebrations & Gifting
                </span>
              </div>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.05] text-[clamp(2rem,3.8vw,3.1rem)]">
                {events.title}
              </h2>
              <p className="mt-4 text-[1.12rem] text-[#BAC5B7] leading-[1.5]">
                {events.tagline}
              </p>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-[#39403B] pt-6">
                {events.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.94rem] text-[#F5F0E6]/88"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87550]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={contactHref(events.contactOption)}
                className="mt-9 mw-btn-primary bg-[#B87550] text-[#F5F0E6] text-[0.92rem] px-6 py-3 hover:bg-[#F5F0E6] hover:text-[#183B32]"
              >
                {events.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 reveal-image">
              <div className="overflow-hidden border border-[#39403B] bg-[#282E29] group">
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
      <section className="bg-[#F5F0E6] text-[#202421] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 reveal-block">
            <h2 className="font-display font-medium tracking-[-0.03em] text-[clamp(1.75rem,3vw,2.4rem)] text-[#183B32]">
              {HOW_WE_WORK.heading}
            </h2>
            <Link
              to="/about"
              className="editorial-link text-[0.9rem] font-medium text-[#183B32]"
            >
              More about our process
              <ArrowUpRight className="h-4 w-4 text-[#B87550]" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#D2C9BA] pt-8">
            {HOW_WE_WORK.steps.map((step) => (
              <div key={step.index} className="reveal-block">
                <span className="font-mono text-[0.7rem] tracking-[0.14em] text-[#B87550]">
                  {step.index}
                </span>
                <h3 className="mt-1 font-display font-medium text-[1.35rem] text-[#183B32]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[0.88rem] leading-[1.55] text-[#4F5750]">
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

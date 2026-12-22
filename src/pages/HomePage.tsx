import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ABOUT_CONTENT,
  CONCEPT_PROJECTS,
  HERO_CONTENT,
  SERVICES,
  SITE_META,
  WHAT_WE_DO_INTRO,
  WHO_WE_WORK_WITH,
  WHY_MAGIC_WORKX,
  WORK_SECTION,
} from '../data/siteContent';
import heroSculpture from '../assets/hero-studio.jpg';
import cafeImg from '../assets/work-cafe.jpg';
import clinicImg from '../assets/work-clinic.webp';
import resumeImg from '../assets/work-resume.jpg';

const WORK_PREVIEW_IMAGES = {
  cafe: cafeImg,
  clinic: clinicImg,
  resume: resumeImg,
};

export const HomePage: React.FC = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_CONTENT.rotatingWords.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, []);

  const currentWord = HERO_CONTENT.rotatingWords[wordIndex];

  return (
    <>
      {/* 1. DEEP AUBERGINE EDITORIAL HERO */}
      <section className="relative bg-[#241629] text-[#F1EAE5] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          {/* Eyebrow strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#49344C] pb-5 mb-10 lg:mb-14">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#B98291]"
                aria-hidden="true"
              />
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#F1EAE5]/90">
                {HERO_CONTENT.badge}
              </span>
            </div>
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#C9BDB7]">
              {SITE_META.serviceArea}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
            {/* Oversized headline */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between">
              <h1
                aria-label={HERO_CONTENT.accessibleTitle}
                className="font-display font-medium tracking-[-0.045em] leading-[0.94] text-[clamp(3.2rem,8.8vw,7.75rem)] text-[#F1EAE5]"
              >
                <span className="block overflow-hidden pb-1">
                  <span className="page-hero-line block">
                    {HERO_CONTENT.prefix}
                  </span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span className="page-hero-line inline-flex items-baseline flex-wrap gap-x-4">
                    <span
                      key={currentWord}
                      className="inline-block text-[#D09AA8] mw-word-slide"
                    >
                      {currentWord}
                    </span>
                    <span>{HERO_CONTENT.suffix}</span>
                  </span>
                </span>
              </h1>

              <div className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-12 gap-8 items-end">
                <p className="sm:col-span-7 text-[1.02rem] sm:text-[1.1rem] leading-[1.68] text-[#D6CCC6] max-w-[46ch]">
                  {HERO_CONTENT.description}
                </p>

                <div className="sm:col-span-5 flex flex-wrap sm:flex-col sm:items-end gap-4">
                  <Link
                    to={HERO_CONTENT.primaryCta.to}
                    className="group mw-btn-primary bg-[#F1EAE5] text-[#241629] text-[0.92rem] px-6 py-3.5 hover:bg-[#B98291] hover:text-[#241629]"
                  >
                    {HERO_CONTENT.primaryCta.label}
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    to={HERO_CONTENT.secondaryCta.to}
                    className="editorial-link text-[0.9rem] font-medium text-[#F1EAE5] py-1"
                  >
                    {HERO_CONTENT.secondaryCta.label}
                    <ArrowRight
                      className="h-4 w-4 text-[#D09AA8]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Framed sculptural focal image */}
            <div className="lg:col-span-5 xl:col-span-4">
              <figure className="overflow-hidden border border-[#49344C] bg-[#1A101E] reveal-image">
                <div className="aspect-[3/4] max-h-[520px] w-full overflow-hidden">
                  <img
                    src={heroSculpture}
                    alt="Minimalist architectural studio sculpture in dark stone and warm ivory plaster"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-[#49344C] px-4 py-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#C9BDB7]">
                  <span>{SITE_META.brandName}</span>
                  <span className="text-[#D09AA8]">Creative Studio</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOFT IVORY — COMPANY INTRO & WHY HIGHLIGHTS */}
      <section className="bg-[#F1EAE5] text-[#29252B] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start reveal-block">
            <div className="lg:col-span-4">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#B98291] mb-4">
                {ABOUT_CONTENT.heading}
              </p>
              <Link
                to="/about"
                className="editorial-link text-[0.9rem] font-medium text-[#241629]"
              >
                Meet the studio & founders
                <ArrowUpRight className="h-4 w-4 text-[#B98291]" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <p className="font-display font-normal tracking-[-0.025em] leading-[1.3] text-[clamp(1.5rem,2.9vw,2.35rem)] text-[#241629] max-w-[34ch]">
                {ABOUT_CONTENT.description}
              </p>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-[#C9BDB7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_MAGIC_WORKX.pillars.map((pillar) => (
              <div key={pillar.index} className="reveal-block">
                <span className="font-mono text-[0.72rem] tracking-[0.16em] text-[#B98291]">
                  {pillar.index}
                </span>
                <h2 className="mt-2.5 font-display font-medium text-[1.28rem] tracking-[-0.02em] text-[#241629]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-[0.9rem] leading-[1.6] text-[#594D5A]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MUTED STONE WASH — WHAT WE DO (CURATED 6-SERVICE DIRECTORY) */}
      <section className="bg-[#E9E1DC] text-[#29252B] py-20 sm:py-24 lg:py-32 border-y border-[#C9BDB7]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal-block">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#49344C] mb-3">
                Capabilities
              </p>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-[clamp(2.2rem,4.5vw,3.85rem)] text-[#241629]">
                {WHAT_WE_DO_INTRO.heading}
              </h2>
              <p className="mt-3 text-[1rem] text-[#594D5A]">
                {WHAT_WE_DO_INTRO.subtitle}
              </p>
            </div>
            <Link
              to="/services"
              className="group self-start md:self-auto mw-btn-primary bg-[#241629] text-[#F1EAE5] text-[0.9rem] px-6 py-3 hover:bg-[#49344C]"
            >
              View all six services
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#C9BDB7] border-y border-[#C9BDB7]">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="reveal-block group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center py-6 px-2 sm:px-4 transition-colors duration-300 hover:bg-[#F1EAE5]/80"
              >
                <span className="md:col-span-1 font-mono text-[0.75rem] tracking-[0.14em] text-[#B98291]">
                  {service.index}
                </span>
                <h3 className="md:col-span-4 font-display font-medium text-[clamp(1.35rem,2.4vw,1.8rem)] tracking-[-0.025em] text-[#241629] transition-transform duration-300 group-hover:translate-x-1.5">
                  {service.homeTitle}
                </h3>
                <p className="md:col-span-5 text-[0.95rem] text-[#594D5A]">
                  {service.homeSummary}
                </p>
                <span className="md:col-span-2 inline-flex md:justify-end items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#241629] group-hover:text-[#B98291] transition-colors">
                  Details
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CHARCOAL — SELECTED CONCEPT WORK PREVIEW */}
      <section className="bg-[#29252B] text-[#F1EAE5] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal-block">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#D09AA8] mb-3">
                Selected Work
              </p>
              <h2 className="font-display font-medium tracking-[-0.035em] leading-[1.02] text-[clamp(2.2rem,4.5vw,3.85rem)] text-[#F1EAE5]">
                {WORK_SECTION.heading}
              </h2>
              <p className="mt-3 text-[1rem] text-[#C9BDB7] max-w-[46ch]">
                {WORK_SECTION.intro}
              </p>
            </div>
            <Link
              to="/work"
              className="group self-start md:self-auto mw-btn-primary border border-[#49344C] text-[#F1EAE5] text-[0.9rem] px-6 py-3 hover:bg-[#B98291] hover:text-[#241629] hover:border-[#B98291]"
            >
              Explore portfolio
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {CONCEPT_PROJECTS.map((project) => (
              <Link
                key={project.id}
                to="/work"
                className="reveal-image group flex flex-col"
              >
                <div className="relative overflow-hidden border border-[#49344C] bg-[#332E36]">
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden ${
                      project.imageKey === 'clinic'
                        ? 'bg-[#E5F2F8]'
                        : project.imageKey === 'cafe'
                        ? 'bg-[#1A101E]'
                        : ''
                    }`}
                  >
                    <img
                      src={WORK_PREVIEW_IMAGES[project.imageKey]}
                      alt={project.imageAlt}
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${
                        project.imageKey === 'cafe' ||
                        project.imageKey === 'clinic'
                          ? 'object-contain object-center'
                          : 'object-cover'
                      }`}
                      loading="lazy"
                    />
                  </div>
                  <span className="absolute top-3.5 left-3.5 bg-[#241629]/92 text-[#F1EAE5] font-mono text-[0.64rem] uppercase tracking-[0.14em] px-2.5 py-1">
                    {project.label}
                  </span>
                </div>
                <div className="pt-4 pb-3 border-b border-[#49344C]">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#C9BDB7]">
                    {project.index} — {project.serviceTag}
                  </span>
                  <h3 className="mt-1 font-display font-medium text-[1.4rem] tracking-[-0.02em] text-[#F1EAE5] group-hover:text-[#D09AA8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-[0.9rem] leading-[1.55] text-[#D6CCC6]">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <p className="mt-10 font-mono text-[0.72rem] text-[#C9BDB7]">
            {WORK_SECTION.disclaimer}
          </p>
        </div>
      </section>

      {/* 5. SOFT IVORY — WHO WE WORK WITH MARQUEE */}
      <section className="bg-[#F1EAE5] text-[#29252B] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 reveal-block">
          <h2 className="font-display font-medium tracking-[-0.03em] text-[clamp(1.6rem,2.6vw,2.15rem)] text-[#241629]">
            {WHO_WE_WORK_WITH.heading}
          </h2>
          <p className="text-[0.95rem] text-[#594D5A]">
            {WHO_WE_WORK_WITH.subtitle}
          </p>
        </div>

        <div
          className="mw-marquee-wrapper overflow-hidden border-y border-[#C9BDB7] py-5"
          aria-label="Sectors and groups we work with"
        >
          <div className="mw-marquee-track items-center gap-10">
            {[...WHO_WE_WORK_WITH.sectors, ...WHO_WE_WORK_WITH.sectors].map(
              (sector, idx) => (
                <span
                  key={`${sector}-${idx}`}
                  aria-hidden={idx >= WHO_WE_WORK_WITH.sectors.length}
                  className="inline-flex items-center gap-10 whitespace-nowrap font-display text-[1.15rem] sm:text-[1.3rem] tracking-[-0.02em] text-[#241629]"
                >
                  <span>{sector}</span>
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#B98291]"
                    aria-hidden="true"
                  />
                </span>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
};

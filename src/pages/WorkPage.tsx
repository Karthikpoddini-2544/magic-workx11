import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Eye, X } from 'lucide-react';
import {
  CONCEPT_PROJECTS,
  ConceptProject,
  WORK_SECTION,
} from '../data/siteContent';
import cafeImg from '../assets/work-cafe.jpg';
import clinicImg from '../assets/work-clinic.webp';
import resumeImg from '../assets/work-resume.jpg';

const PROJECT_IMAGES: Record<ConceptProject['imageKey'], string> = {
  cafe: cafeImg,
  clinic: clinicImg,
  resume: resumeImg,
};

const SERVICE_CONTACT_MAP: Record<ConceptProject['imageKey'], string> = {
  cafe: 'Digital Marketing',
  clinic: 'Website',
  resume: 'Career Development',
};

const FILTERS = [
  'All',
  'Digital Marketing & Design',
  'Websites & Technology',
  'Career Development',
] as const;

export const WorkPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All');
  const [selected, setSelected] = useState<ConceptProject | null>(null);

  const visibleProjects =
    activeFilter === 'All'
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((p) => p.serviceTag === activeFilter);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const BAND_STYLES = [
    {
      section: 'bg-[#F1EAE5] text-[#29252B]',
      border: 'border-[#C9BDB7]',
      heading: 'text-[#241629]',
      muted: 'text-[#594D5A]',
      tagBg: 'bg-[#241629] text-[#F1EAE5]',
      btn: 'bg-[#241629] text-[#F1EAE5] hover:bg-[#49344C]',
      link: 'text-[#241629]',
    },
    {
      section: 'bg-[#E9E1DC] text-[#29252B] border-y border-[#C9BDB7]',
      border: 'border-[#C9BDB7]',
      heading: 'text-[#241629]',
      muted: 'text-[#594D5A]',
      tagBg: 'bg-[#B98291] text-[#241629]',
      btn: 'bg-[#B98291] text-[#241629] hover:bg-[#241629] hover:text-[#F1EAE5]',
      link: 'text-[#241629]',
    },
    {
      section: 'bg-[#241629] text-[#F1EAE5]',
      border: 'border-[#49344C]',
      heading: 'text-[#F1EAE5]',
      muted: 'text-[#D6CCC6]',
      tagBg: 'bg-[#F1EAE5] text-[#241629]',
      btn: 'bg-[#F1EAE5] text-[#241629] hover:bg-[#B98291] hover:text-[#241629]',
      link: 'text-[#F1EAE5]',
    },
  ];

  return (
    <>
      {/* 1. EDITORIAL PORTFOLIO HEADER */}
      <section className="bg-[#241629] text-[#F1EAE5] pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-22">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#D09AA8] mb-5">
                Magic Workx · Portfolio
              </p>
              <h1 className="font-display font-medium tracking-[-0.045em] leading-[0.94] text-[clamp(3rem,7vw,6.2rem)] overflow-hidden">
                <span className="page-hero-line block">
                  {WORK_SECTION.heading}
                </span>
              </h1>
            </div>
            <div className="lg:col-span-6 lg:justify-self-end">
              <p className="text-[1.06rem] sm:text-[1.15rem] leading-[1.68] text-[#D6CCC6] max-w-[48ch]">
                {WORK_SECTION.intro}
              </p>
            </div>
          </div>

          {/* Interactive Discipline Filter Tabs */}
          <div
            className="mt-12 pt-6 border-t border-[#49344C] flex flex-wrap gap-2.5"
            role="tablist"
            aria-label="Filter concept projects"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`font-mono text-[0.7rem] uppercase tracking-[0.12em] px-4 py-2 rounded-full border transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#B98291] border-[#B98291] text-[#241629]'
                      : 'border-[#49344C] text-[#C9BDB7] hover:text-[#F1EAE5] hover:border-[#C9BDB7]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. GALLERY EXHIBITION PLATES */}
      {visibleProjects.map((project, idx) => {
        const band = BAND_STYLES[idx % BAND_STYLES.length];
        const reversed = idx % 2 === 1;

        return (
          <section
            key={project.id}
            className={`${band.section} py-20 sm:py-24 lg:py-28`}
          >
            <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div
                  className={`lg:col-span-7 reveal-image ${
                    reversed ? 'lg:order-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="group block w-full text-left cursor-pointer focus-visible:outline-offset-4"
                  >
                    <div
                      className={`relative overflow-hidden border ${band.border}`}
                    >
                      <div
                        className={`w-full overflow-hidden ${
                          project.imageKey === 'cafe'
                            ? 'aspect-[4/5] max-w-[560px] mx-auto bg-[#241629]'
                            : project.imageKey === 'clinic'
                            ? 'aspect-[4/3] bg-[#DCECF5]'
                            : 'aspect-[4/3]'
                        }`}
                      >
                        <img
                          src={PROJECT_IMAGES[project.imageKey]}
                          alt={project.imageAlt}
                          className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.03] ${
                            project.imageKey === 'clinic'
                              ? 'object-contain object-center'
                              : 'object-cover object-center'
                          }`}
                          loading="lazy"
                        />
                      </div>
                      <span
                        className={`absolute top-4 left-4 ${band.tagBg} font-mono text-[0.66rem] uppercase tracking-[0.14em] px-3 py-1.5`}
                      >
                        {project.label}
                      </span>
                    </div>
                  </button>
                </div>

                <div
                  className={`lg:col-span-5 reveal-block ${
                    reversed ? 'lg:order-1' : ''
                  }`}
                >
                  <p
                    className={`font-mono text-[0.72rem] uppercase tracking-[0.16em] ${band.muted} mb-4`}
                  >
                    {project.index} — {project.serviceTag}
                  </p>
                  <h2
                    className={`font-display font-medium tracking-[-0.035em] leading-[1.04] text-[clamp(2rem,4vw,3.3rem)] ${band.heading}`}
                  >
                    {project.title}
                  </h2>
                  <p
                    className={`mt-5 text-[1.05rem] leading-[1.7] ${band.muted} max-w-[40ch]`}
                  >
                    {project.description}
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className={`mw-btn-primary ${band.btn} text-[0.9rem] px-5 py-3 cursor-pointer`}
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      Inspect sample
                    </button>

                    <Link
                      to={`/contact?service=${encodeURIComponent(
                        SERVICE_CONTACT_MAP[project.imageKey]
                      )}`}
                      className={`editorial-link text-[0.9rem] font-medium ${band.link}`}
                    >
                      Ask about this
                      <ArrowUpRight className="h-4 w-4 text-[#B98291]" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* 3. CONCEPT DISCLAIMER CALLOUT BAND */}
      <section className="bg-[#29252B] text-[#F1EAE5] py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-[#D09AA8] mb-2">
              Note on portfolio pieces
            </p>
            <p className="text-[1.05rem] text-[#F1EAE5] leading-[1.6]">
              {WORK_SECTION.disclaimer}
            </p>
          </div>
          <Link
            to="/services"
            className="editorial-link shrink-0 text-[0.92rem] font-medium text-[#F1EAE5]"
          >
            Browse all services
            <ArrowUpRight className="h-4 w-4 text-[#D09AA8]" />
          </Link>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A101E]/85 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#F1EAE5] text-[#29252B] border border-[#C9BDB7] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#C9BDB7] bg-[#E9E1DC]">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#241629]">
                {selected.label} · {selected.index}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close concept preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#B0A29B] text-[#241629] transition-colors hover:bg-[#241629] hover:text-[#F1EAE5] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#241629]/6 flex items-center justify-center">
              <img
                src={PROJECT_IMAGES[selected.imageKey]}
                alt={selected.imageAlt}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[#B98291]">
                {selected.serviceTag}
              </p>
              <h3
                id="work-lightbox-title"
                className="mt-1.5 font-display font-medium text-[clamp(1.65rem,3vw,2.2rem)] tracking-[-0.025em] text-[#241629]"
              >
                {selected.title}
              </h3>
              <p className="mt-3 text-[0.98rem] leading-[1.65] text-[#594D5A]">
                {selected.description}
              </p>
              <p className="mt-5 pt-4 border-t border-[#C9BDB7] font-mono text-[0.72rem] text-[#594D5A]">
                {WORK_SECTION.disclaimer}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

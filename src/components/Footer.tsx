import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BOTTOM_CTA, NAV_ITEMS, SITE_META } from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface FooterProps {
  hideCtaBanner?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ hideCtaBanner = false }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#29252B] text-[#F1EAE5]">
      {!hideCtaBanner && (
        <div className="bg-[#241629] border-y border-[#49344C]">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 py-20 sm:py-24 lg:py-28 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div>
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-[#C9BDB7] mb-5">
                Start a conversation
              </p>
              <h2 className="font-display font-medium tracking-[-0.04em] leading-[0.98] text-[clamp(2.3rem,5.2vw,4.45rem)] max-w-[16ch] text-[#F1EAE5]">
                {BOTTOM_CTA.heading}
              </h2>
            </div>
            <Link
              to={BOTTOM_CTA.to}
              className="group self-start lg:self-auto mw-btn-primary bg-[#B98291] text-[#241629] text-[1rem] px-8 py-4 hover:bg-[#F1EAE5] hover:text-[#241629]"
            >
              {BOTTOM_CTA.buttonLabel}
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Footer directory */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#49344C]">
          <div className="md:col-span-5 space-y-5">
            <Link to="/" aria-label={SITE_META.brandName} className="inline-block">
              <BrandMark variant="light" size="lg" />
            </Link>
            <p className="text-[0.92rem] leading-[1.65] text-[#C9BDB7] max-w-[36ch]">
              {SITE_META.tagline} {SITE_META.serviceArea}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#C9BDB7] mb-4">
              Pages
            </p>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[0.9rem] text-[#F1EAE5]/85 hover:text-[#D09AA8] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#C9BDB7] mb-4">
              Direct contact
            </p>
            <ul className="space-y-2.5 text-[0.92rem]">
              <li>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="text-[#F1EAE5] hover:text-[#D09AA8] transition-colors break-all"
                >
                  {SITE_META.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_META.whatsappDefaultHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D09AA8] hover:text-[#F1EAE5] transition-colors"
                >
                  WhatsApp · {SITE_META.whatsappDisplay}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 pb-20 sm:pb-6 sm:pr-44 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[0.78rem] text-[#C9BDB7]">
          <p>{SITE_META.copyright}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="font-mono uppercase tracking-[0.14em] text-[0.68rem] hover:text-[#F1EAE5] transition-colors self-start sm:self-auto shrink-0 cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

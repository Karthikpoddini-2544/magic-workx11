import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_META } from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Navbar: React.FC<NavbarProps> = ({ menuOpen, setMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-[#183B32]/96 backdrop-blur-md border-b border-[#2E594D] py-3.5 shadow-[0_6px_24px_rgba(18,45,38,0.18)]'
            : 'bg-[#183B32] border-b border-[#2E594D]/60 py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <Link
            to="/"
            aria-label={SITE_META.brandName}
            className="focus-visible:outline-offset-4"
            onClick={() => setMenuOpen(false)}
          >
            <BrandMark variant="light" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative text-[0.875rem] font-medium tracking-[-0.01em] transition-colors duration-300 py-1 ${
                    isActive
                      ? 'text-[#F5F0E6]'
                      : 'text-[#A9B7A5] hover:text-[#F5F0E6]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-[#B87550] transition-all duration-300 ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-1.5 bg-[#B87550] text-[#F5F0E6] text-[0.8125rem] font-medium px-4.5 py-2 rounded-full transition-colors duration-300 hover:bg-[#F5F0E6] hover:text-[#183B32]"
            >
              Start your project
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2E594D] text-[#F5F0E6] transition-colors hover:border-[#B87550]"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Solid opaque editorial mobile drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[45] bg-[#183B32] transition-opacity duration-300 md:hidden ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_ITEMS.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline justify-between border-b border-[#2E594D] py-5"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`font-display text-[clamp(2.1rem,8.5vw,2.9rem)] leading-none tracking-[-0.03em] transition-colors ${
                        isActive ? 'text-[#D4926B]' : 'text-[#F5F0E6]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#A9B7A5]">
                      0{idx + 1}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A9B7A5]">
              {SITE_META.serviceArea}
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${SITE_META.email}`}
                tabIndex={menuOpen ? 0 : -1}
                className="text-[#F5F0E6] underline decoration-[#2E594D] underline-offset-4"
              >
                {SITE_META.email}
              </a>
              <a
                href={SITE_META.whatsappDefaultHref}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={menuOpen ? 0 : -1}
                className="inline-flex items-center gap-1.5 text-[#D4926B]"
              >
                WhatsApp {SITE_META.whatsappDisplay}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

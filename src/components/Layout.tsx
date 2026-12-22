import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';
import { NAV_ITEMS, SITE_META } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  // Update document title per route
  useEffect(() => {
    const match = NAV_ITEMS.find((item) => item.to === pathname);
    document.title = match ? match.title : SITE_META.pageTitle;
  }, [pathname]);

  // Smooth scroll to top (or targeted anchor on /services#<id>) + page entrance transition
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!prefersReduced) {
      setIsTransitioning(true);
      const timer = window.setTimeout(() => setIsTransitioning(false), 380);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  // Refresh GSAP ScrollTrigger reveals cleanly on each route change
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || !mainRef.current) return;

    const ctx = gsap.context(() => {
      // Hero / header masked line reveal
      const lines = gsap.utils.toArray<HTMLElement>('.page-hero-line');
      if (lines.length > 0) {
        gsap.from(lines, {
          yPercent: 105,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }

      // Reveal blocks
      gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Reveal media frames with soft clip lift
      gsap.utils.toArray<HTMLElement>('.reveal-image').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 89%',
            once: true,
          },
        });
      });

      // Scroll-driven copper progress rule on timeline sections
      const progressLine = mainRef.current?.querySelector(
        '.process-progress-line'
      );
      if (progressLine) {
        gsap.from(progressLine, {
          scaleX: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: progressLine,
            start: 'top 88%',
            end: 'top 38%',
            scrub: true,
          },
        });
      }

      ScrollTrigger.refresh();
    }, mainRef);

    return () => ctx.revert();
  }, [pathname]);

  const hideFooterCta = pathname === '/contact';

  return (
    <div className="editorial-grain min-h-screen flex flex-col bg-[#241629]">
      {/* Subtle dusty rose top loading bar on route transition */}
      <div
        aria-hidden="true"
        className={`fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-[#B98291] transition-all duration-300 pointer-events-none ${
          isTransitioning
            ? 'scale-x-100 opacity-100'
            : 'scale-x-0 opacity-0'
        }`}
      />

      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main
        ref={mainRef}
        key={pathname}
        className="flex-1 pt-[72px] sm:pt-[76px] mw-page-enter"
      >
        {children}
      </main>

      <Footer hideCtaBanner={hideFooterCta} />
      <FloatingWhatsApp hidden={menuOpen} />
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

interface SectionLabelProps {
  index: string;
  title: string;
}

function SectionLabel({ index, title }: SectionLabelProps) {
  return (
    <Reveal>
      <div className="flex w-full items-center justify-between border-b border-cream/20 pb-4 mb-14 sm:mb-20 font-hn text-xs uppercase tracking-[0.2em] text-cream/50">
        <span>{index} &mdash; {title}</span>
        <span>Marcus Bennet</span>
      </div>
    </Reveal>
  );
}

const navItems = [
  { label: 'Story', href: '#story' },
  { label: 'Jobs', href: '#jobs' },
  { label: 'Message', href: '#message' },
];

const socialItems = [
  { label: 'Instagram', href: '#' },
  { label: 'TikTok', href: '#' },
  { label: 'YouTube', href: '#' },
];

const jobs = [
  {
    id: '01',
    title: 'Nudle Rebrand Film',
    role: 'Direction · Edit',
    year: '2025',
  },
  {
    id: '02',
    title: 'DedSec Recruitment Series',
    role: 'Motion Design',
    year: '2024',
  },
  {
    id: '03',
    title: 'Blume Product Exposé',
    role: 'Cinematography',
    year: '2024',
  },
  {
    id: '04',
    title: 'Haum Smart Living Spot',
    role: 'Direction',
    year: '2023',
  },
  {
    id: '05',
    title: 'Swelter Skelter Aftermovie',
    role: 'Edit · Grade',
    year: '2023',
  },
];

export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsDrawerOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="bg-[#0d0d0d] text-cream min-h-screen selection:bg-cream selection:text-[#0d0d0d]">
      {/* ========================================================================= */}
      {/* SECTION 0 — HERO                                                          */}
      {/* ========================================================================= */}
      <section className="relative h-[100dvh] w-full overflow-hidden">
        {/* Layer 1: BG Image (default layer) */}
        <img
          src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260729_020301_844c88a0-b4db-4e48-bd0e-0ff83f67389d.png&w=1280&q=85"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.dataset.fallback) {
              img.dataset.fallback = 'true';
              img.src = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260729_020301_844c88a0-b4db-4e48-bd0e-0ff83f67389d.png';
            }
          }}
          alt=""
          className="absolute inset-0 h-full w-full object-cover hero-anim-bg pointer-events-none"
        />

        {/* Layer 2: Marquee name (z-10) */}
        <div className="absolute inset-x-0 top-[16vh] sm:top-[14vh] z-10 overflow-hidden hero-anim-marquee pointer-events-none">
          <div className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] sm:text-[26vh] leading-none text-cream animate-marquee">
            <span className="pr-[6vw]">Marcus &mdash; Bennet </span>
            <span className="pr-[6vw]">Marcus &mdash; Bennet </span>
          </div>
        </div>

        {/* Layer 2: Cream rule (z-10) */}
        <div className="absolute inset-x-6 sm:inset-x-10 bottom-[5.5rem] sm:bottom-28 z-10 h-0.5 bg-cream hero-anim-rule pointer-events-none" />

        {/* Layer 3: Front portrait cutout (z-20) */}
        <img
          src="https://stone-expand-60400629.figma.site/_assets/v11/8da570354e86aa0d44ac3e4aa335a72c8e750d68.png"
          alt="Portrait"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none z-20 hero-anim-portrait"
        />

        {/* Layer 2 (desktop) / Layer 4 (mobile): Hero footer */}
        <div className="absolute inset-x-0 bottom-0 z-30 sm:z-10 flex items-end justify-between px-6 pb-5 sm:px-10 sm:pb-8 text-xs sm:text-sm leading-relaxed font-hn pointer-events-none">
          <div className="hero-anim-footer-left flex flex-col pointer-events-auto">
            <span>Visuals Composer</span>
            <span>Digital Crafter</span>
            <span>Obsessed by The Office</span>
          </div>
          <div className="hero-anim-footer-right flex flex-col text-right pointer-events-auto">
            <span>A homage to</span>
            <span>Marcus Holloway</span>
          </div>
        </div>

        {/* Layer 4: Header (z-30) */}
        <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8 text-cream">
          {/* Brand Left */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-hn text-lg tracking-wide hero-anim-brand hover:opacity-60 transition-opacity duration-300"
          >
            Marcus
          </a>

          {/* Right cluster (Desktop) */}
          <div className="hidden sm:flex items-start gap-16 lg:gap-24 font-hn">
            <span className="hero-anim-year text-sm text-cream">2025</span>

            {/* Nav column */}
            <nav className="flex flex-col gap-0.5 text-sm">
              {navItems.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="hero-fade-up hover:opacity-60 transition-opacity duration-300"
                  style={{ animationDelay: `${1000 + i * 80}ms` }}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Social column */}
            <div className="flex flex-col gap-0.5 text-sm">
              {socialItems.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => e.preventDefault()}
                  className="hero-fade-up hover:opacity-60 transition-opacity duration-300"
                  style={{ animationDelay: `${1150 + i * 80}ms` }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* Layer 6: Hamburger Button (z-50, sm:hidden) */}
        <button
          type="button"
          aria-label={isDrawerOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsDrawerOpen(!isDrawerOpen)}
          className="sm:hidden absolute top-6 right-6 z-50 flex items-center justify-center h-10 w-10 text-cream focus:outline-none hero-anim-year cursor-pointer"
        >
          <div className="relative flex flex-col justify-between h-4 w-6">
            <span
              className={`block h-0.5 w-full bg-cream rounded-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                isDrawerOpen ? 'translate-y-[7px] rotate-45' : 'translate-y-0 rotate-0'
              }`}
            />
            <span
              className={`block h-0.5 w-full bg-cream rounded-full transition-opacity duration-300 ${
                isDrawerOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-0.5 w-full bg-cream rounded-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                isDrawerOpen ? '-translate-y-[7px] -rotate-45' : 'translate-y-0 rotate-0'
              }`}
            />
          </div>
        </button>

        {/* Layer 5: Mobile Drawer (z-40, sm:hidden) */}
        <div
          className={`fixed inset-0 z-40 sm:hidden transition-opacity duration-500 ${
            isDrawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          {/* Backdrop */}
          <div
            onClick={() => setIsDrawerOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-pointer"
          />

          {/* Panel */}
          <div
            className={`absolute right-0 top-0 bottom-0 h-full w-[80%] max-w-sm bg-[#141414] px-8 py-10 flex flex-col justify-between transition-transform duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div>
              {/* Close X button top right */}
              <div className="flex justify-end mb-8">
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className={`text-cream hover:opacity-60 transition-all duration-500 ease-out focus:outline-none cursor-pointer ${
                    isDrawerOpen ? 'rotate-0 opacity-100 delay-300' : 'rotate-90 opacity-0'
                  }`}
                  aria-label="Close menu"
                >
                  <X size={26} strokeWidth={1.5} />
                </button>
              </div>

              {/* Site Index label */}
              <div
                className={`font-hn text-xs uppercase tracking-[0.2em] text-cream/50 border-b border-cream/20 pb-2 mb-8 transition-all duration-500 ${
                  isDrawerOpen ? 'opacity-100 translate-y-0 delay-[250ms]' : 'opacity-0 translate-y-4'
                }`}
              >
                Site Index
              </div>

              {/* Nav links */}
              <nav className="flex flex-col gap-6">
                {navItems.map((item, i) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`font-hn text-4xl text-cream hover:opacity-60 transition-all duration-500 ${
                      isDrawerOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                    style={{
                      transitionDelay: isDrawerOpen ? `${300 + i * 80}ms` : '0ms',
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Bottom social area */}
            <div>
              <div
                className={`font-hn text-xs uppercase tracking-[0.2em] text-cream/50 border-b border-cream/20 pb-2 mb-4 transition-all duration-500 ${
                  isDrawerOpen ? 'opacity-100 translate-y-0 delay-[500ms]' : 'opacity-0 translate-y-4'
                }`}
              >
                Find Me
              </div>
              <div className="flex flex-col gap-2 font-hn text-sm text-cream">
                {socialItems.map((item, i) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => e.preventDefault()}
                    className={`hover:opacity-60 transition-all duration-500 ${
                      isDrawerOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{
                      transitionDelay: isDrawerOpen ? `${550 + i * 60}ms` : '0ms',
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 1 — STORY                                                         */}
      {/* ========================================================================= */}
      <section id="story" className="px-6 sm:px-10 py-24 sm:py-36 text-cream">
        <SectionLabel index="01" title="Story" />

        <div className="grid lg:grid-cols-[2fr_1fr] gap-14 lg:gap-24">
          {/* Left statement */}
          <Reveal>
            <p className="font-hn text-3xl sm:text-5xl leading-[1.15] max-w-4xl text-cream">
              I compose visuals and craft digital things &mdash; brand films, title sequences and interactive pieces built between film, motion and code. Always chasing the frame that makes you stop scrolling.
            </p>
          </Reveal>

          {/* Right meta column */}
          <div className="flex flex-col gap-10">
            <Reveal delay={0}>
              <div>
                <div className="font-hn text-xs uppercase tracking-[0.2em] text-cream/50 border-b border-cream/20 pb-2 mb-3">
                  Based In
                </div>
                <div className="font-hn text-lg sm:text-xl text-cream">
                  Oakland, CA
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div>
                <div className="font-hn text-xs uppercase tracking-[0.2em] text-cream/50 border-b border-cream/20 pb-2 mb-3">
                  Practice
                </div>
                <div className="font-hn text-lg sm:text-xl text-cream">
                  Film &middot; Motion &middot; Code
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div>
                <div className="font-hn text-xs uppercase tracking-[0.2em] text-cream/50 border-b border-cream/20 pb-2 mb-3">
                  Since
                </div>
                <div className="font-hn text-lg sm:text-xl text-cream">
                  2016
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Below blurb */}
        <Reveal delay={100}>
          <div className="mt-20 sm:mt-28">
            <p className="max-w-xl text-sm sm:text-base text-cream/60 leading-relaxed font-hn">
              Nine years of shoots, edits and late-night renders. When the timeline is finally exported, you&rsquo;ll find me rewatching The Office &mdash; ten seasons deep, zero regrets. Bears. Beets. Battlestar Galactica.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2 — JOBS                                                          */}
      {/* ========================================================================= */}
      <section id="jobs" className="px-6 sm:px-10 py-24 sm:py-36 text-cream">
        <SectionLabel index="02" title="Jobs" />

        <div className="w-full">
          {jobs.map((job, i) => (
            <Reveal key={job.id} delay={i * 60}>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="group grid grid-cols-[auto_1fr] sm:grid-cols-[3rem_1fr_10rem_6rem_3rem] gap-x-6 sm:gap-x-10 items-baseline border-t border-cream/20 last:border-b py-6 sm:py-8 hover:bg-cream/5 transition-colors duration-300 w-full block"
              >
                {/* 1: Number */}
                <span className="text-xs text-cream/40 font-hn tabular-nums">
                  {job.id}
                </span>

                {/* 2: Title */}
                <span className="font-hn text-2xl sm:text-4xl text-cream transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
                  {job.title}
                </span>

                {/* 3 & 4: Role and Year */}
                <div className="col-start-2 sm:col-auto flex flex-col sm:contents gap-1 sm:gap-0 mt-2 sm:mt-0 font-hn text-sm text-cream/50">
                  <span>{job.role}</span>
                  <span className="sm:text-right">{job.year}</span>
                </div>

                {/* 5: Arrow (Desktop only) */}
                <div className="hidden sm:flex justify-end text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight size={22} strokeWidth={1.5} />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3 — MESSAGE                                                       */}
      {/* ========================================================================= */}
      <section id="message" className="overflow-hidden py-24 sm:py-36 text-cream">
        {/* Label row padded */}
        <div className="px-6 sm:px-10">
          <SectionLabel index="03" title="Message" />
        </div>

        {/* Ghost marquee (full-bleed, reuses 30s marquee animation) */}
        <div className="overflow-hidden select-none pointer-events-none">
          <div className="marquee flex w-max whitespace-nowrap font-hn text-[10vh] sm:text-[18vh] leading-none text-cream/10 animate-marquee">
            <span className="pr-[6vw]">Got a story to tell &mdash; Let&rsquo;s make it move </span>
            <span className="pr-[6vw]">Got a story to tell &mdash; Let&rsquo;s make it move </span>
          </div>
        </div>

        {/* Giant mailto */}
        <div className="mt-16 sm:mt-24 px-6 sm:px-10">
          <Reveal>
            <a
              href="mailto:hello@marcusbennet.com"
              className="group inline-flex items-center gap-4 sm:gap-6 font-hn text-4xl sm:text-7xl leading-none text-cream hover:opacity-60 transition-opacity duration-300"
            >
              <span>hello@marcusbennet.com</span>
              <ArrowUpRight
                size={36}
                strokeWidth={1.5}
                className="hidden sm:inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </Reveal>

          {/* Socials row */}
          <Reveal delay={100}>
            <div className="mt-14 sm:mt-20 flex items-center gap-8 font-hn text-sm text-cream">
              {socialItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => e.preventDefault()}
                  className="hover:opacity-60 transition-opacity duration-300"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SITE FOOTER                                                               */}
      {/* ========================================================================= */}
      <footer className="px-6 sm:px-10 pb-8 text-cream">
        <div className="h-px bg-cream/20 mb-6" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-cream/50 font-hn">
          <span>&copy; 2025 Marcus &mdash; Bennet</span>
          <span>Oakland, CA &mdash; 37.8044&deg; N, 122.2712&deg; W</span>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:opacity-60 transition-opacity duration-300 w-fit cursor-pointer"
          >
            Back to top &uarr;
          </a>
        </div>
      </footer>
    </main>
  );
}

import { motion } from 'motion/react';
import { ArrowDownRight, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { BkMonogram } from './BkMonogram';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenResumePage: () => void;
  publicRepoCount: number;
}

export function HeroSection({
  onNavigateSection,
  onOpenResumePage,
  publicRepoCount,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 overflow-x-clip"
    >
      {/* Subtle Monochromatic Refractive Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="ambient-glass-plane absolute -top-28 left-1/2 -translate-x-1/2 w-[920px] h-[460px] rounded-full bg-gradient-to-b from-zinc-400/20 via-zinc-300/10 to-transparent dark:from-white/[0.08] dark:via-zinc-500/[0.04] dark:to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Primary Identity & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 tracking-wide mb-4">
                {PERSONAL_INFO.headline}
                <span className="mx-2 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                  ·
                </span>
                <span>{PERSONAL_INFO.location}</span>
              </p>

              <h1
                id="hero-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-zinc-950 dark:text-zinc-50 max-w-2xl"
              >
                {PERSONAL_INFO.fullName}
              </h1>

              <p className="mt-5 font-display text-xl sm:text-2xl font-medium tracking-tight leading-snug text-zinc-800 dark:text-zinc-200 max-w-xl">
                {PERSONAL_INFO.heroStatement}
              </p>

              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-xl">
                {PERSONAL_INFO.heroIntro}
              </p>
            </div>

            {/* Action Hierarchy: One Clear Primary CTA + Clean Secondary Controls */}
            <div className="mt-9 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateSection('projects')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Projects
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenResumePage}
                  className="liquid-glass inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium rounded-xl text-zinc-900 dark:text-zinc-100 hover:bg-zinc-950/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  View Resume
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateSection('contact')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Contact Me
                </button>
              </div>

              {/* Verified Professional Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-zinc-950/10 dark:border-white/10 text-sm text-zinc-600 dark:text-zinc-400">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>github.com/karthikbingi9</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Architectural Liquid Glass Monogram Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="liquid-glass relative rounded-3xl overflow-hidden h-full min-h-[340px] flex flex-col justify-between p-6 sm:p-8">
              {/* Bespoke Monochromatic Liquid Glass Architectural Artwork */}
              <div aria-hidden="true" className="absolute inset-0">
                <img
                  src={PERSONAL_INFO.ogImagePath}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-20 dark:opacity-45 mix-blend-multiply dark:mix-blend-screen scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/55 to-white/35 dark:from-[#0a0a0d]/92 dark:via-[#0a0a0d]/55 dark:to-[#0a0a0d]/30" />
              </div>

              {/* Top Editorial Label */}
              <div className="relative flex items-center justify-between text-xs font-mono text-zinc-600 dark:text-zinc-400">
                <span>{PERSONAL_INFO.domain}</span>
                <span>B.Tech EEE · 2023–2027</span>
              </div>

              {/* Centerpiece Custom BK Monogram */}
              <div className="relative my-8 flex flex-col items-center text-center">
                <div className="p-3 rounded-[26px] border border-zinc-950/12 dark:border-white/16 bg-white/75 dark:bg-zinc-950/65 shadow-lg">
                  <BkMonogram size="lg" />
                </div>
                <p className="mt-5 font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  Bingi Karthik
                </p>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                  MLR Institute of Technology &amp; Management
                </p>
              </div>

              {/* Bottom Focus Areas (Unboxed Clean Metadata) */}
              <div className="relative pt-4 border-t border-zinc-950/10 dark:border-white/10">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">
                  Core Focus
                </p>
                <p className="text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
                  Linux · AWS EC2 &amp; ECR · Docker · Jenkins CI/CD · Nginx
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Factual Strip Below the Split */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 liquid-glass rounded-2xl px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Academic Track</p>
            <p className="mt-1 font-display text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50">
              B.Tech EEE · 2023–2027
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Public Repositories</p>
            <p className="mt-1 font-mono text-sm sm:text-base font-medium text-zinc-950 dark:text-zinc-50 tabular-nums">
              {publicRepoCount} on GitHub
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Primary Environment</p>
            <p className="mt-1 font-display text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50">
              Ubuntu Linux · Docker · AWS
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Based In</p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-display text-sm sm:text-base font-semibold text-zinc-950 dark:text-zinc-50">
              <MapPin className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 shrink-0" aria-hidden="true" />
              Hyderabad, India
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

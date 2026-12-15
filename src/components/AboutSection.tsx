import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
            01. About Me
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
          >
            Engineering discipline applied to cloud infrastructure and automation.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Biography Column */}
          <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-8 space-y-5">
            <p className="font-display text-lg font-medium leading-snug text-zinc-900 dark:text-zinc-100">
              {ABOUT_CONTENT.lead}
            </p>
            <div className="space-y-4 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="pt-4 border-t border-zinc-950/10 dark:border-white/10">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">
                Career Interests
              </p>
              <p className="text-sm text-zinc-800 dark:text-zinc-200">
                {PERSONAL_INFO.careerInterests.join(' · ')}
              </p>
            </div>
          </div>

          {/* Bento Grid of Focus Pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {ABOUT_CONTENT.focusPillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="liquid-glass liquid-glass-interactive rounded-2xl p-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                    {pillar.title}
                  </h3>
                  <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

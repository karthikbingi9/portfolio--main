import { useMemo, useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import {
  filterSkillCategories,
  type SkillProficiencyFilter,
} from '../utils/portfolioFilters';

const PROFICIENCY_FILTERS: { id: SkillProficiencyFilter; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'practical', label: 'Practical Experience' },
  { id: 'foundational', label: 'Foundational' },
  { id: 'learning', label: 'Currently Learning' },
];

export function SkillsSection() {
  const [selectedProficiency, setSelectedProficiency] =
    useState<SkillProficiencyFilter>('all');

  const visibleCategories = useMemo(
    () => filterSkillCategories(SKILL_CATEGORIES, selectedProficiency),
    [selectedProficiency],
  );

  const totalShown = useMemo(
    () => visibleCategories.reduce((sum, cat) => sum + cat.skills.length, 0),
    [visibleCategories],
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
              02. Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              Verified stack across cloud, Linux, containers, and automation.
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400">
              Categorized transparently by hands-on lab practice, foundational coursework, and
              active study—without arbitrary percentage bars.
            </p>
          </div>

          {/* Interactive Proficiency Filter */}
          <div
            role="group"
            aria-label="Filter skills by experience level"
            className="liquid-glass inline-flex flex-wrap items-center gap-1 p-1 rounded-xl self-start md:self-auto"
          >
            {PROFICIENCY_FILTERS.map((option) => {
              const active = selectedProficiency === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedProficiency(option.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-5 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
          Showing {totalShown} verified {totalShown === 1 ? 'skill' : 'skills'} across{' '}
          {visibleCategories.length}{' '}
          {visibleCategories.length === 1 ? 'domain' : 'domains'}
        </p>

        {/* Bento Grid of Skill Category Glass Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((category, index) => {
            const isWide =
              visibleCategories.length >= 5 && (index === 0 || index === 1);
            return (
              <article
                key={category.id}
                className={`liquid-glass rounded-3xl p-6 flex flex-col justify-between ${
                  isWide ? 'lg:col-span-3 md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                      {category.title}
                    </h3>
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 tabular-nums">
                      {category.skills.length}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {category.description}
                  </p>

                  <ul
                    className={`mt-5 divide-y divide-zinc-950/8 dark:divide-white/8 ${
                      isWide
                        ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 divide-y-0 gap-y-4'
                        : ''
                    }`}
                  >
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className={
                          isWide
                            ? 'pt-3 border-t border-zinc-950/8 dark:border-white/8'
                            : 'py-3 first:pt-0 last:pb-0'
                        }
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-medium text-sm text-zinc-950 dark:text-zinc-100">
                            {skill.name}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 whitespace-nowrap shrink-0">
                            {skill.proficiencyLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {skill.context}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

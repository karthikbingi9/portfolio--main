import { ExternalLink } from 'lucide-react';
import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
} from '../data/portfolio';
import { isSafeExternalUrl } from '../utils/portfolioFilters';

export function EducationExperienceSection() {
  return (
    <>
      {/* Education & Academic Timeline */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="py-20 sm:py-28 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
              04. Education &amp; Academic Record
            </p>
            <h2
              id="education-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              Undergraduate engineering foundation.
            </h2>
          </div>

          <div className="mt-10 space-y-6">
            {EDUCATION_DATA.map((edu) => (
              <article key={edu.id} className="liquid-glass rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-5 border-b border-zinc-950/10 dark:border-white/10">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                      {edu.degree} in {edu.specialization}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>

                  <div className="text-left md:text-right shrink-0">
                    <p className="font-mono text-sm font-medium text-zinc-950 dark:text-zinc-100 tabular-nums">
                      {edu.period}
                    </p>
                    <p className="mt-0.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {edu.verifiedStanding}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-5">
                    <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                      Relevant Coursework
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400 list-disc pl-5">
                      {edu.coursework.map((course) => (
                        <li key={course}>{course}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-7">
                    <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                      Verified Academic Project
                    </h4>
                    <div className="mt-3 space-y-4">
                      {edu.academicProjects.map((project) => (
                        <div
                          key={project.title}
                          className="rounded-2xl border border-zinc-950/10 dark:border-white/10 p-4 sm:p-5 bg-zinc-950/[0.02] dark:bg-white/[0.02]"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h5 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                              {project.title}
                            </h5>
                            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                              {project.role}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                            {project.guidance}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {project.summary}
                          </p>
                          {isSafeExternalUrl(project.repoUrl) && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:underline"
                            >
                              View Repository
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* Automatically rendered ONLY if verified certifications exist */}
            {CERTIFICATIONS_DATA.length > 0 && (
              <div className="liquid-glass rounded-3xl p-6 sm:p-8">
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  Verified Certifications
                </h3>
                <ul className="mt-4 divide-y divide-zinc-950/10 dark:divide-white/10">
                  {CERTIFICATIONS_DATA.map((cert) => (
                    <li
                      key={cert.id}
                      className="py-3 flex flex-wrap items-baseline justify-between gap-2"
                    >
                      <div>
                        <p className="font-medium text-sm text-zinc-950 dark:text-zinc-100">
                          {cert.title}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {cert.issuer}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {cert.date}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Experience & Practical Training */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="py-20 sm:py-28 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
              05. Experience &amp; Practical Training
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              Industrial exposure and hands-on engineering practice.
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400">
              Formal industrial training and independent self-directed DevOps labs are labeled
              distinctly so recruiters see an accurate picture.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {EXPERIENCE_DATA.map((item) => (
              <article
                key={item.id}
                className="liquid-glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">
                      {item.kind}
                    </span>
                    <span className="font-mono tabular-nums">{item.period}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    {item.organization} · {item.location}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 list-disc pl-5">
                    {item.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                </div>

                {item.honestyNote && (
                  <p className="mt-6 pt-4 border-t border-zinc-950/10 dark:border-white/10 text-xs text-zinc-500 dark:text-zinc-400">
                    {item.honestyNote}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

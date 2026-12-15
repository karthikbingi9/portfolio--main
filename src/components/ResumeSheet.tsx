import { Download, ExternalLink, Maximize2, Printer } from 'lucide-react';
import {
  ABOUT_CONTENT,
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  FEATURED_PROJECTS,
  PERSONAL_INFO,
  SKILL_CATEGORIES,
} from '../data/portfolio';
import { downloadAtsResumePdf } from '../utils/resumePdf';

interface ResumeSectionProps {
  standalone?: boolean;
  onOpenStandalone?: () => void;
}

/**
 * Clean, ATS-friendly, strictly monochromatic A4 resume document.
 * Renders both inline as an interactive section and on the dedicated /resume page.
 * Print CSS strips website chrome, glass blur, and action controls automatically.
 */
export function ResumeSection({
  standalone = false,
  onOpenStandalone,
}: ResumeSectionProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id={standalone ? undefined : 'resume'}
      aria-labelledby="resume-heading"
      className={
        standalone
          ? 'pt-24 pb-20 px-4 sm:px-6'
          : 'py-20 sm:py-28 px-4 sm:px-6'
      }
    >
      <div className={standalone ? 'max-w-4xl mx-auto' : 'max-w-6xl mx-auto'}>
        {/* Action Header (Excluded from Print) */}
        <div className="no-print flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
              {standalone ? 'Dedicated ATS Resume' : '06. Interactive Resume'}
            </p>
            <h2
              id="resume-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              Structured, ATS-ready A4 resume.
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400">
              Built exclusively from verified academic, training, and GitHub records. Printing or
              downloading removes glass surfaces and navigation for crisp monochromatic A4 output.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={downloadAtsResumePdf}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download PDF
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="liquid-glass inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-xl text-zinc-900 dark:text-zinc-100 hover:bg-zinc-950/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              Print Resume
            </button>

            {!standalone && onOpenStandalone && (
              <button
                type="button"
                onClick={onOpenStandalone}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium rounded-xl border border-zinc-950/12 dark:border-white/14 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                Dedicated Page
              </button>
            )}
          </div>
        </div>

        {/* Clean Monochromatic A4 Document Surface */}
        <article
          aria-label="Resume of Bingi Karthik"
          className="print-only-resume mt-8 bg-white text-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-lg p-6 sm:p-10 md:p-12 max-w-[820px] mx-auto"
        >
          {/* Resume Header */}
          <header className="pb-5 border-b border-zinc-900">
            {standalone ? (
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                {PERSONAL_INFO.fullName}
              </h1>
            ) : (
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                {PERSONAL_INFO.fullName}
              </p>
            )}
            <p className="mt-1 text-sm font-medium text-zinc-800">
              {PERSONAL_INFO.headline} · {PERSONAL_INFO.location}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-700">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline">
                {PERSONAL_INFO.email}
              </a>
              <span aria-hidden="true">|</span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                github.com/{PERSONAL_INFO.githubUsername}
              </a>
              <span aria-hidden="true">|</span>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                linkedin.com/in/karthikbingi
              </a>
              <span aria-hidden="true">|</span>
              <span>{PERSONAL_INFO.domain}</span>
            </div>
          </header>

          {/* Professional Summary */}
          <div className="mt-5">
            <h3 className="font-display text-xs font-bold tracking-widest uppercase text-zinc-900 pb-1 border-b border-zinc-300">
              Professional Summary
            </h3>
            <p className="mt-2.5 text-[13px] leading-relaxed text-zinc-800">
              {PERSONAL_INFO.heroIntro} {ABOUT_CONTENT.lead}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="mt-5">
            <h3 className="font-display text-xs font-bold tracking-widest uppercase text-zinc-900 pb-1 border-b border-zinc-300">
              Technical Skills
            </h3>
            <div className="mt-2.5 space-y-1.5 text-[13px] text-zinc-800">
              {SKILL_CATEGORIES.map((category) => (
                <p key={category.id} className="leading-relaxed">
                  <span className="font-semibold text-zinc-950">{category.title}: </span>
                  {category.skills.map((skill) => skill.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mt-5">
            <h3 className="font-display text-xs font-bold tracking-widest uppercase text-zinc-900 pb-1 border-b border-zinc-300">
              Education
            </h3>
            <div className="mt-2.5 space-y-3">
              {EDUCATION_DATA.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[13px] font-semibold text-zinc-950">
                      {edu.degree} in {edu.specialization}
                    </p>
                    <p className="font-mono text-xs text-zinc-700 tabular-nums">{edu.period}</p>
                  </div>
                  <p className="text-xs text-zinc-700">
                    {edu.institution}, {edu.location} · {edu.verifiedStanding}
                  </p>
                  <p className="mt-1 text-xs text-zinc-700">
                    <span className="font-semibold text-zinc-900">Relevant Coursework: </span>
                    {edu.coursework.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Projects */}
          <div className="mt-5">
            <h3 className="font-display text-xs font-bold tracking-widest uppercase text-zinc-900 pb-1 border-b border-zinc-300">
              Verified Projects &amp; DevOps Labs
            </h3>
            <div className="mt-2.5 space-y-3.5">
              {FEATURED_PROJECTS.slice(0, 6).map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[13px] font-semibold text-zinc-950">
                      {project.name}{' '}
                      <span className="font-normal text-xs text-zinc-600">
                        ({project.status})
                      </span>
                    </p>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-700 hover:underline"
                    >
                      github.com/karthikbingi9/{project.repoName}
                      <ExternalLink className="w-3 h-3 no-print" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="text-[11px] font-mono text-zinc-600 mt-0.5">
                    {project.technologies.join(' · ')}
                  </p>
                  <ul className="mt-1 space-y-0.5 text-[12.5px] leading-snug text-zinc-800 list-disc pl-4">
                    <li>{project.summary}</li>
                    {project.keyFeatures[0] && <li>{project.keyFeatures[0]}</li>}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Experience & Practical Training */}
          <div className="mt-5">
            <h3 className="font-display text-xs font-bold tracking-widest uppercase text-zinc-900 pb-1 border-b border-zinc-300">
              Experience &amp; Practical Training
            </h3>
            <div className="mt-2.5 space-y-3.5">
              {EXPERIENCE_DATA.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[13px] font-semibold text-zinc-950">
                      {exp.title}{' '}
                      <span className="font-normal text-xs text-zinc-600">· {exp.kind}</span>
                    </p>
                    <p className="font-mono text-xs text-zinc-700 tabular-nums">{exp.period}</p>
                  </div>
                  <p className="text-xs text-zinc-700">
                    {exp.organization} — {exp.location}
                  </p>
                  <ul className="mt-1 space-y-0.5 text-[12.5px] leading-snug text-zinc-800 list-disc pl-4">
                    {exp.activities.map((act) => (
                      <li key={act}>{act}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Certifications (hidden automatically if none) */}
          {CERTIFICATIONS_DATA.length > 0 && (
            <div className="mt-5">
              <h3 className="font-display text-xs font-bold tracking-widest uppercase text-zinc-900 pb-1 border-b border-zinc-300">
                Certifications
              </h3>
              <ul className="mt-2 space-y-1 text-[12.5px] text-zinc-800 list-disc pl-4">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <li key={cert.id}>
                    {cert.title} — {cert.issuer} ({cert.date})
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}

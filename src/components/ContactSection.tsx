import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import {
  buildMailtoFallback,
  validateContactPayload,
  type ContactValidationErrors,
} from '../utils/contactValidation';

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; message: string }
  | { status: 'unconfigured'; message: string; mailtoHref: string }
  | { status: 'error'; message: string };

export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateContactPayload({
      fullName,
      email,
      subject,
      message,
      website,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitState({ status: 'idle' });
      return;
    }

    setErrors({});
    setSubmitState({ status: 'submitting' });

    const mailtoHref = buildMailtoFallback(PERSONAL_INFO.email, validation.sanitized);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...validation.sanitized,
          website,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data?.delivered === true) {
        setSubmitState({
          status: 'sent',
          message:
            data.message ||
            'Your message has been delivered. Thank you for reaching out.',
        });
        setFullName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setWebsite('');
        return;
      }

      if (response.status === 503 || data?.configured === false) {
        setSubmitState({
          status: 'unconfigured',
          message:
            data.error ||
            'Direct form delivery is not configured on this host yet. Use the pre-filled email link below to send your message directly.',
          mailtoHref,
        });
        return;
      }

      if (response.status === 400 && data?.errors) {
        setErrors(data.errors as ContactValidationErrors);
        setSubmitState({ status: 'idle' });
        return;
      }

      if (response.status === 429) {
        setSubmitState({
          status: 'error',
          message:
            data.error ||
            'Too many messages sent recently. Please wait a few minutes or send an email directly.',
        });
        return;
      }

      setSubmitState({
        status: 'unconfigured',
        message:
          data.error ||
          'The contact endpoint could not deliver your message automatically. You can still send it directly via email below.',
        mailtoHref,
      });
    } catch {
      // Static hosting (e.g. GitHub Pages) or unreachable API: honest fallback, never fake delivery
      setSubmitState({
        status: 'unconfigured',
        message:
          'Automated form relay is unavailable in this hosting mode. Click below to open your email client with your validated message pre-filled.',
        mailtoHref,
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
            07. Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
          >
            Open to DevOps internships, cloud support roles, and technical discussions.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                Verified Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Based in {PERSONAL_INFO.location}. Reach out directly by email, inspect my
                repositories on GitHub, or connect on LinkedIn.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-zinc-950/10 dark:border-white/10">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-950/10 dark:border-white/10 p-4 hover:bg-zinc-950/[0.04] dark:hover:bg-white/[0.05] transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-zinc-600 dark:text-zinc-400 shrink-0" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-xs text-zinc-500 dark:text-zinc-400">Email</span>
                    <span className="block text-sm font-medium text-zinc-950 dark:text-zinc-100 truncate">
                      {PERSONAL_INFO.email}
                    </span>
                  </span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-950/10 dark:border-white/10 p-4 hover:bg-zinc-950/[0.04] dark:hover:bg-white/[0.05] transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Github className="w-4 h-4 text-zinc-600 dark:text-zinc-400 shrink-0" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-xs text-zinc-500 dark:text-zinc-400">GitHub</span>
                    <span className="block text-sm font-medium text-zinc-950 dark:text-zinc-100 truncate">
                      github.com/{PERSONAL_INFO.githubUsername}
                    </span>
                  </span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-950/10 dark:border-white/10 p-4 hover:bg-zinc-950/[0.04] dark:hover:bg-white/[0.05] transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Linkedin className="w-4 h-4 text-zinc-600 dark:text-zinc-400 shrink-0" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block text-xs text-zinc-500 dark:text-zinc-400">LinkedIn</span>
                    <span className="block text-sm font-medium text-zinc-950 dark:text-zinc-100 truncate">
                      linkedin.com/in/karthikbingi
                    </span>
                  </span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-8 space-y-5"
          >
            {/* Honeypot anti-spam trap (hidden from assistive tech and human visitors) */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-950/14 dark:border-white/14 bg-white/70 dark:bg-zinc-950/60 text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                />
                {errors.fullName && (
                  <p id="error-fullName" role="alert" className="mt-1.5 text-xs text-zinc-800 dark:text-zinc-200 font-medium">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-950/14 dark:border-white/14 bg-white/70 dark:bg-zinc-950/60 text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-200"
                />
                {errors.email && (
                  <p id="error-email" role="alert" className="mt-1.5 text-xs text-zinc-800 dark:text-zinc-200 font-medium">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                placeholder="DevOps internship, Cloud Support role, or collaboration"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-950/14 dark:border-white/14 bg-white/70 dark:bg-zinc-950/60 text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-200"
              />
              {errors.subject && (
                <p id="error-subject" role="alert" className="mt-1.5 text-xs text-zinc-800 dark:text-zinc-200 font-medium">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                placeholder="Share details about your role, project, or inquiry..."
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-950/14 dark:border-white/14 bg-white/70 dark:bg-zinc-950/60 text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-200 resize-y"
              />
              {errors.message && (
                <p id="error-message" role="alert" className="mt-1.5 text-xs text-zinc-800 dark:text-zinc-200 font-medium">
                  {errors.message}
                </p>
              )}
            </div>

            {errors.form && (
              <div
                role="alert"
                className="rounded-xl border border-zinc-950/15 dark:border-white/15 p-3.5 text-xs text-zinc-900 dark:text-zinc-100 flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errors.form}</span>
              </div>
            )}

            {/* Honest Status Feedback */}
            {submitState.status === 'sent' && (
              <div
                role="status"
                className="rounded-xl border border-zinc-950/20 dark:border-white/20 bg-zinc-950/[0.04] dark:bg-white/[0.06] p-4 text-sm text-zinc-900 dark:text-zinc-100 flex items-start gap-3"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{submitState.message}</span>
              </div>
            )}

            {submitState.status === 'unconfigured' && (
              <div
                role="status"
                className="rounded-xl border border-zinc-950/20 dark:border-white/20 bg-zinc-950/[0.04] dark:bg-white/[0.06] p-4 space-y-3"
              >
                <div className="flex items-start gap-2.5 text-sm text-zinc-900 dark:text-zinc-100">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
                <a
                  href={submitState.mailtoHref}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Open Pre-Filled Email to {PERSONAL_INFO.email}
                </a>
              </div>
            )}

            {submitState.status === 'error' && (
              <div
                role="alert"
                className="rounded-xl border border-zinc-950/20 dark:border-white/20 p-4 text-sm text-zinc-900 dark:text-zinc-100 flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{submitState.message}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Protected by input validation, honeypot spam filtering, and rate limiting.
              </p>
              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { type FormEvent, useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Eye,
  FileText,
  Mail,
  Menu,
  Send,
  X,
} from 'lucide-react';
import { GitHubIcon, GmailIcon, LinkedInIcon } from './components/Icons';
import { Modal } from './components/Modal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResilientImage } from './components/ResilientImage';
import { SkillsSection } from './components/SkillsSection';
import {
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  NAV_LINKS,
  PROFILE,
  type ProjectEntry,
  type SkillFilterId,
} from './data/portfolio';

type CopyStatus = 'idle' | 'copied' | 'error';

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback to execCommand below for restricted iframe contexts
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function App() {
  const [selectedSkillFilter, setSelectedSkillFilter] = useState<SkillFilterId>('all');
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isCvPreviewOpen, setIsCvPreviewOpen] = useState(false);
  const [lightboxProject, setLightboxProject] = useState<ProjectEntry | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  const handleCloseContact = useCallback(() => setIsContactOpen(false), []);
  const handleCloseCvPreview = useCallback(() => setIsCvPreviewOpen(false), []);
  const handleCloseLightbox = useCallback(() => setLightboxProject(null), []);

  const handleCopyEmail = async () => {
    const ok = await copyTextWithFallback(PROFILE.email);
    if (ok) {
      setCopyStatus('copied');
      setLiveAnnouncement(`Copied ${PROFILE.email} to clipboard.`);
    } else {
      setCopyStatus('error');
      setLiveAnnouncement('Unable to copy automatically. Please select the email manually.');
    }

    window.setTimeout(() => {
      setCopyStatus('idle');
    }, 2500);
  };

  const handleFilterChange = (filterId: SkillFilterId, label: string) => {
    setSelectedSkillFilter(filterId);
    setLiveAnnouncement(`Filtered skills view to ${label}.`);
  };

  const resolvedSubject = subject.trim() || 'Portfolio Inquiry';
  const resolvedBody = [
    senderName.trim() ? `From: ${senderName.trim()}` : '',
    message.trim(),
  ]
    .filter(Boolean)
    .join('\n\n');

  const composedMailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    resolvedSubject,
  )}&body=${encodeURIComponent(resolvedBody)}`;

  const composedGmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email,
  )}&su=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(resolvedBody)}`;

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const link = document.createElement('a');
    link.href = composedMailtoUrl;
    link.target = '_top';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSenderName('');
    setSubject('');
    setMessage('');
    setIsContactOpen(false);
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <div role="status" aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>

      {/* Top Navigation Bar: 3-zone contract + responsive mobile menu */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="font-display shrink-0 whitespace-nowrap text-lg font-semibold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            {PROFILE.fullName}
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Contact Me
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 md:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3 text-sm font-medium text-slate-700 transition-colors duration-150 hover:text-slate-900"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero & Summary Section */}
        <section id="about" className="py-12 sm:py-16 lg:py-20">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <span>{PROFILE.degreeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.school}</span>
            </div>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {PROFILE.fullName}
            </h1>

            <p className="font-display mt-3 max-w-3xl text-xl font-semibold leading-snug text-blue-800 sm:text-2xl">
              {PROFILE.headline}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="relative flex h-52 w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-5 sm:h-56">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 240"
                  preserveAspectRatio="xMidYMid slice"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
                >
                  <defs>
                    <pattern
                      id="hero-network-grid"
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="rgba(148, 163, 184, 0.35)"
                        strokeWidth="0.75"
                      />
                    </pattern>
                  </defs>
                  <rect width="400" height="240" fill="url(#hero-network-grid)" />
                  <circle
                    cx="200"
                    cy="120"
                    r="88"
                    fill="none"
                    stroke="rgba(96, 165, 250, 0.35)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="200"
                    cy="120"
                    r="128"
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.2)"
                    strokeWidth="0.75"
                  />
                </svg>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(37,99,235,0.32),transparent_68%)]"
                />

                <div className="relative z-10 h-44 w-36 overflow-hidden rounded-xl border border-white/20 bg-slate-800 shadow-lg sm:h-48 sm:w-40">
                  <ResilientImage
                    src={PROFILE.heroImage}
                    alt={PROFILE.heroImageAlt}
                    fallbackTitle={PROFILE.fullName}
                    width={960}
                    height={1120}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-7">
              <div className="space-y-4">
                <p className="max-w-[65ch] text-base font-medium leading-relaxed text-slate-800">
                  {PROFILE.subtitle}
                </p>
                <p className="max-w-[65ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                  {PROFILE.summary}
                </p>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                  <span className="font-semibold text-slate-800">Target Opportunities: </span>
                  {PROFILE.targetRoles.join(' · ')}
                </p>
              </div>

              <div className="no-print mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Me</span>
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <GitHubIcon className="h-4 w-4 text-slate-800" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFileName}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <Download className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Education Section */}
        <section id="experience" className="border-t border-slate-200 py-14 sm:py-16">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Experience &amp; Education
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Documented IT infrastructure and support internships alongside academic training in
              network technology and systems security.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h3 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                IT &amp; Infrastructure Experience
              </h3>
              {EXPERIENCE_LIST.map((exp) => (
                <article
                  key={`${exp.role}-${exp.organization}`}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-blue-700">{exp.period}</span>
                    <span>
                      {exp.organization} · {exp.location}
                    </span>
                  </div>
                  <h4 className="font-display mt-1.5 text-lg font-semibold tracking-tight text-slate-900">
                    {exp.role}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{exp.summary}</p>
                </article>
              ))}
            </div>

            <div className="space-y-4 lg:col-span-6">
              <h3 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                Education &amp; Technical Training
              </h3>
              {EDUCATION_LIST.map((edu) => (
                <article
                  key={edu.credential}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-blue-700">{edu.period}</span>
                    <span>{edu.institution}</span>
                  </div>
                  <h4 className="font-display mt-1.5 text-lg font-semibold tracking-tight text-slate-900">
                    {edu.credential}
                  </h4>
                  {edu.note && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{edu.note}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Tiered Skills Section */}
        <SkillsSection
          selectedFilter={selectedSkillFilter}
          onSelectFilter={handleFilterChange}
        />

        {/* Prioritized Projects Section */}
        <ProjectsSection onPreviewProject={setLightboxProject} />

        {/* Contact & Profile Links Section */}
        <section id="contact" className="border-t border-slate-200 py-14 sm:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Contact &amp; Profiles
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Available for network administration, systems support, and junior cybersecurity
                internships or entry-level IT roles.
              </p>

              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="no-print mt-6 inline-flex min-h-[44px] w-fit shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </button>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-8">
              <div className="flex items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300">
                <a
                  href={`mailto:${PROFILE.email}`}
                  target="_top"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 flex-1 items-center justify-between gap-4 px-5 py-4 transition-colors duration-150 hover:bg-slate-50/80 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700 sm:px-6 sm:py-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
                      <GmailIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">Gmail</p>
                      <p className="mt-0.5 truncate text-base font-semibold text-slate-900">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>

                  <span className="no-print inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-blue-700 group-hover:text-blue-800">
                    <span>Send Email</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="no-print inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border-l border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700 sm:px-5"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="h-4 w-4 text-blue-700" aria-hidden="true" />
                      <span className="text-blue-700">Copied</span>
                    </>
                  ) : copyStatus === 'error' ? (
                    <span className="text-rose-700">Copy failed</span>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:px-6 sm:py-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900">
                    <GitHubIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">GitHub</p>
                    <p className="mt-0.5 truncate text-base font-semibold text-slate-900">
                      {PROFILE.githubDisplay}
                    </p>
                  </div>
                </div>

                <span className="no-print inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-slate-700 group-hover:text-slate-900">
                  <span>Open Profile</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-400 group-hover:text-slate-700"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:px-6 sm:py-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">LinkedIn</p>
                    <p className="mt-0.5 truncate text-base font-semibold text-slate-900">
                      {PROFILE.linkedinDisplay}
                    </p>
                  </div>
                </div>

                <span className="no-print inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-slate-700 group-hover:text-slate-900">
                  <span>Open Profile</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-400 group-hover:text-slate-700"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <div className="flex items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300">
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFileName}
                  className="group flex min-w-0 flex-1 items-center justify-between gap-4 px-5 py-4 transition-colors duration-150 hover:bg-slate-50/80 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700 sm:px-6 sm:py-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-700">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500">Curriculum Vitae (PDF)</p>
                      <p className="mt-0.5 truncate text-base font-semibold text-slate-900">
                        {PROFILE.cvFileName}
                      </p>
                    </div>
                  </div>

                  <span className="no-print inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-blue-700 group-hover:text-blue-800">
                    <span>Download CV</span>
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsCvPreviewOpen(true)}
                  aria-label="Preview CV PDF"
                  className="no-print inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap border-l border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-700 sm:px-5"
                >
                  <Eye className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-slate-900">{PROFILE.fullName}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.school}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${PROFILE.email}`}
              target="_top"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvFileName}
              className="whitespace-nowrap transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4"
            >
              Download CV
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Contact Me Modal */}
      <Modal
        isOpen={isContactOpen}
        onClose={handleCloseContact}
        labelledBy="contact-modal-title"
        maxWidthClass="max-w-lg"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="contact-modal-title"
                className="text-2xl font-semibold tracking-tight text-slate-900"
              >
                Contact Me
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Send a message directly to {PROFILE.email}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCloseContact}
              aria-label="Close contact dialog"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(event) => setSenderName(event.target.value)}
                placeholder="Enter your name"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-800">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="Internship or IT inquiry"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Write your message here..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : copyStatus === 'error' ? (
                  <span className="text-rose-700">Copy failed</span>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={composedGmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <GmailIcon className="h-4 w-4" />
                  <span>Gmail</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </a>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </Modal>

      {/* Project Image Lightbox */}
      <Modal
        isOpen={Boolean(lightboxProject)}
        onClose={handleCloseLightbox}
        labelledBy="lightbox-title"
        maxWidthClass="max-w-3xl"
        backdropClassName="bg-slate-950/80"
      >
        {lightboxProject && lightboxProject.imageSrc && (
          <div className="overflow-hidden rounded-2xl border border-slate-700 bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-xs text-slate-500">{lightboxProject.categoryLabel}</p>
                <h2
                  id="lightbox-title"
                  className="text-lg font-semibold tracking-tight text-slate-900"
                >
                  {lightboxProject.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleCloseLightbox}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-4/3 w-full bg-slate-100">
              <ResilientImage
                src={lightboxProject.imageSrc}
                alt={lightboxProject.imageAlt ?? lightboxProject.title}
                fallbackTitle={lightboxProject.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}
      </Modal>

      {/* CV Preview Modal */}
      <Modal
        isOpen={isCvPreviewOpen}
        onClose={handleCloseCvPreview}
        labelledBy="cv-modal-title"
        maxWidthClass="max-w-4xl"
        backdropClassName="bg-slate-950/75"
      >
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
            <div>
              <p className="text-xs text-slate-500">Curriculum Vitae (PDF)</p>
              <h2
                id="cv-modal-title"
                className="text-lg font-semibold tracking-tight text-slate-900"
              >
                {PROFILE.fullName} — CV
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={handleCloseCvPreview}
                aria-label="Close CV preview"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <iframe
            src={PROFILE.cvUrl}
            title="Badingar Pacome Curriculum Vitae"
            className="h-[70vh] w-full border-0 bg-slate-100"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-3 text-xs text-slate-600">
            <span>File: {PROFILE.cvFileName}</span>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-blue-700 hover:text-blue-800 hover:underline hover:underline-offset-4"
            >
              <span>Open PDF in new tab</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Modal>
    </div>
  );
}

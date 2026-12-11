import { ArrowUpRight, Network } from 'lucide-react';
import { PROJECTS, type ProjectEntry } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  onPreviewProject: (project: ProjectEntry) => void;
}

export function ProjectsSection({ onPreviewProject }: ProjectsSectionProps) {
  const featuredProject = PROJECTS.find((project) => project.priority === 'featured');
  const secondaryProjects = PROJECTS.filter((project) => project.priority !== 'featured');

  return (
    <section id="projects" className="border-t border-slate-200 py-14 sm:py-16">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Projects
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Practical networking, SCADA cybersecurity, and supporting software work, clearly
          distinguishing implemented components from ongoing work.
        </p>
      </div>

      {featuredProject && (
        <article className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-semibold tabular-nums text-blue-700">
                  {featuredProject.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-800">{featuredProject.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredProject.statusLabel}</span>
              </div>

              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                {featuredProject.title}
              </h3>

              <p className="mt-3 max-w-[75ch] text-sm leading-relaxed text-slate-600 sm:text-base">
                {featuredProject.problem}
              </p>
            </div>

            {featuredProject.imageSrc && (
              <button
                type="button"
                onClick={() => onPreviewProject(featuredProject)}
                aria-label={`View larger preview for ${featuredProject.title}`}
                className="group relative h-36 w-full shrink-0 cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:h-32 sm:w-48"
              >
                <ResilientImage
                  src={featuredProject.imageSrc}
                  alt={featuredProject.imageAlt ?? featuredProject.title}
                  fallbackTitle={featuredProject.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 md:grid-cols-3">
            <div>
              <h4 className="text-xs font-semibold text-slate-900">Technical Objectives</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {featuredProject.objectives}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-900">Testbed Architecture</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {featuredProject.architectureOrScope}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-900">Role &amp; Contributions</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{featuredProject.role}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 md:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold text-slate-900">Implemented &amp; Configured</h4>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                {featuredProject.implemented.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-blue-700"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-900">
                Under Development / Planned Validation
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                {featuredProject.underDevelopment.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-slate-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              <span className="font-semibold text-slate-800">Technologies: </span>
              {featuredProject.technologies.join(' · ')}
            </p>

            <a
              href={featuredProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="no-print inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <span>{featuredProject.repoLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {secondaryProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                {project.imageSrc ? (
                  <button
                    type="button"
                    onClick={() => onPreviewProject(project)}
                    aria-label={`View larger preview for ${project.title}`}
                    className="group relative h-28 w-full shrink-0 cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:h-24 sm:w-32"
                  >
                    <ResilientImage
                      src={project.imageSrc}
                      alt={project.imageAlt ?? project.title}
                      fallbackTitle={project.title}
                      loading="lazy"
                      width={800}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </button>
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-24 w-full shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-700 sm:w-32"
                  >
                    <Network className="h-7 w-7" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium tabular-nums text-blue-700">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categoryLabel}</span>
                  </div>

                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-slate-900">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-slate-600">{project.statusLabel}</p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600">
                <p>
                  <span className="font-semibold text-slate-800">Problem &amp; Scope: </span>
                  {project.problem}
                </p>
                <p>
                  <span className="font-semibold text-slate-800">Role: </span>
                  {project.role}
                </p>
              </div>

              <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <div>
                  <p className="font-semibold text-slate-800">Implemented</p>
                  <ul className="mt-1.5 space-y-1.5">
                    {project.implemented.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-[0.35rem] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-blue-700"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-slate-800">Pending / Next</p>
                  <ul className="mt-1.5 space-y-1.5">
                    {project.underDevelopment.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-[0.35rem] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-slate-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-500">
                <span className="font-medium text-slate-700">Technologies: </span>
                {project.technologies.join(' · ')}
              </p>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="no-print mt-3 inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-blue-700 transition-colors duration-150 hover:text-blue-800 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                <span>{project.repoLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

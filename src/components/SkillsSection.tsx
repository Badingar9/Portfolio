import {
  COMPLEMENTARY_SKILLS,
  CORE_SKILLS,
  PROFESSIONAL_SKILLS,
  SKILL_FILTERS,
  type SkillFilterId,
} from '../data/portfolio';

interface SkillsSectionProps {
  selectedFilter: SkillFilterId;
  onSelectFilter: (filterId: SkillFilterId, label: string) => void;
}

export function SkillsSection({ selectedFilter, onSelectFilter }: SkillsSectionProps) {
  const showCore = selectedFilter === 'all' || selectedFilter === 'core';
  const showComplementary = selectedFilter === 'all' || selectedFilter === 'complementary';
  const showProfessional = selectedFilter === 'all' || selectedFilter === 'professional';

  return (
    <section id="skills" className="border-t border-slate-200 py-14 sm:py-16">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Skills
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Organized by core infrastructure and security focus, complementary application
            development, and professional communication.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter skills by tier"
          className="no-print flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1"
        >
          {SKILL_FILTERS.map((option) => {
            const active = selectedFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectFilter(option.id, option.label)}
                aria-pressed={active}
                className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:text-sm ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {showCore && (
        <div className="mt-8">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
              Core Infrastructure &amp; Security Skills
            </h3>
            <span className="text-xs text-slate-500">Primary focus</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CORE_SKILLS.map((domain) => (
              <article
                key={domain.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div>
                  <h4 className="font-display text-lg font-semibold tracking-tight text-slate-900">
                    <span className="mr-2 font-medium tabular-nums text-blue-700">
                      {domain.number}
                    </span>
                    {domain.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{domain.summary}</p>

                  <div className="mt-5 space-y-4 border-t border-slate-100 pt-4">
                    {domain.groups.map((group) => (
                      <div key={group.level}>
                        <p className="text-xs font-semibold text-slate-700">{group.level}</p>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                          {group.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className={`mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-[2px] ${
                                  group.level === 'Practical Experience'
                                    ? 'bg-blue-700'
                                    : 'bg-slate-400'
                                }`}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {(showComplementary || showProfessional) && (
        <div
          className={`mt-8 grid grid-cols-1 gap-6 ${
            showComplementary && showProfessional ? 'lg:grid-cols-2' : 'max-w-2xl'
          }`}
        >
          {showComplementary && (
            <article className="rounded-2xl border border-slate-200 bg-white/80 p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                  Complementary Skills — {COMPLEMENTARY_SKILLS.title}
                </h3>
                <span className="text-xs text-slate-500">Secondary breadth</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{COMPLEMENTARY_SKILLS.context}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                {COMPLEMENTARY_SKILLS.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-slate-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          )}

          {showProfessional && (
            <article className="rounded-2xl border border-slate-200 bg-white/80 p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                  {PROFESSIONAL_SKILLS.title}
                </h3>
                <span className="text-xs text-slate-500">Operational practice</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{PROFESSIONAL_SKILLS.context}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                {PROFESSIONAL_SKILLS.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-blue-700"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          )}
        </div>
      )}
    </section>
  );
}

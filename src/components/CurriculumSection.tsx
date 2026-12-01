import { useState } from 'react';
import { ArrowRight, CheckSquare, ExternalLink, Square } from 'lucide-react';
import { COURSE_MODULES, PREP_GUIDES } from '../data/curriculum';
import { BootcampState } from '../types/course';

interface CurriculumSectionProps {
  state: BootcampState;
  onToggleDrill: (moduleId: string, drillId: string) => void;
  onOpenWorkspace: (moduleId: string) => void;
}

export function CurriculumSection({
  state,
  onToggleDrill,
  onOpenWorkspace,
}: CurriculumSectionProps) {
  const [tab, setTab] = useState<'modules' | 'prep'>('modules');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(COURSE_MODULES[0].id);
  const [selectedPrepId, setSelectedPrepId] = useState<string>(PREP_GUIDES[0].id);

  const activeModule =
    COURSE_MODULES.find((m) => m.id === selectedModuleId) ?? COURSE_MODULES[0];
  const activePrep = PREP_GUIDES.find((p) => p.id === selectedPrepId) ?? PREP_GUIDES[0];
  const activeSample = state.samples[activeModule.id];

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-blue-700">Self-Paced Study Materials</p>
          <h1 className="text-3xl font-semibold text-slate-900 text-balance">
            Narrative Design & Game Writing Curriculum
          </h1>
          <p className="text-sm text-slate-600">
            Concise research-backed craft guides, industry reference reading, and internalization
            drills paired directly with your project workspace.
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 shrink-0">
          <button
            type="button"
            onClick={() => setTab('modules')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'modules'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Craft Modules (01–08)
          </button>
          <button
            type="button"
            onClick={() => setTab('prep')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'prep'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Portfolio & Hiring Guides (01–04)
          </button>
        </div>
      </div>

      {tab === 'modules' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Module Index */}
          <aside className="lg:col-span-4 space-y-2 bg-white border border-slate-200 rounded-xl p-3">
            {COURSE_MODULES.map((mod) => {
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-lg transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 text-slate-900 border border-blue-200'
                      : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono tabular-nums font-medium">
                      Module {mod.number} · {mod.phase}
                    </span>
                    <span className="tabular-nums">{mod.readMinutes} min</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">{mod.title}</p>
                </button>
              );
            })}
          </aside>

          {/* Right Module Content */}
          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-6">
              <div className="space-y-2">
                <p className="text-xs text-slate-500">
                  Module {activeModule.number} · {activeModule.discipline} · {activeModule.readMinutes}{' '}
                  min study
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 text-balance">
                  {activeModule.title}
                </h2>
                <p className="text-sm font-medium text-slate-600">{activeModule.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenWorkspace(activeModule.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Write in Workspace
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-base text-slate-700 leading-relaxed">{activeModule.summary}</p>

            {/* Missions Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Layer Draft</p>
                <p className="text-sm font-semibold text-slate-900 mt-1">
                  {activeModule.missionDraftLabel}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Critique & Revision</p>
                <p className="text-sm font-semibold text-slate-900 mt-1">
                  {activeModule.missionIterateLabel}
                </p>
              </div>
            </div>

            {/* Craft Concepts */}
            <div className="space-y-5">
              <h3 className="text-lg font-semibold text-slate-900">
                Core Craft Research & Frameworks
              </h3>
              <div className="space-y-5">
                {activeModule.concepts.map((concept) => (
                  <div
                    key={concept.heading}
                    className="border border-slate-200 rounded-xl p-5 space-y-2 bg-white"
                  >
                    <h4 className="text-base font-semibold text-slate-900">{concept.heading}</h4>
                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                      {concept.body}
                    </p>
                    {concept.example && (
                      <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3 mt-2">
                        {concept.example}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Knowledge-to-Skill Drills */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-900">
                Knowledge-to-Skill Drills
              </h3>
              <div className="space-y-3">
                {activeModule.drills.map((drill) => {
                  const checked = Boolean(activeSample?.drillCompletions?.[drill.id]);
                  return (
                    <div
                      key={drill.id}
                      className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/70"
                    >
                      <p className="text-sm font-semibold text-slate-900">{drill.title}</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{drill.prompt}</p>
                      <button
                        type="button"
                        onClick={() => onToggleDrill(activeModule.id, drill.id)}
                        className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 hover:text-blue-700 cursor-pointer"
                      >
                        {checked ? (
                          <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                        <span>{drill.checklistPrompt}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Assessment Rubric & External Research Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  Instructor Evaluation Rubric
                </h3>
                <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                  {activeModule.rubricCriteria.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  Further Reading & Industry Sources
                </h3>
                <div className="space-y-3">
                  {activeModule.references.map((ref) => (
                    <a
                      key={ref.label}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-slate-200 rounded-lg p-3 hover:border-blue-300 hover:bg-blue-50/30 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-blue-700">{ref.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {ref.source} · {ref.note}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 space-y-2 bg-white border border-slate-200 rounded-xl p-3">
            {PREP_GUIDES.map((guide) => {
              const isSelected = guide.id === activePrep.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setSelectedPrepId(guide.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-lg transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 text-slate-900 border border-blue-200'
                      : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono tabular-nums font-medium">
                      Guide {guide.number}
                    </span>
                    <span className="tabular-nums">{guide.readMinutes} min</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">{guide.title}</p>
                </button>
              );
            })}
          </aside>

          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2 border-b border-slate-200 pb-5">
              <p className="text-xs text-slate-500">
                Guide {activePrep.number} · {activePrep.audience} · {activePrep.readMinutes} min read
              </p>
              <h2 className="text-2xl font-semibold text-slate-900 text-balance">
                {activePrep.title}
              </h2>
            </div>

            <p className="text-base text-slate-700 leading-relaxed">{activePrep.summary}</p>

            <div className="space-y-4">
              {activePrep.sections.map((sec) => (
                <div key={sec.heading} className="border border-slate-200 rounded-xl p-5 space-y-2">
                  <h3 className="text-base font-semibold text-slate-900">{sec.heading}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2 bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-slate-900">Action Checklist</h3>
              <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                {activePrep.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-semibold text-slate-900">Reference Links</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activePrep.references.map((ref) => (
                  <a
                    key={ref.label}
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block border border-slate-200 rounded-lg p-3 hover:border-blue-300 hover:bg-blue-50/30 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-blue-700">{ref.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {ref.source} · {ref.note}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}

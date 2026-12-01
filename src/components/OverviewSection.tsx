import { ArrowRight, BookOpen, CheckCircle2, Compass, FileText, Layers, Mic } from 'lucide-react';
import { COURSE_MODULES, STUDIO_TESTS } from '../data/curriculum';
import { getSampleWordCount } from '../lib/storage';
import { AppSection, BootcampState } from '../types/course';

interface OverviewSectionProps {
  state: BootcampState;
  onNavigate: (section: AppSection, moduleId?: string) => void;
}

export function OverviewSection({ state, onNavigate }: OverviewSectionProps) {
  const completedCount = COURSE_MODULES.filter(
    (m) =>
      state.samples[m.id]?.status === 'iterated' ||
      state.samples[m.id]?.status === 'portfolio_ready'
  ).length;

  const startedCount = COURSE_MODULES.filter(
    (m) => getSampleWordCount(state.samples[m.id]) > 0
  ).length;

  const totalWords = COURSE_MODULES.reduce(
    (acc, m) => acc + getSampleWordCount(state.samples[m.id]),
    0
  );

  const testsDrafted = STUDIO_TESTS.filter(
    (t) => (state.tests[t.id]?.submissionText.trim().length ?? 0) > 20
  ).length;

  return (
    <div className="space-y-20 pb-20">
      {/* Split-Screen Editorial Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pt-4">
        <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-wider text-slate-500">
              Self-Paced Narrative Design Studio · 8 Deliverables · 16 Iterations
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 leading-[1.1] text-balance">
              Write for games. Build for your portfolio.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Develop one cohesive narrative-focused project from worldbuilding and character arcs
              through branching systems and voice-over scripts. Store every draft, iterate with
              structured craft critique, and graduate with a studio-ready case study.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('workspace', COURSE_MODULES[0].id)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Project Workspace
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('curriculum')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Craft Modules
              </button>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-lg">
              Built for writers, not ghostwriters: the built-in AI Instructor critiques your drafts
              against studio rubrics and asks revision questions without ever writing lines for you.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-72 sm:h-96 lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
            <img
              src="./src/assets/images/hero_narrative_studio_1796145722727.jpg"
              alt="Narrative designer desk with hand-drawn world cartography, branching story index cards, and annotated game script"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <p className="text-xs font-mono text-slate-200">
                Single Flagship Project · No Game Engine Required
              </p>
              <p className="text-sm sm:text-base font-medium text-white mt-1">
                From geographical causality & character arcs to playable branching nodes & booth VO scripts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Progress & Program Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-slate-200 py-8">
        <div>
          <p className="text-xs text-slate-500">Deliverables Drafted</p>
          <p className="text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums mt-1">
            {startedCount} / 8
          </p>
          <p className="text-xs text-slate-500 mt-1">Self-created project artifacts</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Iterated & Ready</p>
          <p className="text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums mt-1">
            {completedCount} / 8
          </p>
          <p className="text-xs text-slate-500 mt-1">Draft 1 + revised Iteration 2</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Original Words Written</p>
          <p className="text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums mt-1">
            {totalWords.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 mt-1">Stored across workspace samples</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Studio Tests Drafted</p>
          <p className="text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums mt-1">
            {testsDrafted} / 3
          </p>
          <p className="text-xs text-slate-500 mt-1">Mobile · AAA · AA hiring briefs</p>
        </div>
      </section>

      {/* Four Core Craft Pillars */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-blue-700">Curriculum Architecture</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 text-balance">
              Four disciplines that take a concept to a hire-ready portfolio
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('curriculum')}
            className="text-sm font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            View all 8 modules →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <Compass className="w-5 h-5 text-blue-700" />
            <h3 className="text-base font-semibold text-slate-900">
              Worldbuilding & Spatial Craft
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Link geography and resource scarcity to faction conflict, architectural congruency, and
              level-design handoffs.
            </p>
            <p className="text-xs text-slate-500 pt-1">Modules 01–02 · Missions 01–04</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <BookOpen className="w-5 h-5 text-blue-700" />
            <h3 className="text-base font-semibold text-slate-900">
              Character Arcs & Combat Kits
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Design Positive, Flat, and Tragic arcs (Ghost, Lie vs. Truth) expressed directly through
              weapons, barks, and subtext.
            </p>
            <p className="text-xs text-slate-500 pt-1">Modules 03–05 · Missions 05–10</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <Layers className="w-5 h-5 text-blue-700" />
            <h3 className="text-base font-semibold text-slate-900">
              Interactive Systems & Branching
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Storyboards, Branch-and-Bottleneck dialogue trees, world-state flags, and live playable
              node testing.
            </p>
            <p className="text-xs text-slate-500 pt-1">Modules 06–07 · Missions 11–14</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <Mic className="w-5 h-5 text-blue-700" />
            <h3 className="text-base font-semibold text-slate-900">
              VO Production & Studio Tests
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Booth-ready VO cue sheets, 3 tiered studio writer tests (Mobile, AAA, AA), case studies,
              and mock interviews.
            </p>
            <p className="text-xs text-slate-500 pt-1">Module 08 · Tests 01–03 · Portfolio</p>
          </div>
        </div>
      </section>

      {/* Iterative Craft Roadmap + Production Visual */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-medium text-blue-700">Your Project Deliverables</p>
            <h2 className="text-2xl font-semibold text-slate-900">
              8 sequential layers, each iterated twice
            </h2>
          </div>

          <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
            {COURSE_MODULES.map((mod) => {
              const sample = state.samples[mod.id];
              const words = getSampleWordCount(sample);
              const isDone =
                sample.status === 'iterated' || sample.status === 'portfolio_ready';
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onNavigate('workspace', mod.id)}
                  className="w-full text-left px-5 py-4 hover:bg-slate-50 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono tabular-nums font-medium text-slate-700">
                        {mod.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.discipline}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{words} words</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 truncate mt-0.5">
                      {mod.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      {isDone ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Iterated</span>
                        </>
                      ) : words > 0 ? (
                        <>
                          <FileText className="w-3.5 h-3.5 text-blue-700" />
                          <span>In Progress</span>
                        </>
                      ) : (
                        <span className="text-slate-400">Not Started</span>
                      )}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
            <img
              src="./src/assets/images/module_vo_booth_1796145724033.jpg"
              alt="Voice-over actor reading annotated game dialogue script inside a recording booth"
              referrerPolicy="no-referrer"
              className="w-full h-56 object-cover"
            />
            <div className="p-6 space-y-3">
              <p className="text-xs font-medium text-slate-500">
                Production-Grade Deliverables
              </p>
              <h3 className="text-lg font-semibold text-slate-900">
                Built around real studio handoffs
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every module produces a format studios actually use—from Level Design spatial beats
                and playable Branch-and-Bottleneck trees to booth-ready VO spreadsheets with Cue IDs
                and vocal effort tags.
              </p>
            </div>
          </div>

          {/* Architectural Diagram: Branch-and-Bottleneck Topology */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Narrative System Blueprint · Branch & Bottleneck
              </h3>
              <span className="text-xs font-mono text-slate-500">Module 07</span>
            </div>
            <svg
              viewBox="0 0 420 130"
              className="w-full h-auto"
              role="img"
              aria-label="Branch and bottleneck interactive narrative flow diagram"
            >
              <line x1="65" y1="65" x2="145" y2="28" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="65" y1="65" x2="145" y2="65" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="65" y1="65" x2="145" y2="102" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="255" y1="28" x2="325" y2="65" stroke="#1d4ed8" strokeWidth="1.5" />
              <line x1="255" y1="65" x2="325" y2="65" stroke="#cbd5e1" strokeWidth="1.5" />
              <line x1="255" y1="102" x2="325" y2="65" stroke="#cbd5e1" strokeWidth="1.5" />

              <rect x="10" y="47" width="68" height="36" rx="6" fill="#0f172a" />
              <text x="44" y="69" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600">
                Hub Prompt
              </text>

              <rect x="145" y="12" width="110" height="30" rx="6" fill="#eff6ff" stroke="#1d4ed8" />
              <text x="200" y="31" textAnchor="middle" fill="#1e3a8a" fontSize="10" fontWeight="600">
                Choice A · Flag +1
              </text>

              <rect x="145" y="50" width="110" height="30" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
              <text x="200" y="69" textAnchor="middle" fill="#334155" fontSize="10">
                Choice B · Info
              </text>

              <rect x="145" y="88" width="110" height="30" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
              <text x="200" y="107" textAnchor="middle" fill="#334155" fontSize="10">
                Choice C · Refusal
              </text>

              <rect x="325" y="45" width="85" height="40" rx="6" fill="#1d4ed8" />
              <text x="367" y="63" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600">
                Bottleneck
              </text>
              <text x="367" y="76" textAnchor="middle" fill="#dbeafe" fontSize="8.5">
                Reads State Flag
              </text>
            </svg>
            <p className="text-xs text-slate-600 leading-relaxed">
              Draft your own dialogue graphs inside the Module 07 workspace and playtest state-flag
              consequences in real time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

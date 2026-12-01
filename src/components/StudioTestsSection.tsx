import { useMemo } from 'react';
import { CheckSquare, FilePlus2, Square } from 'lucide-react';
import { STUDIO_TESTS } from '../data/curriculum';
import { BootcampState, InstructorCritique, StudioTestWork } from '../types/course';
import { InstructorPanel } from './InstructorPanel';

interface StudioTestsSectionProps {
  state: BootcampState;
  activeTestId: string;
  onSelectTest: (testId: string) => void;
  onUpdateTest: (testId: string, patch: Partial<StudioTestWork>) => void;
}

export function StudioTestsSection({
  state,
  activeTestId,
  onSelectTest,
  onUpdateTest,
}: StudioTestsSectionProps) {
  const activeTest = STUDIO_TESTS.find((t) => t.id === activeTestId) ?? STUDIO_TESTS[0];
  const testWork = state.tests[activeTest.id];

  const stats = useMemo(() => {
    const text = testWork.submissionText;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const quotedLines = Array.from(text.matchAll(/"([^"]+)"/g)).map((m) => m[1]);
    const longestQuotedChars = quotedLines.reduce((max, s) => Math.max(max, s.length), 0);
    return { words, quotedCount: quotedLines.length, longestQuotedChars };
  }, [testWork.submissionText]);

  const charCapConstraint = activeTest.constraints.find((c) => c.maxCharsPerLine);
  const wordCapConstraint = activeTest.constraints.find((c) => c.maxTotalWords);

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-blue-700">Hiring Simulation Lab</p>
          <h1 className="text-3xl font-semibold text-slate-900 text-balance">
            Game Writer Studio Tests
          </h1>
          <p className="text-sm text-slate-600">
            Practice three industry-accurate writing tests across Mobile, AAA, and AA production
            constraints, with live word/character checks and Hiring Lead critique.
          </p>
        </div>
      </div>

      {/* Test Switcher Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STUDIO_TESTS.map((test) => {
          const isSelected = test.id === activeTest.id;
          const work = state.tests[test.id];
          const wCount = work.submissionText.trim()
            ? work.submissionText.trim().split(/\s+/).length
            : 0;
          return (
            <button
              key={test.id}
              type="button"
              onClick={() => onSelectTest(test.id)}
              className={`text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-900 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div
                className={`flex items-center justify-between text-xs ${
                  isSelected ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                <span className="font-mono font-semibold">
                  {test.number} · {test.studioTier}
                </span>
                <span className="tabular-nums">{wCount} words</span>
              </div>
              <p className="text-base font-semibold mt-1.5">{test.title}</p>
              <p
                className={`text-xs mt-1 ${
                  isSelected ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {test.genreContext}
              </p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Brief & Deliverables */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <p className="text-xs text-slate-500">
                  {activeTest.number} · {activeTest.studioTier} · {activeTest.timeBudget}
                </p>
                <h2 className="text-2xl font-semibold text-slate-900">{activeTest.title}</h2>
              </div>
              {testWork.submissionText.trim().length === 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateTest(activeTest.id, { submissionText: activeTest.starterTemplate })
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FilePlus2 className="w-3.5 h-3.5" />
                  Insert Test Template
                </button>
              )}
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{activeTest.brief}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-900">Required Deliverables</h3>
                <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                  {activeTest.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-slate-900">Live Constraint Telemetry</h3>
                <div className="space-y-2 text-xs">
                  {wordCapConstraint?.maxTotalWords && (
                    <div className="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-3 py-2">
                      <span className="text-slate-600">Total Word Budget</span>
                      <span
                        className={`font-mono tabular-nums font-semibold ${
                          stats.words > wordCapConstraint.maxTotalWords
                            ? 'text-amber-700'
                            : 'text-emerald-700'
                        }`}
                      >
                        {stats.words} / {wordCapConstraint.maxTotalWords} max
                      </span>
                    </div>
                  )}
                  {charCapConstraint?.maxCharsPerLine && (
                    <div className="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-3 py-2">
                      <span className="text-slate-600">Longest Quoted Dialogue Line</span>
                      <span
                        className={`font-mono tabular-nums font-semibold ${
                          stats.longestQuotedChars > charCapConstraint.maxCharsPerLine
                            ? 'text-red-700'
                            : 'text-emerald-700'
                        }`}
                      >
                        {stats.longestQuotedChars} / {charCapConstraint.maxCharsPerLine} chars
                      </span>
                    </div>
                  )}
                  {activeTest.constraints.map((c) => (
                    <p key={c.label} className="text-slate-500">
                      <strong className="text-slate-700">{c.label}:</strong> {c.detail}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <textarea
              rows={18}
              value={testWork.submissionText}
              onChange={(e) =>
                onUpdateTest(activeTest.id, { submissionText: e.target.value })
              }
              placeholder="Write your studio test submission here..."
              className="w-full p-4 text-sm text-slate-900 leading-relaxed bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-600"
            />

            {/* Self-Check Checklist */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <h3 className="text-xs font-semibold text-slate-900">
                Pre-Submission Studio Checklist
              </h3>
              <div className="space-y-2">
                {activeTest.rubricCriteria.map((criterion) => {
                  const checked = Boolean(testWork.checklistDone[criterion]);
                  return (
                    <button
                      key={criterion}
                      type="button"
                      onClick={() =>
                        onUpdateTest(activeTest.id, {
                          checklistDone: {
                            ...testWork.checklistDone,
                            [criterion]: !checked,
                          },
                        })
                      }
                      className="flex items-center gap-2 text-xs text-slate-700 hover:text-blue-700 cursor-pointer text-left"
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span>{criterion}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Instructor / Hiring Lead Rail */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <InstructorPanel
            key={activeTest.id}
            moduleId={activeTest.id}
            moduleTitle={`Studio Writer Test (${activeTest.studioTier}): ${activeTest.title}`}
            iteration={1}
            rubricCriteria={activeTest.rubricCriteria}
            projectContext={`Studio Hiring Brief: ${activeTest.brief}`}
            draftContent={testWork.submissionText}
            revisionNotes=""
            savedCritique={testWork.lastCritique}
            onSaveCritique={(critique: InstructorCritique) =>
              onUpdateTest(activeTest.id, { lastCritique: critique })
            }
          />
        </div>
      </div>
    </div>
  );
}

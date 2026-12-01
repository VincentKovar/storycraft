import { useState } from 'react';
import { ChevronDown, ChevronUp, Copy, FilePlus2, Layers } from 'lucide-react';
import { COURSE_MODULES } from '../data/curriculum';
import {
  buildProjectContextString,
  getSampleWordCount,
  serializeSampleForCritique,
} from '../lib/storage';
import {
  BootcampState,
  InstructorCritique,
  ModuleWorkSample,
  ProjectAnchor,
  SampleStatus,
  StudioTier,
} from '../types/course';
import { BarkMatrixEditor } from './BarkMatrixEditor';
import { BranchingEditor } from './BranchingEditor';
import { InstructorPanel } from './InstructorPanel';
import { VoScriptEditor } from './VoScriptEditor';

interface WorkspaceSectionProps {
  state: BootcampState;
  activeModuleId: string;
  onSelectModule: (moduleId: string) => void;
  onUpdateProject: (patch: Partial<ProjectAnchor>) => void;
  onUpdateSample: (moduleId: string, patch: Partial<ModuleWorkSample>) => void;
}

const STUDIO_TIERS: StudioTier[] = ['Indie', 'AA', 'AAA', 'Mobile'];

const STATUS_OPTIONS: { value: SampleStatus; label: string }[] = [
  { value: 'not_started', label: 'Not Started' },
  { value: 'draft_1', label: 'Draft 1 Saved' },
  { value: 'iterated', label: 'Iterated (V2)' },
  { value: 'portfolio_ready', label: 'Portfolio Ready' },
];

export function WorkspaceSection({
  state,
  activeModuleId,
  onSelectModule,
  onUpdateProject,
  onUpdateSample,
}: WorkspaceSectionProps) {
  const [anchorOpen, setAnchorOpen] = useState(!state.project.title);
  const [iterationTab, setIterationTab] = useState<1 | 2>(1);

  const activeModule =
    COURSE_MODULES.find((m) => m.id === activeModuleId) ?? COURSE_MODULES[0];
  const sample = state.samples[activeModule.id];
  const currentDraftText = iterationTab === 1 ? sample.iteration1 : sample.iteration2;

  const projectContext = buildProjectContextString(state);
  const serializedDraft = serializeSampleForCritique(activeModule.id, sample, iterationTab);

  const handleDraftChange = (value: string) => {
    const nextStatus: SampleStatus =
      sample.status === 'not_started' && value.trim().length > 0
        ? iterationTab === 2
          ? 'iterated'
          : 'draft_1'
        : sample.status;

    if (iterationTab === 1) {
      onUpdateSample(activeModule.id, { iteration1: value, status: nextStatus });
    } else {
      onUpdateSample(activeModule.id, {
        iteration2: value,
        status: value.trim().length > 0 && sample.status === 'draft_1' ? 'iterated' : nextStatus,
      });
    }
  };

  const handleLoadTemplate = () => {
    if (currentDraftText.trim().length > 0) return;
    handleDraftChange(activeModule.templateStarter);
  };

  const handleCopyDraftToV2 = () => {
    if (!sample.iteration1.trim()) return;
    onUpdateSample(activeModule.id, {
      iteration2: sample.iteration1,
      status: sample.status === 'not_started' || sample.status === 'draft_1' ? 'iterated' : sample.status,
    });
    setIterationTab(2);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Collapsible Project Anchor Header */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setAnchorOpen((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              Flagship Bootcamp Project Anchor · {state.project.studioTier}
              {state.project.genre ? ` · ${state.project.genre}` : ''}
            </p>
            <h1 className="text-xl font-semibold text-slate-900 truncate mt-0.5">
              {state.project.title.trim() || 'Name & Anchor Your Narrative Project'}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-600 shrink-0">
            <span>{anchorOpen ? 'Hide Brief' : 'Edit Project Anchor'}</span>
            {anchorOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {anchorOpen && (
          <div className="px-6 pb-6 pt-2 border-t border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-4 bg-slate-50/50">
            <div className="md:col-span-5">
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Project Title
              </label>
              <input
                type="text"
                value={state.project.title}
                onChange={(e) => onUpdateProject({ title: e.target.value })}
                placeholder="e.g., Salt & Iron"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>
            <div className="md:col-span-4">
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Genre & Core Loop
              </label>
              <input
                type="text"
                value={state.project.genre}
                onChange={(e) => onUpdateProject({ genre: e.target.value })}
                placeholder="e.g., Tactical Narrative RPG"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Target Studio Tier
              </label>
              <select
                value={state.project.studioTier}
                onChange={(e) => onUpdateProject({ studioTier: e.target.value as StudioTier })}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              >
                {STUDIO_TIERS.map((tier) => (
                  <option key={tier} value={tier}>
                    {tier}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Protagonist Name & Role
              </label>
              <input
                type="text"
                value={state.project.protagonistName}
                onChange={(e) => onUpdateProject({ protagonistName: e.target.value })}
                placeholder="e.g., Mara Vance, Disgraced Cartographer"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>
            <div className="md:col-span-4">
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Core Thematic Question
              </label>
              <input
                type="text"
                value={state.project.coreTheme}
                onChange={(e) => onUpdateProject({ coreTheme: e.target.value })}
                placeholder="e.g., What do we owe a failing community?"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>
            <div className="md:col-span-4">
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Player Fantasy
              </label>
              <input
                type="text"
                value={state.project.playerFantasy}
                onChange={(e) => onUpdateProject({ playerFantasy: e.target.value })}
                placeholder="e.g., Outsmarting empires with scarcity & alliances"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="md:col-span-12">
              <label className="block text-xs font-medium text-slate-600 mb-1">
                1-Sentence High-Concept Logline
              </label>
              <input
                type="text"
                value={state.project.logline}
                onChange={(e) => onUpdateProject({ logline: e.target.value })}
                placeholder="When [inciting incident], a [protagonist] must [playable conflict] before [stakes]."
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        )}
      </section>

      {/* Module Selector Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {COURSE_MODULES.map((mod) => {
          const isSelected = mod.id === activeModule.id;
          const words = getSampleWordCount(state.samples[mod.id]);
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => {
                onSelectModule(mod.id);
                setIterationTab(1);
              }}
              className={`px-3.5 py-2 rounded-lg border text-left transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono tabular-nums font-semibold">{mod.number}</span>
                <span className="font-medium truncate max-w-[160px]">{mod.title}</span>
                {words > 0 && (
                  <span
                    className={`font-mono tabular-nums ${
                      isSelected ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {words}w
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace: Left Writer Canvas + Right AI Instructor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Deliverable Header & Controls */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="space-y-1">
                <p className="text-xs text-slate-500">
                  Deliverable {activeModule.number} · {activeModule.discipline}
                </p>
                <h2 className="text-2xl font-semibold text-slate-900">{activeModule.title}</h2>
                <p className="text-sm text-slate-600">{activeModule.workspacePrompt}</p>
              </div>

              <div className="shrink-0">
                <label className="block text-xs text-slate-500 mb-1">Deliverable Status</label>
                <select
                  value={sample.status}
                  onChange={(e) =>
                    onUpdateSample(activeModule.id, {
                      status: e.target.value as SampleStatus,
                    })
                  }
                  className="px-3 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Iteration Switcher & Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setIterationTab(1)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    iterationTab === 1
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Iteration 1 · Draft
                </button>
                <button
                  type="button"
                  onClick={() => setIterationTab(2)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    iterationTab === 2
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Iteration 2 · Revised
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {currentDraftText.trim().length === 0 && (
                  <button
                    type="button"
                    onClick={handleLoadTemplate}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FilePlus2 className="w-3.5 h-3.5" />
                    Insert Outline Scaffold
                  </button>
                )}
                {iterationTab === 1 && sample.iteration1.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={handleCopyDraftToV2}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Carry Draft 1 → Iteration 2
                  </button>
                )}
              </div>
            </div>

            {/* Manuscript / Notes Textarea */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  {iterationTab === 1
                    ? activeModule.missionDraftLabel
                    : activeModule.missionIterateLabel}
                </span>
                <span className="font-mono tabular-nums">
                  {currentDraftText.trim()
                    ? currentDraftText.trim().split(/\s+/).length
                    : 0}{' '}
                  words · {currentDraftText.length} chars
                </span>
              </div>
              <textarea
                rows={activeModule.specializedEditor === 'markdown' ? 16 : 7}
                value={currentDraftText}
                onChange={(e) => handleDraftChange(e.target.value)}
                placeholder={`Author your own ${activeModule.title.toLowerCase()} work sample here...`}
                className="w-full p-4 text-sm text-slate-900 leading-relaxed bg-slate-50/70 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-600 font-sans"
              />
            </div>

            {/* Revision Rationale & Portfolio Reflection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Iteration Diff Notes (What changed & why)
                </label>
                <textarea
                  rows={3}
                  value={sample.revisionNotes}
                  onChange={(e) =>
                    onUpdateSample(activeModule.id, { revisionNotes: e.target.value })
                  }
                  placeholder="Document cuts, structural pivots, or feedback you incorporated for Iteration 2..."
                  className="w-full p-3 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Portfolio Case Study Takeaway
                </label>
                <textarea
                  rows={3}
                  value={sample.portfolioReflection}
                  onChange={(e) =>
                    onUpdateSample(activeModule.id, { portfolioReflection: e.target.value })
                  }
                  placeholder="1–2 sentences explaining your design intent for recruiters & hiring leads..."
                  className="w-full p-3 text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Specialized Interactive Tools per Module */}
          {activeModule.specializedEditor === 'barks' && (
            <BarkMatrixEditor
              rows={sample.barkMatrix}
              onChange={(rows) =>
                onUpdateSample(activeModule.id, {
                  barkMatrix: rows,
                  status: sample.status === 'not_started' ? 'draft_1' : sample.status,
                })
              }
            />
          )}

          {activeModule.specializedEditor === 'branching' && (
            <BranchingEditor
              nodes={sample.branchNodes}
              onChange={(nodes) =>
                onUpdateSample(activeModule.id, {
                  branchNodes: nodes,
                  status: sample.status === 'not_started' ? 'draft_1' : sample.status,
                })
              }
            />
          )}

          {activeModule.specializedEditor === 'vo' && (
            <VoScriptEditor
              rows={sample.voLines}
              onChange={(rows) =>
                onUpdateSample(activeModule.id, {
                  voLines: rows,
                  status: sample.status === 'not_started' ? 'draft_1' : sample.status,
                })
              }
            />
          )}

          {/* Rubric Reference Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
              <Layers className="w-4 h-4 text-blue-700" />
              <span>Deliverable Self-Audit Criteria</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
              {activeModule.rubricCriteria.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="text-blue-700 font-bold">·</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Instructor Rail */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <InstructorPanel
            key={activeModule.id}
            moduleId={activeModule.id}
            moduleTitle={activeModule.title}
            iteration={iterationTab}
            rubricCriteria={activeModule.rubricCriteria}
            projectContext={projectContext}
            draftContent={serializedDraft}
            revisionNotes={sample.revisionNotes}
            savedCritique={sample.lastCritique}
            onSaveCritique={(critique: InstructorCritique) =>
              onUpdateSample(activeModule.id, { lastCritique: critique })
            }
          />
        </div>
      </div>
    </div>
  );
}

import { ChangeEvent, useRef, useState } from 'react';
import { CheckSquare, Download, Eye, PenTool, Printer, Square, Upload } from 'lucide-react';
import { COURSE_MODULES, STUDIO_TESTS } from '../data/curriculum';
import { getSampleWordCount } from '../lib/storage';
import { BootcampState, PortfolioMeta } from '../types/course';

interface PortfolioSectionProps {
  state: BootcampState;
  onUpdatePortfolio: (patch: Partial<PortfolioMeta>) => void;
  onImportState: (newState: BootcampState) => void;
  onGoToWorkspace: (moduleId: string) => void;
}

export function PortfolioSection({
  state,
  onUpdatePortfolio,
  onImportState,
  onGoToWorkspace,
}: PortfolioSectionProps) {
  const [viewMode, setViewMode] = useState<'preview' | 'editor'>('preview');
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const authoredModules = COURSE_MODULES.filter(
    (m) => getSampleWordCount(state.samples[m.id]) > 0
  );

  const selectedTests = STUDIO_TESTS.filter(
    (t) =>
      state.portfolio.selectedTestIds.includes(t.id) &&
      (state.tests[t.id]?.submissionText.trim().length ?? 0) > 0
  );

  const toggleTestInclude = (testId: string) => {
    const exists = state.portfolio.selectedTestIds.includes(testId);
    const next = exists
      ? state.portfolio.selectedTestIds.filter((id) => id !== testId)
      : [...state.portfolio.selectedTestIds, testId];
    onUpdatePortfolio({ selectedTestIds: next });
  };

  const exportMarkdown = () => {
    const lines: string[] = [
      `# ${state.project.title || 'Narrative Design Case Study'}`,
      `**Author:** ${state.portfolio.authorName || 'Narrative Designer'} — ${state.portfolio.roleHeadline}`,
      `**Genre & Tier:** ${state.project.genre || 'Game Narrative'} (${state.project.studioTier})`,
      `**Logline:** ${state.project.logline || 'N/A'}`,
      '',
      '## Case Study Framing',
      state.portfolio.caseStudySummary || '_Add case study summary in Framing tab._',
      '',
      '### Design Problem Solved',
      state.portfolio.designProblem || '_Add design problem statement._',
      '',
    ];

    for (const mod of authoredModules) {
      const sample = state.samples[mod.id];
      const finalDraft = sample.iteration2.trim() || sample.iteration1.trim();
      lines.push(`---`, `## Deliverable ${mod.number}: ${mod.title}`);
      if (sample.portfolioReflection.trim()) {
        lines.push(`> **Design Intent:** ${sample.portfolioReflection.trim()}`, '');
      }
      if (sample.revisionNotes.trim()) {
        lines.push(`**Iteration Notes:** ${sample.revisionNotes.trim()}`, '');
      }
      if (finalDraft) {
        lines.push(finalDraft, '');
      }
      if (mod.specializedEditor === 'barks' && sample.barkMatrix.some((b) => b.line.trim())) {
        lines.push('| Trigger | Line | Emotion | Cooldown |', '| :--- | :--- | :--- | :--- |');
        sample.barkMatrix
          .filter((b) => b.line.trim())
          .forEach((b) => {
            lines.push(`| ${b.trigger} | "${b.line}" | ${b.emotion} | ${b.cooldownSeconds}s |`);
          });
        lines.push('');
      }
      if (mod.specializedEditor === 'branching' && sample.branchNodes.length > 0) {
        lines.push('### Branching Dialogue Flow');
        sample.branchNodes.forEach((n) => {
          lines.push(`- **${n.title} (${n.id})** — ${n.speaker}: "${n.text}"`);
          n.choices.forEach((c) => {
            lines.push(`  - [${c.toneTag}] "${c.label}" → ${c.nextNodeId}${c.setFlag ? ` (sets ${c.setFlag})` : ''}`);
          });
        });
        lines.push('');
      }
      if (mod.specializedEditor === 'vo' && sample.voLines.some((v) => v.line.trim())) {
        lines.push('| Cue ID | Speaker | Line | Direction | Effort |', '| :--- | :--- | :--- | :--- | :--- |');
        sample.voLines
          .filter((v) => v.line.trim())
          .forEach((v) => {
            lines.push(
              `| ${v.cueId} | ${v.speaker} | "${v.line}" | ${v.contextDirection} | ${v.effortLevel} |`
            );
          });
        lines.push('');
      }
    }

    if (selectedTests.length > 0) {
      lines.push('---', '# Studio Writing Test Samples');
      selectedTests.forEach((t) => {
        lines.push(`## ${t.number}: ${t.title} (${t.studioTier})`, state.tests[t.id].submissionText, '');
      });
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(state.project.title || 'narrative_portfolio').toLowerCase().replace(/\s+/g, '_')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJsonBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'storycraft_project_backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    setImportError('');
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as BootcampState;
        if (!parsed.project || !parsed.samples) {
          setImportError('Invalid Storycraft backup JSON structure.');
          return;
        }
        onImportState(parsed);
      } catch {
        setImportError('Could not parse JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Header Controls */}
      <div className="no-print flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-blue-700">Self-Created Work Showcase</p>
          <h1 className="text-3xl font-semibold text-slate-900 text-balance">
            Portfolio Case Study Builder
          </h1>
          <p className="text-sm text-slate-600">
            Compiles your iterated deliverables, design rationales, and selected studio tests into
            a recruiter-scannable monograph ready for export or PDF printing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'preview'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Case Study View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('editor')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'editor'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              Framing & Backup
            </button>
          </div>

          <button
            type="button"
            onClick={exportMarkdown}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export Markdown
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {viewMode === 'editor' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-slate-900">
              Above-the-Fold Case Study Framing
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={state.portfolio.authorName}
                  onChange={(e) => onUpdatePortfolio({ authorName: e.target.value })}
                  placeholder="e.g., Jordan Reyes"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Target Role Headline
                </label>
                <input
                  type="text"
                  value={state.portfolio.roleHeadline}
                  onChange={(e) => onUpdatePortfolio({ roleHeadline: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Executive Case Study Summary (What a Lead reads in 20 seconds)
              </label>
              <textarea
                rows={3}
                value={state.portfolio.caseStudySummary}
                onChange={(e) => onUpdatePortfolio({ caseStudySummary: e.target.value })}
                placeholder="Summarize the game pillar, target platform constraints, and narrative systems you architected..."
                className="w-full p-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Core Design Problem & Constraint Solved
              </label>
              <textarea
                rows={3}
                value={state.portfolio.designProblem}
                onChange={(e) => onUpdatePortfolio({ designProblem: e.target.value })}
                placeholder="e.g., Balancing player exploration freedom with tight character arc payoffs and mobile/localization character budgets..."
                className="w-full p-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Key Iteration Takeaways (What changed from Draft 1 to Final)
              </label>
              <textarea
                rows={3}
                value={state.portfolio.keyTakeaways}
                onChange={(e) => onUpdatePortfolio({ keyTakeaways: e.target.value })}
                placeholder="Highlight 2–3 concrete revisions you made after self-critique or instructor review..."
                className="w-full p-3 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                LinkedIn Headline / Repurposed Case Study Post Hook
              </label>
              <input
                type="text"
                value={state.portfolio.linkedinHeadline}
                onChange={(e) => onUpdatePortfolio({ linkedinHeadline: e.target.value })}
                placeholder="e.g., Narrative Designer | Branching Dialogue, Systemic Barks & Worldbuilding"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Include Studio Tests in Portfolio
              </h3>
              <div className="space-y-2.5">
                {STUDIO_TESTS.map((t) => {
                  const checked = state.portfolio.selectedTestIds.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTestInclude(t.id)}
                      className="flex items-start gap-2 text-xs text-slate-700 text-left cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span>
                        <strong>{t.number}:</strong> {t.title} ({t.studioTier})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">Project Backup & Restore</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Download your entire self-created project archive as JSON or restore from an
                earlier backup.
              </p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={exportJsonBackup}
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download JSON Archive
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Import JSON Archive
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportFile}
                  className="hidden"
                />
                {importError && <p className="text-xs text-red-700">{importError}</p>}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Publication-Grade Editorial Case Study Preview */
        <article className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-10">
          <header className="space-y-4 border-b border-slate-200 pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{state.portfolio.authorName || 'Your Name'}</span>
              <span aria-hidden="true">·</span>
              <span>{state.portfolio.roleHeadline}</span>
              <span aria-hidden="true">·</span>
              <span>
                {state.project.genre || 'Game Narrative'} ({state.project.studioTier})
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 text-balance">
              {state.project.title.trim() || 'Untitled Narrative Design Case Study'}
            </h2>

            {state.project.logline.trim() && (
              <p className="text-lg text-slate-700 leading-relaxed">{state.project.logline}</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-xs">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                <p className="text-slate-500">Core Thematic Question</p>
                <p className="font-semibold text-slate-900 mt-1">
                  {state.project.coreTheme || 'Set in Workspace Project Anchor'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                <p className="text-slate-500">Player Fantasy</p>
                <p className="font-semibold text-slate-900 mt-1">
                  {state.project.playerFantasy || 'Set in Workspace Project Anchor'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                <p className="text-slate-500">Artifacts Compiled</p>
                <p className="font-semibold text-slate-900 tabular-nums mt-1">
                  {authoredModules.length} of 8 Modules · {selectedTests.length} Tests
                </p>
              </div>
            </div>
          </header>

          {(state.portfolio.caseStudySummary ||
            state.portfolio.designProblem ||
            state.portfolio.keyTakeaways) && (
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-slate-200 pb-8">
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-slate-900">Overview</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {state.portfolio.caseStudySummary || '—'}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-slate-900">Design Problem</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {state.portfolio.designProblem || '—'}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-slate-900">Iteration Takeaways</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {state.portfolio.keyTakeaways || '—'}
                </p>
              </div>
            </section>
          )}

          {authoredModules.length === 0 && selectedTests.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="text-base font-semibold text-slate-900">
                Your portfolio case study will populate automatically from your own drafts
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Start writing in Module 01 (Worldbuilding & Cartography) or any studio test—every
                self-created sample you save appears here in clean editorial layout.
              </p>
              <button
                type="button"
                onClick={() => onGoToWorkspace(COURSE_MODULES[0].id)}
                className="px-4 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
              >
                Start Writing Deliverable 01
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {authoredModules.map((mod) => {
                const sample = state.samples[mod.id];
                const finalDraft = sample.iteration2.trim() || sample.iteration1.trim();
                const isIterated = Boolean(sample.iteration2.trim());
                return (
                  <section key={mod.id} className="space-y-4 border-b border-slate-200 pb-10 last:border-b-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-semibold text-slate-900">
                        {mod.number}. {mod.title}
                      </h3>
                      <span className="text-xs text-slate-500">
                        {isIterated ? 'Iteration 2 (Revised)' : 'Iteration 1 (Draft)'} ·{' '}
                        {getSampleWordCount(sample)} words
                      </span>
                    </div>

                    {sample.portfolioReflection.trim() && (
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-700">
                        <strong className="text-slate-900">Design Intent: </strong>
                        {sample.portfolioReflection}
                      </div>
                    )}

                    {sample.revisionNotes.trim() && (
                      <div className="text-xs text-slate-600">
                        <strong className="text-slate-800">Iteration Rationale: </strong>
                        {sample.revisionNotes}
                      </div>
                    )}

                    {finalDraft && (
                      <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap bg-white border border-slate-200 rounded-xl p-5">
                        {finalDraft}
                      </div>
                    )}

                    {mod.specializedEditor === 'barks' &&
                      sample.barkMatrix.some((b) => b.line.trim()) && (
                        <div className="overflow-x-auto border border-slate-200 rounded-xl">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                              <tr>
                                <th className="py-2.5 px-3 font-semibold">Trigger</th>
                                <th className="py-2.5 px-3 font-semibold">Line</th>
                                <th className="py-2.5 px-3 font-semibold">Emotion</th>
                                <th className="py-2.5 px-3 font-semibold tabular-nums">Cooldown</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {sample.barkMatrix
                                .filter((b) => b.line.trim())
                                .map((b) => (
                                  <tr key={b.id}>
                                    <td className="py-2 px-3 font-medium text-slate-900">
                                      {b.trigger}
                                    </td>
                                    <td className="py-2 px-3 text-slate-800">"{b.line}"</td>
                                    <td className="py-2 px-3 text-slate-600">{b.emotion}</td>
                                    <td className="py-2 px-3 font-mono tabular-nums text-slate-600">
                                      {b.cooldownSeconds}s
                                    </td>
                                  </tr>
                                ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                    {mod.specializedEditor === 'branching' && sample.branchNodes.length > 0 && (
                      <div className="border border-slate-200 rounded-xl p-5 bg-slate-50/50 space-y-3">
                        <p className="text-xs font-semibold text-slate-900">
                          Interactive Dialogue Architecture ({sample.branchNodes.length} Nodes)
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {sample.branchNodes.map((n) => (
                            <div
                              key={n.id}
                              className="bg-white border border-slate-200 rounded-lg p-3.5 text-xs space-y-1.5"
                            >
                              <div className="flex items-center justify-between font-mono text-slate-500">
                                <span>{n.title}</span>
                                <span>{n.id}</span>
                              </div>
                              <p className="text-slate-900 font-medium">
                                {n.speaker}: "{n.text || '(Draft line pending)'}"
                              </p>
                              {n.choices.length > 0 && (
                                <ul className="space-y-1 pt-1 text-slate-600">
                                  {n.choices.map((c) => (
                                    <li key={c.id}>
                                      → [{c.toneTag}] {c.label || '(Unlabeled)'} (to {c.nextNodeId}
                                      {c.setFlag ? `, sets ${c.setFlag}` : ''})
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {mod.specializedEditor === 'vo' &&
                      sample.voLines.some((v) => v.line.trim()) && (
                        <div className="overflow-x-auto border border-slate-200 rounded-xl">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                              <tr>
                                <th className="py-2.5 px-3 font-semibold">Cue ID</th>
                                <th className="py-2.5 px-3 font-semibold">Speaker</th>
                                <th className="py-2.5 px-3 font-semibold">Line</th>
                                <th className="py-2.5 px-3 font-semibold">Direction</th>
                                <th className="py-2.5 px-3 font-semibold">Effort</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {sample.voLines
                                .filter((v) => v.line.trim())
                                .map((v) => (
                                  <tr key={v.id}>
                                    <td className="py-2 px-3 font-mono text-slate-700">
                                      {v.cueId}
                                    </td>
                                    <td className="py-2 px-3 font-semibold text-slate-900">
                                      {v.speaker}
                                    </td>
                                    <td className="py-2 px-3 text-slate-800">"{v.line}"</td>
                                    <td className="py-2 px-3 text-slate-600">
                                      {v.contextDirection}
                                    </td>
                                    <td className="py-2 px-3 text-slate-600">{v.effortLevel}</td>
                                  </tr>
                                ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                  </section>
                );
              })}

              {selectedTests.length > 0 && (
                <section className="space-y-6 pt-4 border-t border-slate-200">
                  <h3 className="text-2xl font-semibold text-slate-900">
                    Selected Studio Writer Test Samples
                  </h3>
                  {selectedTests.map((t) => (
                    <div key={t.id} className="space-y-2">
                      <p className="text-sm font-semibold text-slate-900">
                        {t.number}: {t.title} · {t.studioTier}
                      </p>
                      <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap bg-slate-50 border border-slate-200 rounded-xl p-5">
                        {state.tests[t.id].submissionText}
                      </div>
                    </div>
                  ))}
                </section>
              )}
            </div>
          )}
        </article>
      )}
    </div>
  );
}

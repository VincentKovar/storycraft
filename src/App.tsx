import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COURSE_MODULES, STUDIO_TESTS } from './data/curriculum';
import { loadBootcampState, saveBootcampState } from './lib/storage';
import {
  AppSection,
  BootcampState,
  ModuleWorkSample,
  PortfolioMeta,
  ProjectAnchor,
  StudioTestWork,
} from './types/course';
import { CurriculumSection } from './components/CurriculumSection';
import { InterviewSection } from './components/InterviewSection';
import { OverviewSection } from './components/OverviewSection';
import { PortfolioSection } from './components/PortfolioSection';
import { StudioTestsSection } from './components/StudioTestsSection';
import { WorkspaceSection } from './components/WorkspaceSection';

const NAV_LINKS: { id: AppSection; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'workspace', label: 'Workspace' },
  { id: 'tests', label: 'Studio Tests' },
  { id: 'portfolio', label: 'Portfolio' },
];

export default function App() {
  const [state, setState] = useState<BootcampState>(() => loadBootcampState());
  const [section, setSection] = useState<AppSection>('overview');
  const [activeModuleId, setActiveModuleId] = useState<string>(COURSE_MODULES[0].id);
  const [activeTestId, setActiveTestId] = useState<string>(STUDIO_TESTS[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    saveBootcampState(state);
  }, [state]);

  const handleNavigate = (nextSection: AppSection, moduleId?: string) => {
    if (moduleId) {
      setActiveModuleId(moduleId);
    }
    setSection(nextSection);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProject = (patch: Partial<ProjectAnchor>) => {
    setState((prev) => ({
      ...prev,
      project: { ...prev.project, ...patch },
    }));
  };

  const handleUpdateSample = (moduleId: string, patch: Partial<ModuleWorkSample>) => {
    setState((prev) => ({
      ...prev,
      samples: {
        ...prev.samples,
        [moduleId]: { ...prev.samples[moduleId], ...patch },
      },
    }));
  };

  const handleToggleDrill = (moduleId: string, drillId: string) => {
    setState((prev) => {
      const current = prev.samples[moduleId];
      const currentVal = Boolean(current.drillCompletions[drillId]);
      return {
        ...prev,
        samples: {
          ...prev.samples,
          [moduleId]: {
            ...current,
            drillCompletions: {
              ...current.drillCompletions,
              [drillId]: !currentVal,
            },
          },
        },
      };
    });
  };

  const handleUpdateTest = (testId: string, patch: Partial<StudioTestWork>) => {
    setState((prev) => ({
      ...prev,
      tests: {
        ...prev.tests,
        [testId]: { ...prev.tests[testId], ...patch },
      },
    }));
  };

  const handleUpdatePortfolio = (patch: Partial<PortfolioMeta>) => {
    setState((prev) => ({
      ...prev,
      portfolio: { ...prev.portfolio, ...patch },
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: Zone 1 (1-line brand) — Zone 2 (5 nav links) — Zone 3 (1 primary action) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className="text-xl font-editorial font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Storycraft
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {NAV_LINKS.map((link) => {
              const active = section === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavigate(link.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-blue-700 text-slate-900 font-semibold'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('interview')}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mock Interview
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavigate(link.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  section === link.id
                    ? 'bg-blue-50 text-blue-800 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavigate('interview')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-blue-700 hover:bg-blue-50"
            >
              Mock Interview
            </button>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-8">
        {section === 'overview' && (
          <OverviewSection state={state} onNavigate={handleNavigate} />
        )}
        {section === 'curriculum' && (
          <CurriculumSection
            state={state}
            onToggleDrill={handleToggleDrill}
            onOpenWorkspace={(moduleId) => handleNavigate('workspace', moduleId)}
          />
        )}
        {section === 'workspace' && (
          <WorkspaceSection
            state={state}
            activeModuleId={activeModuleId}
            onSelectModule={setActiveModuleId}
            onUpdateProject={handleUpdateProject}
            onUpdateSample={handleUpdateSample}
          />
        )}
        {section === 'tests' && (
          <StudioTestsSection
            state={state}
            activeTestId={activeTestId}
            onSelectTest={setActiveTestId}
            onUpdateTest={handleUpdateTest}
          />
        )}
        {section === 'portfolio' && (
          <PortfolioSection
            state={state}
            onUpdatePortfolio={handleUpdatePortfolio}
            onImportState={setState}
            onGoToWorkspace={(moduleId) => handleNavigate('workspace', moduleId)}
          />
        )}
        {section === 'interview' && <InterviewSection state={state} />}
      </main>

      <footer className="no-print border-t border-slate-200 bg-white py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>Storycraft — Self-Paced Narrative Design & Game Writing Studio</p>
          <p>Work samples save automatically to your browser storage · Export anytime in Portfolio</p>
        </div>
      </footer>
    </div>
  );
}

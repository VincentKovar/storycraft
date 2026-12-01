import { useState } from 'react';
import { AlertCircle, CheckCircle2, HelpCircle, MessageSquare, Send, ShieldCheck } from 'lucide-react';
import { InstructorChatMessage, InstructorCritique } from '../types/course';

interface InstructorPanelProps {
  moduleId: string;
  moduleTitle: string;
  iteration: 1 | 2;
  rubricCriteria: string[];
  projectContext: string;
  draftContent: string;
  revisionNotes: string;
  savedCritique?: InstructorCritique;
  onSaveCritique: (critique: InstructorCritique) => void;
}

export function InstructorPanel({
  moduleId,
  moduleTitle,
  iteration,
  rubricCriteria,
  projectContext,
  draftContent,
  revisionNotes,
  savedCritique,
  onSaveCritique,
}: InstructorPanelProps) {
  const [panelTab, setPanelTab] = useState<'critique' | 'qa'>('critique');
  const [focusNote, setFocusNote] = useState('');
  const [loadingCritique, setLoadingCritique] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [qaInput, setQaInput] = useState('');
  const [qaLoading, setQaLoading] = useState(false);
  const [qaHistory, setQaHistory] = useState<InstructorChatMessage[]>([]);

  const handleRequestCritique = async () => {
    setErrorMsg('');
    if (!draftContent.trim()) {
      setErrorMsg('Write or populate your own draft first before requesting an instructor critique.');
      return;
    }

    setLoadingCritique(true);
    try {
      const res = await fetch('/api/instructor/critique', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          moduleId,
          moduleTitle,
          iteration,
          rubricCriteria,
          projectContext,
          draftContent,
          revisionNotes,
          focusNote,
        }),
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (!isJson) {
        setErrorMsg(
          'Live AI critique requires running the Node/Express server with a server-side GEMINI_API_KEY. Curriculum guides, branching playtesting, and portfolio exports continue working in static mode.'
        );
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not reach the Instructor service.');
        return;
      }

      const critique: InstructorCritique = {
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        iteration,
        overallAssessment: data.overallAssessment || '',
        rubricChecks: Array.isArray(data.rubricChecks) ? data.rubricChecks : [],
        blindSpots: Array.isArray(data.blindSpots) ? data.blindSpots : [],
        socraticQuestions: Array.isArray(data.socraticQuestions) ? data.socraticQuestions : [],
        revisionChecklist: Array.isArray(data.revisionChecklist) ? data.revisionChecklist : [],
        congruencyNote: data.congruencyNote || '',
      };
      onSaveCritique(critique);
      setFocusNote('');
    } catch {
      setErrorMsg('Network error contacting the Instructor endpoint.');
    } finally {
      setLoadingCritique(false);
    }
  };

  const handleAskQuestion = async () => {
    const q = qaInput.trim();
    if (!q) return;
    setErrorMsg('');
    const nextHistory: InstructorChatMessage[] = [
      ...qaHistory,
      {
        id: `m_${Date.now()}`,
        role: 'student',
        text: q,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
    setQaHistory(nextHistory);
    setQaInput('');
    setQaLoading(true);

    try {
      const res = await fetch('/api/instructor/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          moduleId,
          moduleTitle,
          projectContext,
          draftContent,
          question: q,
          history: nextHistory,
        }),
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (!isJson) {
        setErrorMsg(
          'Live AI Q&A requires running the Node/Express server with a server-side GEMINI_API_KEY.'
        );
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Instructor Q&A unavailable.');
        return;
      }
      setQaHistory((prev) => [
        ...prev,
        {
          id: `m_${Date.now()}_ai`,
          role: 'instructor',
          text: data.reply || '',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      setErrorMsg('Network error contacting the Instructor Q&A endpoint.');
    } finally {
      setQaLoading(false);
    }
  };

  return (
    <aside className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
      <div className="space-y-2 border-b border-slate-200 pb-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-900">AI Craft Instructor</h3>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-700" />
            Coach Only
          </span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Evaluates your draft against studio rubrics and asks revision questions. Never generates
          or rewrites your creative prose.
        </p>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mt-2">
          <button
            type="button"
            onClick={() => setPanelTab('critique')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              panelTab === 'critique'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Rubric Critique
          </button>
          <button
            type="button"
            onClick={() => setPanelTab('qa')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              panelTab === 'qa'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Craft Q&A
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2 p-3 text-xs text-red-800 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {panelTab === 'critique' ? (
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-600">
              Optional Question for Reviewer
            </label>
            <input
              type="text"
              value={focusNote}
              onChange={(e) => setFocusNote(e.target.value)}
              placeholder="e.g., Is my antagonist's Lie clear enough?"
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
            />
            <button
              type="button"
              onClick={handleRequestCritique}
              disabled={loadingCritique}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer"
            >
              {loadingCritique
                ? 'Reviewing Against Studio Rubric...'
                : `Critique Iteration ${iteration}`}
            </button>
          </div>

          {savedCritique ? (
            <div className="space-y-4 pt-2 border-t border-slate-200">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Iteration {savedCritique.iteration} Review</span>
                <span className="tabular-nums">{savedCritique.timestamp}</span>
              </div>

              <p className="text-sm text-slate-800 leading-relaxed">
                {savedCritique.overallAssessment}
              </p>

              {savedCritique.rubricChecks.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-900">Rubric Breakdown</p>
                  <div className="space-y-2">
                    {savedCritique.rubricChecks.map((check) => (
                      <div
                        key={check.criterion}
                        className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-800">
                            {check.criterion}
                          </span>
                          <span
                            className={`text-xs font-medium shrink-0 ${
                              check.verdict === 'Strong'
                                ? 'text-emerald-700'
                                : check.verdict === 'Developing'
                                ? 'text-blue-700'
                                : 'text-amber-700'
                            }`}
                          >
                            {check.verdict}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {check.observation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {savedCritique.blindSpots.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-900">Blind Spots to Address</p>
                  <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
                    {savedCritique.blindSpots.map((spot) => (
                      <li key={spot}>{spot}</li>
                    ))}
                  </ul>
                </div>
              )}

              {savedCritique.socraticQuestions.length > 0 && (
                <div className="space-y-1.5 bg-blue-50/60 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-900">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Socratic Revision Questions</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-800 list-disc pl-4">
                    {savedCritique.socraticQuestions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              )}

              {savedCritique.revisionChecklist.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-900">
                    Actionable Revision Checklist
                  </p>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {savedCritique.revisionChecklist.map((task) => (
                      <li key={task} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {savedCritique.congruencyNote && (
                <div className="text-xs text-slate-600 border-t border-slate-200 pt-3">
                  <strong className="text-slate-800">World/Arc Congruency: </strong>
                  {savedCritique.congruencyNote}
                </div>
              )}
            </div>
          ) : (
            <div className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-3.5 leading-relaxed">
              Submit your draft above to receive structured rubric feedback, congruency checks
              against your World & Character Arc pillars, and targeted Socratic revision prompts.
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {qaHistory.length === 0 ? (
              <div className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-3.5 leading-relaxed flex items-start gap-2">
                <MessageSquare className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
                <span>
                  Ask craft, structural, or formatting questions about {moduleTitle}. The instructor
                  will diagnose and guide without writing your story lines.
                </span>
              </div>
            ) : (
              qaHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-3 rounded-lg text-xs leading-relaxed ${
                    msg.role === 'student'
                      ? 'bg-slate-100 text-slate-900 ml-5'
                      : 'bg-blue-50/60 border border-blue-200 text-slate-800 mr-2'
                  }`}
                >
                  <p className="font-semibold text-slate-500 mb-1">
                    {msg.role === 'student' ? 'You' : 'Instructor'} · {msg.timestamp}
                  </p>
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
              ))
            )}
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
            <input
              type="text"
              value={qaInput}
              onChange={(e) => setQaInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleAskQuestion();
                }
              }}
              placeholder="Ask a craft or structure question..."
              className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
            />
            <button
              type="button"
              onClick={handleAskQuestion}
              disabled={qaLoading || !qaInput.trim()}
              aria-label="Send question"
              className="p-2 text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}

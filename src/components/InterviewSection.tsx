import { useState } from 'react';
import { AlertCircle, Flag, Play, RotateCcw, Send } from 'lucide-react';
import { buildPortfolioSummaryForInterview } from '../lib/storage';
import { BootcampState, InterviewMessage } from '../types/course';

interface InterviewSectionProps {
  state: BootcampState;
}

type InterviewTrack = 'aaa' | 'aa' | 'mobile' | 'recruiter';

const TRACKS: { id: InterviewTrack; label: string; desc: string }[] = [
  {
    id: 'aaa',
    label: 'AAA Narrative Lead',
    desc: 'Systemic quests, cross-team handoffs, open-world modularity',
  },
  {
    id: 'aa',
    label: 'AA Narrative Director',
    desc: 'Character arcs, subtext, cutscene pacing & tone',
  },
  {
    id: 'mobile',
    label: 'Mobile Senior Writer',
    desc: 'FTUE clarity, tight UI budgets, rapid live-ops iteration',
  },
  {
    id: 'recruiter',
    label: 'Games Talent Recruiter',
    desc: 'Portfolio positioning, LinkedIn, collaboration & studio fit',
  },
];

export function InterviewSection({ state }: InterviewSectionProps) {
  const [track, setTrack] = useState<InterviewTrack>('aaa');
  const [messages, setMessages] = useState<InterviewMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const portfolioSummary = buildPortfolioSummaryForInterview(state);

  const callInterview = async (
    nextMessages: InterviewMessage[],
    action: 'continue' | 'debrief'
  ) => {
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await fetch('/api/instructor/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          track,
          portfolioSummary,
          action,
          messages: nextMessages,
        }),
      });
      const isJson = res.headers.get('content-type')?.includes('application/json');
      if (!isJson) {
        setErrorMsg(
          'Live Mock Interview requires running the Node/Express server with a server-side GEMINI_API_KEY. All curriculum modules, branching node tools, and portfolio export work offline in static mode.'
        );
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Mock interview service unavailable.');
        return;
      }
      setMessages([
        ...nextMessages,
        {
          id: `int_${Date.now()}`,
          role: 'interviewer',
          text: data.reply || '',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      setErrorMsg('Network error reaching the Mock Interview service.');
    } finally {
      setLoading(false);
    }
  };

  const handleStart = () => {
    setMessages([]);
    callInterview([], 'continue');
  };

  const handleSendAnswer = () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    const nextMessages: InterviewMessage[] = [
      ...messages,
      {
        id: `cand_${Date.now()}`,
        role: 'candidate',
        text: trimmed,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
    setMessages(nextMessages);
    setInput('');
    callInterview(nextMessages, 'continue');
  };

  const handleDebrief = () => {
    if (messages.length === 0 || loading) return;
    callInterview(messages, 'debrief');
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-blue-700">1-on-1 Hiring Prep</p>
          <h1 className="text-3xl font-semibold text-slate-900 text-balance">
            Mock Studio Interview Simulator
          </h1>
          <p className="text-sm text-slate-600">
            Practice defending your actual portfolio case study and craft decisions with an AI
            interviewer calibrated to your target studio tier.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h2 className="text-sm font-semibold text-slate-900">Select Interviewer Role</h2>
            <div className="space-y-2">
              {TRACKS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTrack(t.id);
                    setMessages([]);
                    setErrorMsg('');
                  }}
                  className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                    track === t.id
                      ? 'bg-blue-50 border-blue-300 text-slate-900'
                      : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <p className="text-sm font-semibold">{t.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <h3 className="text-xs font-semibold text-slate-900">Portfolio Context Loaded</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              The interviewer automatically references your saved Project Anchor (
              <strong>{state.project.title || 'Untitled'}</strong>) and drafted modules so
              questions target your real design choices.
            </p>
          </div>
        </aside>

        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {TRACKS.find((t) => t.id === track)?.label} Session
              </h2>
              <p className="text-xs text-slate-500">
                Answer concisely using STAR or Design-Constraint → Trade-off → Outcome framing.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={handleDebrief}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    Final Debrief
                  </button>
                  <button
                    type="button"
                    onClick={handleStart}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Restart
                  </button>
                </>
              )}
            </div>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2 p-3 text-xs text-red-800 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {messages.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Ready to begin your 1-on-1 studio interview. After each answer, the interviewer
                gives brief tactical coaching before asking the next follow-up.
              </p>
              <button
                type="button"
                onClick={handleStart}
                disabled={loading}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 rounded-lg cursor-pointer"
              >
                <Play className="w-4 h-4" />
                {loading ? 'Starting Interview...' : 'Start Mock Interview'}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-3 max-h-[420px] overflow-y-auto p-4 bg-slate-50 border border-slate-200 rounded-xl">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3.5 rounded-lg text-sm leading-relaxed ${
                      msg.role === 'candidate'
                        ? 'bg-blue-50 border border-blue-200 text-slate-900 ml-8'
                        : 'bg-white border border-slate-200 text-slate-800 mr-8'
                    }`}
                  >
                    <p className="text-xs font-semibold text-slate-500 mb-1">
                      {msg.role === 'candidate' ? 'You (Candidate)' : 'Interviewer'} ·{' '}
                      {msg.timestamp}
                    </p>
                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-end gap-2">
                <textarea
                  rows={3}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendAnswer();
                    }
                  }}
                  placeholder="Type your interview answer (Shift+Enter for newline, Enter to send)..."
                  className="flex-1 p-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-600"
                />
                <button
                  type="button"
                  onClick={handleSendAnswer}
                  disabled={loading || !input.trim()}
                  aria-label="Submit interview response"
                  className="px-4 py-3 text-white bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 rounded-xl transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

import { Download, Plus, Trash2 } from 'lucide-react';
import { VoLineRow } from '../types/course';

interface VoScriptEditorProps {
  rows: VoLineRow[];
  onChange: (rows: VoLineRow[]) => void;
}

const EFFORT_LEVELS: VoLineRow['effortLevel'][] = [
  '1 · Whisper',
  '2 · Calm',
  '3 · Conversational',
  '4 · Urgent',
  '5 · Exertion/Shout',
];

export function VoScriptEditor({ rows, onChange }: VoScriptEditorProps) {
  const addRow = () => {
    const nextNum = String((rows.length + 1) * 10).padStart(4, '0');
    onChange([
      ...rows,
      {
        id: `vo_${Date.now().toString(36)}`,
        cueId: `PRJ_CH01_${nextNum}`,
        speaker: 'PROTAGONIST',
        line: '',
        contextDirection: '',
        effortLevel: '3 · Conversational',
        audioNotes: 'Clean studio',
      },
    ]);
  };

  const updateRow = (id: string, patch: Partial<VoLineRow>) => {
    onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const removeRow = (id: string) => {
    if (rows.length <= 1) return;
    onChange(rows.filter((r) => r.id !== id));
  };

  const exportCsv = () => {
    const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const header = ['Cue_ID', 'Speaker', 'Line', 'Booth_Context_Direction', 'Effort', 'Audio_FX'];
    const lines = rows.map((r) =>
      [r.cueId, r.speaker, r.line, r.contextDirection, r.effortLevel, r.audioNotes]
        .map(escape)
        .join(',')
    );
    const csv = [header.join(','), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vo_recording_script.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="border border-slate-200 rounded-xl bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Studio Voice-Over (VO) Cue Sheet
          </h3>
          <p className="text-xs text-slate-500">
            Booth-ready spreadsheet with deterministic Cue IDs, intention direction, and exportable CSV.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={addRow}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Cue
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {rows.map((row) => (
          <div
            key={row.id}
            className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/60 space-y-2.5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <input
                type="text"
                value={row.cueId}
                onChange={(e) => updateRow(row.id, { cueId: e.target.value })}
                placeholder="Cue ID"
                className="sm:col-span-3 px-2.5 py-1.5 text-xs font-mono font-semibold bg-white border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
              />
              <input
                type="text"
                value={row.speaker}
                onChange={(e) => updateRow(row.id, { speaker: e.target.value })}
                placeholder="Speaker"
                className="sm:col-span-3 px-2.5 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
              />
              <select
                value={row.effortLevel}
                onChange={(e) =>
                  updateRow(row.id, {
                    effortLevel: e.target.value as VoLineRow['effortLevel'],
                  })
                }
                className="sm:col-span-3 px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
              >
                {EFFORT_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={row.audioNotes}
                onChange={(e) => updateRow(row.id, { audioNotes: e.target.value })}
                placeholder="Audio / FX Notes"
                className="sm:col-span-2 px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
              />
              <div className="sm:col-span-1 flex justify-end">
                {rows.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRow(row.id)}
                    aria-label="Remove VO line"
                    className="text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <textarea
                rows={2}
                value={row.line}
                onChange={(e) => updateRow(row.id, { line: e.target.value })}
                placeholder="Spoken line (write the exact actor text)..."
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
              />
              <textarea
                rows={2}
                value={row.contextDirection}
                onChange={(e) => updateRow(row.id, { contextDirection: e.target.value })}
                placeholder="Actor context & intention (e.g., Crouched under fire; calm but hiding panic)..."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

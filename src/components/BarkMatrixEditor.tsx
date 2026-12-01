import { Plus, Trash2 } from 'lucide-react';
import { BarkRow } from '../types/course';

interface BarkMatrixEditorProps {
  rows: BarkRow[];
  onChange: (rows: BarkRow[]) => void;
}

export function BarkMatrixEditor({ rows, onChange }: BarkMatrixEditorProps) {
  const addRow = () => {
    onChange([
      ...rows,
      {
        id: `bark_${Date.now().toString(36)}`,
        trigger: 'Custom Trigger',
        line: '',
        emotion: 'Alert',
        cooldownSeconds: 15,
      },
    ]);
  };

  const updateRow = (id: string, patch: Partial<BarkRow>) => {
    onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const removeRow = (id: string) => {
    if (rows.length <= 1) return;
    onChange(rows.filter((r) => r.id !== id));
  };

  return (
    <div className="border border-slate-200 rounded-xl bg-white p-5 space-y-4">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Tactical & Ambient Bark Matrix</h3>
          <p className="text-xs text-slate-500">
            Target 2–8 words per combat bark. Front-load actionable cues.
          </p>
        </div>
        <button
          type="button"
          onClick={addRow}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Bark Row
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs text-slate-500">
              <th className="py-2 pr-3 font-medium">Trigger Event</th>
              <th className="py-2 pr-3 font-medium">Spoken Bark Line</th>
              <th className="py-2 pr-3 font-medium">Emotion / Delivery</th>
              <th className="py-2 pr-3 font-medium tabular-nums">Words</th>
              <th className="py-2 pr-3 font-medium tabular-nums">Cooldown (s)</th>
              <th className="py-2 font-medium w-8" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const wordCount = row.line.trim() ? row.line.trim().split(/\s+/).length : 0;
              const isOverBudget = wordCount > 10;
              return (
                <tr key={row.id} className="align-top">
                  <td className="py-2.5 pr-3">
                    <input
                      type="text"
                      value={row.trigger}
                      onChange={(e) => updateRow(row.id, { trigger: e.target.value })}
                      className="w-36 px-2.5 py-1.5 text-xs font-medium border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                    />
                  </td>
                  <td className="py-2.5 pr-3 min-w-[240px]">
                    <input
                      type="text"
                      value={row.line}
                      onChange={(e) => updateRow(row.id, { line: e.target.value })}
                      placeholder="Write character bark line..."
                      className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                    />
                  </td>
                  <td className="py-2.5 pr-3">
                    <input
                      type="text"
                      value={row.emotion}
                      onChange={(e) => updateRow(row.id, { emotion: e.target.value })}
                      className="w-32 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                    />
                  </td>
                  <td className="py-2.5 pr-3 pt-4 font-mono text-xs tabular-nums whitespace-nowrap">
                    <span className={isOverBudget ? 'text-amber-700 font-semibold' : 'text-slate-600'}>
                      {wordCount}w {isOverBudget ? '· Trim' : ''}
                    </span>
                  </td>
                  <td className="py-2.5 pr-3">
                    <input
                      type="number"
                      min={1}
                      max={300}
                      value={row.cooldownSeconds}
                      onChange={(e) =>
                        updateRow(row.id, {
                          cooldownSeconds: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      className="w-16 px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                    />
                  </td>
                  <td className="py-2.5 pt-3.5">
                    {rows.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeRow(row.id)}
                        aria-label="Remove bark row"
                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

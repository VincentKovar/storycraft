import { useState } from 'react';
import { GitBranch, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { BranchChoice, BranchNode } from '../types/course';

interface BranchingEditorProps {
  nodes: BranchNode[];
  onChange: (nodes: BranchNode[]) => void;
}

export function BranchingEditor({ nodes, onChange }: BranchingEditorProps) {
  const [playtestMode, setPlaytestMode] = useState(false);
  const [currentNodeId, setCurrentNodeId] = useState<string>(nodes[0]?.id ?? 'node_start');
  const [activeFlags, setActiveFlags] = useState<string[]>([]);
  const [transcript, setTranscript] = useState<Array<{ speaker: string; text: string }>>([]);

  const addNode = () => {
    const newId = `node_${Date.now().toString(36).slice(-4)}`;
    const newNode: BranchNode = {
      id: newId,
      title: `Scene Beat ${nodes.length + 1}`,
      speaker: 'NPC',
      text: '',
      conditionFlag: '',
      choices: [],
    };
    onChange([...nodes, newNode]);
  };

  const updateNode = (id: string, patch: Partial<BranchNode>) => {
    onChange(nodes.map((n) => (n.id === id ? { ...n, ...patch } : n)));
  };

  const removeNode = (id: string) => {
    if (nodes.length <= 1) return;
    onChange(
      nodes
        .filter((n) => n.id !== id)
        .map((n) => ({
          ...n,
          choices: n.choices.map((c) =>
            c.nextNodeId === id ? { ...c, nextNodeId: nodes[0].id } : c
          ),
        }))
    );
  };

  const addChoice = (nodeId: string) => {
    const targetFallback = nodes[nodes.length - 1]?.id ?? nodeId;
    const newChoice: BranchChoice = {
      id: `ch_${Date.now().toString(36).slice(-4)}`,
      label: '',
      nextNodeId: targetFallback,
      setFlag: '',
      toneTag: 'Tactical',
    };
    onChange(
      nodes.map((n) => (n.id === nodeId ? { ...n, choices: [...n.choices, newChoice] } : n))
    );
  };

  const updateChoice = (nodeId: string, choiceId: string, patch: Partial<BranchChoice>) => {
    onChange(
      nodes.map((n) =>
        n.id === nodeId
          ? {
              ...n,
              choices: n.choices.map((c) => (c.id === choiceId ? { ...c, ...patch } : c)),
            }
          : n
      )
    );
  };

  const removeChoice = (nodeId: string, choiceId: string) => {
    onChange(
      nodes.map((n) =>
        n.id === nodeId
          ? { ...n, choices: n.choices.filter((c) => c.id !== choiceId) }
          : n
      )
    );
  };

  const startPlaytest = () => {
    const start = nodes[0];
    if (!start) return;
    setPlaytestMode(true);
    setCurrentNodeId(start.id);
    setActiveFlags([]);
    setTranscript([
      {
        speaker: start.speaker || 'Speaker',
        text: start.text.trim() || '(No dialogue entered yet in this node.)',
      },
    ]);
  };

  const pickChoice = (choice: BranchChoice) => {
    const nextFlags =
      choice.setFlag.trim() && !activeFlags.includes(choice.setFlag.trim())
        ? [...activeFlags, choice.setFlag.trim()]
        : activeFlags;
    setActiveFlags(nextFlags);

    const nextNode = nodes.find((n) => n.id === choice.nextNodeId);
    const playerTurn = {
      speaker: 'PLAYER',
      text: choice.label.trim() || '(Unlabeled choice)',
    };

    if (!nextNode) {
      setTranscript((prev) => [...prev, playerTurn]);
      return;
    }

    setCurrentNodeId(nextNode.id);
    setTranscript((prev) => [
      ...prev,
      playerTurn,
      {
        speaker: nextNode.speaker || 'Speaker',
        text: nextNode.text.trim() || '(No dialogue entered yet in this node.)',
      },
    ]);
  };

  const activePlayNode = nodes.find((n) => n.id === currentNodeId);

  return (
    <div className="border border-slate-200 rounded-xl bg-white p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-blue-700" />
          <h3 className="text-sm font-semibold text-slate-900">
            Interactive Branching Dialogue Builder
          </h3>
          <span className="text-xs text-slate-500 tabular-nums">
            · {nodes.length} nodes
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!playtestMode ? (
            <>
              <button
                type="button"
                onClick={addNode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Node
              </button>
              <button
                type="button"
                onClick={startPlaytest}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                Playtest Scene
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={startPlaytest}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Restart
              </button>
              <button
                type="button"
                onClick={() => setPlaytestMode(false)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Back to Editor
              </button>
            </>
          )}
        </div>
      </div>

      {playtestMode ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
            <span>
              Current Node: <strong className="font-mono text-slate-900">{currentNodeId}</strong>
            </span>
            <span>
              Active State Flags:{' '}
              <strong className="font-mono text-blue-700">
                {activeFlags.length > 0 ? activeFlags.join(', ') : 'None triggered yet'}
              </strong>
            </span>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto p-4 bg-slate-50 border border-slate-200 rounded-xl">
            {transcript.map((turn, idx) => (
              <div
                key={`${idx}-${turn.speaker}`}
                className={`p-3 rounded-lg text-sm ${
                  turn.speaker === 'PLAYER'
                    ? 'bg-blue-50 border border-blue-200 text-slate-900 ml-8'
                    : 'bg-white border border-slate-200 text-slate-800 mr-8'
                }`}
              >
                <p className="text-xs font-mono font-semibold text-slate-500 mb-1">
                  {turn.speaker}
                </p>
                <p className="leading-relaxed">{turn.text}</p>
              </div>
            ))}
          </div>

          {activePlayNode && activePlayNode.choices.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-500">Player Response Options</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activePlayNode.choices.map((choice) => (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => pickChoice(choice)}
                    className="text-left p-3 rounded-lg border border-slate-300 bg-white hover:border-blue-600 hover:bg-blue-50/40 transition-colors cursor-pointer"
                  >
                    <p className="text-sm font-semibold text-slate-900">
                      {choice.label.trim() || '(Unlabeled Choice)'}
                    </p>
                    <p className="text-xs text-slate-500 mt-1 font-mono">
                      Tone: {choice.toneTag || 'Neutral'} · Next: {choice.nextNodeId}
                      {choice.setFlag ? ` · Sets ${choice.setFlag}` : ''}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3">
              End of branch reached. Click <strong>Restart</strong> to test a different player path.
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {nodes.map((node, index) => (
            <div
              key={node.id}
              className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
                    {String(index + 1).padStart(2, '0')} · {node.id}
                  </span>
                  <input
                    type="text"
                    value={node.title}
                    onChange={(e) => updateNode(node.id, { title: e.target.value })}
                    placeholder="Node title"
                    className="px-2.5 py-1 text-xs font-semibold text-slate-900 bg-white border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                  />
                  <input
                    type="text"
                    value={node.conditionFlag}
                    onChange={(e) => updateNode(node.id, { conditionFlag: e.target.value })}
                    placeholder="Requires flag (optional)"
                    className="px-2.5 py-1 text-xs font-mono text-slate-700 bg-white border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                  />
                </div>
                {nodes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeNode(node.id)}
                    aria-label={`Delete ${node.title}`}
                    className="p-1.5 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Speaker</label>
                  <input
                    type="text"
                    value={node.speaker}
                    onChange={(e) => updateNode(node.id, { speaker: e.target.value })}
                    placeholder="e.g., WARDEN Kael"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs text-slate-500 mb-1">
                    Spoken Dialogue / Beat
                  </label>
                  <textarea
                    rows={2}
                    value={node.text}
                    onChange={(e) => updateNode(node.id, { text: e.target.value })}
                    placeholder="Write the NPC or scene dialogue line for this node..."
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              {/* Outgoing Choices */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Outgoing Player Choices ({node.choices.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => addChoice(node.id)}
                    className="text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                  >
                    + Add Choice
                  </button>
                </div>

                {node.choices.map((choice) => (
                  <div
                    key={choice.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center bg-white border border-slate-200 rounded-lg p-2.5"
                  >
                    <input
                      type="text"
                      value={choice.label}
                      onChange={(e) =>
                        updateChoice(node.id, choice.id, { label: e.target.value })
                      }
                      placeholder="Player choice prompt (<= 7 words)"
                      className="md:col-span-4 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                    />
                    <input
                      type="text"
                      value={choice.toneTag}
                      onChange={(e) =>
                        updateChoice(node.id, choice.id, { toneTag: e.target.value })
                      }
                      placeholder="Tone (e.g., Pragmatic)"
                      className="md:col-span-2 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                    />
                    <input
                      type="text"
                      value={choice.setFlag}
                      onChange={(e) =>
                        updateChoice(node.id, choice.id, { setFlag: e.target.value })
                      }
                      placeholder="Sets flag"
                      className="md:col-span-2 px-2.5 py-1.5 text-xs font-mono border border-slate-200 rounded-md focus:outline-none focus:border-blue-600"
                    />
                    <select
                      value={choice.nextNodeId}
                      onChange={(e) =>
                        updateChoice(node.id, choice.id, { nextNodeId: e.target.value })
                      }
                      className="md:col-span-3 px-2 py-1.5 text-xs font-mono border border-slate-200 rounded-md bg-white focus:outline-none focus:border-blue-600"
                    >
                      {nodes.map((target) => (
                        <option key={target.id} value={target.id}>
                          → {target.title} ({target.id})
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => removeChoice(node.id, choice.id)}
                      aria-label="Remove choice"
                      className="md:col-span-1 justify-self-end p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import { COURSE_MODULES, STUDIO_TESTS } from '../data/curriculum';
import {
  BarkRow,
  BootcampState,
  BranchNode,
  ModuleWorkSample,
  StudioTestWork,
  VoLineRow,
} from '../types/course';

const STORAGE_KEY = 'storycraft_bootcamp_state_v1';

function createDefaultBarks(): BarkRow[] {
  return [
    {
      id: 'bark-1',
      trigger: 'Combat Engage',
      line: '',
      emotion: 'Focused / Alert',
      cooldownSeconds: 18,
    },
    {
      id: 'bark-2',
      trigger: 'Low Health (<25%)',
      line: '',
      emotion: 'Strained / Urgent',
      cooldownSeconds: 25,
    },
    {
      id: 'bark-3',
      trigger: 'Stealth Alert',
      line: '',
      emotion: 'Hushed / Tense',
      cooldownSeconds: 12,
    },
    {
      id: 'bark-4',
      trigger: 'Ally Down',
      line: '',
      emotion: 'Sharp / Concerned',
      cooldownSeconds: 20,
    },
  ];
}

function createDefaultBranchNodes(): BranchNode[] {
  return [
    {
      id: 'node_start',
      title: 'Opening Beat',
      speaker: 'NPC',
      text: '',
      conditionFlag: '',
      choices: [
        {
          id: 'ch_1',
          label: 'Choice A (Value / Tactical)',
          nextNodeId: 'node_branch_a',
          setFlag: 'approach_direct',
          toneTag: 'Direct',
        },
        {
          id: 'ch_2',
          label: 'Choice B (Guarded / Inquire)',
          nextNodeId: 'node_branch_b',
          setFlag: 'approach_cautious',
          toneTag: 'Inquisitive',
        },
      ],
    },
    {
      id: 'node_branch_a',
      title: 'Branch A Response',
      speaker: 'NPC',
      text: '',
      conditionFlag: 'approach_direct',
      choices: [
        {
          id: 'ch_3',
          label: 'Continue to Bottleneck',
          nextNodeId: 'node_bottleneck',
          setFlag: '',
          toneTag: 'Resolution',
        },
      ],
    },
    {
      id: 'node_branch_b',
      title: 'Branch B Response',
      speaker: 'NPC',
      text: '',
      conditionFlag: 'approach_cautious',
      choices: [
        {
          id: 'ch_4',
          label: 'Continue to Bottleneck',
          nextNodeId: 'node_bottleneck',
          setFlag: '',
          toneTag: 'Resolution',
        },
      ],
    },
    {
      id: 'node_bottleneck',
      title: 'Shared Bottleneck',
      speaker: 'NPC',
      text: '',
      conditionFlag: '',
      choices: [],
    },
  ];
}

function createDefaultVoLines(): VoLineRow[] {
  return [
    {
      id: 'vo-1',
      cueId: 'PRJ_CH01_0010',
      speaker: 'PROTAGONIST',
      line: '',
      contextDirection: 'Quiet interior; speaking under breath while scanning a locked hatch.',
      effortLevel: '2 · Calm',
      audioNotes: 'Close mic; minimal room reverb',
    },
    {
      id: 'vo-2',
      cueId: 'PRJ_CH01_0020',
      speaker: 'COMPANION',
      line: '',
      contextDirection: 'Over short-range radio comms; warning protagonist of incoming patrol.',
      effortLevel: '4 · Urgent',
      audioNotes: 'Apply radio bandpass filter',
    },
  ];
}

export function createInitialState(): BootcampState {
  const samples: Record<string, ModuleWorkSample> = {};
  for (const mod of COURSE_MODULES) {
    samples[mod.id] = {
      moduleId: mod.id,
      iteration1: '',
      iteration2: '',
      revisionNotes: '',
      portfolioReflection: '',
      status: 'not_started',
      barkMatrix: mod.specializedEditor === 'barks' ? createDefaultBarks() : [],
      branchNodes: mod.specializedEditor === 'branching' ? createDefaultBranchNodes() : [],
      voLines: mod.specializedEditor === 'vo' ? createDefaultVoLines() : [],
      drillCompletions: {},
    };
  }

  const tests: Record<string, StudioTestWork> = {};
  for (const test of STUDIO_TESTS) {
    tests[test.id] = {
      testId: test.id,
      submissionText: '',
      checklistDone: {},
    };
  }

  return {
    project: {
      title: '',
      genre: '',
      studioTier: 'AA',
      logline: '',
      coreTheme: '',
      playerFantasy: '',
      protagonistName: '',
    },
    samples,
    tests,
    portfolio: {
      authorName: '',
      roleHeadline: 'Narrative Designer & Game Writer',
      caseStudySummary: '',
      designProblem: '',
      keyTakeaways: '',
      linkedinHeadline: '',
      selectedTestIds: ['test-01-mobile', 'test-02-aaa'],
    },
  };
}

export function loadBootcampState(): BootcampState {
  const fallback = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<BootcampState>;

    const mergedSamples: Record<string, ModuleWorkSample> = { ...fallback.samples };
    for (const mod of COURSE_MODULES) {
      const saved = parsed.samples?.[mod.id];
      if (saved) {
        mergedSamples[mod.id] = {
          ...fallback.samples[mod.id],
          ...saved,
          barkMatrix: Array.isArray(saved.barkMatrix)
            ? saved.barkMatrix
            : fallback.samples[mod.id].barkMatrix,
          branchNodes: Array.isArray(saved.branchNodes) && saved.branchNodes.length > 0
            ? saved.branchNodes
            : fallback.samples[mod.id].branchNodes,
          voLines: Array.isArray(saved.voLines)
            ? saved.voLines
            : fallback.samples[mod.id].voLines,
          drillCompletions: saved.drillCompletions ?? {},
        };
      }
    }

    const mergedTests: Record<string, StudioTestWork> = { ...fallback.tests };
    for (const t of STUDIO_TESTS) {
      const saved = parsed.tests?.[t.id];
      if (saved) {
        mergedTests[t.id] = {
          ...fallback.tests[t.id],
          ...saved,
          checklistDone: saved.checklistDone ?? {},
        };
      }
    }

    return {
      project: { ...fallback.project, ...(parsed.project ?? {}) },
      samples: mergedSamples,
      tests: mergedTests,
      portfolio: { ...fallback.portfolio, ...(parsed.portfolio ?? {}) },
    };
  } catch {
    return fallback;
  }
}

export function saveBootcampState(state: BootcampState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues silently
  }
}

export function getSampleWordCount(sample: ModuleWorkSample): number {
  const primaryText = sample.iteration2.trim() || sample.iteration1.trim();
  const baseWords = primaryText ? primaryText.split(/\s+/).filter(Boolean).length : 0;
  const barkWords = sample.barkMatrix.reduce(
    (sum, b) => sum + (b.line.trim() ? b.line.trim().split(/\s+/).length : 0),
    0
  );
  const nodeWords = sample.branchNodes.reduce((sum, n) => {
    const lineWords = n.text.trim() ? n.text.trim().split(/\s+/).length : 0;
    const choiceWords = n.choices.reduce(
      (cSum, c) => cSum + (c.label.trim() ? c.label.trim().split(/\s+/).length : 0),
      0
    );
    return sum + lineWords + choiceWords;
  }, 0);
  const voWords = sample.voLines.reduce(
    (sum, v) => sum + (v.line.trim() ? v.line.trim().split(/\s+/).length : 0),
    0
  );
  return baseWords + barkWords + nodeWords + voWords;
}

export function buildProjectContextString(state: BootcampState): string {
  const { project, samples } = state;
  const worldSample = samples['mod-01-world'];
  const arcSample = samples['mod-03-character-arcs'];

  const worldSnippet = (worldSample?.iteration2 || worldSample?.iteration1 || '').slice(0, 1200);
  const arcSnippet = (arcSample?.iteration2 || arcSample?.iteration1 || '').slice(0, 1200);

  return [
    `Project Title: ${project.title || 'Untitled Project'}`,
    `Genre & Studio Tier: ${project.genre || 'Unspecified'} (${project.studioTier})`,
    `Protagonist: ${project.protagonistName || 'Unspecified'}`,
    `Logline: ${project.logline || 'Not written yet'}`,
    `Core Theme: ${project.coreTheme || 'Not written yet'}`,
    `Player Fantasy: ${project.playerFantasy || 'Not written yet'}`,
    worldSnippet ? `\nWorldbuilding Summary:\n${worldSnippet}` : '',
    arcSnippet ? `\nCharacter Arcs Summary:\n${arcSnippet}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildPortfolioSummaryForInterview(state: BootcampState): string {
  const completed = COURSE_MODULES.map((m) => {
    const s = state.samples[m.id];
    const words = getSampleWordCount(s);
    if (words === 0) return null;
    const active = (s.iteration2 || s.iteration1).slice(0, 450);
    return `- Module ${m.number} (${m.title}) [${s.status}, ${words} words]: ${active || '(Structured table/node artifact)'}${
      s.revisionNotes ? ` | Revision Rationale: ${s.revisionNotes.slice(0, 220)}` : ''
    }`;
  }).filter(Boolean);

  return [
    `Candidate: ${state.portfolio.authorName || 'Narrative Candidate'} (${state.portfolio.roleHeadline})`,
    buildProjectContextString(state),
    state.portfolio.designProblem ? `Design Problem Solved: ${state.portfolio.designProblem}` : '',
    completed.length > 0
      ? `\nCompleted Portfolio Artifacts:\n${completed.join('\n')}`
      : '\nNo deliverable artifacts drafted yet.',
  ]
    .filter(Boolean)
    .join('\n');
}

export function serializeSampleForCritique(
  modId: string,
  sample: ModuleWorkSample,
  iteration: 1 | 2
): string {
  const baseText = iteration === 1 ? sample.iteration1 : sample.iteration2 || sample.iteration1;
  const parts: string[] = [];
  if (baseText.trim()) {
    parts.push(baseText.trim());
  }

  if (modId === 'mod-04-bios-barks' && sample.barkMatrix.length > 0) {
    const rows = sample.barkMatrix
      .filter((b) => b.line.trim())
      .map(
        (b) =>
          `- [${b.trigger}] (${b.emotion}, cooldown ${b.cooldownSeconds}s): "${b.line.trim()}"`
      );
    if (rows.length > 0) {
      parts.push(`\nBark Matrix:\n${rows.join('\n')}`);
    }
  }

  if (modId === 'mod-07-narrative-systems' && sample.branchNodes.length > 0) {
    const nodes = sample.branchNodes
      .filter((n) => n.text.trim() || n.choices.some((c) => c.label.trim()))
      .map((n) => {
        const ch = n.choices
          .map(
            (c) =>
              `  * Choice "${c.label}" [${c.toneTag}] -> ${c.nextNodeId}${
                c.setFlag ? ` (sets ${c.setFlag})` : ''
              }`
          )
          .join('\n');
        return `- Node "${n.title}" (${n.id})${
          n.conditionFlag ? ` [Requires: ${n.conditionFlag}]` : ''
        }\n  ${n.speaker}: "${n.text}"\n${ch}`;
      });
    if (nodes.length > 0) {
      parts.push(`\nBranching Dialogue Nodes:\n${nodes.join('\n')}`);
    }
  }

  if (modId === 'mod-08-vo-scripts' && sample.voLines.length > 0) {
    const cues = sample.voLines
      .filter((v) => v.line.trim())
      .map(
        (v) =>
          `- ${v.cueId} | ${v.speaker} | Effort: ${v.effortLevel} | Context: ${v.contextDirection} | Line: "${v.line.trim()}" | FX: ${v.audioNotes}`
      );
    if (cues.length > 0) {
      parts.push(`\nVO Cue Sheet:\n${cues.join('\n')}`);
    }
  }

  return parts.join('\n').trim();
}

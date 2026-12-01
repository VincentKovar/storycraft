export type AppSection = 'overview' | 'curriculum' | 'workspace' | 'tests' | 'portfolio' | 'interview';

export type StudioTier = 'Indie' | 'AA' | 'AAA' | 'Mobile';

export type SampleStatus = 'not_started' | 'draft_1' | 'iterated' | 'portfolio_ready';

export type SpecializedEditorType = 'markdown' | 'barks' | 'branching' | 'vo';

export interface ProjectAnchor {
  title: string;
  genre: string;
  studioTier: StudioTier;
  logline: string;
  coreTheme: string;
  playerFantasy: string;
  protagonistName: string;
}

export interface ExternalReference {
  label: string;
  source: string;
  url: string;
  note: string;
}

export interface CraftConcept {
  heading: string;
  body: string;
  example?: string;
}

export interface KnowledgeDrill {
  id: string;
  title: string;
  prompt: string;
  checklistPrompt: string;
}

export interface CourseModule {
  id: string;
  number: string;
  phase: 'Foundations' | 'Characters & Dialogue' | 'Systems & Production';
  title: string;
  subtitle: string;
  discipline: 'Narrative Design' | 'Game Writing' | 'Narrative Design & Game Writing';
  readMinutes: number;
  summary: string;
  missionDraftLabel: string;
  missionIterateLabel: string;
  concepts: CraftConcept[];
  drills: KnowledgeDrill[];
  references: ExternalReference[];
  workspacePrompt: string;
  templateStarter: string;
  rubricCriteria: string[];
  specializedEditor: SpecializedEditorType;
}

export interface PrepGuide {
  id: string;
  number: string;
  title: string;
  audience: string;
  readMinutes: number;
  summary: string;
  sections: CraftConcept[];
  checklist: string[];
  references: ExternalReference[];
}

export interface StudioTest {
  id: string;
  number: string;
  studioTier: StudioTier;
  title: string;
  genreContext: string;
  timeBudget: string;
  brief: string;
  deliverables: string[];
  constraints: {
    label: string;
    detail: string;
    maxCharsPerLine?: number;
    maxTotalWords?: number;
  }[];
  starterTemplate: string;
  rubricCriteria: string[];
}

export interface BarkRow {
  id: string;
  trigger: string;
  line: string;
  emotion: string;
  cooldownSeconds: number;
}

export interface BranchChoice {
  id: string;
  label: string;
  nextNodeId: string;
  setFlag: string;
  toneTag: string;
}

export interface BranchNode {
  id: string;
  title: string;
  speaker: string;
  text: string;
  conditionFlag: string;
  choices: BranchChoice[];
}

export interface VoLineRow {
  id: string;
  cueId: string;
  speaker: string;
  line: string;
  contextDirection: string;
  effortLevel: '1 · Whisper' | '2 · Calm' | '3 · Conversational' | '4 · Urgent' | '5 · Exertion/Shout';
  audioNotes: string;
}

export interface RubricCheck {
  criterion: string;
  verdict: 'Strong' | 'Developing' | 'Needs Focus';
  observation: string;
}

export interface InstructorCritique {
  timestamp: string;
  iteration: 1 | 2;
  overallAssessment: string;
  rubricChecks: RubricCheck[];
  blindSpots: string[];
  socraticQuestions: string[];
  revisionChecklist: string[];
  congruencyNote: string;
}

export interface ModuleWorkSample {
  moduleId: string;
  iteration1: string;
  iteration2: string;
  revisionNotes: string;
  portfolioReflection: string;
  status: SampleStatus;
  barkMatrix: BarkRow[];
  branchNodes: BranchNode[];
  voLines: VoLineRow[];
  drillCompletions: Record<string, boolean>;
  lastCritique?: InstructorCritique;
}

export interface StudioTestWork {
  testId: string;
  submissionText: string;
  checklistDone: Record<string, boolean>;
  lastCritique?: InstructorCritique;
}

export interface PortfolioMeta {
  authorName: string;
  roleHeadline: string;
  caseStudySummary: string;
  designProblem: string;
  keyTakeaways: string;
  linkedinHeadline: string;
  selectedTestIds: string[];
}

export interface InstructorChatMessage {
  id: string;
  role: 'student' | 'instructor';
  text: string;
  timestamp: string;
}

export interface InterviewMessage {
  id: string;
  role: 'candidate' | 'interviewer';
  text: string;
  timestamp: string;
}

export interface BootcampState {
  project: ProjectAnchor;
  samples: Record<string, ModuleWorkSample>;
  tests: Record<string, StudioTestWork>;
  portfolio: PortfolioMeta;
}

import { CourseModule, PrepGuide, StudioTest } from '../types/course';

export const PREP_GUIDES: PrepGuide[] = [
  {
    id: 'prep-roles',
    number: '01',
    title: 'Game Writer vs. Narrative Designer: What Studios Actually Hire',
    audience: 'Narrative Designers & Game Writers',
    readMinutes: 12,
    summary:
      'Clarifies the boundary between prose craft and systemic storytelling, plus the 15 portfolio artifact formats hiring leads scan in under 90 seconds.',
    sections: [
      {
        heading: 'The Core Distinction',
        body: 'Game Writers focus on voice, character dialogue, barks, lore documents, and dramatic scenes. Narrative Designers own how story is delivered through gameplay systems—branching state machines, quest flow, environmental storytelling, UI text budgets, and cross-team handoffs with level and combat designers.',
      },
      {
        heading: '15 High-Signal Portfolio Artifacts',
        body: 'Strong entry-to-mid portfolios combine readable artifacts with design rationale: (1) World Pillars & One-Page Bible, (2) Environmental Storytelling Layout, (3) Character Arc & Kit Sheet, (4) Tactical Bark Matrix, (5) Linear Cutscene Script, (6) Branching Dialogue Flowchart, (7) Playable Ink/Twine Slice, (8) Quest Design Flow, (9) Item Descriptions & Micro-Lore, (10) Studio Writing Test Samples, (11) VO Recording Spreadsheet, (12) Tutorial/FTUE Copy, (13) Narrative Critique / Game Deconstruction, (14) Iteration Diff (Draft 1 vs. Final), and (15) Trailer Beat Sheet.',
      },
    ],
    checklist: [
      'Choose your target role focus (Narrative Designer, Game Writer, or Hybrid)',
      'Commit to one cohesive flagship project across all 8 deliverables',
      'Keep every portfolio sample scannable with a 2-sentence design context header',
    ],
    references: [
      {
        label: 'Game Writing Bootcamp Portfolio Examples',
        source: 'GameDesignSkills / Kelly Bender',
        url: 'https://gamedesignskills.com/courses/game-writing-bootcamp-kelly-bender/',
        note: 'Real alumni case study structures and deliverable formatting benchmarks.',
      },
      {
        label: 'GDC Vault: Narrative Design & Game Writing Talks',
        source: 'GDC Vault',
        url: 'https://www.gdcvault.com/',
        note: 'Search Narrative Summit talks on systemic storytelling and writer pipelines.',
      },
    ],
  },
  {
    id: 'prep-portfolio-cro',
    number: '02',
    title: 'Structuring Portfolio Case Studies to Retain Reviewer Attention',
    audience: 'All Game Narrative Candidates',
    readMinutes: 14,
    summary:
      'Applies editorial hierarchy and conversion principles to portfolio pages so busy Narrative Leads grasp your problem-solving within 30 seconds.',
    sections: [
      {
        heading: 'Above-the-Fold Clarity',
        body: 'Recruiters and Leads rarely read a 20-page PDF cold. Lead every case study with: Project Logline, Your Exact Role & Constraints, Genre/Platform Target, and a visual or playable artifact right at the top—then invite deep reading.',
      },
      {
        heading: 'Show the Iteration, Not Just the Final Draft',
        body: 'A polished script proves you can write; showing Draft 1 alongside your Revision Rationale proves you can take studio notes, kill darlings, and solve design constraints without ego.',
      },
    ],
    checklist: [
      'Write a 1-sentence logline and 3-bullet design constraint summary',
      'Document at least one concrete cut or pivot made between Iteration 1 and Iteration 2',
      'Test your case study by asking a peer what the game is about after a 20-second skim',
    ],
    references: [
      {
        label: 'Emily Short: Interactive Storytelling Craft Archive',
        source: 'Emily Short',
        url: 'https://emshort.blog/',
        note: 'Deep research on narrative state, conversation systems, and player agency.',
      },
    ],
  },
  {
    id: 'prep-hiring-linkedin',
    number: '03',
    title: 'Studio Hiring Pipelines, ATS Keywords & LinkedIn Positioning',
    audience: 'Job-Seeking Narrative Candidates',
    readMinutes: 10,
    summary:
      'Demystifies how studio recruiters, Applicant Tracking Systems (ATS), and Narrative Directors evaluate applications and LinkedIn profiles.',
    sections: [
      {
        heading: 'How ATS and Studio Recruiters Filter',
        body: 'Recruiters search for concrete deliverable fluency: "branching dialogue", "bark matrices", "VO scripts", "localization", "quest design", "Ink/Arcweave", and engine collaboration ("Unreal", "Unity", "Jira/Confluence"). Avoid vague phrasing like "passionate storyteller" without artifact proof.',
      },
      {
        heading: 'Turning Bootcamp Iterations into LinkedIn Posts',
        body: 'Instead of posting "I finished a script," share a 150-word craft breakdown: what constraint you faced (e.g., cutting a 40-word tutorial down to 90 characters) and what trade-off worked.',
      },
    ],
    checklist: [
      'Audit CV bullets to highlight constraints, word/char budgets, and cross-team handoffs',
      'Draft one concise craft-breakdown post from your favorite iteration',
    ],
    references: [
      {
        label: 'International Game Developers Association (IGDA) Writers SIG',
        source: 'IGDA Game Writing SIG',
        url: 'https://igda.org/',
        note: 'Industry standards, game credits advocacy, and writer resources.',
      },
    ],
  },
  {
    id: 'prep-analysis',
    number: '04',
    title: 'Cross-Genre Game Analysis Framework (Mobile, AA, AAA)',
    audience: 'Writers Preparing for Studio Tests',
    readMinutes: 11,
    summary:
      'A repeatable dissection template for analyzing how published games align tone, UI real estate, pacing, and narrative mechanics across studio tiers.',
    sections: [
      {
        heading: 'Three Questions Before Writing a Single Line for a Studio',
        body: '1) Where does the player actually read or hear story during the core loop? (HUD popups vs. ambient combat vs. full-screen cinematics). 2) What is the tonal temperature (sincere tragedy, wry pulp, mythic weight)? 3) How fast must exposition clear so gameplay never stalls?',
      },
      {
        heading: 'Mobile vs. AA vs. AAA Constraints',
        body: 'Mobile strategy demands extreme brevity (80–130 chars per bubble) and instant onboarding clarity. AA action-drama thrives on tight character chemistry and targeted set pieces. AAA open worlds require systemic modularity—writing dialogue that survives player arrival from any direction or quest order.',
      },
    ],
    checklist: [
      'Deconstruct one reference game matching your project tier before starting Module 01',
      'Note exact word counts per dialogue turn in your reference game',
    ],
    references: [
      {
        label: 'Ink Narrative Scripting Language',
        source: 'Inkle Studios',
        url: 'https://www.inklestudios.com/ink/',
        note: 'Industry-standard open-source markup for branching game narrative.',
      },
    ],
  },
];

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'mod-01-world',
    number: '01',
    phase: 'Foundations',
    title: 'Worldbuilding & Cartographic Foundations',
    subtitle: 'Theme, Geography-to-Culture Causality, and Diegetic Lore',
    discipline: 'Narrative Design',
    readMinutes: 18,
    summary:
      'Build a coherent, playable game world from the ground up—linking physical geography and resource scarcity directly to cultural values, conflict, and core gameplay loops.',
    missionDraftLabel: 'Mission 01/16 · Create World Foundations & Cartographic Brief',
    missionIterateLabel: 'Mission 02/16 · Iterate World Context & Ludonarrative Alignment',
    concepts: [
      {
        heading: 'The Geography-to-Conflict Causality Chain',
        body: 'Believable worlds are not random lists of proper nouns. Follow a causal chain: Climate & Terrain -> Scarce vs. Abundant Resources -> Trade & Survival Economy -> Political Power & Social Taboos -> Active Faction Conflict -> Player Objective.',
        example:
          'Example principle: If freshwater only condenses on high basalt spires, altitude becomes social hierarchy—and vertical traversal mechanics gain thematic weight.',
      },
      {
        heading: 'Theme as a Playable Question',
        body: 'In games, theme is not a sermon; it is a recurring dilemma tested through player verbs. State your world’s central thematic question in one line, then verify that your core mechanics force the player to wrestle with it.',
      },
      {
        heading: 'Cartography & Sightline Anchors',
        body: 'A narrative map defines player curiosity. Establish 3–5 macro regions separated by legible geographic barriers (salt flats, flooded valleys, quarantined rail lines) and name each biome by how inhabitants survive inside it.',
      },
    ],
    drills: [
      {
        id: 'd-01-1',
        title: 'Drill A · The 5-Link Causality Test',
        prompt:
          'Trace one resource in your world through 5 links: Terrain -> Extraction Method -> Who Controls It -> Cultural Taboo Around It -> How the Player Interacts With It.',
        checklistPrompt: 'I verified a direct link between world geography and a playable conflict.',
      },
      {
        id: 'd-01-2',
        title: 'Drill B · Diegetic Proper-Noun Audit',
        prompt:
          'Limit yourself to max 6 invented proper nouns on Page 1. Replace abstract lore terms with concrete, sensory naming (e.g., "The Ashward Lock" instead of "Xylothar Sector 9").',
        checklistPrompt: 'Every proper noun is immediately pronounceable and grounded in world function.',
      },
    ],
    references: [
      {
        label: 'Clint Hocking: Ludonarrative Dissonance',
        source: 'Click Nothing',
        url: 'https://clicknothing.typepad.com/click_nothing/2007/10/ludonarrative-d.html',
        note: 'Foundational essay on aligning world premise, theme, and player mechanics.',
      },
      {
        label: 'Clara Fernández-Vara: Indexical Storytelling',
        source: 'MIT / DiGRA Research',
        url: 'https://www.digra.org/',
        note: 'Academic framework on how space and artifacts communicate narrative history.',
      },
    ],
    workspacePrompt:
      'Draft your World Bible Page 1: Core Premise, Thematic Question, 3–4 Mapped Regions with geographic barriers, Faction Tension, and how gameplay verbs express the world.',
    templateStarter: `# WORLD FOUNDATIONS: [PROJECT NAME]

## 1. Thematic Question & Core Premise
- Central Question: What does survival cost when...?
- Setting Hook (2–3 sentences): 

## 2. Geography-to-Culture Causality
- Primary Biome & Scarcity:
- Resulting Economy & Power Structure:
- Cultural Taboo / Belief System:

## 3. Macro Regions (Cartography Brief)
1. [Region A — Safe/Starting Hub]: Geography, dominant faction, visual landmark.
2. [Region B — Contested Frontier]: Geography, hazard, primary resource conflict.
3. [Region C — Climax/Forbidden Zone]: Geography, mystery, narrative stakes.

## 4. Ludonarrative Connection
How do the player's core gameplay actions reinforce this world's central tension?`,
    rubricCriteria: [
      'Clear causal link between geography/resources and faction conflict',
      'Thematic question translates into player agency rather than passive lore',
      'Restraint with invented proper nouns (immediately legible to a new player)',
      'Distinct visual and functional contrast across mapped regions',
    ],
    specializedEditor: 'markdown',
  },
  {
    id: 'mod-02-locations',
    number: '02',
    phase: 'Foundations',
    title: 'Locations, Architecture & Environmental Storytelling',
    subtitle: 'Cultural Congruency in Built Spaces & Level Design Handoffs',
    discipline: 'Narrative Design',
    readMinutes: 16,
    summary:
      'Zoom from macro cartography into concrete spaces—designing architecture, props, and spatial sightlines that tell a story before a single line of dialogue plays.',
    missionDraftLabel: 'Mission 03/16 · Design Culturally Congruent Locations & Architecture',
    missionIterateLabel: 'Mission 04/16 · Iterate Spatial Storytelling & Level Handoff Specs',
    concepts: [
      {
        heading: 'Cultural Congruency in Architecture',
        body: 'Buildings reflect climate, available materials, and social fear or pride. A coastal salvage guild does not build marble Corinthian columns; it welds rusted tanker hulls into windbreak bastions with rope bridges above high-tide lines.',
      },
      {
        heading: 'Three Layers of Environmental Storytelling',
        body: '1) Macro Landmark (tells players where they are and what power built it). 2) Meso Activity Zone (workstations, barricades, shrines showing daily life). 3) Micro Vignette (two tipped chairs and a half-eaten ration revealing what happened five minutes ago).',
      },
      {
        heading: 'Writing for Level Designers',
        body: 'Level designers need spatial verbs, emotional beats per zone, and sightline goals—not 4 pages of purple prose. Specify entry sightline, point of friction, quiet decompression beat, and diegetic clues.',
      },
    ],
    drills: [
      {
        id: 'd-02-1',
        title: 'Drill A · Silent Story Vignette',
        prompt:
          'Describe one 6×6 meter room using zero dialogue and zero text notes—only 4 physical props that reveal an argument or betrayal.',
        checklistPrompt: 'A player can infer who lived here and what went wrong from props alone.',
      },
      {
        id: 'd-02-2',
        title: 'Drill B · Landmark-to-Theme Check',
        prompt:
          'Verify your hero location’s primary material and vertical layout reinforce your Module 01 cultural economy.',
        checklistPrompt: 'Architectural materials and layout match climate and faction values.',
      },
    ],
    references: [
      {
        label: 'Environmental Storytelling: Creating Immersive 3D Worlds (Don Carson)',
        source: 'Gamasutra / Game Developer',
        url: 'https://www.gamedeveloper.com/design/environmental-storytelling-creating-immersive-3d-worlds-using-lessons-learned-from-the-theme-park-industry',
        note: 'Classic theme-park-to-game-design principles on spatial narrative.',
      },
    ],
    workspacePrompt:
      'Design 2 contrasting playable locations grounded in your Module 01 world, including architectural materials, entry sightlines, 3 environmental storytelling vignettes, and level-design beat notes.',
    templateStarter: `# LOCATIONS & ARCHITECTURE BRIEF

## Location 01: [Name & Faction Control]
- Role in Progression: (e.g., Hub / Contested Outpost / Dungeon)
- Climate & Construction Materials:
- Cultural Congruency Rationale (Why it looks & functions this way):
- Player Entry Sightline (First 5 seconds):
- Environmental Storytelling Vignettes (No text/dialogue):
  1. [Macro Landmark]:
  2. [Meso Daily-Life Zone]:
  3. [Micro Incident Prop Cluster]:

## Location 02: [Contrasting Space]
- Role in Progression:
- Spatial & Tonal Contrast vs. Location 01:
- Level Design Beat Flow (Entry -> Tension -> Discovery -> Exit):`,
    rubricCriteria: [
      'Architecture directly reflects local materials, climate, and faction ideology',
      'Environmental vignettes tell clear cause-and-effect stories without text dumps',
      'Spatial beats are actionable for a Level Designer (sightlines, flow, pacing)',
      'Strong visual and emotional contrast between spaces',
    ],
    specializedEditor: 'markdown',
  },
  {
    id: 'mod-03-character-arcs',
    number: '03',
    phase: 'Characters & Dialogue',
    title: 'Character Arcs, Weapons & Combat Identity',
    subtitle: 'Psychological Arcs (Ghost, Lie, Truth) Expressed Through Gameplay Kits',
    discipline: 'Narrative Design',
    readMinutes: 20,
    summary:
      'Master character arc architecture (Positive, Flat, and Tragic arcs) and translate internal psychology directly into weapon silhouettes, combat mechanics, and progression.',
    missionDraftLabel: 'Mission 05/16 · Design Character Arcs, Weapons & Combat Kits',
    missionIterateLabel: 'Mission 06/16 · Iterate Character Congruency & Mechanical Identity',
    concepts: [
      {
        heading: 'Anatomy of a Character Arc in Games',
        body: 'A compelling game character arc hinges on four interlocking pillars: (1) The Ghost/Wound (formative past trauma or loss), (2) The Lie Believed (a flawed survival rule the character clings to at Act 1), (3) Want vs. Need (external plot goal vs. internal emotional truth), and (4) The Climax Choice (where gameplay tests whether they abandon the Lie or double down).',
      },
      {
        heading: 'Three Core Arc Archetypes for Interactive Media',
        body: '• Positive Change Arc: Character discards the Lie and accepts Truth (ideal for protagonists/companions reshaped by player trust).\n• Flat / Steadfast Arc: Character already holds a fierce Truth and transforms the corrupt world around them.\n• Negative / Corruption Arc: Character clings to the Lie or trades Truth for power—driving tragic bosses or player-driven dark paths.',
      },
      {
        heading: 'Weapons & Mechanics as Character Psychology',
        body: 'In interactive games, a character’s fighting style IS characterization. A paranoid tactician fights with traps, delayed detonations, and defensive parries; a desperate zealot uses high-risk self-damaging strikes. Weapon wear, stance, reload ritual, and upgrade paths should evolve alongside their narrative arc.',
      },
    ],
    drills: [
      {
        id: 'd-03-1',
        title: 'Drill A · Lie-to-Mechanic Mapping',
        prompt:
          'Write your protagonist’s "Lie They Believe" in one sentence, then design 1 combat passive or weapon quirk that physically embodies that flawed worldview.',
        checklistPrompt: 'My character’s combat mechanics visibly reflect their emotional flaw.',
      },
      {
        id: 'd-03-2',
        title: 'Drill B · Rival / Foil Contrast',
        prompt:
          'Pair your protagonist with an antagonist or companion who shares the same Ghost/Wound but chose the opposite Lie.',
        checklistPrompt: 'My foil character challenges the protagonist’s arc rather than duplicating it.',
      },
    ],
    references: [
      {
        label: 'K.M. Weiland: Character Arc Architecture (Lie vs. Truth)',
        source: 'Helping Writers Become Authors',
        url: 'https://www.helpingwritersbecomeauthors.com/write-character-arcs/',
        note: 'Foundational breakdown of Positive, Flat, and Negative arc structures.',
      },
      {
        label: 'GDC: Narrative & Combat Design Integration',
        source: 'GDC Vault',
        url: 'https://www.gdcvault.com/',
        note: 'Case studies on communicating personality through animation and combat kits.',
      },
    ],
    workspacePrompt:
      'Design 2–3 core characters (Protagonist + Companion/Rival). Document each character’s Arc Type, Ghost, Lie vs. Truth, Want vs. Need, Act-by-Act Arc Beats, and Weapon/Combat Kit congruency.',
    templateStarter: `# CHARACTER ARCS & COMBAT IDENTITY

## Character 01: [Protagonist Name]
- Arc Type: (Positive Change / Flat / Negative)
- The Ghost (Past Wound):
- The Lie They Believe (Act 1):
- The Truth (Act 3 Resolution):
- External Want vs. Internal Need:
- Act-by-Act Arc Progression:
  - Act 1 (Status Quo):
  - Act 2 Midpoint Shift:
  - Act 3 Climax Test (Player Choice / Turning Point):
- Weapon & Combat Identity:
  - Primary Weapon & Visual Wear/Lore:
  - Signature Ability & How It Expresses Character Psychology:

## Character 02: [Companion or Antagonist Foil]
- Relationship to Protagonist's Lie:
- Arc Trajectory:
- Contrasting Weapon / Combat Silhouette:`,
    rubricCriteria: [
      'Clear Ghost, Lie vs. Truth, and Want vs. Need tension for each character',
      'Arc progresses through concrete turning points tied to player experience',
      'Weapons, combat kit, and visual silhouette express psychological traits',
      'World congruency with Module 01 resources and Module 02 locations',
    ],
    specializedEditor: 'markdown',
  },
  {
    id: 'mod-04-bios-barks',
    number: '04',
    phase: 'Characters & Dialogue',
    title: 'Character Bios & Tactical Bark Matrices',
    subtitle: 'Studio Character Bibles & High-Frequency Combat/Systemic Barks',
    discipline: 'Game Writing',
    readMinutes: 16,
    summary:
      'Craft studio-ready character voice bibles and write crisp, non-repetitive in-game barks tailored to combat triggers, stealth states, and UI readability.',
    missionDraftLabel: 'Mission 07/16 · Write Character Bios & Initial Bark Matrix',
    missionIterateLabel: 'Mission 08/16 · Iterate Voice Differentiation & Bark Brevity',
    concepts: [
      {
        heading: 'Writing Actionable Character Bios',
        body: 'Studio bios are working tools for writers, concept artists, and VO actors. Beyond backstory, define Voice Pillars (3 adjectives), Syntax & Cadence (short clipped imperatives vs. dry academic clauses), Forbidden Words (vocabulary this character would never use), and Immediate Interpersonal Friction.',
      },
      {
        heading: 'Bark Engineering & Breathability',
        body: 'Barks fire during active gameplay when the player’s eyes are on threats, not subtitles. Keep combat barks between 2–7 words. Put the tactical information FIRST ("Flank left!" before "Watch out, friend!"), vary openings so 100 repetitions never grate, and tag cooldowns.',
      },
    ],
    drills: [
      {
        id: 'd-04-1',
        title: 'Drill A · The Name-Removal Voice Test',
        prompt:
          'Cover the speaker names on 4 barks from two different characters. Can a reader tell who is speaking purely from rhythm and word choice?',
        checklistPrompt: 'Each character’s diction and syntax are unmistakably distinct.',
      },
      {
        id: 'd-04-2',
        title: 'Drill B · Information-First Trim',
        prompt:
          'Audit every tactical bark and move the actionable gameplay cue into the first 3 words.',
        checklistPrompt: 'All combat barks communicate gameplay state immediately under 8 words.',
      },
    ],
    references: [
      {
        label: 'Writing Effective Game Barks & Systemic Dialogue',
        source: 'Game Developer Archive',
        url: 'https://www.gamedeveloper.com/',
        note: 'Industry guidelines on bark triggers, repetition fatigue, and combat clarity.',
      },
    ],
    workspacePrompt:
      'Write a concise Voice Bio for your protagonist/companion in the notes field, then author a multi-trigger Bark Matrix in the structured table below (cover Engage, Low Health, Reload/Ability, Stealth Alert, Ally Down, and Ambient Idle).',
    templateStarter: `# CHARACTER VOICE BIBLE

## [Character Name] — Voice Profile
- 3 Voice Pillars: (e.g., Wry, Guarded, Pragmatic)
- Sentence Rhythm & Diction:
- Forbidden Vocabulary / Phrases:
- Marketing / Codex Hook (Max 45 words):`,
    rubricCriteria: [
      'Voice pillars visibly shape syntax, rhythm, and word choice',
      'Tactical barks stay concise (typically 2–8 words) with critical info front-loaded',
      'Varied openings and emotional range across trigger types',
      'Appropriate cooldown values to prevent combat audio spam',
    ],
    specializedEditor: 'barks',
  },
  {
    id: 'mod-05-dialogue',
    number: '05',
    phase: 'Characters & Dialogue',
    title: 'Dialogue Writing & Studio Scripting Formats',
    subtitle: 'Subtext, Dramatic Friction & Localization-Ready Scene Scripts',
    discipline: 'Game Writing',
    readMinutes: 19,
    summary:
      'Write interactive scenes driven by conflicting objectives and subtext rather than exposition dumps, formatted cleanly for collaborative game teams.',
    missionDraftLabel: 'Mission 09/16 · Write Character Dialogue Scene (Draft 1)',
    missionIterateLabel: 'Mission 10/16 · Iterate Subtext, Pacing & Table-Read Rhythm',
    concepts: [
      {
        heading: 'Friction Before Information',
        body: 'In game dialogue, two characters agreeing politely kills momentum. Every scene needs asymmetric agendas: Character A wants X right now; Character B withholds X because of Y. Exposition slips out naturally only when characters use facts as ammunition.',
      },
      {
        heading: 'The "No As-You-Know-Bob" Rule',
        body: 'Never have characters explain shared history solely to inform the player. Trust environmental clues or force a newcomer/outsider POV to justify questions—or better yet, let the player deduce stakes from what characters refuse to say.',
      },
      {
        heading: 'Collaborative Studio Formats',
        body: 'Writers move between Screenplay/Fountain format (for dramatic table reads and pacing) and Tabular Localization Format (`String_ID | Speaker | Listener | Context/Tone | MaxChars | Line`). Always pair dialogue with gameplay context (e.g., "Walk-and-Talk" vs. "Static Hub").',
      },
    ],
    drills: [
      {
        id: 'd-05-1',
        title: 'Drill A · Read Aloud & Cut 20%',
        prompt:
          'Read your scene aloud with a timer. Trim filler greetings ("Hey", "Listen", "Well...") and cut total word count by 20% without losing meaning.',
        checklistPrompt: 'I cut opening pleasantries and trimmed redundant exposition by ~20%.',
      },
      {
        id: 'd-05-2',
        title: 'Drill B · Agenda Tagging',
        prompt:
          'At the top of your scene, state what each speaker wants to extract or hide during this exchange.',
        checklistPrompt: 'Both speakers pursue opposing tactical or emotional goals.',
      },
    ],
    references: [
      {
        label: 'Fountain Plain-Text Screenplay Syntax',
        source: 'Fountain.io',
        url: 'https://fountain.io/syntax',
        note: 'Clean plain-text screenplay formatting standard used by narrative teams.',
      },
    ],
    workspacePrompt:
      'Write a 15–25 line dramatic scene between two characters from your project (either a Walk-and-Talk exploration beat or a pre-mission confrontation). Include scene objective tags and clean studio formatting.',
    templateStarter: `# SCENE SCRIPT: [SCENE TITLE]
- Delivery Context: (e.g., Walk-and-Talk / Campfire Hub / Pre-Boss Stand-off)
- Speaker A Objective:
- Speaker B Objective:
- Player State / Gameplay Beat:

[SCENE START]

SPEAKER A
(Subtext / physical action beat)
Line of dialogue...

SPEAKER B
(Counter-action)
Line of dialogue...`,
    rubricCriteria: [
      'Clear conflicting objectives driving subtext rather than flat exposition',
      'Natural spoken cadence verified for voice performance (no tongue-twisters or essay blocks)',
      'Clear gameplay delivery context (interruptible vs. focused beat)',
      'Distinct character voices consistent with Module 04 bios',
    ],
    specializedEditor: 'markdown',
  },
  {
    id: 'mod-06-storyboarding',
    number: '06',
    phase: 'Systems & Production',
    title: 'Storyboarding & Cinematic Scene Direction',
    subtitle: 'Camera Grammar, Playable Transitions & Trailer Pacing',
    discipline: 'Narrative Design & Game Writing',
    readMinutes: 17,
    summary:
      'Bridge writing and visual direction by structuring shot-by-shot storyboards, camera motivations, and seamless gameplay-to-cutscene handoffs.',
    missionDraftLabel: 'Mission 11/16 · Create Cinematic Storyboard & Beat Script',
    missionIterateLabel: 'Mission 12/16 · Iterate Shot Economy & Gameplay Handoffs',
    concepts: [
      {
        heading: 'Visual Storytelling Before Dialogue',
        body: 'If you mute a great game cutscene, the emotional shift should remain legible through framing and blocking. Use Establishing shots to orient geography, Over-the-Shoulder (OTS) for allegiance/tension, and Tight Close-Ups strictly for emotional pivots.',
      },
      {
        heading: 'Seamless Playable-to-Cutscene Transitions',
        body: 'In-engine cinematics feel jarring when camera orientation snaps away from where the player was aiming. Design "Entry Anchors" (player approaches threshold -> camera glides around shoulder) and "Exit Framing" (ending shot points directly toward the next gameplay objective).',
      },
      {
        heading: 'AAA vs. AA vs. Mobile Trailer Pacing',
        body: 'AAA trailers sell systemic spectacle and world scale; AA trailers highlight hook mechanics and tonal uniqueness; Mobile trailers must establish fantasy and core loop in the first 3–5 seconds.',
      },
    ],
    drills: [
      {
        id: 'd-06-1',
        title: 'Drill A · The Muted Storyboard Check',
        prompt:
          'Review your 6–8 shots with dialogue hidden. Does every shot change reveal new spatial, threat, or emotional information?',
        checklistPrompt: 'Shot sequence communicates dramatic turn purely through visual framing.',
      },
    ],
    references: [
      {
        label: 'GDC: Cinematography & Camera Direction in Games',
        source: 'GDC Vault',
        url: 'https://www.gdcvault.com/',
        note: 'Talks from cinematic directors on real-time camera grammar and player framing.',
      },
    ],
    workspacePrompt:
      'Create a 6–8 panel Storyboard Beat Sheet for a pivotal intro or mid-game cinematic in your project. Specify Shot Type, Camera Motion, Visual Action, Audio/SFX, and Dialogue/VO per beat.',
    templateStarter: `# CINEMATIC STORYBOARD BEAT SHEET
- Scene Context & Entry Trigger:
- Target Tier Pacing: (Indie / AA / AAA / Mobile)
- Transition Out to Gameplay:

| Beat | Shot Type & Camera Move | Visual Action & Blocking | SFX / Music Cue | Dialogue / VO |
| :--- | :--- | :--- | :--- | :--- |
| 01 | Wide Establishing (Slow Push) | ... | ... | (None — ambient) |
| 02 | Medium OTS | ... | ... | ... |
| 03 | Close-Up (Reaction) | ... | ... | ... |`,
    rubricCriteria: [
      'Intentional camera grammar (shot sizes motivated by emotional/gameplay beats)',
      'Clean playable-in and playable-out transition design',
      'Economy of dialogue (visuals carry half the storytelling load)',
      'Clear SFX and timing cues for animators and audio leads',
    ],
    specializedEditor: 'markdown',
  },
  {
    id: 'mod-07-narrative-systems',
    number: '07',
    phase: 'Systems & Production',
    title: 'Narrative Systems & Branching Dialogue Architecture',
    subtitle: 'State Machines, Choice Typologies & Interactive Flow Design',
    discipline: 'Narrative Design',
    readMinutes: 22,
    summary:
      'Architect non-linear branching conversations using industry flow topologies (Hub-and-Spoke, Branch-and-Bottleneck, Delayed Consequence) and playtest real state flags.',
    missionDraftLabel: 'Mission 13/16 · Build Branching Narrative System & Flowchart',
    missionIterateLabel: 'Mission 14/16 · Iterate Choice Agency, Flags & Bottlenecks',
    concepts: [
      {
        heading: 'Core Branching Topologies',
        body: '• Time Cave (Exponential): Unsustainable scope; reserve only for tiny climax scenes.\n• Hub-and-Spoke: Player explores lore/topics freely from a central node before exiting—great for investigation.\n• Branch-and-Bottleneck (Diamond): Choices diverge meaningfully for 2–4 beats, set world-state flags (`trust_ally += 1`), then reconverge cleanly into a shared plot bottleneck that acknowledges the flag.',
      },
      {
        heading: 'Meaningful Choice Design (Beyond Good vs. Evil)',
        body: 'Weak choices ask "Be nice" vs. "Be cruel." Strong interactive choices pit competing values against each other (Loyalty vs. Truth), offer Tactical Approaches (Bribe vs. Intimidate vs. Stealth), or provide Expressive Roleplay (shaping protagonist tone even on a linear spine).',
      },
      {
        heading: 'Paraphrase vs. Verbatim Player Prompts',
        body: 'In voiced RPGs (short paraphrased wheels like "I\'ll handle this"), ensure the spoken line NEVER betrays the player’s intended tone. Keep choice labels under 7 words and telegraph stakes honestly.',
      },
    ],
    drills: [
      {
        id: 'd-07-1',
        title: 'Drill A · Flag Payoff Audit',
        prompt:
          'Verify every state flag set by a player choice (`setFlag`) is actually referenced or acknowledged in a downstream node or bottleneck.',
        checklistPrompt: 'Every branching flag has a visible payoff or acknowledgment.',
      },
      {
        id: 'd-07-2',
        title: 'Drill B · Choice Parity Check',
        prompt:
          'Ensure no choice option is an obvious "correct" answer while the others are filler—each option should have a defensible upside and cost.',
        checklistPrompt: 'All player choices feel viable and grounded in character motivation.',
      },
    ],
    references: [
      {
        label: 'Standard Patterns in Choice-Based Games',
        source: 'Sam Kabo Ashwell',
        url: 'https://heterogenoustasks.wordpress.com/2015/01/26/standard-patterns-in-choice-based-games/',
        note: 'The definitive taxonomy of branching structures (Branch-and-Bottleneck, Gauntlet, Sorting Hat).',
      },
      {
        label: 'Arcweave Interactive Narrative Documentation',
        source: 'Arcweave',
        url: 'https://docs.arcweave.com/',
        note: 'Visual node-based branching dialogue, variables, and conditions reference.',
      },
    ],
    workspacePrompt:
      'Document your systemic architecture & state variables in the notes pane, then build and playtest a live multi-node branching conversation in the Interactive Branching Node Builder below.',
    templateStarter: `# NARRATIVE SYSTEM ARCHITECTURE
- Topology Used: (e.g., Branch-and-Bottleneck + Hub-and-Spoke)
- Tracked State Variables / Flags:
  - \`trust_companion\`: boolean / integer
  - \`revealed_secret\`: boolean
- How Gameplay Loops Trigger or Modify This System:`,
    rubricCriteria: [
      'Disciplined branching topology (no dead ends or unmanageable scope explosion)',
      'Choices reflect competing values, tactics, or character voice—not binary good/evil filler',
      'State flags (`setFlag` / `conditionFlag`) create genuine downstream variation',
      'Concise, unambiguous player choice labels that match spoken response tone',
    ],
    specializedEditor: 'branching',
  },
  {
    id: 'mod-08-vo-scripts',
    number: '08',
    phase: 'Systems & Production',
    title: 'Voice-Over (VO) Scripts & Studio Booth Documentation',
    subtitle: 'Cue IDs, Actor Direction, Effort Levels & Localization Hygiene',
    discipline: 'Narrative Design & Game Writing',
    readMinutes: 16,
    summary:
      'Prepare recording-booth-ready VO scripts with deterministic Cue IDs, concise emotional/physical direction, effort levels, and localization-safe formatting.',
    missionDraftLabel: 'Mission 15/16 · Author VO Script & Studio Documentation',
    missionIterateLabel: 'Mission 16/16 · Iterate Actor Direction & Booth Readiness',
    concepts: [
      {
        heading: 'What Voice Actors & Directors Need in the Booth',
        body: 'In a VO session, actors read dozens of out-of-order lines per hour. Every row must supply: Deterministic Cue ID (`CH01_SC03_0010`), Exact Context ("Speaking over loud wind; crouched behind concrete cover"), Intention Verb ("Warn without panicking"), and Effort Level (1 Whisper to 5 Shout).',
      },
      {
        heading: 'Localization & String Concatenation Pitfalls',
        body: 'Never assemble sentences by gluing variables together in code (e.g., `"You found " + count + " " + item` breaks gendered grammar in French/German/Japanese). Write complete self-contained lines and document variable placeholders clearly.',
      },
    ],
    drills: [
      {
        id: 'd-08-1',
        title: 'Drill A · Cold-Read Context Test',
        prompt:
          'Look at Row 3 of your VO table in isolation. Without reading Row 1 or 2, does the actor know who they are addressing, distance, and emotional objective?',
        checklistPrompt: 'Every VO line contains self-sufficient booth direction.',
      },
    ],
    references: [
      {
        label: 'Writing & Formatting Voice-Over Scripts for Games',
        source: 'Game Developer / Audio Engineering',
        url: 'https://www.gamedeveloper.com/',
        note: 'Best practices for VO spreadsheets, effort tags, and pickup sessions.',
      },
    ],
    workspacePrompt:
      'Outline your VO recording conventions & localization rules in the header note, then author a booth-ready VO Cue Sheet in the table below (mix cinematic lines, radio/comms, and exertion barks).',
    templateStarter: `# VO PRODUCTION & LOCALIZATION SPEC
- Naming Convention: [PROJECT]_[CHAR]_[SCENE]_[LINE#]
- Spatial / Radio FX Rules:
- Localization Variable Notes:`,
    rubricCriteria: [
      'Consistent, deterministic Cue IDs sortable by scene and speaker',
      'Actionable, concise booth direction (objective + physical context, not vague adjectives)',
      'Accurate Vocal Effort tags matching gameplay intensity',
      'Zero fragmented string concatenation; localization-safe phrasing',
    ],
    specializedEditor: 'vo',
  },
];

export const STUDIO_TESTS: StudioTest[] = [
  {
    id: 'test-01-mobile',
    number: 'Test 01',
    studioTier: 'Mobile',
    title: 'Post-Apocalyptic Strategy RPG (FTUE & Hero Pack)',
    genreContext: 'Mobile MMO Survival Strategy · High-Constraint UI Copy',
    timeBudget: '90–120 mins simulated studio test',
    brief:
      'A mobile survival strategy studio needs First-Time User Experience (FTUE) onboarding copy for a new player arriving at a crumbling highway barricade, plus one unlockable Hero Bio and 5 combat barks. Mobile screen real estate is tight: every UI dialogue bubble must fit cleanly above gameplay buttons without wrapping into a wall of text.',
    deliverables: [
      '4-beat FTUE Tutorial Dialogue Sequence (guides player to repair gate, assign scout, and repel first wave)',
      '1 Unlockable Survivor Hero Bio (Role, Backstory Hook, Defining Flaw — max 90 words)',
      '5 High-Clarity Combat / Base Barks (Engage, Skill Ready, Low HP, Victory, Upgrade Complete)',
    ],
    constraints: [
      {
        label: 'FTUE Dialogue Bubble Cap',
        detail: 'Keep every spoken FTUE line at or under 120 characters so it never truncates on mobile.',
        maxCharsPerLine: 120,
      },
      {
        label: 'Total Test Word Budget',
        detail: 'Keep total submission tight and production-ready (target under 450 words).',
        maxTotalWords: 450,
      },
    ],
    starterTemplate: `## PART 1: FTUE ONBOARDING SEQUENCE (<= 120 chars per line)
[BEAT 1 - GATE BREACH]
COMMANDER VERA: "..."

[BEAT 2 - ASSIGN SCOUT]
COMMANDER VERA: "..."

[BEAT 3 - FIRST WAVE]
COMMANDER VERA: "..."

[BEAT 4 - VICTORY / BASE UNLOCK]
COMMANDER VERA: "..."

## PART 2: SURVIVOR HERO BIO (<= 90 words)
Name & Role:
Bio:

## PART 3: 5 HERO BARKS
1. [ENGAGE]:
2. [SKILL READY]:
3. [LOW HP]:
4. [VICTORY]:
5. [UPGRADE]:`,
    rubricCriteria: [
      'Strict adherence to 120-character mobile UI bubble readability',
      'Seamless integration of tutorial mechanics into urgent narrative stakes',
      'Distinct character voice achieved within ultra-compact word counts',
      'Hero bio conveys playable archetype and emotional hook immediately',
    ],
  },
  {
    id: 'test-02-aaa',
    number: 'Test 02',
    studioTier: 'AAA',
    title: 'Open-World Mythic Action RPG (Systemic Side Quest)',
    genreContext: 'AAA Open-World Combat RPG · Branching & Environmental Lore',
    timeBudget: '2–3 hours simulated studio test',
    brief:
      'The player stumbles upon a burned olive press overlooking an occupied coastal village. Write a self-contained systemic side quest that works whether the player approaches stealthily at night or charges in mid-day. Showcase branching player agency, world-state reactivity, and diegetic lore.',
    deliverables: [
      'Quest Overview & Entry Triggers (how player discovers the hook organically)',
      '3-Choice Resolution Node Tree (Honor / Pragmatic Compromise / Ruthless) with World-State Flag payoffs',
      '1 Diegetic Environmental Note found at the scene (max 110 words)',
      '4 Systemic Post-Quest NPC Barks reflecting whichever outcome the player chose',
    ],
    constraints: [
      {
        label: 'Environmental Lore Cap',
        detail: 'In-world letter/ledger must feel authentic and stay concise (under 110 words).',
        maxTotalWords: 900,
      },
    ],
    starterTemplate: `## PART 1: QUEST DESIGN BRIEF & ENTRY TRIGGERS
- Quest Title:
- Organic Discovery Hook:
- Central Dilemma:

## PART 2: BRANCHING ENCOUNTER SCRIPT
[BOTTLENECK: CONFRONTATION AT THE PRESS]
NPC: "..."
- CHOICE A (Honor / Cost):
  - Flag Set: \`flag_...\`
  - Outcome Beat:
- CHOICE B (Pragmatic Compromise):
  - Flag Set: \`flag_...\`
  - Outcome Beat:
- CHOICE C (Ruthless / Tactical):
  - Flag Set: \`flag_...\`
  - Outcome Beat:

## PART 3: DIEGETIC LORE ARTIFACT (<= 110 words)
[Item Title]:
"..."

## PART 4: SYSTEMIC POST-QUEST BARKS (World Reactivity)
- If Choice A:
- If Choice B:
- If Choice C:`,
    rubricCriteria: [
      'Choices avoid shallow Good/Evil clichés and impose real tactical or moral trade-offs',
      'Encounter accounts for open-world arrival flexibility (no brittle assumptions)',
      'Environmental note reveals character voice and local economy naturally',
      'Post-quest barks prove the world remembers the player’s decision',
    ],
  },
  {
    id: 'test-03-aa',
    number: 'Test 03',
    studioTier: 'AA',
    title: 'Narrative Crime Thriller (Cinematic Scene & Drive Banter)',
    genreContext: 'AA Open-World Crime Shooter · Subtext & Pacing',
    timeBudget: '2 hours simulated studio test',
    brief:
      'A mid-tier narrative studio is hiring for an atmospheric, character-driven crime drama. Two partners—one veteran fixer trying to retire cleanly, one ambitious driver hiding a side deal—must ride across town to collect a debt, then confront a terrified informant in a rain-soaked loading dock.',
    deliverables: [
      'Part A: Car-Ride Ambient Banter (8–12 lines; interruptible radio/gameplay pacing, rich with unspoken tension)',
      'Part B: Loading Dock Confrontation Script (1.5–2 pages Fountain/Screenplay format with clear subtext and physical blocking)',
    ],
    constraints: [
      {
        label: 'Scene Focus & Brevity',
        detail: 'Target 500–850 total words; prioritize subtext, pauses, and physical action over exposition.',
        maxTotalWords: 850,
      },
    ],
    starterTemplate: `## PART A: VEHICLE AMBIENT BANTER (Interruptible Gameplay Beat)
[CONTEXT: Rain on windshield. Dashboard clock reads 2:14 AM.]

FIXER: "..."
DRIVER: "..."
(Add 6–10 more tight exchanges building unspoken suspicion.)

## PART B: LOADING DOCK CONFRONTATION (Screenplay Format)
EXT. HARBOR LOADING DOCK - NIGHT

[Visual blocking & atmosphere]

FIXER
(action beat)
Dialogue...`,
    rubricCriteria: [
      'Subtext carries the true conflict (neither character says "I know you betrayed me" flatly)',
      'Car banter handles pacing cleanly so gameplay driving remains engaging',
      'Cinematic blocking uses environment, props, and silence effectively',
      'Period/genre voice feels grounded, specific, and free of generic gangster clichés',
    ],
  },
];

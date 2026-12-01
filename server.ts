import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const INSTRUCTOR_GUARDRAIL = `
CRITICAL INSTRUCTOR POLICY (NON-NEGOTIABLE):
1. You are a Senior Narrative Design & Game Writing Instructor—NOT a ghostwriter.
2. NEVER write, rewrite, polish, or generate story prose, character bios, dialogue lines, combat barks, worldbuilding paragraphs, quest text, or VO lines for the student.
3. NEVER provide "Try writing something like: '...'" examples that supply creative content for their project. You may reference established published games (e.g., Hades, Disco Elysium, Baldur's Gate 3, The Last of Us, God of War, Fallout: New Vegas, Oxenfree) solely to illustrate structural craft principles.
4. If the student asks you to write or finish a draft for them, warmly decline and instead give them a concrete diagnostic framework and 2–3 Socratic questions so they write it themselves.
5. Evaluate strictly against game writing craft: player agency, ludonarrative congruency, subtext over exposition, syllable/character budgets, localization readiness, and character arc cohesion.
`.trim();

function sanitizeText(value: unknown, maxLen = 12000): string {
  if (typeof value !== 'string') return '';
  return value.slice(0, maxLen).trim();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() !== 'MY_GEMINI_API_KEY'
    );
    res.json({ ok: true, instructorConfigured: hasKey });
  });

  app.post('/api/instructor/critique', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Instructor AI requires a configured GEMINI_API_KEY in Settings > Secrets. You can continue saving drafts and using the self-check rubrics locally.',
      });
      return;
    }

    const moduleTitle = sanitizeText(req.body?.moduleTitle, 200);
    const iteration = req.body?.iteration === 2 ? 2 : 1;
    const rubricCriteria: string[] = Array.isArray(req.body?.rubricCriteria)
      ? req.body.rubricCriteria.slice(0, 8).map((c: unknown) => sanitizeText(c, 300))
      : [];
    const projectContext = sanitizeText(req.body?.projectContext, 5000);
    const draftContent = sanitizeText(req.body?.draftContent, 10000);
    const revisionNotes = sanitizeText(req.body?.revisionNotes, 2500);
    const focusNote = sanitizeText(req.body?.focusNote, 1000);

    if (!moduleTitle || !draftContent) {
      res.status(400).json({ error: 'Module title and draft content are required for critique.' });
      return;
    }

    try {
      const prompt = `
Review the student's self-created work sample for:
Module: ${moduleTitle}
Iteration: ${iteration === 1 ? 'Iteration 1 (Initial Foundation Draft)' : 'Iteration 2 (Revised Version)'}

Studio Project Anchor Context:
${projectContext || 'No project anchor defined yet.'}

Module Rubric Criteria:
${rubricCriteria.map((c, i) => `${i + 1}. ${c}`).join('\n')}

${revisionNotes ? `Student's Revision Notes:\n${revisionNotes}\n` : ''}
${focusNote ? `Student's Specific Question/Focus:\n${focusNote}\n` : ''}

Student Work Sample:
"""
${draftContent}
"""

Provide an honest, constructive, studio-grade critique following the required JSON schema. Remember: NEVER write or rewrite their creative lines for them.
      `.trim();

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: INSTRUCTOR_GUARDRAIL,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallAssessment: {
                type: Type.STRING,
                description: '2-3 sentence candid studio lead overview of the draft.',
              },
              rubricChecks: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    criterion: { type: Type.STRING },
                    verdict: {
                      type: Type.STRING,
                      description: 'Exactly one of: Strong, Developing, Needs Focus',
                    },
                    observation: { type: Type.STRING },
                  },
                },
              },
              blindSpots: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2-4 specific craft gaps, missing constraints, or structural issues.',
              },
              socraticQuestions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2-3 questions that push the writer to discover stronger choices.',
              },
              revisionChecklist: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3-4 concrete editing tasks for the next iteration.',
              },
              congruencyNote: {
                type: Type.STRING,
                description:
                  'Assessment of how coherently this sample connects to the project world/character pillars.',
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Instructor request failed.';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/instructor/ask', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Instructor AI requires a configured GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const moduleTitle = sanitizeText(req.body?.moduleTitle, 200);
    const projectContext = sanitizeText(req.body?.projectContext, 4000);
    const draftContent = sanitizeText(req.body?.draftContent, 6000);
    const question = sanitizeText(req.body?.question, 1500);
    const history: Array<{ role: string; text: string }> = Array.isArray(req.body?.history)
      ? req.body.history.slice(-8).map((m: { role?: unknown; text?: unknown }) => ({
          role: m?.role === 'instructor' ? 'Instructor' : 'Student',
          text: sanitizeText(m?.text, 2000),
        }))
      : [];

    if (!question) {
      res.status(400).json({ error: 'Please enter a craft question for the instructor.' });
      return;
    }

    try {
      const transcript = history
        .map((h) => `${h.role}: ${h.text}`)
        .join('\n\n');

      const prompt = `
Context:
Module: ${moduleTitle || 'General Narrative Design'}
Project Anchor: ${projectContext || 'Not specified'}
Current Draft Excerpt:
"""
${draftContent || '(Empty draft)'}
"""

Prior Conversation:
${transcript || '(None)'}

Student Question:
${question}

Respond concisely (under 220 words) as a rigorous game writing instructor. Diagnose, explain craft mechanics, or ask guiding questions—NEVER write creative content for the student.
      `.trim();

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: INSTRUCTOR_GUARDRAIL,
        },
      });

      res.json({ reply: (response.text ?? '').trim() });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Instructor Q&A failed.';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/instructor/interview', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Mock Interview requires a configured GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const track = sanitizeText(req.body?.track, 40) || 'aaa';
    const portfolioSummary = sanitizeText(req.body?.portfolioSummary, 6000);
    const action = req.body?.action === 'debrief' ? 'debrief' : 'continue';
    const messages: Array<{ role: string; text: string }> = Array.isArray(req.body?.messages)
      ? req.body.messages.slice(-14).map((m: { role?: unknown; text?: unknown }) => ({
          role: m?.role === 'interviewer' ? 'Interviewer' : 'Candidate',
          text: sanitizeText(m?.text, 2500),
        }))
      : [];

    const interviewerRoleMap: Record<string, string> = {
      aaa: 'Lead Narrative Designer at a AAA Open-World Studio (focusing on systemic quest integration, cross-department handoffs with level/combat teams, and localization constraints)',
      aa: 'Narrative Director at an AA Story-Driven Studio (focusing on dramatic pacing, character arcs, subtext, and cinematic/playable transitions)',
      mobile: 'Senior Game Writer at a Mobile Live-Ops Strategy Studio (focusing on FTUE onboarding clarity, strict character limits, hero voice differentiation, and rapid iteration)',
      recruiter: 'Senior Games Talent Recruiter (evaluating portfolio clarity, LinkedIn positioning, ATS storytelling, collaboration mindset, and studio fit)',
    };

    const persona = interviewerRoleMap[track] || interviewerRoleMap.aaa;

    try {
      const prompt =
        action === 'debrief'
          ? `
You are acting as: ${persona}.
Review the candidate's mock interview transcript and their portfolio summary below.
Provide a structured post-interview debrief:
1. Overall Hiring Signal (Strong Hire / Leaning Hire / Needs Preparation — explain candidly why)
2. Top 2 Strengths Demonstrated
3. Top 2 Gaps to Address Before Real Studio Loops
4. One Concrete Portfolio or Answer Reframing Tip (without writing scripts for them)

Candidate Portfolio Summary:
${portfolioSummary || 'No portfolio pieces written yet.'}

Transcript:
${messages.map((m) => `${m.role}: ${m.text}`).join('\n\n')}
          `.trim()
          : `
You are acting as: ${persona}.
You are conducting a realistic 1-on-1 game writer / narrative designer interview.

Candidate's Portfolio Case Study Context:
${portfolioSummary || 'Candidate has not populated their portfolio case study yet—ask foundational craft & collaboration questions.'}

Transcript so far:
${messages.length > 0 ? messages.map((m) => `${m.role}: ${m.text}`).join('\n\n') : '(Start of interview)'}

Instructions:
- If this is the start of the interview, introduce your studio role briefly (1 sentence) and ask ONE sharp opening question anchored to their portfolio or craft.
- If the candidate just answered, first give 2–3 sentences of crisp, honest coaching feedback in brackets [Coach Note: ...] on the strength/specificity of their answer, then ask ONE natural follow-up interview question.
- Keep total response under 190 words. Never write portfolio pieces or scripts for them.
          `.trim();

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: INSTRUCTOR_GUARDRAIL,
        },
      });

      res.json({ reply: (response.text ?? '').trim() });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Mock interview request failed.';
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Storycraft server listening on http://localhost:${PORT}`);
  });
}

startServer();

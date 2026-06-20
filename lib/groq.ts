interface GenerateParams {
  subject: string;
  topics: string;
  examDate: string;
  daysUntilExam: number;
}

interface GeneratedPlan {
  days: {
    day: number;
    date: string;
    focus: string;
    tasks: string[];
    durationMinutes: number;
  }[];
  tips: string[];
}

const SYSTEM_PROMPT = `You are a study planning assistant. Respond with valid JSON only — no markdown, no commentary outside the object. Match exactly this shape:
{
  "days": [
    { "day": number, "date": "YYYY-MM-DD", "focus": string, "tasks": string[], "durationMinutes": number }
  ],
  "tips": string[]
}`;

export async function generateStudyPlan({
  subject,
  topics,
  examDate,
  daysUntilExam,
}: GenerateParams): Promise<GeneratedPlan> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not set. Add it to .env.local.');
  }

  const model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';
  // Cap the schedule length so long lead times still produce a readable,
  // well-paced plan instead of one row per day for a six-month gap.
  const planLength = Math.min(Math.max(daysUntilExam, 1), 21);

  const userPrompt = `Subject: ${subject}
Topics to cover: ${topics}
Exam date: ${examDate}
Days available before the exam: ${daysUntilExam}

Build a ${planLength}-day study schedule that spreads the listed topics across the available days in a sensible order (foundational topics first, harder or higher-weight topics get more time), ending with a light review day right before the exam if the timeline allows it. Each day needs 2-4 concrete, specific tasks (not vague advice) and a realistic durationMinutes for that day's study time, between 30 and 180. Also include 3-5 short, practical exam-prep tips for this subject. Count the "date" field forward from tomorrow using YYYY-MM-DD format.`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.5,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`The AI model could not be reached (${response.status}): ${text.slice(0, 200)}`);
  }

  const data = await response.json();
  const raw = data?.choices?.[0]?.message?.content;
  if (!raw) {
    throw new Error('The AI model returned an empty response.');
  }

  let parsed: any;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('The AI model returned a plan that could not be read. Try generating again.');
  }

  if (!Array.isArray(parsed.days) || parsed.days.length === 0) {
    throw new Error('The AI model returned an incomplete study plan. Try generating again.');
  }

  return {
    days: parsed.days,
    tips: Array.isArray(parsed.tips) ? parsed.tips : [],
  };
}

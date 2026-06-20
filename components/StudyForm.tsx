'use client';

import { useState } from 'react';
import type { StudyPlanRecord } from '@/types';
import { todayISO, daysUntil } from '@/lib/date';

export default function StudyForm({
  onGenerated,
}: {
  onGenerated: (plan: StudyPlanRecord) => void;
}) {
  const [subject, setSubject] = useState('');
  const [topics, setTopics] = useState('');
  const [examDate, setExamDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!subject.trim() || !topics.trim() || !examDate) {
      setError('Fill in the subject, topics, and exam date before generating a plan.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, topics, examDate }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Could not generate a plan. Try again.');
      }

      onGenerated(data.plan);
      setSubject('');
      setTopics('');
      setExamDate('');
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  const remaining = examDate ? daysUntil(examDate) : null;

  return (
    <div className="panel rounded-2xl p-7 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-indigo mb-1.5">New session</p>
          <h2 className="font-display text-lg font-semibold text-text">Build a study plan</h2>
        </div>
        {remaining !== null && (
          <span className="font-mono text-[11px] uppercase tracking-wider rounded-full border border-edge bg-surfacealt px-3 py-1.5 text-subtext">
            {remaining < 0 ? 'date passed' : remaining === 0 ? 'exam today' : `${remaining}d out`}
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label htmlFor="subject" className="block font-mono text-xs uppercase tracking-wider text-subtext mb-2">
            Subject
          </label>
          <input
            id="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Organic Chemistry"
            className="w-full rounded-lg border border-edge bg-surfacealt px-4 py-2.5 text-sm text-text placeholder:text-subtext/50 focus:outline-none focus:ring-2 focus:ring-indigo focus:border-indigo transition"
          />
        </div>

        <div>
          <label htmlFor="topics" className="block font-mono text-xs uppercase tracking-wider text-subtext mb-2">
            Topics <span className="text-subtext/60">(comma separated)</span>
          </label>
          <textarea
            id="topics"
            value={topics}
            onChange={(e) => setTopics(e.target.value)}
            rows={3}
            placeholder="Reaction mechanisms, stereochemistry, spectroscopy"
            className="w-full resize-none rounded-lg border border-edge bg-surfacealt px-4 py-2.5 text-sm text-text placeholder:text-subtext/50 focus:outline-none focus:ring-2 focus:ring-indigo focus:border-indigo transition"
          />
        </div>

        <div>
          <label htmlFor="examDate" className="block font-mono text-xs uppercase tracking-wider text-subtext mb-2">
            Exam date
          </label>
          <input
            id="examDate"
            type="date"
            min={todayISO()}
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="w-full rounded-lg border border-edge bg-surfacealt px-4 py-2.5 text-sm text-text focus:outline-none focus:ring-2 focus:ring-indigo focus:border-indigo transition"
          />
        </div>

        {error && (
          <p className="rounded-lg border border-coral/30 bg-coral/10 px-3 py-2 text-sm text-coral">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-indigo py-3 font-mono text-xs uppercase tracking-wider text-void font-medium transition hover:bg-indigo/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Building your plan…' : 'Generate study plan'}
        </button>
      </form>
    </div>
  );
}

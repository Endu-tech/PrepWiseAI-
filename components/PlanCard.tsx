'use client';

import { useState } from 'react';
import type { StudyPlanRecord } from '@/types';
import { formatDate, daysUntil } from '@/lib/date';
import CountdownRing from './CountdownRing';
import ScheduleView from './ScheduleView';

export default function PlanCard({
  plan,
  onDelete,
}: {
  plan: StudyPlanRecord;
  onDelete: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      await onDelete(plan.id);
    } finally {
      setDeleting(false);
    }
  }

  const topicChips = plan.topics
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const daysLeft = daysUntil(plan.exam_date);
  const totalDays = plan.plan?.days?.length || 1;

  return (
    <div className="panel rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-text">{plan.subject}</h3>
          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-subtext">
            Exam · {formatDate(plan.exam_date)}
          </p>
        </div>
        <CountdownRing daysLeft={daysLeft} totalDays={totalDays} size={72} />
      </div>

      {topicChips.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {topicChips.map((topic, i) => (
            <span
              key={i}
              className="rounded-full border border-edge bg-surfacealt px-2.5 py-1 text-xs text-subtext"
            >
              {topic}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-center gap-4 pill-divider pt-4">
        <button
          onClick={() => setExpanded((v) => !v)}
          className="font-mono text-xs uppercase tracking-wider text-teal hover:text-teal/80 transition"
        >
          {expanded ? 'Hide schedule' : 'View schedule'}
        </button>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="font-mono text-xs uppercase tracking-wider text-coral hover:text-coral/80 transition disabled:opacity-50"
        >
          {deleting ? 'Deleting…' : 'Delete'}
        </button>
      </div>

      {expanded && (
        <div className="mt-5">
          <ScheduleView plan={plan.plan} />
        </div>
      )}
    </div>
  );
}

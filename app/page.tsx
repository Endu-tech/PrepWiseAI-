'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { StudyPlanRecord } from '@/types';
import StudyForm from '@/components/StudyForm';
import ScheduleView from '@/components/ScheduleView';
import CountdownRing from '@/components/CountdownRing';
import { daysUntil, formatDate } from '@/lib/date';

export default function HomePage() {
  const [latest, setLatest] = useState<StudyPlanRecord | null>(null);

  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo mb-3">Study scheduler</p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-text mb-3">
        Map your remaining time onto a real schedule.
      </h1>
      <p className="max-w-lg text-sm leading-relaxed text-subtext mb-10">
        Enter a subject, the topics you need to cover, and your exam date.
        The scheduler lays out a focused plan for each remaining day and
        keeps a running readout of how much time you have left.
      </p>

      <StudyForm onGenerated={setLatest} />

      {latest && (
        <section className="mt-12">
          <div className="panel rounded-2xl p-6 sm:p-7 flex flex-wrap items-center justify-between gap-6 mb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-subtext mb-1">
                Plan generated
              </p>
              <h2 className="font-display text-xl font-semibold text-text">{latest.subject}</h2>
              <p className="mt-1 text-sm text-subtext">Exam on {formatDate(latest.exam_date)}</p>
            </div>
            <CountdownRing
              daysLeft={daysUntil(latest.exam_date)}
              totalDays={latest.plan.days.length || 1}
              size={88}
            />
          </div>

          <div className="flex items-center justify-between mb-5">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-subtext">Schedule</h3>
            <Link href="/plans" className="font-mono text-xs uppercase tracking-wider text-teal hover:text-teal/80 transition">
              See all saved plans →
            </Link>
          </div>

          <ScheduleView plan={latest.plan} />
        </section>
      )}
    </main>
  );
}

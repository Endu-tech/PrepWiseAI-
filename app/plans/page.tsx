'use client';

import { useEffect, useState } from 'react';
import type { StudyPlanRecord } from '@/types';
import PlanCard from '@/components/PlanCard';
import EmptyState from '@/components/EmptyState';

export default function PlansPage() {
  const [plans, setPlans] = useState<StudyPlanRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPlans();
  }, []);

  async function loadPlans() {
    setError(null);
    try {
      const res = await fetch('/api/plans');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not load saved plans.');
      setPlans(data.plans);
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
      setPlans([]);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch('/api/plans', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setPlans((prev) => (prev ? prev.filter((p) => p.id !== id) : prev));
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo mb-3">Archive</p>
      <h1 className="font-display text-3xl font-semibold text-text mb-1">My plans</h1>
      <p className="text-sm text-subtext mb-9">Every study schedule you&apos;ve generated, kept in one place.</p>

      {error && (
        <p className="mb-6 rounded-lg border border-coral/30 bg-coral/10 px-3 py-2 text-sm text-coral">
          {error}
        </p>
      )}

      {plans === null && (
        <p className="font-mono text-xs uppercase tracking-wider text-subtext">Loading saved plans…</p>
      )}

      {plans !== null && plans.length === 0 && !error && (
        <EmptyState
          title="No plans yet"
          subtitle="Generate your first study plan and it will show up here."
          actionLabel="Create a plan"
          actionHref="/"
        />
      )}

      {plans && plans.length > 0 && (
        <div className="space-y-4">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </main>
  );
}

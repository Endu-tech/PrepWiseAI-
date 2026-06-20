import type { StudyPlanContent } from '@/types';
import { formatDate } from '@/lib/date';

export default function ScheduleView({ plan }: { plan: StudyPlanContent }) {
  return (
    <div className="space-y-8">
      <ol className="relative space-y-6 border-l border-edge pl-8">
        {plan.days.map((day) => (
          <li key={day.day} className="relative">
            <span className="absolute -left-[37px] top-1 h-3 w-3 rounded-full border-2 border-indigo bg-void" />
            <div className="panel rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h3 className="font-display text-base font-semibold text-text">
                  Day {day.day} · {day.focus}
                </h3>
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-subtext">
                  <span>{formatDate(day.date)}</span>
                  <span className="text-teal">{day.durationMinutes} min</span>
                </div>
              </div>
              <ul className="space-y-1.5">
                {day.tasks.map((task, i) => (
                  <li key={i} className="flex gap-2 text-sm text-subtext leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      {plan.tips.length > 0 && (
        <div className="panel rounded-xl p-5 sm:p-6">
          <h3 className="font-display text-base font-semibold text-text mb-3">Tips for this subject</h3>
          <ul className="space-y-1.5">
            {plan.tips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-sm text-subtext leading-relaxed">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

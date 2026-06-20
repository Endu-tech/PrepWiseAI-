import Link from 'next/link';

export default function EmptyState({
  title,
  subtitle,
  actionLabel,
  actionHref,
}: {
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="panel rounded-2xl flex flex-col items-center gap-4 px-8 py-16 text-center">
      <h2 className="font-display text-xl font-semibold text-text">{title}</h2>
      <p className="max-w-sm text-sm text-subtext">{subtitle}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-2 rounded-lg bg-indigo px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-void font-medium transition hover:bg-indigo/90"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

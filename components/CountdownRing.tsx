'use client';

export default function CountdownRing({
  daysLeft,
  totalDays,
  size = 96,
}: {
  daysLeft: number;
  totalDays: number;
  size?: number;
}) {
  const radius = size / 2 - 8;
  const circumference = 2 * Math.PI * radius;

  const elapsed = Math.min(Math.max(totalDays - daysLeft, 0), totalDays);
  const percent = totalDays > 0 ? elapsed / totalDays : 0;
  const offset = circumference * (1 - percent);

  let stroke = '#3FD8C0';
  if (daysLeft <= 1) stroke = '#FF6B57';
  else if (daysLeft <= 3) stroke = '#FF9F45';

  const label = daysLeft <= 0 ? (daysLeft === 0 ? 'Today' : 'Past') : String(daysLeft);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#2A2F3D"
          strokeWidth={6}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease, stroke 0.5s ease' }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-mono text-xl font-medium leading-none text-text">{label}</span>
        {daysLeft > 0 && (
          <span className="font-mono text-[10px] uppercase tracking-wider text-subtext">
            {daysLeft === 1 ? 'day left' : 'days left'}
          </span>
        )}
      </div>
    </div>
  );
}

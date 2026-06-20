import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 pill-divider bg-base/90 backdrop-blur">
      <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-display text-lg font-semibold text-text tracking-tight">
          PrepWise <span className="text-indigo">AI</span>
        </Link>
        <nav className="flex items-center gap-6 font-mono text-xs uppercase tracking-wider text-subtext">
          <Link href="/" className="hover:text-text transition-colors">
            New plan
          </Link>
          <Link href="/plans" className="hover:text-text transition-colors">
            My plans
          </Link>
        </nav>
      </div>
    </header>
  );
}

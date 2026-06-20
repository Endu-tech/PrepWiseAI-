/**
 * Node's fetch throws a generic "TypeError: fetch failed" for almost any
 * low-level network problem (DNS failure, connection refused, TLS error,
 * timeout) and hides the real reason inside `error.cause`. This pulls
 * that detail back out so API responses are actually diagnosable.
 */
export function describeError(err: any): string {
  const message = err?.message || 'Unexpected server error.';
  const cause = err?.cause;
  if (!cause) return message;

  const causeDetail = cause.code || cause.message || String(cause);
  return `${message} (${causeDetail})`;
}

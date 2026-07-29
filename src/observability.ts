import * as Sentry from '@sentry/react';

/** Env-gated: no VITE_SENTRY_DSN (local/dev/tests) means Sentry is fully inert. */
export function initSentry(): void {
  const dsn = import.meta.env.VITE_SENTRY_DSN;
  if (!dsn) return;
  Sentry.init({ dsn, environment: import.meta.env.MODE });
}

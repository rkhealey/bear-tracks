import "server-only";

/**
 * The one place server code reports a caught error. Logs for now; when Sentry
 * is added, call `Sentry.captureException` here.
 */
export function reportError(errorName: string, error: unknown) {
  const normalized = error instanceof Error ? error : new Error(String(error));
  console.error(`[${errorName}]`, normalized);
}

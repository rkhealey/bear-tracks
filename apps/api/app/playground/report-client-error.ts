/** Logs a caught browser error for now; Sentry goes here when it's added. */
export function reportClientError(errorName: string, error: unknown) {
  const normalized = error instanceof Error ? error : new Error(String(error));
  console.error(`[${errorName}]`, normalized);
}

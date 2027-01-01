import "server-only";

import { AISDKError } from "ai";

/**
 * The one place server code reports a caught error. Logs for now; when Sentry
 * is added, call `Sentry.captureException` here.
 */
export function reportError(errorName: string, error: unknown) {
  console.error(`[${errorName}]`, normalizeError(error));
}

function normalizeError(error: unknown) {
  // AI SDK errors carry the full request, which can hold the user's photo or
  // chat. Keep only what's needed to debug.
  if (AISDKError.isInstance(error)) {
    const safeError = new Error(error.message);
    safeError.name = error.name;
    safeError.stack = error.stack;
    return safeError;
  }
  return error instanceof Error ? error : new Error(String(error));
}

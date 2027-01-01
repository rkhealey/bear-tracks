import type { ApiErrorCode } from "@bear-tracks/shared/api-error-codes";

/** Error bodies returned by `/api/v1`. Clients branch on `code`, not `message`. */
export const API_ERRORS = {
  invalidRequest: {
    status: 400,
    code: "invalid_request",
    message: "The request body is not valid.",
  },
  authNotConfigured: {
    status: 503,
    code: "auth_not_configured",
    message: "This endpoint is disabled in production until it has auth.",
  },
  aiNotConfigured: {
    status: 503,
    code: "ai_not_configured",
    message: "OPENROUTER_API_KEY is not set on the server.",
  },
  photoAnalysisFailed: {
    status: 502,
    code: "photo_analysis_failed",
    message: "The photo couldn't be analysed. Please try again.",
  },
} as const satisfies Record<
  string,
  { status: number; code: ApiErrorCode; message: string }
>;

export const CHAT_STREAM_ERROR = "Something went wrong. Please try again.";

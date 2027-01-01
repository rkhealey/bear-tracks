/**
 * Every `code` that `/api/v1` can return. Installed copies of the mobile app
 * rely on these, so add new ones but don't rename or remove them.
 */
export type ApiErrorCode =
  | "invalid_request"
  | "auth_not_configured"
  | "ai_not_configured"
  | "photo_analysis_failed";

export type ApiErrorBody = {
  error: { code: ApiErrorCode; message: string };
};

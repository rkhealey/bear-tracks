import "server-only";

import { API_ERRORS } from "@/constants/api-errors";

export function apiError(name: keyof typeof API_ERRORS) {
  const { status, code, message } = API_ERRORS[name];
  return Response.json({ error: { code, message } }, { status });
}

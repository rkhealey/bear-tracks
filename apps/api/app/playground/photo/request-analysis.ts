import type { ApiErrorBody } from "@bear-tracks/shared/api-error-codes";
import type { PhotoAnalysis } from "@bear-tracks/shared/photo-analysis";

import { PHOTO_ENDPOINT } from "@/constants/playground";

type AnalysisResponse =
  | { ok: true; analysis: PhotoAnalysis }
  | { ok: false; message: string };

/** Goes through the same HTTP endpoint the native app will use. */
export async function requestAnalysis(
  photo: Blob,
  model: string,
): Promise<AnalysisResponse> {
  const form = new FormData();
  form.set("photo", photo, "photo.jpg");
  form.set("model", model);

  const response = await fetch(PHOTO_ENDPOINT, { method: "POST", body: form });
  if (!response.ok) {
    const { error } = (await response.json()) as ApiErrorBody;
    return { ok: false, message: error.message };
  }
  return { ok: true, analysis: (await response.json()) as PhotoAnalysis };
}

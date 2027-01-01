import {
  PHOTO_DEFAULT_MODEL,
  PHOTO_MAX_BYTES,
  PHOTO_MEDIA_TYPES,
  PHOTO_MODELS,
} from "@/constants/ai";
import { analyzePhoto } from "@/server/ai/analyze-photo";
import { isOpenRouterConfigured } from "@/server/ai/openrouter";
import { apiError } from "@/server/api-error";
import { reportError } from "@/server/report-error";

export async function POST(request: Request) {
  // Every call spends OpenRouter credit, so this stays closed in production
  // until requests are authenticated. Replace this check with the auth check.
  if (process.env.NODE_ENV === "production") {
    return apiError("authNotConfigured");
  }
  if (!isOpenRouterConfigured()) return apiError("aiNotConfigured");

  const input = await parseInput(request);
  if (!input) return apiError("invalidRequest");

  try {
    return Response.json(
      await analyzePhoto(input.photo, input.model, request.signal),
    );
  } catch (error) {
    reportError("photo_analysis", error);
    return apiError("photoAnalysisFailed");
  }
}

async function parseInput(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return null;
  }

  const file = form.get("photo");
  if (!(file instanceof File)) return null;
  if (file.size === 0 || file.size > PHOTO_MAX_BYTES) return null;
  if (!PHOTO_MEDIA_TYPES.includes(file.type)) return null;

  // Only models on our list, so a caller can't pick an expensive one.
  const requestedModel = form.get("model") ?? PHOTO_DEFAULT_MODEL;
  const model = PHOTO_MODELS.find(({ id }) => id === requestedModel)?.id;
  if (!model) return null;

  const data = new Uint8Array(await file.arrayBuffer());
  return { photo: { data, mediaType: file.type }, model };
}

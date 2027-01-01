"use client";

import type { PhotoAnalysis } from "@bear-tracks/shared/photo-analysis";
import Image from "next/image";
import { useEffect, useState } from "react";

import { PHOTO_DEFAULT_MODEL } from "@/constants/ai";
import {
  PHOTO_ERROR,
  PHOTO_PREVIEW_ALT,
  PHOTO_UNREADABLE,
} from "@/constants/playground";

import { reportClientError } from "../../report-client-error";
import { type PreparedPhoto, preparePhoto } from "../prepare-photo";
import { requestAnalysis } from "../request-analysis";
import { PhotoForm } from "./photo-form";
import { PhotoResult } from "./photo-result";

type Result = { analysis: PhotoAnalysis; seconds: number };

export function PhotoAnalyser() {
  const [model, setModel] = useState<string>(PHOTO_DEFAULT_MODEL);
  const [photo, setPhoto] = useState<PreparedPhoto | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "preparing" | "analysing">(
    "idle",
  );

  useEffect(() => {
    if (!photo) return;
    return () => URL.revokeObjectURL(photo.url);
  }, [photo]);

  async function handlePhotoChange(file: File | undefined) {
    setPhoto(null);
    setResult(null);
    setError(null);
    if (!file) return;

    setStatus("preparing");
    try {
      setPhoto(await preparePhoto(file));
    } catch (caught) {
      reportClientError("photo_prepare", caught);
      setError(PHOTO_UNREADABLE);
    }
    setStatus("idle");
  }

  async function handleAnalyse() {
    if (!photo) return;
    setResult(null);
    setError(null);
    setStatus("analysing");
    const startedAt = performance.now();
    try {
      const response = await requestAnalysis(photo.blob, model);
      if (response.ok) {
        const seconds = (performance.now() - startedAt) / 1000;
        setResult({ analysis: response.analysis, seconds });
      } else {
        setError(response.message);
      }
    } catch (caught) {
      reportClientError("photo_request", caught);
      setError(PHOTO_ERROR);
    }
    setStatus("idle");
  }

  return (
    <>
      <PhotoForm
        model={model}
        hasPhoto={photo !== null}
        isBusy={status !== "idle"}
        isAnalysing={status === "analysing"}
        onModelChange={setModel}
        onPhotoChange={handlePhotoChange}
        onSubmit={handleAnalyse}
      />
      {photo && (
        <Image
          unoptimized
          src={photo.url}
          width={photo.width}
          height={photo.height}
          alt={PHOTO_PREVIEW_ALT}
          className="max-h-96 w-full rounded-2xl object-contain"
        />
      )}
      {error && <p role="alert">{error}</p>}
      <div aria-live="polite">{result && <PhotoResult {...result} />}</div>
    </>
  );
}

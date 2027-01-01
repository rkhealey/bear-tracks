import type { FormEvent } from "react";

import { PHOTO_MODELS } from "@/constants/ai";
import {
  PHOTO_ANALYSE,
  PHOTO_ANALYSING,
  PHOTO_INPUT_LABEL,
  PHOTO_MODEL_LABEL,
} from "@/constants/playground";
import { Button } from "@/ui/button";
import { FileInput } from "@/ui/file-input";
import { Select } from "@/ui/select";

type PhotoFormProps = {
  model: string;
  hasPhoto: boolean;
  isBusy: boolean;
  isAnalysing: boolean;
  onModelChange: (model: string) => void;
  onPhotoChange: (file: File | undefined) => void;
  onSubmit: () => void;
};

export function PhotoForm({
  model,
  hasPhoto,
  isBusy,
  isAnalysing,
  onModelChange,
  onPhotoChange,
  onSubmit,
}: PhotoFormProps) {
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-2 font-medium">
        {PHOTO_MODEL_LABEL}
        <Select
          options={PHOTO_MODELS}
          value={model}
          disabled={isBusy}
          onChange={(event) => onModelChange(event.target.value)}
        />
      </label>
      <label className="flex flex-col gap-2 font-medium">
        {PHOTO_INPUT_LABEL}
        <FileInput
          accept="image/*"
          disabled={isBusy}
          onChange={(event) => onPhotoChange(event.target.files?.[0])}
        />
      </label>
      <Button type="submit" disabled={isBusy || !hasPhoto}>
        {isAnalysing ? PHOTO_ANALYSING : PHOTO_ANALYSE}
      </Button>
    </form>
  );
}

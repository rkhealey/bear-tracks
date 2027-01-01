const MAX_EDGE_PX = 1568;
const JPEG_QUALITY = 0.85;

export type PreparedPhoto = {
  blob: Blob;
  url: string;
  width: number;
  height: number;
};

/**
 * Shrinks a photo and re-saves it as a JPEG, which makes it cheaper to analyse
 * and drops its metadata, including where it was taken. Throws if the browser
 * can't open the file. The caller must revoke `url` when finished with it.
 */
export async function preparePhoto(file: File): Promise<PreparedPhoto> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE_PX / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not available");
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY),
  );
  if (!blob) throw new Error("The photo could not be converted");

  return { blob, url: URL.createObjectURL(blob), width, height };
}

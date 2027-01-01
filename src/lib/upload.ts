import { put, del } from "@vercel/blob";

const SAFE_EXTS = ["jpg", "jpeg", "png", "webp", "gif", "avif", "svg"];

export async function saveImage(file: File, subdir: "works" | "designs" | "site") {
  const ext = (file.name.match(/\.([a-z0-9]+)$/i)?.[1] ?? "webp").toLowerCase();
  const safeExt = SAFE_EXTS.includes(ext) ? ext : "webp";
  const fname = `${subdir}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;
  const blob = await put(fname, file, {
    access: "public",
    addRandomSuffix: false,
    contentType: file.type || undefined,
  });
  return blob.url;
}

export async function deleteImage(url: string) {
  if (!url) return;
  try {
    await del(url);
  } catch {
    // ignore — image may already be gone or not a Blob URL
  }
}

/** Photos sent with a booking. The address can't be guessed, and it is only stored with the booking. */
export async function saveBookingPhoto(file: File) {
  const blob = await put(`bookings/${crypto.randomUUID()}.${EXT_BY_TYPE[file.type]}`, file, {
    access: "public",
    addRandomSuffix: true,
    contentType: file.type,
  });
  return blob.url;
}

export const EXT_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/heif": "heif",
};

/** Finds the photo links that a booking's text holds. */
export const bookingPhotos = (text: string) =>
  text.match(/https:\/\/[\w.-]+\.public\.blob\.vercel-storage\.com\/bookings\/[\w.-]+/g) ?? [];

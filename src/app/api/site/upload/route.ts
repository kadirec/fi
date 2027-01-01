import { NextRequest, NextResponse } from "next/server";
import { isAuthorized } from "@/lib/auth";
import { saveImage } from "@/lib/upload";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const file = (await req.formData().catch(() => null))?.get("image");
  if (!(file instanceof File) || !file.type.startsWith("image/"))
    return NextResponse.json({ error: "Fotoğraf bulunamadı" }, { status: 400 });
  return NextResponse.json({ url: await saveImage(file, "site") }, { status: 201 });
}

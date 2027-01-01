import { NextRequest, NextResponse } from "next/server";
import { isAuthorized } from "@/lib/auth";
import { cleanCard, deleteCard, readCards, saveCard } from "@/site/cards";

export const runtime = "nodejs";

type Params = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Params) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  if (!/^[\w-]{1,64}$/.test(id)) return NextResponse.json({ error: "Geçersiz kart" }, { status: 400 });
  const result = cleanCard(await req.json().catch(() => null));
  if ("error" in result) return NextResponse.json({ error: result.error }, { status: 400 });
  await saveCard(id, result.data);
  return NextResponse.json({ cards: await readCards() });
}

export async function DELETE(req: NextRequest, { params }: Params) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  await deleteCard(id);
  return NextResponse.json({ cards: await readCards() });
}

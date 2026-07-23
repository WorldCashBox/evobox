import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { mergePromotionPatches } from "@/lib/promotions";

const API_KEY = process.env.CONTENT_HUB_API_KEY;

export async function POST(request: Request) {
  if (!API_KEY) {
    return NextResponse.json({ error: "CONTENT_HUB_API_KEY is not configured" }, { status: 500 });
  }

  const auth = request.headers.get("authorization");
  if (!auth || auth !== `Bearer ${API_KEY}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  let report;
  try {
    report = await mergePromotionPatches(body);
  } catch {
    return NextResponse.json({ error: "Failed to merge promotions" }, { status: 500 });
  }

  if (!report) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  if (report.changed) {
    revalidatePath("/promotions");
    for (const item of report.diff) {
      revalidatePath(`/promotions/${item.slug}`);
    }
    revalidatePath("/");
    revalidatePath("/sitemap.xml");
  }

  return NextResponse.json({
    ok: true,
    changed: report.changed,
    updatedAt: report.updatedAt,
    diff: report.diff,
  });
}

import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { mergeCatalogPatches } from "@/lib/catalog";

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
    report = await mergeCatalogPatches(body);
  } catch {
    return NextResponse.json({ error: "Failed to merge catalog" }, { status: 500 });
  }

  if (!report) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  if (report.changed) {
    revalidatePath("/catalog");
    for (const item of report.diff) {
      revalidatePath(`/catalog/${item.slug}`);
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

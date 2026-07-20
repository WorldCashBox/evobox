import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { parseArticlePayload, saveArticle } from "@/lib/articles";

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

  const article = parseArticlePayload(body);
  if (!article) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  try {
    await saveArticle(article);
    revalidatePath("/news");
    revalidatePath(`/news/${article.slug}`);
    revalidatePath(`/news/${article.slug}/opengraph-image`);
    revalidatePath("/blog");
    revalidatePath(`/blog/${article.slug}`);
    revalidatePath("/sitemap.xml");
  } catch {
    return NextResponse.json({ error: "Failed to save article" }, { status: 500 });
  }

  return NextResponse.json({
    ok: true,
    url: `/news/${article.slug}`,
  });
}

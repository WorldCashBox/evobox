import { ImageResponse } from "next/og";
import { getArticleBySlug, BLOG_REVALIDATE_SECONDS } from "@/lib/articles";
import { siteConfig } from "@/data/site";

export const runtime = "nodejs";
export const revalidate = BLOG_REVALIDATE_SECONDS;

export const alt = "Эвобокс — полезные материалы";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type OgProps = { params: { slug: string } };

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export default async function OgImage({ params }: OgProps) {
  const article = await getArticleBySlug(params.slug);
  const title = article?.title ?? siteConfig.siteName;
  const description = article?.description ?? siteConfig.companyDescription;
  const keyword = article?.keywords[0] ?? "Эвотор";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(145deg, #ffffff 0%, #fff7f0 48%, #ffe8d6 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              background: "#ff6600",
              color: "#fff",
              fontWeight: 700,
              fontSize: 28,
              padding: "10px 18px",
              borderRadius: 12,
            }}
          >
            ЭВО
          </div>
          <div
            style={{
              background: "#00a651",
              color: "#fff",
              fontWeight: 700,
              fontSize: 28,
              padding: "10px 18px",
              borderRadius: 12,
            }}
          >
            БОКС
          </div>
          <div
            style={{
              marginLeft: 16,
              color: "#ff6600",
              fontSize: 22,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Полезные материалы
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 980 }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              background: "rgba(255, 102, 0, 0.12)",
              color: "#e65c00",
              fontSize: 22,
              fontWeight: 600,
              padding: "8px 16px",
              borderRadius: 999,
            }}
          >
            {keyword}
          </div>
          <div
            style={{
              fontSize: title.length > 60 ? 52 : 64,
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#0f172a",
              letterSpacing: "-0.03em",
            }}
          >
            {truncate(title, 110)}
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.45,
              color: "#475569",
              maxWidth: 920,
            }}
          >
            {truncate(description, 160)}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 24, color: "#64748b" }}>evoboxvl.ru</div>
          <div
            style={{
              width: 120,
              height: 8,
              borderRadius: 999,
              background: "linear-gradient(90deg, #ff6600, #00a651)",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}

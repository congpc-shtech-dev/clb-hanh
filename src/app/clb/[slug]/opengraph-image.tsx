import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getAllClubs, getClubBySlug } from "@/lib/clubs";
import { loadOgFonts } from "@/lib/og-fonts";
import { CATEGORY_LABELS, SITE } from "@/lib/site";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllClubs().map((club) => ({ slug: club.slug }));
}

export default async function ClubOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const club = getClubBySlug(slug);
  const fonts = loadOgFonts();

  const clubColor = club?.color ?? "#2540D9";
  const clubName = club?.name ?? SITE.fullName;
  const tagline = club?.tagline ?? SITE.description;
  const categories = club
    ? club.category.map((cat) => CATEGORY_LABELS[cat]).join(" · ")
    : "CLB sinh viên";

  let clubImageDataUri: string | null = null;
  if (club?.slug) {
    // Satori (next/og) requires PNG/JPEG data URIs; read pre-generated compact OG PNG
    const ogPngPath = path.join(process.cwd(), "src", "assets", "og-clubs", `${club.slug}.png`);
    if (fs.existsSync(ogPngPath)) {
      const base64 = fs.readFileSync(ogPngPath).toString("base64");
      clubImageDataUri = `data:image/png;base64,${base64}`;
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FBFCFD",
          color: "#14181F",
          padding: "64px 76px",
          fontFamily: '"Be Vietnam Pro"',
          borderTop: `12px solid ${clubColor}`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 24, fontWeight: 700, color: "#4B5563" }}>
            {SITE.fullName}
          </span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#FFFFFF",
              backgroundColor: clubColor,
              padding: "8px 20px",
              borderRadius: 999,
            }}
          >
            {categories}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "48px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              maxWidth: "740px",
            }}
          >
            <div
              style={{
                fontSize: clubName.length > 34 ? 54 : 64,
                fontWeight: 700,
                lineHeight: 1.18,
                letterSpacing: "-0.02em",
                color: "#14181F",
              }}
            >
              {clubName}
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 400,
                lineHeight: 1.45,
                color: "#4B5563",
              }}
            >
              {tagline}
            </div>
          </div>

          <div
            style={{
              width: 220,
              height: 220,
              borderRadius: 24,
              border: "2px solid #E7EAEF",
              backgroundColor: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {clubImageDataUri ? (
              <img
                src={clubImageDataUri}
                width={220}
                height={220}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
                alt=""
              />
            ) : (
              <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
                <circle cx="80" cy="80" r="62" stroke={clubColor} strokeWidth="4" />
                <circle cx="62" cy="70" r="24" fill={clubColor} />
                <circle cx="98" cy="92" r="24" fill="#FBFCFD" stroke="#14181F" strokeWidth="4" />
              </svg>
            )}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E7EAEF",
            paddingTop: "22px",
            fontSize: 22,
            color: "#4B5563",
          }}
        >
          <span>{`/clb/${slug}`}</span>
          <span style={{ color: clubColor, fontWeight: 700 }}>
            ĐH Sư phạm – ĐH Đà Nẵng
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts,
    }
  );
}

import { ImageResponse } from "next/og";
import { getAllClubs } from "@/lib/clubs";
import { loadOgFonts } from "@/lib/og-fonts";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = SITE.fullName;

export default function OpenGraphImage() {
  const clubs = getAllClubs();
  const fonts = loadOgFonts();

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
          padding: "72px 80px",
          fontFamily: '"Be Vietnam Pro"',
          borderTop: "12px solid #2540D9",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 26,
            fontWeight: 700,
            color: "#2540D9",
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              backgroundColor: "#2540D9",
            }}
          />
          <span>{SITE.fullName}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#14181F",
            }}
          >
            Tìm câu lạc bộ hợp với bạn.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 400,
              lineHeight: 1.45,
              color: "#4B5563",
              maxWidth: "880px",
            }}
          >
            {`Tổng hợp ${clubs.length} CLB, đội, nhóm sinh viên ĐH Sư phạm – ĐH Đà Nẵng. Không đăng nhập, dẫn thẳng tới kênh chính thức.`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E7EAEF",
            paddingTop: "24px",
            fontSize: 24,
            color: "#4B5563",
          }}
        >
          <span>{SITE.school}</span>
          <span style={{ color: "#2540D9", fontWeight: 700 }}>/clb · /goi-y</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts,
    }
  );
}

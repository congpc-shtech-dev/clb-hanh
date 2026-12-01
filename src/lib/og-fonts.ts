import fs from "node:fs";
import path from "node:path";

const FONTS_DIR = path.join(process.cwd(), "src", "assets", "fonts");

export function loadOgFonts() {
  const regular = fs.readFileSync(path.join(FONTS_DIR, "BeVietnamPro-Regular.ttf"));
  const bold = fs.readFileSync(path.join(FONTS_DIR, "BeVietnamPro-Bold.ttf"));

  return [
    {
      name: "Be Vietnam Pro",
      data: regular,
      style: "normal" as const,
      weight: 400 as const,
    },
    {
      name: "Be Vietnam Pro",
      data: bold,
      style: "normal" as const,
      weight: 700 as const,
    },
  ];
}

import fs from "node:fs";
import path from "node:path";

const clubsDir = path.join(process.cwd(), "src", "content", "clubs");
const motionRegistryPath = path.join(process.cwd(), "src", "components", "motion", "index.tsx");

function hexToRgb(hex) {
  const clean = hex.replace(/^#/, "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function channelLum(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function contrastWithWhite(hex) {
  const [r, g, b] = hexToRgb(hex);
  const lum = 0.2126 * channelLum(r) + 0.7152 * channelLum(g) + 0.0722 * channelLum(b);
  return (1.0 + 0.05) / (lum + 0.05);
}

const files = fs.readdirSync(clubsDir).filter((f) => f.endsWith(".json")).sort();
const slugs = new Set();
const errors = [];

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(clubsDir, file), "utf8"));
  const expectedSlug = file.replace(/\.json$/, "");
  if (data.slug !== expectedSlug) {
    errors.push(`${file}: slug "${data.slug}" !== "${expectedSlug}"`);
  }
  if (slugs.has(data.slug)) {
    errors.push(`${file}: duplicate slug "${data.slug}"`);
  }
  slugs.add(data.slug);

  if (data.tagline.length > 80) {
    errors.push(`${file}: tagline length ${data.tagline.length} > 80`);
  }

  const ratio = contrastWithWhite(data.color);
  if (ratio < 4.5) {
    errors.push(`${file}: color ${data.color} contrast ${ratio.toFixed(2)}:1 < 4.5:1`);
  }

  if (data.image) {
    const imgDiskPath = path.join(process.cwd(), "public", data.image.replace(/^\//, ""));
    if (!fs.existsSync(imgDiskPath)) {
      errors.push(`${file}: image "${data.image}" not found at ${imgDiskPath}`);
    }
  }

  for (const banner of data.banners || []) {
    const bannerDiskPath = path.join(process.cwd(), "public", banner.replace(/^\//, ""));
    if (!fs.existsSync(bannerDiskPath)) {
      errors.push(`${file}: banner "${banner}" not found at ${bannerDiskPath}`);
    }
  }
}

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(clubsDir, file), "utf8"));
  for (const rel of data.related || []) {
    if (!slugs.has(rel)) {
      errors.push(`${file}: related slug "${rel}" does not exist`);
    }
  }
}

if (fs.existsSync(motionRegistryPath)) {
  const registryText = fs.readFileSync(motionRegistryPath, "utf8");
  for (const slug of slugs) {
    if (!registryText.includes(`"${slug}"`)) {
      errors.push(`motionRegistry missing slug "${slug}"`);
    }
  }
}

if (errors.length > 0) {
  console.error("Club verification FAILED:\n- " + errors.join("\n- "));
  process.exit(1);
}

const withImages = files.filter((f) => Boolean(JSON.parse(fs.readFileSync(path.join(clubsDir, f), "utf8")).image)).length;
console.log(`Verified ${files.length} clubs (${withImages} with static photos): schema, unique slugs, tagline <= 80, WCAG AA contrast >= 4.5:1, image paths, related links, and motion registry OK.`);

import fs from "node:fs";
import path from "node:path";
import { clubSchema, type Club } from "./club-schema";

export type ClubSummary = Pick<
  Club,
  "slug" | "name" | "image" | "tagline" | "color" | "category" | "tags" | "isNew"
>;

export type ClubQuizItem = Pick<
  Club,
  | "slug"
  | "name"
  | "image"
  | "tagline"
  | "about"
  | "activities"
  | "schedule"
  | "register"
  | "color"
  | "category"
  | "tags"
  | "isNew"
  | "timeCommitment"
  | "beginnerFriendly"
>;

const CLUBS_DIR = path.join(process.cwd(), "src", "content", "clubs");

let cachedClubs: Club[] | null = null;

export function getAllClubs(): Club[] {
  if (cachedClubs && process.env.NODE_ENV === "production") {
    return cachedClubs;
  }

  const files = fs
    .readdirSync(CLUBS_DIR)
    .filter((file) => file.endsWith(".json"))
    .sort((a, b) => a.localeCompare(b));

  const clubs: Club[] = [];
  const seenSlugs = new Set<string>();

  for (const file of files) {
    const filePath = path.join(CLUBS_DIR, file);
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const parsed = clubSchema.safeParse(raw);
    if (!parsed.success) {
      const issues = parsed.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join("; ");
      throw new Error(`Dữ liệu CLB không hợp lệ trong ${file}: ${issues}`);
    }

    const expectedSlug = file.replace(/\.json$/, "");
    if (parsed.data.slug !== expectedSlug) {
      throw new Error(
        `Slug "${parsed.data.slug}" không khớp tên file "${file}"`
      );
    }

    if (seenSlugs.has(parsed.data.slug)) {
      throw new Error(`Trùng slug "${parsed.data.slug}"`);
    }
    seenSlugs.add(parsed.data.slug);
    clubs.push(parsed.data);
  }

  clubs.sort((a, b) => a.name.localeCompare(b.name, "vi"));
  cachedClubs = clubs;
  return clubs;
}

export function getClubBySlug(slug: string): Club | undefined {
  return getAllClubs().find((club) => club.slug === slug);
}

export function getClubSummaries(): ClubSummary[] {
  return getAllClubs().map((club) => ({
    slug: club.slug,
    name: club.name,
    image: club.image,
    tagline: club.tagline,
    color: club.color,
    category: club.category,
    tags: club.tags,
    isNew: club.isNew,
  }));
}

export function getClubQuizItems(): ClubQuizItem[] {
  return getAllClubs().map((club) => ({
    slug: club.slug,
    name: club.name,
    image: club.image,
    tagline: club.tagline,
    about: club.about,
    activities: club.activities,
    schedule: club.schedule,
    register: club.register,
    color: club.color,
    category: club.category,
    tags: club.tags,
    isNew: club.isNew,
    timeCommitment: club.timeCommitment,
    beginnerFriendly: club.beginnerFriendly,
  }));
}

export function getRelatedClubs(club: Club): Club[] {
  const all = getAllClubs();
  const bySlug = new Map(all.map((item) => [item.slug, item]));
  const explicit = club.related
    .map((slug) => bySlug.get(slug))
    .filter((item): item is Club => Boolean(item && item.slug !== club.slug));

  if (explicit.length >= 3) {
    return explicit.slice(0, 3);
  }

  const fallback = all.filter(
    (item) =>
      item.slug !== club.slug &&
      !explicit.some((existing) => existing.slug === item.slug) &&
      item.category.some((cat) => club.category.includes(cat))
  );

  return [...explicit, ...fallback].slice(0, 3);
}

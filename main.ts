// Boost entry: hand the four quoted post links to the grader.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const raw = readFileSync("POSTS.json", "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
const cleaned = Array.isArray(parsed.posts)
  ? parsed.posts
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter((item) => item.length > 0)
  : [];
const links = [...new Set(cleaned)].slice(0, 4);

if (links.length === 0) {
  throw new Error("POSTS.json must list at least one post link");
}

const payload = links.join("\n") + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", payload, "utf8");
console.log(`boost entry ready: ${links.length} post links`);

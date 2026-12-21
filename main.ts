import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const data = JSON.parse(readFileSync("POSTS.json", "utf8"));
const posts: string[] = Array.isArray(data.posts) ? data.posts : [];
const text = posts.join("\n") + "\n";
for (const dir of ["/output", "output"]) { try { mkdirSync(dir, { recursive: true }); writeFileSync(dir + "/entry.txt", text); } catch {} }
console.log(text);

// make.fun Boost X entry: validates POSTS.json and prints the entry summary.
// Runs under Node: node main.ts

import { readFileSync } from "node:fs";

const COMPETITION_SLUG = "boost-x-daily-20261204-0800";
const ENTRY_CODE = "makefun-clam-dart-hippo";
const POSTS_URL = new URL("./POSTS.json", import.meta.url);

function checkPosts(value) {
  if (typeof value !== "object" || value === null || !("posts" in value)) {
    throw new Error('POSTS.json must contain a "posts" list.');
  }
  const posts = value.posts;
  if (!Array.isArray(posts)) {
    throw new Error('"posts" in POSTS.json must be an array.');
  }
  if (posts.length !== 4) {
    throw new Error("This entry needs exactly 4 posts, got " + posts.length + ".");
  }
  for (const item of posts) {
    if (
      typeof item !== "string" ||
      !item.startsWith("https://x.com/Kris4ema/status/")
    ) {
      throw new Error(
        "Bad post link (must be under https://x.com/Kris4ema/status/): " + item
      );
    }
  }
  return posts;
}

const text = readFileSync(POSTS_URL, "utf8");
const links = checkPosts(JSON.parse(text));

console.log("make.fun entry");
console.log("- competition: " + COMPETITION_SLUG);
console.log("- play code: " + ENTRY_CODE);
console.log("- posts:");
for (const link of links) {
  console.log("  " + link);
}
console.log("- total: " + links.length + " posts");

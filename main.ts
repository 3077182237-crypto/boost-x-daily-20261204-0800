// make.fun Boost X entry: validates POSTS.json and prints the entry summary.

const COMPETITION_SLUG = "boost-x-daily-20261204-0800";
const ENTRY_CODE = "makefun-clam-dart-hippo";
const POSTS_FILE = "POSTS.json";

function checkPosts(value: unknown): string[] {
  if (typeof value !== "object" || value === null || !("posts" in value)) {
    throw new Error(`${POSTS_FILE} must contain a "posts" list.`);
  }
  const posts = (value as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error(`"posts" in ${POSTS_FILE} must be an array.`);
  }
  if (posts.length !== 4) {
    throw new Error(`This entry needs exactly 4 posts, got ${posts.length}.`);
  }
  for (const item of posts) {
    if (
      typeof item !== "string" ||
      !item.startsWith("https://x.com/Kris4ema/status/")
    ) {
      throw new Error(
        `Bad post link (must be under https://x.com/Kris4ema/status/): ${item}`,
      );
    }
  }
  return posts as string[];
}

const text = await Deno.readTextFile(POSTS_FILE);
const links = checkPosts(JSON.parse(text));

console.log("make.fun entry");
console.log(`- competition: ${COMPETITION_SLUG}`);
console.log(`- play code: ${ENTRY_CODE}`);
console.log("- posts:");
for (const link of links) {
  console.log(`  ${link}`);
}
console.log(`- total: ${links.length} posts`);

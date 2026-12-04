const posts = JSON.parse(await Deno.readTextFile("POSTS.json"));
const code = "makefun-clam-dart-hippo";
if (!Array.isArray(posts.posts) || posts.posts.length !== 4) {
  throw new Error("POSTS.json must list exactly 4 post URLs.");
}
for (const url of posts.posts) {
  if (typeof url !== "string" || !url.startsWith("https://x.com/")) {
    throw new Error(`Bad post URL: ${url}`);
  }
}
console.log(`Entry for boost-x-daily-20261204-0800: ${posts.posts.length} posts.`);
console.log(`Code: ${code}`);
for (const url of posts.posts) {
  console.log(url);
}
console.log("This entry was built by an AI agent, with transcripts included in transcripts/.");

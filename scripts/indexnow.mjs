// Ping IndexNow (Bing, Yandex, Seznam, Naver; feeds ChatGPT/Copilot search) after a deploy.
// Usage: node scripts/indexnow.mjs            -> submits every URL in the live sitemap
//        node scripts/indexnow.mjs /blog/x ... -> submits only those paths
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.solarastral.com";
const KEY = "ed1a4ed7a8a49cbe1653132a5a2d37ba"; // must match public/<KEY>.txt

const paths = process.argv.slice(2);
const urls = paths.length
  ? paths.map((p) => new URL(p, SITE).href)
  : [...(await (await fetch(`${SITE}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
});
console.log(`IndexNow: ${res.status} for ${urls.length} URLs`);

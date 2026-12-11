import fs from "fs";

const targets = {
  "Sentry": ["Sentry (Robert Reynolds)", "Robert Reynolds"],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchOne(title) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
      const res = await fetch(url, {
        headers: { "User-Agent": "avengers-doomsday-fan-site/1.0" },
      });
      if (res.status === 429) {
        await sleep(3000 * (attempt + 1));
        continue;
      }
      if (!res.ok) return null;
      const data = await res.json();
      return data.thumbnail?.source || null;
    } catch {
      await sleep(2000);
    }
  }
  return null;
}

async function main() {
  const path = "src/data/images.json";
  const out = JSON.parse(fs.readFileSync(path, "utf8"));
  for (const [key, candidates] of Object.entries(targets)) {
    if (out[key]) {
      console.log(`${key}: already set`);
      continue;
    }
    let found = null;
    for (const title of candidates) {
      found = await fetchOne(title);
      if (found) {
        console.log(`${key}: ${title} -> ok`);
        break;
      }
      console.log(`${key}: ${title} -> none`);
    }
    out[key] = found;
    await sleep(1200);
  }
  fs.writeFileSync(path, JSON.stringify(out, null, 2));
  console.log("done");
}

main();

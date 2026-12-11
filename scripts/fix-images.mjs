import fs from "fs";

const targets = {
  "Doctor Doom": ["Victor von Doom (Marvel Cinematic Universe)", "Robert Downey Jr."],
  "Human Torch": ["Johnny Storm (Marvel Cinematic Universe)", "Joseph Quinn"],
  "Invisible Woman": ["Sue Storm (Marvel Cinematic Universe)", "Vanessa Kirby"],
  "Mr. Fantastic": ["Reed Richards (Marvel Cinematic Universe)", "Pedro Pascal"],
  "The Thing": ["Ben Grimm (Marvel Cinematic Universe)", "Ebon Moss-Bachrach"],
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
    for (const title of candidates) {
      const img = await fetchOne(title);
      if (img) {
        out[key] = img;
        console.log(`${key}: ${title} -> ok`);
        break;
      }
      console.log(`${key}: ${title} -> none`);
    }
    await sleep(1200);
  }
  fs.writeFileSync(path, JSON.stringify(out, null, 2));
  console.log("done");
}

main();

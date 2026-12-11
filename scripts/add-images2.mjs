import fs from "fs";

// key -> Wikipedia page titles to try (actor pages preferred)
const targets = {
  "Shang-Chi": ["Shang-Chi", "Simu Liu"],
  "Wenwu": ["Wenwu", "Tony Leung Chiu-wai"],
  "Vision": ["Vision (Marvel Cinematic Universe)", "Paul Bettany"],
  "Star-Lord": ["Star-Lord", "Chris Pratt"],
  "Gamora": ["Gamora", "Zoe Saldana"],
  "Rocket Raccoon": ["Rocket Raccoon", "Bradley Cooper"],
  "Drax": ["Drax", "Dave Bautista"],
  "Groot": ["Groot", "Vin Diesel"],
  "Mantis": ["Mantis (Marvel Cinematic Universe)", "Pom Klementieff"],
  "Moon Knight": ["Marc Spector", "Oscar Isaac"],
  "Blade": ["Blade (Marvel Cinematic Universe)", "Mahershala Ali"],
  "Daredevil": ["Daredevil (Marvel Cinematic Universe)", "Charlie Cox"],
  "Ms. Marvel": ["Kamala Khan", "Iman Vellani"],
  "Echo": ["Maya Lopez", "Alaqua Cox"],
  "She-Hulk": ["Jennifer Walters", "Tatiana Maslany"],
  "Yelena Belova": ["Yelena Belova", "Florence Pugh"],
  "Maria Hill": ["Maria Hill (Marvel Cinematic Universe)", "Cobie Smulders"],
  "Gambit": ["Gambit", "Channing Tatum"],
  "Rogue": ["Rogue (Marvel Comics)", "Anna Paquin"],
  "Beast": ["Beast (Marvel Comics)", "Nicholas Hoult"],
  "Nightcrawler": ["Nightcrawler", "Kodi Smit-McPhee"],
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

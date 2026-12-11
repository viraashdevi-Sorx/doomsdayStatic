import fs from "fs";

const targets = {
  "Loki": ["Loki (Marvel Cinematic Universe)", "Loki (character)", "Tom Hiddleston"],
  "Bucky Barnes": ["Bucky Barnes (Marvel Cinematic Universe)", "Sebastian Stan"],
  "Black Panther": ["T'Challa (Marvel Cinematic Universe)", "Black Panther (Marvel Cinematic Universe)", "Letitia Wright"],
  "Shuri": ["Shuri (Marvel Cinematic Universe)", "Letitia Wright"],
  "Queen Ramonda": ["Ramonda", "Angela Bassett"],
  "Okoye": ["Okoye", "Danai Gurira"],
  "Wolverine": ["Wolverine", "Logan (character)", "Hugh Jackman"],
  "Deadpool": ["Deadpool", "Wade Wilson", "Ryan Reynolds"],
  "Professor X": ["Charles Xavier", "Patrick Stewart"],
  "Cyclops": ["Scott Summers", "James Marsden"],
  "Jean Grey": ["Jean Grey", "Sophie Turner"],
  "Storm": ["Ororo Munroe", "Alexandra Shipp"],
  "Magneto": ["Magneto", "Ian McKellen"],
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

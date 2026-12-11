import fs from "fs";

const titles = {
  "Iron Man": "Tony Stark (Marvel Cinematic Universe)",
  "Captain America": "Steve Rogers (Marvel Cinematic Universe)",
  "Thor": "Thor (Marvel Cinematic Universe)",
  "Hulk": "Bruce Banner (Marvel Cinematic Universe)",
  "Black Widow": "Natasha Romanoff (Marvel Cinematic Universe)",
  "Hawkeye": "Clint Barton (Marvel Cinematic Universe)",
  "Doctor Strange": "Stephen Strange (Marvel Cinematic Universe)",
  "Scarlet Witch": "Wanda Maximoff (Marvel Cinematic Universe)",
  "Ant-Man": "Scott Lang (Marvel Cinematic Universe)",
  "Spider-Man": "Peter Parker (Marvel Cinematic Universe)",
  "Captain Marvel": "Carol Danvers (Marvel Cinematic Universe)",
  "War Machine": "James Rhodes (Marvel Cinematic Universe)",
  "Falcon": "Sam Wilson (Marvel Cinematic Universe)",
  "Kang the Conqueror": "Kang the Conqueror",
  // alternates for the ones that failed
  "Doctor Doom": "Doctor Doom",
  "Human Torch": "Human Torch",
  "Invisible Woman": "Invisible Woman",
  "Mr. Fantastic": "Mr. Fantastic",
  "The Thing": "Ben Grimm",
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
  const out = {};
  for (const [key, title] of Object.entries(titles)) {
    out[key] = await fetchOne(title);
    console.log(`${key}: ${out[key] ? "ok" : "none"}`);
    await sleep(1200);
  }
  fs.writeFileSync("src/data/images.json", JSON.stringify(out, null, 2));
  console.log("done");
}

main();

import fs from "fs";

const characters = [
  "Iron Man",
  "Captain America",
  "Thor",
  "Hulk",
  "Black Widow",
  "Hawkeye",
  "Doctor Strange",
  "Scarlet Witch",
  "Ant-Man",
  "Spider-Man",
  "Captain Marvel",
  "War Machine",
  "Falcon",
  "Doctor Doom",
  "Kang the Conqueror",
  "Human Torch",
  "Invisible Woman",
  "Mr. Fantastic",
  "The Thing",
  "Loki",
  "Bucky Barnes",
  "Black Panther",
  "Shuri",
  "Queen Ramonda",
  "Okoye",
  "Wolverine",
  "Deadpool",
  "Professor X",
  "Cyclops",
  "Jean Grey",
  "Storm",
  "Magneto",
  "Shang-Chi",
  "Wenwu",
  "Vision",
  "Star-Lord",
  "Gamora",
  "Rocket Raccoon",
  "Drax",
  "Groot",
  "Mantis",
  "Moon Knight",
  "Blade",
  "Daredevil",
  "Ms. Marvel",
  "Echo",
  "She-Hulk",
  "Yelena Belova",
  "Maria Hill",
  "Gambit",
  "Rogue",
  "Beast",
  "Nightcrawler",
];

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

const entries = [
  { loc: "https://doomsday.viraash.com/", priority: 1.0 },
  ...characters.map((c) => ({
    loc: `https://doomsday.viraash.com/character/${slugify(c)}`,
    priority: 0.8,
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(
  (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>2026-12-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${e.priority}</priority>
  </url>`
).join("\n")}
</urlset>`;

fs.writeFileSync("public/sitemap.xml", xml);
console.log("sitemap.xml generated with", entries.length, "URLs");

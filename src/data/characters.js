import images from "./images.json";

export const characters = [
  {
    name: "Iron Man",
    alterEgo: "Tony Stark",
    actor: "Robert Downey Jr.",
    team: "Avengers / Stark Industries",
    description:
      "Genius billionaire inventor who built the first Iron Man armor. After being held captive, he built his way out and became Earth's Mightiest Hero. Now navigating a world where his former co-star plays Doctor Doom.",
    relations: [
      { name: "Captain America", relation: "Avenger ally" },
      { name: "War Machine", relation: "Best friend & partner" },
      { name: "Spider-Man", relation: "Mentor" },
      { name: "Doctor Doom", relation: "Rival" },
      { name: "Kang the Conqueror", relation: "Nemesis" },
    ],
  },
  {
    name: "Captain America",
    alterEgo: "Steve Rogers",
    actor: "Chris Evans",
    team: "Avengers",
    description:
      "Super-soldier from World War II, wielding the vibranium shield. The moral compass of the team and one of the last original Avengers. His journey has taken him from shield-bearer to wandering nomad and back again.",
    relations: [
      { name: "Iron Man", relation: "Avenger ally" },
      { name: "Falcon", relation: "Best friend & successor" },
      { name: "Black Widow", relation: "Avenger ally" },
      { name: "War Machine", relation: "Avenger ally" },
      { name: "Kang the Conqueror", relation: "Nemesis" },
    ],
  },
  {
    name: "Thor",
    alterEgo: "Thor Odinson",
    actor: "Chris Hemsworth",
    team: "Avengers / Asgardians",
    description:
      "God of Thunder and former crown prince of Asgard. Has fought Thanos, lost his hammer Mjolnir, and become the reluctant leader of the Guardians of the Galaxy. His journey is one of grief, redemption, and heroism.",
    relations: [
      { name: "Iron Man", relation: "Avenger ally" },
      { name: "Black Widow", relation: "Avenger ally" },
      { name: "Hulk", relation: "Avenger ally" },
      { name: "Kang the Conqueror", relation: "Nemesis" },
      { name: "Doctor Doom", relation: "Rival" },
    ],
  },
  {
    name: "Hulk",
    alterEgo: "Bruce Banner",
    actor: "Mark Ruffalo",
    team: "Avengers",
    description:
      "Brilliant scientist transformed by gamma radiation into the Hulk — a being of near-limitless strength who struggles with his temper. Banner's work on time travel makes him uniquely important in the saga of time heists.",
    relations: [
      { name: "Thor", relation: "Avenger ally" },
      { name: "Black Widow", relation: "Avenger ally" },
      { name: "Scarlet Witch", relation: "Avenger ally" },
      { name: "Kang the Conqueror", relation: "Nemesis" },
    ],
  },
  {
    name: "Black Widow",
    alterEgo: "Natasha Romanoff",
    actor: "Scarlett Johansson",
    team: "Avengers / S.H.I.E.L.D.",
    description:
      "Former spy and master assassin turned protector. One of the founding Avengers, she has given everything for the team — her past as a Red Room operative shaping her endless fight for redemption.",
    relations: [
      { name: "Captain America", relation: "Avenger ally" },
      { name: "Iron Man", relation: "Avenger ally" },
      { name: "Hawkeye", relation: "Avenger ally" },
      { name: "Hulk", relation: "Avenger ally" },
      { name: "Kang the Conqueror", relation: "Nemesis" },
    ],
  },
  {
    name: "Hawkeye",
    alterEgo: "Clint Barton",
    actor: "Jeremy Renner",
    team: "Avengers",
    description:
      "Master archer and marksman, originally a S.H.I.E.L.D. agent turned Avenger. His past includes time as Ronin, a vigilante seeking redemption for the family he lost.",
    relations: [
      { name: "Black Widow", relation: "Avenger ally" },
      { name: "Iron Man", relation: "Avenger ally" },
      { name: "Captain America", relation: "Avenger ally" },
      { name: "Spider-Man", relation: "Mentor" },
    ],
  },
  {
    name: "Doctor Strange",
    alterEgo: "Stephen Strange",
    actor: "Benedict Cumberbatch",
    team: "Avengers / Masters of the Mystic Arts",
    description:
      "Former surgeon turned Sorcerer Supreme. Guardian of the Time Stone and master of the mystic arts — including spells that can bend reality itself. His decisions have repeatedly altered the fate of the multiverse.",
    relations: [
      { name: "Iron Man", relation: "Avenger ally" },
      { name: "Thor", relation: "Avenger ally" },
      { name: "Scarlet Witch", relation: "Avenger ally" },
      { name: "Spider-Man", relation: "Mentor" },
      { name: "Kang the Conqueror", relation: "Nemesis" },
    ],
  },
  {
    name: "Scarlet Witch",
    alterEgo: "Wanda Maximoff",
    actor: "Elizabeth Olsen",
    team: "Avengers",
    description:
      "Omega-level mutant and witch whose chaos magic makes her one of the most powerful beings in the MCU. Her story — grief, love, and the corruption of reality — has made her one of its most tragic figures.",
    relations: [
      { name: "Doctor Strange", relation: "Avenger ally" },
      { name: "Hulk", relation: "Avenger ally" },
      { name: "Iron Man", relation: "Avenger ally" },
    ],
  },
  {
    name: "Ant-Man",
    alterEgo: "Scott Lang",
    actor: "Paul Rudd",
    team: "Avengers",
    description:
      "Ex-convict turned quantum-realm master with size-changing technology. Lighthearted on the surface, but his journey through the Quantum Realm has made him one of the most cosmically significant Avengers.",
    relations: [
      { name: "Spider-Man", relation: "Avenger ally" },
      { name: "Captain America", relation: "Avenger ally" },
      { name: "Falcon", relation: "Avenger ally" },
      { name: "Kang the Conqueror", relation: "Nemesis" },
    ],
  },
  {
    name: "Spider-Man",
    alterEgo: "Peter Parker",
    actor: "Tom Holland",
    team: "Avengers / Midtown High",
    description:
      "Friendly neighborhood hero caught between being a kid and saving the world. His mentor relationships with Iron Man, Doctor Strange, and others define his place in the MCU.",
    relations: [
      { name: "Iron Man", relation: "Mentor" },
      { name: "Doctor Strange", relation: "Mentor" },
      { name: "Ant-Man", relation: "Avenger ally" },
      { name: "Hawkeye", relation: "Mentor" },
      { name: "Doctor Doom", relation: "Nemesis" },
    ],
  },
  {
    name: "Captain Marvel",
    alterEgo: "Carol Danvers",
    actor: "Brie Larson",
    team: "Avengers",
    description:
      "Cosmic-powered hero, one of the most powerful Avengers, with flight and energy projection abilities. Her story spans Earth's heroes and the wider galaxy.",
    relations: [
      { name: "Iron Man", relation: "Avenger ally" },
      { name: "Captain America", relation: "Avenger ally" },
      { name: "Thor", relation: "Avenger ally" },
    ],
  },
  {
    name: "War Machine",
    alterEgo: "James Rhodes",
    actor: "Don Cheadle",
    team: "Avengers / U.S. Air Force",
    description:
      "Tony Stark's best friend and the original War Machine armor pilot. Rhodes has stepped into the Iron Man role when Stark was unavailable, proving himself as a hero in his own right.",
    relations: [
      { name: "Iron Man", relation: "Best friend & partner" },
      { name: "Captain America", relation: "Avenger ally" },
      { name: "Black Widow", relation: "Avenger ally" },
    ],
  },
  {
    name: "Falcon",
    alterEgo: "Sam Wilson",
    actor: "Anthony Mackie",
    team: "Avengers",
    description:
      "Former pararescue pilot who took up the mantle of Captain America. His journey raised questions about legacy, race, and what it means to be a hero.",
    relations: [
      { name: "Captain America", relation: "Best friend & successor" },
      { name: "Ant-Man", relation: "Avenger ally" },
      { name: "Black Widow", relation: "Avenger ally" },
    ],
  },
  {
    name: "Doctor Doom",
    alterEgo: "Victor von Doom",
    actor: "Robert Downey Jr.",
    team: "Latveria / Fantastic Four",
    description:
      "Master of science, magic, and technology — and the central antagonist of Avengers: Doomsday. Once enemies with the Fantastic Four, Doom now stands as the greatest threat the Avengers have ever faced.",
    relations: [
      { name: "Iron Man", relation: "Rival" },
      { name: "Spider-Man", relation: "Nemesis" },
      { name: "Thor", relation: "Rival" },
      { name: "Mr. Fantastic", relation: "Archenemy" },
      { name: "Human Torch", relation: "Archenemy" },
    ],
  },
  {
    name: "Kang the Conqueror",
    alterEgo: "He Who Remains",
    actor: "Jonathan Majors",
    team: "Temporal Criminals / TVA",
    description:
      "Conqueror across all of time. First appeared at the end of Loki's story as the ruler of the Temporal Loom, his multiversal ambitions set the stage for the MCU's multiverse saga.",
    relations: [
      { name: "Ant-Man", relation: "Nemesis" },
      { name: "Captain America", relation: "Nemesis" },
      { name: "Iron Man", relation: "Nemesis" },
      { name: "Doctor Strange", relation: "Nemesis" },
    ],
  },
  {
    name: "Human Torch",
    alterEgo: "Johnny Storm",
    actor: "Joseph Quinn",
    team: "Fantastic Four / Fantastic Four",
    description:
      "The Human Torch, a member of the Fantastic Four whose body generates and controls fire. The Fantastic Four's arrival into the MCU reshapes the team's dynamic and its relationship with Doom.",
    relations: [
      { name: "Mr. Fantastic", relation: "Brother" },
      { name: "Invisible Woman", relation: "Sister" },
      { name: "The Thing", relation: "Brother" },
      { name: "Doctor Doom", relation: "Archenemy" },
    ],
  },
  {
    name: "Invisible Woman",
    alterEgo: "Sue Storm",
    actor: "Vanessa Kirby",
    team: "Fantastic Four / Fantastic Four",
    description:
      "Leader of the Fantastic Four with the power to turn invisible and project force fields. Her scientific intellect and leadership anchor the family's fight against Doom.",
    relations: [
      { name: "Mr. Fantastic", relation: "Husband" },
      { name: "Human Torch", relation: "Brother" },
      { name: "The Thing", relation: "Brother-in-law" },
      { name: "Doctor Doom", relation: "Archenemy" },
    ],
  },
  {
    name: "Mr. Fantastic",
    alterEgo: "Reed Richards",
    actor: "Pedro Pascal",
    team: "Fantastic Four / Fantastic Four",
    description:
      "Genius scientist and leader of the Fantastic Four with elastic powers. His intellect and optimism define the team's approach to Doom and the wider multiverse.",
    relations: [
      { name: "Invisible Woman", relation: "Wife" },
      { name: "Human Torch", relation: "Brother-in-law" },
      { name: "The Thing", relation: "Best friend" },
      { name: "Doctor Doom", relation: "Archenemy" },
    ],
  },
  {
    name: "The Thing",
    alterEgo: "Ben Grimm",
    actor: "Ebon Moss-Bachrach",
    team: "Fantastic Four / Fantastic Four",
    description:
      "Rocky, orange-skinned strongman of the Fantastic Four. His warmth and loyalty make him the heart of the family, and a wall between Doom and everything he loves.",
    relations: [
      { name: "Mr. Fantastic", relation: "Best friend" },
      { name: "Human Torch", relation: "Brother" },
      { name: "Invisible Woman", relation: "Sister-in-law" },
      { name: "Doctor Doom", relation: "Archenemy" },
    ],
  },
  {
    name: "Loki",
    alterEgo: "Loki Laufeyson",
    actor: "Tom Hiddleston",
    team: "Asgardians / TVA / Variants",
    description:
      "God of Mischief who died in Infinity War but lives again through time-heist variants. His story at the end of the multiverse saga positions him as a key player in the events leading to Doomsday.",
    relations: [
      { name: "Thor", relation: "Brother" },
      { name: "Kang the Conqueror", relation: "Rival / temporal enemy" },
      { name: "Doctor Strange", relation: "Ally" },
      { name: "Black Panther", relation: "Ally" },
    ],
  },
  {
    name: "Bucky Barnes",
    alterEgo: "Winter Soldier",
    actor: "Sebastian Stan",
    team: "Avengers / Thunderbolts",
    description:
      "Steve Rogers' best friend, brainwashed into the Winter Soldier, now redeemed and serving as a hero in his own right. His sleeper-agent past ties him directly to the darkest chapters of the MCU.",
    relations: [
      { name: "Captain America", relation: "Best friend" },
      { name: "Falcon", relation: "Avenger ally" },
      { name: "Black Widow", relation: "Avenger ally" },
    ],
  },
  {
    name: "Black Panther",
    alterEgo: "T'Challa Jr.",
    actor: "Letitia Wright",
    team: "Wakanda / Avengers",
    description:
      "Young king of Wakanda carrying his father's legacy after T'Challa's passing. He and the Dora Milaje stand at the forefront of Wakanda's fight — and Wakanda's resources may be crucial in the battle ahead.",
    relations: [
      { name: "Shuri", relation: "Brother" },
      { name: "Queen Ramonda", relation: "Mother" },
      { name: "Okoye", relation: "General & mentor" },
      { name: "Captain America", relation: "Avenger ally" },
      { name: "Loki", relation: "Ally" },
    ],
  },
  {
    name: "Shuri",
    alterEgo: "Princess of Wakanda",
    actor: "Letitia Wright",
    team: "Wakanda / Avengers",
    description:
      "Genius princess of Wakanda and the world's greatest inventor. After assuming the Black Panther mantle, Shuri's scientific brilliance and leadership make her one of the MCU's most important young heroes.",
    relations: [
      { name: "Black Panther", relation: "Sister" },
      { name: "Queen Ramonda", relation: "Mother" },
      { name: "Okoye", relation: "Avenger ally" },
      { name: "Iron Man", relation: "Ally & collaborator" },
    ],
  },
  {
    name: "Queen Ramonda",
    alterEgo: "Queen of Wakanda",
    actor: "Angela Bassett",
    team: "Wakanda",
    description:
      "Queen mother of Wakanda and the nation itself. Her leadership during the attack on Wakanda showed the depth of her strength — and Wakanda's fate may shape the war to come.",
    relations: [
      { name: "Black Panther", relation: "Son" },
      { name: "Shuri", relation: "Daughter" },
      { name: "Okoye", relation: "General & confidante" },
    ],
  },
  {
    name: "Okoye",
    alterEgo: "Ayo",
    actor: "Danai Gurira",
    team: "Wakanda / Dora Milaje",
    description:
      "General of the Dora Milaje, Wakanda's elite warrior unit, and a former member of the Avengers. Her loyalty to Wakanda and unmatched combat skill make her a force to be reckoned with.",
    relations: [
      { name: "Black Panther", relation: "General & mentor" },
      { name: "Shuri", relation: "Avenger ally" },
      { name: "Queen Ramonda", relation: "Confidante" },
      { name: "Captain America", relation: "Former Avenger" },
    ],
  },
  {
    name: "Wolverine",
    alterEgo: "Logan / James Howlett",
    actor: "Hugh Jackman",
    team: "X-Men / Avengers",
    description:
      "The best there is at what he does — mutant with healing factor and adamantium claws. A founder of the X-Men and one of the most legendary heroes in the Marvel universe.",
    relations: [
      { name: "Professor X", relation: "Founder & mentor" },
      { name: "Magneto", relation: "Rival / frenemies" },
      { name: "Deadpool", relation: "Best friend" },
      { name: "Cyclops", relation: "Avenger ally" },
      { name: "Doctor Doom", relation: "Rival" },
    ],
  },
  {
    name: "Deadpool",
    alterEgo: "Wade Wilson",
    actor: "Ryan Reynolds",
    team: "X-Men / Mercs",
    description:
      "The Merc with a Mouth — fourth-wall-breaking mercenary and unlikely hero. His arrival in the MCU marks the beginning of the multiverse saga, and his irreverence hides a genuinely heroic heart.",
    relations: [
      { name: "Wolverine", relation: "Best friend" },
      { name: "Professor X", relation: "Ally" },
      { name: "Cyclops", relation: "Avenger ally" },
      { name: "Magneto", relation: "Ally" },
    ],
  },
  {
    name: "Professor X",
    alterEgo: "Charles Xavier",
    actor: "Patrick Stewart",
    team: "X-Men",
    description:
      "Founder of the X-Men and the most powerful telepath in the world. His dream of mutant-human coexistence has guided generations of heroes through the darkest times.",
    relations: [
      { name: "Wolverine", relation: "Protege & founder" },
      { name: "Magneto", relation: "Rival & old friend" },
      { name: "Jean Grey", relation: "Friend & mentor" },
      { name: "Cyclops", relation: "Avenger ally" },
      { name: "Deadpool", relation: "Ally" },
    ],
  },
  {
    name: "Cyclops",
    alterEgo: "Scott Summers",
    actor: "James Marsden",
    team: "X-Men / Avengers",
    description:
      "Field leader of the X-Men with powerful optic blasts. His disciplined leadership and moral clarity make him one of the team's most reliable heroes.",
    relations: [
      { name: "Jean Grey", relation: "Partner" },
      { name: "Professor X", relation: "Founder & mentor" },
      { name: "Wolverine", relation: "Avenger ally" },
      { name: "Storm", relation: "Avenger ally" },
      { name: "Deadpool", relation: "Avenger ally" },
    ],
  },
  {
    name: "Jean Grey",
    alterEgo: "Marvel Girl / Phoenix",
    actor: "Sophie Turner",
    team: "X-Men / Avengers",
    description:
      "One of the most powerful telepaths and telekinetics in the Marvel universe. Her connection to the Phoenix Force has made her both the X-Men's greatest weapon and its greatest vulnerability.",
    relations: [
      { name: "Cyclops", relation: "Partner" },
      { name: "Professor X", relation: "Friend & mentor" },
      { name: "Storm", relation: "Avenger ally" },
      { name: "Wolverine", relation: "Avenger ally" },
    ],
  },
  {
    name: "Storm",
    alterEgo: "Ororo Munroe",
    actor: "Alexandra Shipp",
    team: "X-Men / Avengers",
    description:
      "Weather-manipulating mutant and former leader of the X-Men. Her regal bearing and immense power make her one of the team's most formidable members.",
    relations: [
      { name: "Jean Grey", relation: "Avenger ally" },
      { name: "Cyclops", relation: "Avenger ally" },
      { name: "Professor X", relation: "Founder & mentor" },
      { name: "Wolverine", relation: "Avenger ally" },
    ],
  },
  {
    name: "Magneto",
    alterEgo: "Erik Lehnsherr",
    actor: "Ian McKellen",
    team: "Brotherhood of Mutants / X-Men",
    description:
      "Master of magnetism and mutantkind's most dangerous antihero. His eternal conflict with Professor X — between mutant supremacy and coexistence — is the defining struggle of the X-Men.",
    relations: [
      { name: "Professor X", relation: "Rival & old friend" },
      { name: "Wolverine", relation: "Rival" },
      { name: "Deadpool", relation: "Ally" },
      { name: "Jean Grey", relation: "Nemesis" },
    ],
  },
  {
    name: "Shang-Chi",
    alterEgo: "Shang-Chi",
    actor: "Simu Liu",
    team: "Avengers / Ten Rings",
    description:
      "Master of martial arts who walked away from his father's empire. Shang-Chi's journey from heir to hero makes him one of the MCU's most grounded fighters — and a vital ally when the multiverse needs him.",
    relations: [
      { name: "Wenwu", relation: "Father" },
      { name: "Captain Marvel", relation: "Avenger ally" },
      { name: "Spider-Man", relation: "Avenger ally" },
      { name: "Doctor Doom", relation: "Nemesis" },
    ],
  },
  {
    name: "Wenwu",
    alterEgo: "The Mandarin",
    actor: "Tony Leung",
    team: "Ten Rings",
    description:
      "Ancient warlord and leader of the Ten Rings, father of Shang-Chi. His resurrection and ambition make him one of the MCU's most tragic and dangerous villains.",
    relations: [
      { name: "Shang-Chi", relation: "Son" },
    ],
  },
  {
    name: "Vision",
    alterEgo: "Vision",
    actor: "Paul Bettany",
    team: "Avengers / Avengers Tower",
    description:
      "Synthetic being created from JARVIS and the Mind Stone. Though his original incarnation met a tragic end, Vision's legacy as a hero and his connection to the Mind Stone remain deeply woven into the MCU's fabric.",
    relations: [
      { name: "Scarlet Witch", relation: "Partner" },
      { name: "Iron Man", relation: "Creator's legacy" },
      { name: "Doctor Strange", relation: "Ally" },
    ],
  },
  {
    name: "Star-Lord",
    alterEgo: "Peter Quill",
    actor: "Chris Pratt",
    team: "Guardians of the Galaxy",
    description:
      "Half-human, half-Celestial leader of the Guardians of the Galaxy. Quill's charm, heart, and destiny as a Celestial heir make him one of the MCU's most pivotal cosmic players.",
    relations: [
      { name: "Gamora", relation: "Love interest" },
      { name: "Rocket Raccoon", relation: "Best friend" },
      { name: "Drax", relation: "Avenger ally" },
      { name: "Groot", relation: "Avenger ally" },
      { name: "Doctor Doom", relation: "Nemesis" },
    ],
  },
  {
    name: "Gamora",
    alterEgo: "Gamora",
    actor: "Zoe Saldana",
    team: "Guardians of the Galaxy",
    description:
      "Adopted daughter of Thanos and one of the galaxy's deadliest warriors. Gamora's defection from Thanos and her bond with the Guardians make her a crucial ally in the fight ahead.",
    relations: [
      { name: "Star-Lord", relation: "Love interest" },
      { name: "Drax", relation: "Avenger ally" },
      { name: "Rocket Raccoon", relation: "Avenger ally" },
      { name: "Mantis", relation: "Avenger ally" },
    ],
  },
  {
    name: "Rocket Raccoon",
    alterEgo: "Rocket",
    actor: "Bradley Cooper (voice)",
    team: "Guardians of the Galaxy",
    description:
      "Genetically engineered raccoon and tactical genius of the Guardians. Rocket's genius intellect and fierce loyalty make him the brains of the team — and one of its most tragic figures.",
    relations: [
      { name: "Star-Lord", relation: "Best friend" },
      { name: "Groot", relation: "Best friend" },
      { name: "Gamora", relation: "Avenger ally" },
      { name: "Drax", relation: "Avenger ally" },
    ],
  },
  {
    name: "Drax",
    alterEgo: "Drax the Destroyer",
    actor: "Dave Bautista",
    team: "Guardians of the Galaxy",
    description:
      "Literally a destroyer — a warrior with a heart of gold. Drax's literal-minded humor and unwavering loyalty have made him one of the Guardians' most beloved members.",
    relations: [
      { name: "Star-Lord", relation: "Avenger ally" },
      { name: "Gamora", relation: "Avenger ally" },
      { name: "Rocket Raccoon", relation: "Avenger ally" },
      { name: "Groot", relation: "Avenger ally" },
    ],
  },
  {
    name: "Groot",
    alterEgo: "Groot",
    actor: "Vin Diesel (voice)",
    team: "Guardians of the Galaxy",
    description:
      "Flora colossus and the gentle giant of the Guardians. Though he speaks only one word, Groot's sacrifice and loyalty have saved the team countless times.",
    relations: [
      { name: "Rocket Raccoon", relation: "Best friend" },
      { name: "Star-Lord", relation: "Avenger ally" },
      { name: "Drax", relation: "Avenger ally" },
      { name: "Gamora", relation: "Avenger ally" },
    ],
  },
  {
    name: "Mantis",
    alterEgo: "Mantis",
    actor: "Pom Klementieff",
    team: "Guardians of the Galaxy",
    description:
      "Empath with powerful cosmic emotions and healing abilities. Mantis's gift — and her struggle to control it — make her one of the MCU's most unique and emotionally resonant characters.",
    relations: [
      { name: "Gamora", relation: "Avenger ally" },
      { name: "Star-Lord", relation: "Avenger ally" },
      { name: "Drax", relation: "Avenger ally" },
    ],
  },
  {
    name: "Moon Knight",
    alterEgo: "Marc Spector",
    actor: "Oscar Isaac",
    team: "Avengers / Midnight Men",
    description:
      "Mercenary granted powers by the Egyptian god Khonshu. Moon Knight's fractured identity and brutal vigilante justice make him one of the MCU's darkest heroes.",
    relations: [
      { name: "Scarlet Witch", relation: "Ally" },
      { name: "Doctor Strange", relation: "Ally" },
    ],
  },
  {
    name: "Blade",
    alterEgo: "Eric Brooks",
    actor: "Mahershala Ali",
    team: "Avengers / Midnight Sons",
    description:
      "Half-vampire monster hunter, the MCU's first vampire hero. Blade's long-awaited solo film and his hunt for dark forces position him as a key player in the supernatural war ahead.",
    relations: [
      { name: "Moon Knight", relation: "Ally" },
      { name: "Doctor Strange", relation: "Ally" },
      { name: "Captain Marvel", relation: "Avenger ally" },
    ],
  },
  {
    name: "Daredevil",
    alterEgo: "Matt Murdock",
    actor: "Charlie Cox",
    team: "Avengers / Hell's Kitchen",
    description:
      "Blind lawyer turned vigilante with enhanced senses. Daredevil's street-level justice and moral complexity make him one of the MCU's most grounded heroes.",
    relations: [
      { name: "Jessica Jones", relation: "Partner" },
      { name: "Iron Fist", relation: "Ally" },
      { name: "Spider-Man", relation: "Ally" },
    ],
  },
  {
    name: "Ms. Marvel",
    alterEgo: "Kamala Khan",
    actor: "Iman Vellani",
    team: "Avengers / New Jersey",
    description:
      "Teenager who gained cosmic powers from the Terrigen crystal. Ms. Marvel's joyful spirit and connection to the wider multiverse make her a symbol of the MCU's next generation.",
    relations: [
      { name: "Captain Marvel", relation: "Fan & mentor" },
      { name: "Spider-Man", relation: "Ally" },
    ],
  },
  {
    name: "Echo",
    alterEgo: "Maya Lopez",
    actor: "Alaqua Cox",
    team: "Avengers / Midnight Sons",
    description:
      "Native American hero with enhanced abilities and a deep connection to her ancestors. Echo's journey from assassin to protector mirrors the MCU's themes of redemption.",
    relations: [
      { name: "Daredevil", relation: "Ally" },
      { name: "Kingpin", relation: "Nemesis" },
    ],
  },
  {
    name: "She-Hulk",
    alterEgo: "Jennifer Walters",
    actor: "Tatiana Maslany",
    team: "Avengers / Law",
    description:
      "Cousin of the Hulk and lawyer turned gamma-powered hero. She-Hulk's legal career and fourth-wall-breaking humor make her a unique voice in the MCU.",
    relations: [
      { name: "Hulk", relation: "Cousin" },
      { name: "Scarlet Witch", relation: "Ally" },
    ],
  },
  {
    name: "Yelena Belova",
    alterEgo: "Black Widow's sister",
    actor: "Florence Pugh",
    team: "Avengers / Thunderbolts",
    description:
      "Former Red Room assassin and Black Widow's sister. Yelena's journey from weapon to hero — and her complicated family bonds — make her one of the MCU's most compelling characters.",
    relations: [
      { name: "Black Widow", relation: "Sister" },
      { name: "Captain America", relation: "Avenger ally" },
      { name: "Shang-Chi", relation: "Avenger ally" },
      { name: "Thunderbolts", relation: "Leader" },
    ],
  },
  {
    name: "Maria Hill",
    alterEgo: "Maria Hill",
    actor: "Cobie Smulders",
    team: "S.H.I.E.L.D. / Avengers",
    description:
      "Former deputy director of S.H.I.E.L.D. and one of its most capable agents. Maria Hill's leadership and combat skills have made her a cornerstone of the MCU's spy universe.",
    relations: [
      { name: "Nick Fury", relation: "Superior" },
      { name: "Black Widow", relation: "Avenger ally" },
      { name: "Captain America", relation: "Avenger ally" },
    ],
  },
  {
    name: "Gambit",
    alterEgo: "Remy LeBeau",
    actor: "Channing Tatum",
    team: "X-Men",
    description:
      "Master thief and card sharp with the power to charge objects with kinetic energy. Gambit's charm and tragic past make him one of the X-Men's most charismatic members.",
    relations: [
      { name: "Rogue", relation: "Partner" },
      { name: "Professor X", relation: "Founder & mentor" },
      { name: "Deadpool", relation: "Ally" },
    ],
  },
  {
    name: "Rogue",
    alterEgo: "Anna Marie",
    actor: "Anna Paquin",
    team: "X-Men / Avengers",
    description:
      "Power-absorbing mutant whose touch can drain the abilities — and lives — of others. Rogue's strength and tragic loneliness have made her one of the X-Men's most iconic members.",
    relations: [
      { name: "Gambit", relation: "Partner" },
      { name: "Professor X", relation: "Founder & mentor" },
      { name: "Wolverine", relation: "Avenger ally" },
      { name: "Storm", relation: "Avenger ally" },
    ],
  },
  {
    name: "Beast",
    alterEgo: "Dr. Hank McCoy",
    actor: "Nicholas Hoult",
    team: "X-Men / Avengers",
    description:
      "Brilliant mutant scientist with superhuman strength, agility, and intellect. Beast's dual nature — gentle scholar and fierce warrior — makes him one of the X-Men's most versatile members.",
    relations: [
      { name: "Professor X", relation: "Founder & mentor" },
      { name: "Wolverine", relation: "Avenger ally" },
      { name: "Jean Grey", relation: "Avenger ally" },
      { name: "Cyclops", relation: "Avenger ally" },
    ],
  },
  {
    name: "Nightcrawler",
    alterEgo: "Kurt Wagner",
    actor: "Kodi Smit-McPhee",
    team: "X-Men / Avengers",
    description:
      "Teleporter mutant with blue fur and a deep faith. Nightcrawler's acrobatic combat style and gentle spirit make him one of the X-Men's most beloved members.",
    relations: [
      { name: "Professor X", relation: "Founder & mentor" },
      { name: "Wolverine", relation: "Avenger ally" },
      { name: "Storm", relation: "Avenger ally" },
      { name: "Cyclops", relation: "Avenger ally" },
    ],
  },
  {
    name: "Sentry",
    alterEgo: "Robert Reynolds",
    actor: "TBA",
    team: "Avengers / Dark Avengers",
    description:
      "The most powerful human being on Earth — with the power of a million exploding suns. Sentry's mental fragility and immense strength make him one of Marvel's most dangerous and tragic figures. His role in the MCU remains to be seen.",
    relations: [
      { name: "Iron Man", relation: "Avenger ally" },
      { name: "Captain America", relation: "Avenger ally" },
      { name: "Thor", relation: "Avenger ally" },
      { name: "Hulk", relation: "Avenger ally" },
      { name: "Doctor Doom", relation: "Nemesis" },
    ],
  },
];

export const imageFor = (name) => images[name] || null;

// constants/animeCatalog.ts

export type CatalogItem = {
  title: string;
  type?: 'series' | 'film';
  seasons?: number;
  episodes?: number;
};

const OVERRIDES: Record<string, { seasons?: number; episodes?: number; type?: 'series' | 'film' }> = {
  // === popular shounen / big titles ===
  "attack on titan":            { seasons: 4, episodes: 89, type: 'series' },  // 25+12+22 + (16+12) + 2 special eps
  "jujutsu kaisen":             { seasons: 2, episodes: 47, type: 'series' },  // 24 + 23
  "demon slayer":               { seasons: 4, episodes: 63, type: 'series' },  // 26 + 18 (S2) + 11 (S3) + 8 (S4)
  "spy x family":               { seasons: 2, episodes: 37, type: 'series' },  // 25 + 12
  "bleach: thousand-year blood war": { seasons: 3, episodes: 39, type: 'series' }, // Parts 1–3 ~ 13+13+13
  "my hero academia":           { seasons: 7, episodes: 159, type: 'series' }, // S1–S7 total (update if your count differs)
  "chainsaw man":               { seasons: 1, episodes: 12, type: 'series' },
  "one-punch man":              { seasons: 2, episodes: 24, type: 'series' },

  // Long-runners (set a snapshot so “Complete” snaps to something). Update as you like.
  "one piece":                  { seasons: 1, episodes: 1120, type: 'series' }, // snapshot value; bump when you want
  "gintama":                    { seasons: 10, episodes: 367, type: 'series' }, // TV series total (not counting OVAs/movies)
  "dragon ball z":              { seasons: 1, episodes: 291, type: 'series' },
  "dragon ball super":          { seasons: 1, episodes: 131, type: 'series' },

  // Sports / others
  "haikyu!!":                   { seasons: 4, episodes: 85, type: 'series' },
  "blue lock":                  { seasons: 1, episodes: 24, type: 'series' },

  // Extra fan-favorites
  "mob psycho 100":             { seasons: 3, episodes: 37, type: 'series' },
  "vinland saga":               { seasons: 2, episodes: 48, type: 'series' },
  "kaguya-sama: love is war":   { seasons: 3, episodes: 37, type: 'series' },
  "assassination classroom":    { seasons: 2, episodes: 47, type: 'series' },

  // Films (marking for clarity; episodes/seasons not applicable)
  "spirited away":              { type: 'film' },
  "your name":                  { type: 'film' },
  "weathering with you":        { type: 'film' },
  "princess mononoke":          { type: 'film' },
  "howl’s moving castle":       { type: 'film' },
  "akira":                      { type: 'film' },
  "a silent voice":             { type: 'film' },
};


export const ANIME_CATALOG: CatalogItem[] = [
  // ===== Completed / stable totals =====
  { title: 'Fullmetal Alchemist: Brotherhood', type: 'series', seasons: 1, episodes: 64 },
  { title: 'Death Note', type: 'series', seasons: 1, episodes: 37 },
  { title: 'Steins;Gate', type: 'series', seasons: 1, episodes: 24 },
  { title: 'Code Geass', type: 'series', seasons: 2, episodes: 50 },
  { title: 'Toradora!', type: 'series', seasons: 1, episodes: 25 },
  { title: 'Erased', type: 'series', seasons: 1, episodes: 12 },
  { title: 'Your Lie in April', type: 'series', seasons: 1, episodes: 22 },
  { title: 'Mob Psycho 100', type: 'series', seasons: 3, episodes: 37 },
  { title: 'Vinland Saga', type: 'series', seasons: 2, episodes: 48 },
  { title: 'Hunter x Hunter (2011)', type: 'series', seasons: 1, episodes: 148 },
  { title: 'Kaguya-sama: Love is War', type: 'series', seasons: 3, episodes: 37 },
  { title: 'Blue Lock', type: 'series', seasons: 1, episodes: 24 },
  { title: 'Naruto', type: 'series', seasons: 1, episodes: 220 },
  { title: 'Naruto Shippuden', type: 'series', seasons: 1, episodes: 500 },
  { title: 'Bleach', type: 'series', seasons: 1, episodes: 366 },
  { title: 'Chainsaw Man', type: 'series', seasons: 1, episodes: 12 },
  { title: 'Haikyu!!', type: 'series', seasons: 4, episodes: 85 },
  { title: 'Parasyte: The Maxim', type: 'series', seasons: 1, episodes: 24 },
  { title: 'One-Punch Man', type: 'series', seasons: 2, episodes: 24 },
  { title: 'Assassination Classroom', type: 'series', seasons: 2, episodes: 47 },
  { title: 'Overlord', type: 'series', seasons: 4, episodes: 52 },
  { title: 'Re:Zero − Starting Life in Another World', type: 'series', seasons: 2, episodes: 50 },
  { title: 'No Game No Life', type: 'series', seasons: 1, episodes: 12 },
  { title: 'Made in Abyss', type: 'series', seasons: 2, episodes: 25 },
  { title: 'Ranking of Kings', type: 'series', seasons: 1, episodes: 23 },
  { title: 'The Promised Neverland', type: 'series', seasons: 2, episodes: 23 },
  { title: 'Steins;Gate 0', type: 'series', seasons: 1, episodes: 23 },
  { title: 'Berserk (1997)', type: 'series', seasons: 1, episodes: 25 },
  { title: 'Hellsing', type: 'series', seasons: 1, episodes: 13 },
  { title: 'Hellsing Ultimate', type: 'series', seasons: 1, episodes: 10 },
  { title: 'Cowboy Bebop', type: 'series', seasons: 1, episodes: 26 },
  { title: 'Samurai Champloo', type: 'series', seasons: 1, episodes: 26 },
  { title: 'Neon Genesis Evangelion', type: 'series', seasons: 1, episodes: 26 },
  { title: 'FLCL', type: 'series', seasons: 1, episodes: 6 },
  { title: 'Trigun', type: 'series', seasons: 1, episodes: 26 },
  { title: 'Trigun Stampede', type: 'series', seasons: 1, episodes: 12 },
  { title: 'Great Teacher Onizuka', type: 'series', seasons: 1, episodes: 43 },
  { title: 'Monster', type: 'series', seasons: 1, episodes: 74 },
  { title: 'Yu Yu Hakusho', type: 'series', seasons: 1, episodes: 112 },
  { title: 'Black Clover', type: 'series', seasons: 1, episodes: 170 },
  { title: 'InuYasha', type: 'series', seasons: 1, episodes: 167 },
  { title: 'InuYasha: The Final Act', type: 'series', seasons: 1, episodes: 26 },
  { title: 'Sailor Moon', type: 'series', seasons: 5, episodes: 200 },
  { title: 'Nichijou', type: 'series', seasons: 1, episodes: 26 },
  { title: 'Lucky Star', type: 'series', seasons: 1, episodes: 24 },
  { title: 'K-On!', type: 'series', seasons: 2, episodes: 39 },
  { title: 'Angel Beats!', type: 'series', seasons: 1, episodes: 13 },
  { title: 'Anohana: The Flower We Saw That Day', type: 'series', seasons: 1, episodes: 11 },
  { title: 'Clannad', type: 'series', seasons: 1, episodes: 23 },
  { title: 'Clannad: After Story', type: 'series', seasons: 1, episodes: 24 },
  { title: 'Psycho-Pass (S1)', type: 'series', seasons: 1, episodes: 22 },
  { title: 'Tokyo Ghoul', type: 'series', seasons: 1, episodes: 12 },
  { title: 'Tokyo Ghoul √A', type: 'series', seasons: 1, episodes: 12 },
  { title: 'Tokyo Ghoul:re', type: 'series', seasons: 2, episodes: 24 },
  { title: 'Fate/Zero', type: 'series', seasons: 2, episodes: 25 },
  { title: 'Fate/stay night: Unlimited Blade Works', type: 'series', seasons: 2, episodes: 26 },
  { title: 'Dragon Ball Z', type: 'series', seasons: 1, episodes: 291 },
  { title: 'Dragon Ball Super', type: 'series', seasons: 1, episodes: 131 },
  

  // ===== Ongoing / variable totals (left blank to avoid wrong data) =====
  { title: 'Attack on Titan', type: 'series' },
  { title: 'Demon Slayer', type: 'series' },
  { title: 'Jujutsu Kaisen', type: 'series' },
  { title: 'One Piece', type: 'series' },
  { title: 'Bleach: Thousand-Year Blood War', type: 'series' },
  { title: 'My Hero Academia', type: 'series' },
  { title: 'Spy x Family', type: 'series' },
  { title: 'Bungo Stray Dogs', type: 'series' },
  { title: 'Sword Art Online', type: 'series' },
  { title: 'JoJo’s Bizarre Adventure', type: 'series' },
  { title: 'Dr. Stone', type: 'series' },
  { title: 'The Eminence in Shadow', type: 'series' },
  { title: 'That Time I Got Reincarnated as a Slime', type: 'series' },
  { title: 'Oshi no Ko', type: 'series' },
  { title: 'Frieren: Beyond Journey’s End', type: 'series' },
  { title: 'Mushoku Tensei: Jobless Reincarnation', type: 'series' },
  { title: 'Gintama', type: 'series' },
  { title: 'Solo Leveling', type: 'series' },

  // ===== Films =====
  { title: 'Spirited Away', type: 'film' },
  { title: 'Princess Mononoke', type: 'film' },
  { title: 'Howl’s Moving Castle', type: 'film' },
  { title: 'My Neighbor Totoro', type: 'film' },
  { title: 'Nausicaä of the Valley of the Wind', type: 'film' },
  { title: 'Castle in the Sky', type: 'film' },
  { title: 'Kiki’s Delivery Service', type: 'film' },
  { title: 'Ponyo', type: 'film' },
  { title: 'The Wind Rises', type: 'film' },
  { title: 'The Tale of the Princess Kaguya', type: 'film' },
  { title: 'When Marnie Was There', type: 'film' },
  { title: 'Grave of the Fireflies', type: 'film' },
  { title: 'Your Name', type: 'film' },
  { title: 'Weathering With You', type: 'film' },
  { title: 'Suzume', type: 'film' },
  { title: 'Akira', type: 'film' },
  { title: 'Ghost in the Shell (1995)', type: 'film' },
  { title: 'Perfect Blue', type: 'film' },
  { title: 'Paprika', type: 'film' },
  { title: 'A Silent Voice', type: 'film' },
  { title: 'The Girl Who Leapt Through Time', type: 'film' },
  { title: 'Summer Wars', type: 'film' },
];

export const findSuggestions = (q: string) => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return ANIME_CATALOG.filter((it) => it.title.toLowerCase().includes(s)).slice(0, 20);
};

export const getCatalogCounts = (title: string) => {
  const key = title.trim().toLowerCase();
  const override = OVERRIDES[key];
  const cat = ANIME_CATALOG.find((x) => x.title.trim().toLowerCase() === key);
  const seasons = override?.seasons ?? cat?.seasons;
  const episodes = override?.episodes ?? cat?.episodes;
  const type = override?.type ?? cat?.type;
  return { seasons, episodes, type };
};

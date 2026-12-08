// Creates the schema and seeds audience ratings.
// Usage: node --env-file=.env.local scripts/setup.mjs [--reset]
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
const reset = process.argv.includes("--reset");

if (reset) {
  await sql`drop table if exists ratings`;
  await sql`drop table if exists sessions`;
  await sql`drop table if exists users`;
}

await sql`create table if not exists users (
  id serial primary key,
  username text not null unique,
  name text not null,
  password_hash text not null,
  is_seed boolean not null default false,
  created_at timestamptz not null default now()
)`;
await sql`create table if not exists sessions (
  token_hash text primary key,
  user_id int not null references users(id) on delete cascade,
  expires_at timestamptz not null
)`;
await sql`create table if not exists ratings (
  user_id int not null references users(id) on delete cascade,
  title_slug text not null,
  sahi boolean not null,
  review text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, title_slug)
)`;
await sql`create index if not exists ratings_title_idx on ratings (title_slug, updated_at desc)`;

const [{ n }] = await sql`select count(*)::int as n from ratings`;
if (n > 0) {
  console.log(`Schema ready. ${n} ratings already present, skipping seed.`);
  process.exit(0);
}

// Deterministic PRNG so the seed is reproducible.
let s = 20261208;
const rand = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
const shuffle = (a) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

const PEOPLE = [
  ["aditi_watches", "Aditi Sharma"], ["rahul.k", "Rahul Kulkarni"], ["chai_and_cinema", "Sneha Iyer"],
  ["filmy_faraz", "Faraz Ahmed"], ["madras_talkies", "Vignesh R"], ["priya.reviews", "Priya Nair"],
  ["thrissur_thomas", "Thomas Mathew"], ["bong_buff", "Sourav Das"], ["puneri_pallavi", "Pallavi Joshi"],
  ["teluguthambi", "Sai Teja"], ["kannadakid", "Manoj Gowda"], ["ankit_on_ott", "Ankit Verma"],
  ["zoya.frames", "Zoya Khan"], ["deepak_d", "Deepak Dubey"], ["meghna.m", "Meghna Menon"],
  ["vivek_reels", "Vivek Reddy"], ["harleen_k", "Harleen Kaur"], ["nikhil.n", "Nikhil Nambiar"],
  ["ishita_b", "Ishita Banerjee"], ["sid_sees", "Siddhant Patil"], ["kavitha.k", "Kavitha Krishnan"],
  ["arnav.a", "Arnav Agarwal"], ["tanvi_t", "Tanvi Thakur"], ["lokesh.l", "Lokesh Babu"],
  ["rohit.r", "Rohit Rawat"], ["ayesha.s", "Ayesha Siddiqui"], ["karan.m", "Karan Mehta"],
  ["divya_d", "Divya Devarajan"], ["gaurav.g", "Gaurav Gupta"], ["neha.cinephile", "Neha Saxena"],
  ["arjun.p", "Arjun Pillai"], ["swati.s", "Swati Shinde"], ["imran.i", "Imran Sheikh"],
  ["lavanya.l", "Lavanya Rao"], ["yash.y", "Yash Malhotra"], ["shreya.s", "Shreya Sathe"],
  ["mohan.m", "Mohan Kumar"], ["ritu.r", "Ritu Bhatt"], ["abhi.reels", "Abhishek Jain"],
  ["fathima.f", "Fathima Beevi"],
];

// slug: [sahi, total]
const TARGETS = {
  "12th-fail": [37, 39], "laapataa-ladies": [36, 38], jawan: [31, 38], "stree-2": [30, 36],
  animal: [23, 37], adipurush: [6, 34], chhaava: [32, 38], saiyaara: [26, 35], rrr: [35, 38],
  "kalki-2898-ad": [27, 36], "pushpa-2": [28, 38], jailer: [30, 37], maharaja: [34, 36],
  coolie: [17, 33], "manjummel-boys": [35, 37], premalu: [33, 35], "lokah-chapter-1": [30, 34],
  kantara: [35, 38], "kgf-chapter-2": [31, 37], sairat: [32, 34], "baipan-bhari-deva": [27, 31],
  aparajito: [21, 24], "scam-1992": [37, 38], heeramandi: [16, 32], "kota-factory": [32, 36],
  "paatal-lok": [31, 34],
};

const SAHI_LINES = [
  "Worth every minute.", "Watched it twice already.", "Took my parents and they loved it.",
  "Goosebumps at the interval.", "The performances are top class.", "Didn't expect it to hit this hard.",
  "Paisa vasool.", "Perfect Friday night watch with friends.", "The music is still on repeat.",
  "Easily one of the best I've seen this year.", "Strong writing, no dull moments.", "That climax though.",
  "Cried, laughed, clapped. In that order.", "Every actor is in top form.",
];
const NAHI_LINES = [
  "Too long. Could lose forty minutes easily.", "Fell asleep in the second half.", "All hype, no story.",
  "Expected a lot more.", "The trailer was better than the film.", "Loud and pointless.",
  "Couldn't connect with any of the characters.", "Not worth the ticket price.",
  "Great first half, then it falls apart.", "Wait for it to hit OTT.", "The songs broke the flow every time.",
  "Felt like I'd seen it all before.", "Walked out at the interval.", "Good actors wasted on a weak script.",
];

const userIds = [];
for (const [username, name] of PEOPLE) {
  const [row] = await sql`insert into users (username, name, password_hash, is_seed)
    values (${username}, ${name}, 'seed:disabled', true) returning id`;
  userIds.push(row.id);
}

const DAY = 864e5;
const values = [];
for (const [slug, [sahi, total]] of Object.entries(TARGETS)) {
  const raters = shuffle(userIds).slice(0, total);
  const verdicts = shuffle([...Array(sahi).fill(true), ...Array(total - sahi).fill(false)]);
  // Draw review lines without replacement so a title never shows the same line twice.
  const pools = { true: shuffle(SAHI_LINES), false: shuffle(NAHI_LINES) };
  raters.forEach((uid, i) => {
    const v = verdicts[i];
    const withText = rand() < 0.35;
    const review = withText ? (pools[v].pop() ?? null) : null;
    const at = new Date(Date.now() - (8 + rand() * 110) * DAY).toISOString();
    values.push({ uid, slug, v, review, at });
  });
}

for (let i = 0; i < values.length; i += 200) {
  const chunk = values.slice(i, i + 200);
  await sql.query(
    `insert into ratings (user_id, title_slug, sahi, review, created_at, updated_at)
     select * , created_at from unnest($1::int[], $2::text[], $3::bool[], $4::text[], $5::timestamptz[])
       as t(user_id, title_slug, sahi, review, created_at)`,
    [chunk.map((r) => r.uid), chunk.map((r) => r.slug), chunk.map((r) => r.v), chunk.map((r) => r.review), chunk.map((r) => r.at)],
  );
}

console.log(`Seeded ${userIds.length} users and ${values.length} ratings.`);

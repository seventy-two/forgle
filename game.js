// Forgle's daily commission and scoring. Everything here is pure so it runs
// the same in the browser and in tests.

import { BLADES, bladeById, pointLength } from "./blades.js";
import { PATTERNS } from "./detail.js";
import { STEELS } from "./steels.js";
import { sectionLengths } from "./forge.js";

export const SECTIONS = 8; // the blade is forged a section at a time
export const BILLET_SCALE = 1.25; // the billet starts this much wider than the blade's widest section
export const STOCK = [2.9, 4.5]; // mm: the range of the edge's thickness off the anvil
export const FIRST_DAY = "2026-10-15"; // Forgle #1
export const DECOR_DAYS = 0.6; // the share of a blade's days it's decorated, if it has a decoration
// SEED salts the daily draws. It was "forgle" until a day in, when #1 was
// redrawn (from a seax to a gladius) before launch.
const SEED = "forgle5";

// mulberry32: a small, fast seeded PRNG.
function mulberry32(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// FNV-1a hash of a string, for seeding.
function hash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function shuffle(arr, rand) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const between = (rand, [lo, hi]) => lo + (hi - lo) * rand();
const round = (x, step) => Math.round(x / step) * step;

// DAY_START_HOUR is when the game's day moves on, UK time: a day runs from
// 5am to 5am the next morning, as on the dailies tracker.
export const DAY_START_HOUR = 5;

const ukClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
});

// ukParts is t's UK date and hour, as numbers: { year, month, day, hour }.
function ukParts(t) {
  return Object.fromEntries(ukClock.formatToParts(t).filter((p) => p.type !== "literal").map((p) => [p.type, Number(p.value)]));
}

// addDays moves a YYYY-MM-DD key n calendar days on (back, if n < 0).
export function addDays(key, n) {
  return new Date(Date.parse(key) + n * 86400000).toISOString().slice(0, 10);
}

// dayKey is the game's day at t as YYYY-MM-DD: the UK date, except before
// 5am UK time, when it is still the day before. Everyone gets the same game
// on the same day, in GMT or BST.
export function dayKey(t = new Date()) {
  const p = ukParts(t);
  const key = `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
  return p.hour < DAY_START_HOUR ? addDays(key, -1) : key;
}

// msUntilNextDay is how long from now until the next day starts, at the
// next 5am UK time.
export function msUntilNextDay(now = new Date()) {
  const [y, m, d] = addDays(dayKey(now), 1).split("-").map(Number);
  // 5am UK is 5am UTC in GMT and 4am UTC in BST (clocks never change near 5am).
  const gmt = Date.UTC(y, m - 1, d, DAY_START_HOUR);
  const at = ukParts(new Date(gmt)).hour === DAY_START_HOUR ? gmt : gmt - 3600000;
  return at - now.getTime();
}

// pastKey reads an earlier day from a page's hash: "#12" (puzzle 12) or
// "#2026-10-21". Only days from #1 up to yesterday count; anything else is
// null, so the page plays today's.
export function pastKey(hash, today = dayKey()) {
  const h = String(hash || "").replace(/^#/, "");
  let key = null;
  if (/^\d{1,5}$/.test(h)) key = new Date(Date.parse(FIRST_DAY) + (Number(h) - 1) * 86400000).toISOString().slice(0, 10);
  else if (/^\d{4}-\d{2}-\d{2}$/.test(h) && !Number.isNaN(Date.parse(h))) key = h;
  return key && key >= FIRST_DAY && key < today ? key : null;
}

// dayNumber is the puzzle number for a day key, counting FIRST_DAY as 1.
export function dayNumber(key) {
  return Math.round((Date.parse(key) - Date.parse(FIRST_DAY)) / 86400000) + 1;
}

export const FIRST_BLADES = 12; // the game began with this many blades, and went round them three times
export const MORE_FROM = 36; // how many days in the rest joined: #37, 20 Nov 2026

// bladeForDay picks the day's kind of blade. The blades come round in a
// shuffled cycle, so each turns up once every time round: the first twelve
// for the first 36 days (so earlier days stay as they were), then all of
// them.
export function bladeForDay(key) {
  const n = dayNumber(key) - 1;
  const [list, m, salt] = n < MORE_FROM ? [BLADES.slice(0, FIRST_BLADES), n, ":cycle:"] : [BLADES, n - MORE_FROM, ":round:"];
  const cycle = Math.floor(m / list.length);
  const order = shuffle(list, mulberry32(hash(SEED + salt + cycle)));
  return order[((m % list.length) + list.length) % list.length];
}

// commission builds a day's commission: the blade, its steel, its size and
// shape (a target width for each section), the billet it's forged from, the
// grind (bevel height, and the edge's thickness per section before it), how
// the quench rocks it, and the hardness it must be tempered to; and how it
// looks: a pattern-welded billet's pattern, or on some days a decoration
// (see decor in blades.js). blade is the day's, unless one is asked for.
export function commission(key, blade = bladeForDay(key)) {
  const rand = mulberry32(hash(SEED + ":" + key));
  const steels = blade.steels || STEELS.map((s) => s.id);
  const steel = steels[Math.floor(rand() * steels.length)];
  const length = round(between(rand, blade.length), 5);
  const width = round(between(rand, blade.width), 0.5);
  const curve = blade.curve ? Math.round(between(rand, blade.curve.amount)) : 0;

  const widths = Array.from({ length: SECTIONS }, (_, i) => Number((width * blade.profile((i + 0.5) / SECTIONS)).toFixed(1)));
  const body = length - pointLength(blade, widths[SECTIONS - 1]);
  const lengths = Array(SECTIONS).fill(body / SECTIONS);
  const billet = Math.ceil(Math.max(...widths) * BILLET_SCALE);
  // How high the grind line runs, and how thick the edge comes off the
  // anvil along the blade (forging never leaves it even).
  const bevel = Number(between(rand, blade.bevel).toFixed(2));
  const stock = Array.from({ length: SECTIONS }, () => Number(between(rand, STOCK).toFixed(1)));
  // How the quench rocks the blade: a few waves, the slowest strongest.
  const wobble = [0.3, 0.7, 1.5].map((f, i) => ({
    f: Number((f * between(rand, [0.8, 1.25])).toFixed(3)),
    phase: Number((rand() * 2 * Math.PI).toFixed(3)),
    amp: [1, 0.35, 0.06][i],
    sign: rand() < 0.5 ? -1 : 1,
  }));

  // Its looks are drawn apart from the rest, so they can change without
  // moving a day's numbers.
  const look = mulberry32(hash(SEED + ":look:" + key));
  const kinds = Object.keys(PATTERNS);
  const pattern = steel === "damascus" ? { kind: kinds[Math.floor(look() * kinds.length)], seed: hash(SEED + ":pattern:" + key) } : null;
  const decor = !pattern && blade.decor && look() < DECOR_DAYS ? blade.decor[Math.floor(look() * blade.decor.length)] : null;

  return {
    key,
    number: dayNumber(key),
    pattern,
    decor,
    blade: blade.id,
    steel,
    length,
    width,
    curve,
    widths,
    lengths,
    billet,
    areas: widths.map((w, i) => w * lengths[i]),
    hardness: blade.hardness,
    bevel,
    stock,
    wobble,
  };
}

// barLength is a forged bar's overall length, point and all.
export function barLength(c, bar) {
  const lengths = sectionLengths(bar);
  return lengths.reduce((a, b) => a + b, 0) + pointLength(bladeById[c.blade], bar.widths.at(-1));
}

const clamp01 = (x) => Math.max(0, Math.min(1, x));

// forgeScore is 0–100 for how closely the forged bar matches the
// commission: three quarters for the profile (each section's width; every
// 1% off on average costs 10 points of it) and a quarter for the length
// (every 1% off costs 20 points of it).
export function forgeScore(c, bar) {
  const errors = bar.widths.map((w, i) => w / c.widths[i] - 1);
  const meanError = errors.reduce((s, e) => s + Math.abs(e), 0) / errors.length;
  const length = barLength(c, bar);
  const lengthError = length / c.length - 1;
  const profile = 100 * clamp01(1 - meanError / 0.1);
  const len = 100 * clamp01(1 - Math.abs(lengthError) / 0.05);
  return {
    score: Math.round(0.75 * profile + 0.25 * len),
    profile: Math.round(profile),
    length: Math.round(len),
    errors,
    meanError,
    lengthMm: length,
    lengthError,
  };
}


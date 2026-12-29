// Turns a messy pasted list into categorized items. No React, no network, no storage.
import {
  AISLES,
  CANNED_UNITS,
  FLAVOUR_WORDS,
  KEYWORDS,
  SHORT_COMPOUND_ENDINGS,
  UNCATEGORIZED,
  UNITS,
} from '../data/aisleDictionary.js';
import { getAisleOrder } from '../data/storeLayouts.js';

/* ---------------------------------- text helpers --------------------------------- */

/** Lowercase, umlauts and accents removed, punctuation to spaces: "Käse!" -> "kase". */
export function normalize(text) {
  return text
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const spellOutUmlauts = (text) =>
  text.toLowerCase().normalize('NFC').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');

/** The word plus its possible singulars, best guess first (EN and DE endings). */
function wordForms(word) {
  const forms = [word];
  if (word.endsWith('ies') && word.length > 4) forms.push(`${word.slice(0, -3)}y`);
  for (const ending of ['s', 'n', 'e', 'es', 'en', 'er', 'ern']) {
    const stem = word.slice(0, -ending.length);
    if (word.endsWith(ending) && stem.length >= (ending === 's' ? 3 : 4)) forms.push(stem);
  }
  return forms;
}

/* -------------------------- keyword index (built once on load) ------------------------- */

const WORDS = new Map(); // "kase" -> { keyword, aisle }
const ENDINGS = new Map(); // words that may close a compound: all German ones, longer English ones
const PHRASES = new Map(); // "peanut butter" -> { keyword, aisle }
let longestPhrase = 1;

for (const [aisle, lists] of Object.entries(KEYWORDS)) {
  const entries = Object.entries(lists).flatMap(([list, keywords]) => keywords.map((k) => [list, k]));
  for (const [list, keyword] of entries) {
    for (const key of new Set([normalize(keyword), normalize(spellOutUmlauts(keyword))])) {
      const size = key.split(' ').length;
      const index = size > 1 ? PHRASES : WORDS;
      if (!index.has(key)) index.set(key, { keyword, aisle });
      // Short English words cause false hits: "washing" ends in "hing" (asafoetida).
      if (size === 1 && (list === 'de' || (list === 'en' && key.length >= 5))) ENDINGS.set(key, index.get(key));
      longestPhrase = Math.max(longestPhrase, size);
    }
  }
}

const FLAVOURS = new Set(FLAVOUR_WORDS.map(normalize));
const CANNED = new Set(CANNED_UNITS.map(normalize));

/* ------------------------------------ splitting ----------------------------------- */

const byLengthDesc = (a, b) => b.length - a.length;
const UNIT = [...UNITS].sort(byLengthDesc).join('|'); // longest first: "packung" before "pack"
const END = '(?![\\p{L}\\p{N}])'; // \b does not understand umlauts

// "1,5 l" and "3,5%" are decimals; the comma in "Milch,Eier" or "Cola 2,3 Äpfel" is not.
const DECIMAL_COMMA = new RegExp(`(\\d),(\\d{1,3})(?=\\s*(?:%|(?:${UNIT})${END}))`, 'giu');
const COMMA_TOKEN = '\uE000';

/** Split pasted text into raw entries on newlines, commas, semicolons and bullets. */
export function splitList(text) {
  return text
    .normalize('NFC')
    .replace(DECIMAL_COMMA, `$1${COMMA_TOKEN}$2`)
    .replace(/\([^()\n]*\)/g, (group) => group.replace(/,/g, COMMA_TOKEN)) // "Käse (Gouda, Feta)"
    .split(/[\n\r,;•·]+/)
    .map((entry) => entry.replaceAll(COMMA_TOKEN, ','))
    .map(cleanEntry)
    .filter((entry) => /[\p{L}\p{N}]/u.test(entry));
}

const HEADING =
  /^(?:my |meine )?(?:shopping list|grocery list|groceries|shopping|einkaufsliste|einkaufszettel|einkauf|einkaufen)(?:\s*:\s*|$)/i;

function cleanEntry(entry) {
  return entry
    .replace(/^\s*(?:[-–—*+>]+\s+|[-–—*]+(?=\p{L})|\[[ xX]?\]\s*|[☐☑☒✓✔✅]\uFE0F?\s*)+/u, '') // bullets, checkboxes
    .replace(/^\s*\d{1,2}[.)]\s+(?=\S)/, '') // "1. Milk"
    .replace(HEADING, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/* ------------------------------------ quantities ----------------------------------- */

const NUMBER = '(?:\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:[.,]\\d+)?\\s*[½¼¾]?|[½¼¾])';
const RANGE = `(?:ca\\.?\\s*|~\\s*)?${NUMBER}(?:\\s*[-–]\\s*${NUMBER})?`;
const AMOUNT = `${RANGE}(?:\\s*(?:${UNIT})\\.?${END})?`;
// One or more amounts in a row: "2x", "200 g", "2 x 500g", "6 Dosen 400g"
const LEADING = new RegExp(`^(${AMOUNT}(?:\\s*(?:x\\s*|à\\s*)?${AMOUNT})*)(?=\\s|$)\\s*(?:of\\s+)?`, 'iu');
const LEADING_NUMBER = /^(\d+)\s+(?=\p{L}{3})/u; // "6 rolls": here the unit is the item
const LEADING_WORD = new RegExp(
  `^((?:an?|one|two|three|ein(?:e|en)?|zwei|drei|half a|halbes)\\s+(?:${UNIT})${END})\\s+(?:of\\s+)?`, 'iu');
const TRAILING_X = /[\s(]+(x\s*\d+)\)?$/iu;
const TRAILING = new RegExp(`(?:\\s+|\\s*\\()(${AMOUNT}(?:\\s*(?:x\\s*)?${AMOUNT})*)\\)?$`, 'iu');

// Brand names that start with a digit.
const NUMERIC_NAMES = /^7\s?up\b/i;
// "Mehl Type 405", "Windeln Größe 4"
const NUMBER_IS_PART_OF_NAME = /(?:^|\s)(?:type|typ|nr\.?|no\.?|size|gr\.|größe|stärke)\s*\d+$/i;

/** "Milch 3,5% 2x" -> { quantity: "2x", name: "Milch 3,5%" } */
export function extractQuantity(entry) {
  if (NUMERIC_NAMES.test(entry)) return { quantity: '', name: entry };

  const parts = [];
  let name = entry;

  // The name must survive: "200g" alone stays a name, it does not become an empty item.
  const take = (pattern) => {
    const match = name.match(pattern);
    if (!match) return;
    const rest = name.replace(pattern, ' ').replace(/\s+/g, ' ').trim();
    if (!/\p{L}/u.test(rest) || rest.startsWith('%')) return;
    parts.push(match[1].trim());
    name = rest;
  };

  take(LEADING);
  if (parts.length === 0) take(LEADING_NUMBER);
  if (parts.length === 0) take(LEADING_WORD);
  take(TRAILING_X);
  if (!NUMBER_IS_PART_OF_NAME.test(name)) take(TRAILING);

  return { quantity: parts.join(' · '), name: name.replace(/^[\s:.\-–]+|[\s:.\-–]+$/g, '') };
}

/* ------------------------------------- matching ------------------------------------ */

/** True when a and b differ by one insert, delete, replace or swap of neighbours. */
function isOneTypoApart(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length === b.length) {
    if (a.slice(i + 1) === b.slice(i + 1)) return true;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  }
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

function findWord(word) {
  for (const form of wordForms(word)) {
    if (WORDS.has(form)) return WORDS.get(form);
  }
  return null;
}

/** German compounds: the last part names the thing, so "vollkornbrot" is a "brot". */
function findCompound(word, original) {
  const [asTyped, ...singulars] = wordForms(word);
  const longestEnding = (form) => {
    for (let start = 2; start <= form.length - 4; start++) {
      const hit = ENDINGS.get(form.slice(start));
      if (hit) return hit;
    }
    return null;
  };

  const exact = longestEnding(asTyped);
  if (exact) return exact;
  // Before singulars, or "Kamillentee" loses its "e" and turns into an "Ente" (duck).
  for (const { endings, aisle } of SHORT_COMPOUND_ENDINGS) {
    const ending = endings.find((e) => original.length >= e.length + 3 && original.endsWith(e));
    if (ending) return { keyword: ending, aisle };
  }
  return singulars.map(longestEnding).find(Boolean) ?? null;
}

function findTypo(word, minLength = 6) {
  if (word.length < minLength) return null;
  for (const [key, hit] of WORDS) {
    if (key.length >= 5 && key[0] === word[0] && isOneTypoApart(word, key)) return hit;
  }
  return null;
}

/** All keyword hits in reading order; phrases consume their words first. */
function findMatches(text) {
  // Split first, normalize second, so originals and normalized words stay aligned.
  const originals = text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const words = originals.map(normalize);
  const used = new Set();
  const matches = [];

  for (let size = Math.min(longestPhrase, words.length); size > 1; size--) {
    for (let i = 0; i + size <= words.length; i++) {
      const span = Array.from({ length: size }, (_, k) => i + k);
      if (span.some((k) => used.has(k))) continue;
      const start = words.slice(i, i + size - 1).join(' ');
      const hit = wordForms(words[i + size - 1])
        .map((last) => PHRASES.get(`${start} ${last}`))
        .find(Boolean);
      if (!hit) continue;
      span.forEach((k) => used.add(k));
      matches.push({ ...hit, position: i + size - 1, isPhrase: true });
    }
  }

  const addWith = (finder) =>
    words.forEach((word, position) => {
      if (used.has(position)) return;
      const hit = finder(word, originals[position]);
      if (!hit) return;
      used.add(position);
      matches.push({ ...hit, position, isPhrase: false });
    });

  // A typo in a long word is checked before compounds, or "Kaffebohnen" becomes "Bohnen".
  addWith((word, original) => findWord(word) ?? findTypo(word, 9) ?? findCompound(word, original));
  if (matches.length === 0) addWith((word) => findTypo(word));

  return matches.sort((a, b) => a.position - b.position);
}

const isFlavour = (match) =>
  !match.isPhrase && (match.aisle === 'produce' || FLAVOURS.has(normalize(match.keyword)));

/** The product is the last non-flavour hit: "strawberry yogurt" and "Joghurt Erdbeere" -> dairy. */
function pickBest(matches) {
  return matches.findLast((match) => !isFlavour(match)) ?? matches.at(-1) ?? null;
}

const FROZEN = /(?:^|\s)(?:frozen|tk|tiefkuhl\w*|tiefkuehl\w*|tiefgekuhlt\w*|tiefgekuehlt\w*|gefroren\w*)(?:\s|$)/;
const PRESERVED = /(?:^|\s)(?:canned|tinned|dried|pickled|getrocknet\w*|eingelegt\w*|dosen\w+|im glas|in der dose|in dosen)(?:\s|$)/;
const CONNECTOR = /\s(?:with|without|for|mit|ohne|für|fuer|zum|zur|aus|in|im)\s.*$/iu; // "Brot mit Kürbiskernen"

/** Find the aisle for one cleaned item name. */
export function categorize(name, quantity = '') {
  const plain = normalize(name);
  if (FROZEN.test(plain)) return { aisle: 'frozen', matchedKeyword: 'frozen' };

  // Try the core of the name first, then everything including notes in brackets.
  const withoutNotes = name.replace(/\([^)]*\)/g, ' ').trim();
  const core = withoutNotes.replace(CONNECTOR, '');
  let best = null;
  for (const candidate of new Set([core, withoutNotes, name])) {
    best = pickBest(findMatches(candidate));
    if (best) break;
  }
  if (!best) return { aisle: UNCATEGORIZED, matchedKeyword: null };

  const isCanned = normalize(quantity).split(' ').some((word) => CANNED.has(word.replace(/^\d+/, '')));
  const isPreserved = PRESERVED.test(plain) || isCanned;
  const aisle = isPreserved && best.aisle === 'produce' ? 'pantry' : best.aisle;
  return { aisle, matchedKeyword: best.keyword };
}

/* ------------------------------------ public API ----------------------------------- */

// crypto.randomUUID only exists on https and localhost, so it is missing when you open
// the dev server from a phone over Wi-Fi (http://192.168.x.x).
let counter = 0;
const createId = () => `${Date.now().toString(36)}-${(counter++).toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

/**
 * Parse one entry. `overrides` maps normalize(name) -> aisle id, so an item the user
 * moved by hand can land in the right aisle next time.
 */
export function parseItem(rawEntry, overrides = {}) {
  const raw = cleanEntry(rawEntry.normalize('NFC'));
  const { quantity, name } = extractQuantity(raw);
  const key = normalize(name);
  const chosen = Object.hasOwn(overrides, key) && AISLES[overrides[key]] ? overrides[key] : null;
  const { aisle, matchedKeyword } = chosen
    ? { aisle: chosen, matchedKeyword: null }
    : categorize(name, quantity);
  return { id: createId(), raw, name, quantity, aisle, matchedKeyword, checked: false };
}

/** Parse a whole pasted list into items, in the order they were typed. */
export function parseList(text, overrides = {}) {
  return splitList(text).map((entry) => parseItem(entry, overrides));
}

/** Group items into the walking order of a store. Empty aisles are left out. */
export function groupByAisle(items, storeId) {
  return getAisleOrder(storeId)
    .map((aisleId) => ({
      ...AISLES[aisleId],
      items: items.filter((item) => (AISLES[item.aisle] ? item.aisle : UNCATEGORIZED) === aisleId),
    }))
    .filter((group) => group.items.length > 0);
}

/** Paste in, sorted sections out. */
export function parseAndSort(text, storeId, overrides = {}) {
  return groupByAisle(parseList(text, overrides), storeId);
}

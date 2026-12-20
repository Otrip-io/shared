import { USERNAME_REGEX } from './patterns';
import { isReservedUsername } from './reserved-usernames';
import { hasBlockedWords } from './content';

/** The longest username or club link (USERNAME_REGEX). */
const HANDLE_MAX = 20;
/** Accent marks left behind once letters are split from them ("é" → "e" + mark). */
const ACCENT_MARKS = /[̀-ͯ]/g;

/**
 * A name as people type it → the start of a username or club link: Latin
 * letters and digits, the words joined by "_" ("Sara Ahmed" → "sara_ahmed",
 * "Café Été" → "cafe_ete"). Words that would pass 20 characters are left off.
 * Letters of other scripts have no Latin form here, so an Arabic or Japanese
 * name gives "" and the caller keeps its own fallback.
 */
export function handleBaseFromName(name: string): string {
  const words = name.normalize('NFKD').replace(ACCENT_MARKS, '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  let base = '';
  for (const word of words) {
    const next = base ? `${base}_${word}` : word;
    if (next.length > HANDLE_MAX) break;
    base = next;
  }
  return base || (words[0] ?? '').slice(0, HANDLE_MAX);
}

/** `base` with a number on the end, shortened so the whole still fits ("sara_ahmed" + "27" → "sara_ahmed27"). */
export function handleWithDigits(base: string, digits: string): string {
  return `${base.slice(0, HANDLE_MAX - digits.length)}${digits}`;
}

/** Fits the username rules, is not reserved and holds no blocked word: the server takes it unless someone has it. */
export function isUsableHandle(handle: string): boolean {
  return USERNAME_REGEX.test(handle) && !isReservedUsername(handle) && !hasBlockedWords(handle.replace(/[._]/g, ' '));
}

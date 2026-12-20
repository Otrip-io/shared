/**
 * A name as people type it → the start of a username or club link: Latin
 * letters and digits, the words joined by "_" ("Sara Ahmed" → "sara_ahmed",
 * "Café Été" → "cafe_ete"). Words that would pass 20 characters are left off.
 * Letters of other scripts have no Latin form here, so an Arabic or Japanese
 * name gives "" and the caller keeps its own fallback.
 */
export declare function handleBaseFromName(name: string): string;
/** `base` with a number on the end, shortened so the whole still fits ("sara_ahmed" + "27" → "sara_ahmed27"). */
export declare function handleWithDigits(base: string, digits: string): string;
/** Fits the username rules, is not reserved and holds no blocked word: the server takes it unless someone has it. */
export declare function isUsableHandle(handle: string): boolean;

/**
 * `text` without its emoji — join questions and answers are words only (user,
 * 2026-12-09): they print on an event's guest list. Text with none comes back
 * as it is; taking one out from between two words leaves one space.
 */
export declare function stripEmoji(text: string): string;

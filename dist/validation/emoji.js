"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stripEmoji = stripEmoji;
/**
 * Every emoji Unicode lists, with what hangs on to one: the emoji-style mark,
 * the joiner (families, flags), skin tones and flag tags. Then the mark and the
 * keycap on their own, so "1️⃣" becomes "1".
 *
 * Plain ranges, because the phone's engine is not asked for `\p{…}`. Left alone
 * are the signs people type as text: © ® ™ ‼ ⁉ ℹ, plain arrows, digits.
 */
const EMOJI = /[\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26A7\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u{1F000}-\u{1FAFF}][️‍\u{1F3FB}-\u{1F3FF}\u{E0020}-\u{E007F}]*|[️⃣]/gu;
/**
 * `text` without its emoji — join questions and answers are words only (user,
 * 2026-12-09): they print on an event's guest list. Text with none comes back
 * as it is; taking one out from between two words leaves one space.
 */
function stripEmoji(text) {
    const out = text.replace(EMOJI, '');
    return out === text ? text : out.replace(/ {2,}/g, ' ');
}

/**
 * Announcements: short messages from Otrip staff, shown at the top of the
 * app's main tabs, as a card on Home and in Alerts (code name "broadcasts").
 * Design: design-v2/artifacts/announcements-redesign.html (approved 2026-12-16).
 *
 * The one list of places an announcement's button can open. The admin panel
 * offers these in its picker, the server checks a pick against them and builds
 * the full link older apps open, and the app turns a pick into its own screen.
 * A new screen is one line here.
 */
export declare const ANNOUNCEMENT_KINDS: readonly ["news", "service"];
export type AnnouncementKind = (typeof ANNOUNCEMENT_KINDS)[number];
/** Whole title on the smallest phone, never cut or scrolled. */
export declare const ANNOUNCEMENT_TITLE_MAX = 40;
export declare const ANNOUNCEMENT_BODY_MAX = 200;
export declare const ANNOUNCEMENT_LABEL_MAX = 24;
/** An end date is required: this many days by default, never more than the max. */
export declare const ANNOUNCEMENT_DEFAULT_DAYS = 14;
export declare const ANNOUNCEMENT_MAX_DAYS = 60;
/** The one "show again after" choice staff have. */
export declare const ANNOUNCEMENT_RESHOW_DAYS = 7;
/** What a person did with one, each counted once per person. */
export declare const ANNOUNCEMENT_EVENTS: readonly ["shown", "opened", "tapped", "closed", "pushOpened"];
export type AnnouncementEvent = (typeof ANNOUNCEMENT_EVENTS)[number];
/** Who sees it, by plan. `trial` is someone on a Pro trial, `pro` a paying member. */
export declare const ANNOUNCEMENT_PLANS: readonly ["free", "pro", "trial"];
export type AnnouncementPlan = (typeof ANNOUNCEMENT_PLANS)[number];
/** What the button does. */
export declare const ANNOUNCEMENT_ACTIONS: readonly ["screen", "web", "none"];
export type AnnouncementAction = (typeof ANNOUNCEMENT_ACTIONS)[number];
/** A destination that needs one thing picked: which club, event, person or country. */
export type AnnouncementTargetKind = 'club' | 'event' | 'profile' | 'community';
/** Left out automatically, because the announcement no longer applies to them. */
export type AnnouncementLeftOut = 'pro' | 'clubMembers' | 'eventGoing';
export interface AnnouncementDestination {
    key: string;
    /** Where the admin picker lists it. */
    group: 'app' | 'find' | 'settings';
    target?: AnnouncementTargetKind;
    leftOut?: AnnouncementLeftOut;
    /** The app's own route. `{target}` is the picked club handle, event id, username or country code. */
    appPath: string;
    /** The path on the website (DEEP_LINK_HOST) a phone with an older app opens instead. */
    webPath: string;
}
export declare const ANNOUNCEMENT_DESTINATIONS: readonly AnnouncementDestination[];
export declare function announcementDestination(key: string | null | undefined): AnnouncementDestination | undefined;
/** The app's route for a pick. */
export declare function announcementAppPath(key: string | null | undefined, target?: string | null): string | null;
/** The full web link for a pick, on `host` (https://otrip.io). */
export declare function announcementWebUrl(host: string, key: string | null | undefined, target?: string | null): string | null;

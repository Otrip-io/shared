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

export const ANNOUNCEMENT_KINDS = ['news', 'service'] as const;
export type AnnouncementKind = (typeof ANNOUNCEMENT_KINDS)[number];

/** Whole title on the smallest phone, never cut or scrolled. */
export const ANNOUNCEMENT_TITLE_MAX = 40;
export const ANNOUNCEMENT_BODY_MAX = 200;
export const ANNOUNCEMENT_LABEL_MAX = 24;

/** An end date is required: this many days by default, never more than the max. */
export const ANNOUNCEMENT_DEFAULT_DAYS = 14;
export const ANNOUNCEMENT_MAX_DAYS = 60;
/** The one "show again after" choice staff have. */
export const ANNOUNCEMENT_RESHOW_DAYS = 7;
/** What a person did with one, each counted once per person. */
export const ANNOUNCEMENT_EVENTS = ['shown', 'opened', 'tapped', 'closed', 'pushOpened'] as const;
export type AnnouncementEvent = (typeof ANNOUNCEMENT_EVENTS)[number];

/** Who sees it, by plan. `trial` is someone on a Pro trial, `pro` a paying member. */
export const ANNOUNCEMENT_PLANS = ['free', 'pro', 'trial'] as const;
export type AnnouncementPlan = (typeof ANNOUNCEMENT_PLANS)[number];

/** What the button does. */
export const ANNOUNCEMENT_ACTIONS = ['screen', 'web', 'none'] as const;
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

export const ANNOUNCEMENT_DESTINATIONS: readonly AnnouncementDestination[] = [
  // `/open` opens the app on Home: 2.9.6 knows it, and the website never claims it.
  { key: 'home', group: 'app', appPath: '/', webPath: '/open' },
  { key: 'pro', group: 'app', leftOut: 'pro', appPath: '/subscription', webPath: '/open' },
  { key: 'discover', group: 'app', appPath: '/(tabs)/discover', webPath: '/open' },
  { key: 'bookings', group: 'app', appPath: '/(tabs)/bookings', webPath: '/guides/bookings' },
  { key: 'club', group: 'find', target: 'club', leftOut: 'clubMembers', appPath: '/club/preview?id={target}', webPath: '/club/{target}' },
  { key: 'event', group: 'find', target: 'event', leftOut: 'eventGoing', appPath: '/event/{target}', webPath: '/event/{target}' },
  { key: 'profile', group: 'find', target: 'profile', appPath: '/profile/{target}', webPath: '/profile/{target}' },
  { key: 'community', group: 'find', target: 'community', appPath: '/community/{target}', webPath: '/guides/communities' },
  { key: 'settings-travel-tracker', group: 'settings', appPath: '/settings/travel-tracker', webPath: '/guides/travel-tracker' },
  { key: 'settings-emergency', group: 'settings', appPath: '/settings/emergency', webPath: '/guides/emergency' },
  { key: 'settings-notifications', group: 'settings', appPath: '/settings/notifications', webPath: '/guides/settings' },
  { key: 'settings-chat-backup', group: 'settings', appPath: '/settings/chat-backup', webPath: '/guides/settings' },
  { key: 'settings-travel-preferences', group: 'settings', appPath: '/settings/travel-preferences', webPath: '/guides/settings' },
];

export function announcementDestination(key: string | null | undefined): AnnouncementDestination | undefined {
  return ANNOUNCEMENT_DESTINATIONS.find((d) => d.key === key);
}

/** A pick with its target filled in, or null when the destination is unknown or its target is missing. */
function fill(path: string, d: AnnouncementDestination, target: string | null | undefined): string | null {
  if (!d.target) return path;
  const t = (target ?? '').trim();
  if (!t) return null;
  return path.replace('{target}', encodeURIComponent(t));
}

/** The app's route for a pick. */
export function announcementAppPath(key: string | null | undefined, target?: string | null): string | null {
  const d = announcementDestination(key);
  return d ? fill(d.appPath, d, target) : null;
}

/** The full web link for a pick, on `host` (https://otrip.io). */
export function announcementWebUrl(host: string, key: string | null | undefined, target?: string | null): string | null {
  const d = announcementDestination(key);
  const path = d ? fill(d.webPath, d, target) : null;
  return path ? `${host.replace(/\/+$/, '')}${path}` : null;
}

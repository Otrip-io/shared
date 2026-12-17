"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ANNOUNCEMENT_DESTINATIONS = exports.ANNOUNCEMENT_ACTIONS = exports.ANNOUNCEMENT_PLANS = exports.ANNOUNCEMENT_EVENTS = exports.ANNOUNCEMENT_RESHOW_DAYS = exports.ANNOUNCEMENT_MAX_DAYS = exports.ANNOUNCEMENT_DEFAULT_DAYS = exports.ANNOUNCEMENT_LABEL_MAX = exports.ANNOUNCEMENT_BODY_MAX = exports.ANNOUNCEMENT_TITLE_MAX = exports.ANNOUNCEMENT_KINDS = void 0;
exports.announcementDestination = announcementDestination;
exports.announcementAppPath = announcementAppPath;
exports.announcementWebUrl = announcementWebUrl;
exports.ANNOUNCEMENT_KINDS = ['news', 'service'];
/** Whole title on the smallest phone, never cut or scrolled. */
exports.ANNOUNCEMENT_TITLE_MAX = 40;
exports.ANNOUNCEMENT_BODY_MAX = 200;
exports.ANNOUNCEMENT_LABEL_MAX = 24;
/** An end date is required: this many days by default, never more than the max. */
exports.ANNOUNCEMENT_DEFAULT_DAYS = 14;
exports.ANNOUNCEMENT_MAX_DAYS = 60;
/** The one "show again after" choice staff have. */
exports.ANNOUNCEMENT_RESHOW_DAYS = 7;
/** What a person did with one, each counted once per person. */
exports.ANNOUNCEMENT_EVENTS = ['shown', 'opened', 'tapped', 'closed', 'pushOpened'];
/** Who sees it, by plan. `trial` is someone on a Pro trial, `pro` a paying member. */
exports.ANNOUNCEMENT_PLANS = ['free', 'pro', 'trial'];
/** What the button does. */
exports.ANNOUNCEMENT_ACTIONS = ['screen', 'web', 'none'];
exports.ANNOUNCEMENT_DESTINATIONS = [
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
function announcementDestination(key) {
    return exports.ANNOUNCEMENT_DESTINATIONS.find((d) => d.key === key);
}
/** A pick with its target filled in, or null when the destination is unknown or its target is missing. */
function fill(path, d, target) {
    if (!d.target)
        return path;
    const t = (target ?? '').trim();
    if (!t)
        return null;
    return path.replace('{target}', encodeURIComponent(t));
}
/** The app's route for a pick. */
function announcementAppPath(key, target) {
    const d = announcementDestination(key);
    return d ? fill(d.appPath, d, target) : null;
}
/** The full web link for a pick, on `host` (https://otrip.io). */
function announcementWebUrl(host, key, target) {
    const d = announcementDestination(key);
    const path = d ? fill(d.webPath, d, target) : null;
    return path ? `${host.replace(/\/+$/, '')}${path}` : null;
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BROADCAST_ERRORS = void 0;
/** Announcements (code name "broadcasts"). The messages are what staff read in the admin panel. */
exports.BROADCAST_ERRORS = {
    NOT_FOUND: { code: 'BROADCAST_NOT_FOUND', message: 'Announcement not found' },
    CANNOT_EDIT: { code: 'BROADCAST_CANNOT_EDIT', message: 'Only a draft or a scheduled announcement can be changed. Cancel it, then Copy it to fix it.' },
    CANNOT_PUBLISH: { code: 'BROADCAST_CANNOT_PUBLISH', message: 'Only a draft or a scheduled announcement can be published' },
    CANNOT_CANCEL: { code: 'BROADCAST_CANNOT_CANCEL', message: 'Only a live or a scheduled announcement can be cancelled' },
    CANNOT_DELETE: { code: 'BROADCAST_CANNOT_DELETE', message: 'Only a draft can be deleted' },
    NOT_SERVICE: { code: 'BROADCAST_NOT_SERVICE', message: 'Only a live service notice can be marked fixed' },
    NOT_SENDING: { code: 'BROADCAST_NOT_SENDING', message: 'Nothing is being sent for this announcement' },
    NO_TITLE: { code: 'BROADCAST_NO_TITLE', message: 'Write an English title' },
    TOO_LONG: { code: 'BROADCAST_TOO_LONG', message: 'A title, text or button label is too long' },
    NO_LABEL: { code: 'BROADCAST_NO_LABEL', message: 'Write an English label for the button' },
    BAD_DATES: { code: 'BROADCAST_BAD_DATES', message: 'The end must be after the start, in the future, and at most 60 days after the start' },
    BAD_DESTINATION: { code: 'BROADCAST_BAD_DESTINATION', message: 'Pick where the button goes' },
    TARGET_NOT_PUBLIC: { code: 'BROADCAST_TARGET_NOT_PUBLIC', message: 'Only a public club, event or profile can be picked' },
    BAD_WEB_LINK: { code: 'BROADCAST_BAD_WEB_LINK', message: 'Use a full address that starts with https://' },
    USE_APP_SCREEN: { code: 'BROADCAST_USE_APP_SCREEN', message: 'This link has a screen in the app. Pick "A screen in the app" instead' },
};

/** Announcements (code name "broadcasts"). The messages are what staff read in the admin panel. */
export declare const BROADCAST_ERRORS: {
    readonly NOT_FOUND: {
        readonly code: "BROADCAST_NOT_FOUND";
        readonly message: "Announcement not found";
    };
    readonly CANNOT_EDIT: {
        readonly code: "BROADCAST_CANNOT_EDIT";
        readonly message: "Only a draft or a scheduled announcement can be changed. Cancel it, then Copy it to fix it.";
    };
    readonly CANNOT_PUBLISH: {
        readonly code: "BROADCAST_CANNOT_PUBLISH";
        readonly message: "Only a draft or a scheduled announcement can be published";
    };
    readonly CANNOT_CANCEL: {
        readonly code: "BROADCAST_CANNOT_CANCEL";
        readonly message: "Only a live or a scheduled announcement can be cancelled";
    };
    readonly CANNOT_DELETE: {
        readonly code: "BROADCAST_CANNOT_DELETE";
        readonly message: "Only a draft can be deleted";
    };
    readonly NOT_SERVICE: {
        readonly code: "BROADCAST_NOT_SERVICE";
        readonly message: "Only a live service notice can be marked fixed";
    };
    readonly NOT_SENDING: {
        readonly code: "BROADCAST_NOT_SENDING";
        readonly message: "Nothing is being sent for this announcement";
    };
    readonly NO_TITLE: {
        readonly code: "BROADCAST_NO_TITLE";
        readonly message: "Write an English title";
    };
    readonly TOO_LONG: {
        readonly code: "BROADCAST_TOO_LONG";
        readonly message: "A title, text or button label is too long";
    };
    readonly NO_LABEL: {
        readonly code: "BROADCAST_NO_LABEL";
        readonly message: "Write an English label for the button";
    };
    readonly BAD_DATES: {
        readonly code: "BROADCAST_BAD_DATES";
        readonly message: "The end must be after the start, in the future, and at most 60 days after the start";
    };
    readonly BAD_DESTINATION: {
        readonly code: "BROADCAST_BAD_DESTINATION";
        readonly message: "Pick where the button goes";
    };
    readonly TARGET_NOT_PUBLIC: {
        readonly code: "BROADCAST_TARGET_NOT_PUBLIC";
        readonly message: "Only a public club, event or profile can be picked";
    };
    readonly BAD_WEB_LINK: {
        readonly code: "BROADCAST_BAD_WEB_LINK";
        readonly message: "Use a full address that starts with https://";
    };
    readonly USE_APP_SCREEN: {
        readonly code: "BROADCAST_USE_APP_SCREEN";
        readonly message: "This link has a screen in the app. Pick \"A screen in the app\" instead";
    };
};

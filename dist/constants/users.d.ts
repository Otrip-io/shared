export declare const CREATOR_TYPES: {
    readonly INDIVIDUAL: "individual";
    readonly GUIDE: "guide";
    readonly AGENCY: "agency";
};
export type CreatorType = (typeof CREATOR_TYPES)[keyof typeof CREATOR_TYPES];
export declare const VERIFICATION_STATUS: {
    readonly NONE: "none";
    readonly PENDING: "pending";
    readonly VERIFIED: "verified";
    readonly REJECTED: "rejected";
};
export type VerificationStatus = (typeof VERIFICATION_STATUS)[keyof typeof VERIFICATION_STATUS];
export declare const USER_ACCOUNT_STATUS: {
    readonly ACTIVE: "active";
    readonly SUSPENDED: "suspended";
    readonly DELETED: "deleted";
    readonly BANNED: "banned";
};
export type UserAccountStatus = (typeof USER_ACCOUNT_STATUS)[keyof typeof USER_ACCOUNT_STATUS];
export declare const SOCIAL_PROVIDERS: {
    readonly GOOGLE: "google";
    readonly APPLE: "apple";
};
export type SocialProvider = (typeof SOCIAL_PROVIDERS)[keyof typeof SOCIAL_PROVIDERS];
/**
 * What a new person says brought them to Otrip, asked once on the last sign-up
 * step: plan a trip, start a club, or just look around. Accounts made before
 * the question, or through an invite link (which skips it), have none.
 */
export declare const SIGNUP_INTENTS: {
    readonly TRIP: "trip";
    readonly CLUB: "club";
    readonly LOOKING: "looking";
};
export type SignupIntent = (typeof SIGNUP_INTENTS)[keyof typeof SIGNUP_INTENTS];

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SIGNUP_INTENTS = exports.SOCIAL_PROVIDERS = exports.USER_ACCOUNT_STATUS = exports.VERIFICATION_STATUS = exports.CREATOR_TYPES = void 0;
exports.CREATOR_TYPES = {
    INDIVIDUAL: 'individual',
    GUIDE: 'guide',
    AGENCY: 'agency',
};
exports.VERIFICATION_STATUS = {
    NONE: 'none',
    PENDING: 'pending',
    VERIFIED: 'verified',
    REJECTED: 'rejected',
};
exports.USER_ACCOUNT_STATUS = {
    ACTIVE: 'active',
    SUSPENDED: 'suspended',
    DELETED: 'deleted',
    BANNED: 'banned',
};
exports.SOCIAL_PROVIDERS = {
    GOOGLE: 'google',
    APPLE: 'apple',
};
/**
 * What a new person says brought them to Otrip, asked once on the last sign-up
 * step: plan a trip, start a club, or just look around. Accounts made before
 * the question, or through an invite link (which skips it), have none.
 */
exports.SIGNUP_INTENTS = {
    TRIP: 'trip',
    CLUB: 'club',
    LOOKING: 'looking',
};

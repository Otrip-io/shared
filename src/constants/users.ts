export const CREATOR_TYPES = {
  INDIVIDUAL: 'individual',
  GUIDE: 'guide',
  AGENCY: 'agency',
} as const;

export type CreatorType = (typeof CREATOR_TYPES)[keyof typeof CREATOR_TYPES];

export const VERIFICATION_STATUS = {
  NONE: 'none',
  PENDING: 'pending',
  VERIFIED: 'verified',
  REJECTED: 'rejected',
} as const;

export type VerificationStatus = (typeof VERIFICATION_STATUS)[keyof typeof VERIFICATION_STATUS];

export const USER_ACCOUNT_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  DELETED: 'deleted',
  BANNED: 'banned',
} as const;

export type UserAccountStatus = (typeof USER_ACCOUNT_STATUS)[keyof typeof USER_ACCOUNT_STATUS];

export const SOCIAL_PROVIDERS = {
  GOOGLE: 'google',
  APPLE: 'apple',
} as const;

export type SocialProvider = (typeof SOCIAL_PROVIDERS)[keyof typeof SOCIAL_PROVIDERS];

/**
 * What a new person says brought them to Otrip, asked once on the last sign-up
 * step: plan a trip, start a club, or just look around. Accounts made before
 * the question, or through an invite link (which skips it), have none.
 */
export const SIGNUP_INTENTS = {
  TRIP: 'trip',
  CLUB: 'club',
  LOOKING: 'looking',
} as const;

export type SignupIntent = (typeof SIGNUP_INTENTS)[keyof typeof SIGNUP_INTENTS];

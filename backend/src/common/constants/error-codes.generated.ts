// 🛑 AUTO-GENERATED FILE - DO NOT EDIT DIRECTLY
// Update files in the /errors folder and run the generator script to change this file.

export const AuthErrorCode = {
  INVALID_CREDENTIALS: 'AUTH_001', // Invalid email or password.
  TOKEN_EXPIRED: 'AUTH_002', // Authentication token has expired.
} as const;

export const CommonErrorCode = {
  UNKNOWN_ERROR: 'COMMON_001', // An unexpected error occurred.
  VALIDATION_ERROR: 'COMMON_002', // Input validation failed.
} as const;

export const MediaErrorCode = {
  INVALID_FILE_TYPE: 'MEDIA_001', // File type not allowed
  INVALID_FILE_NAME: 'MEDIA_002', // Filename contains invalid characters
  PRESIGNED_URL_FAILED: 'MEDIA_003', // Failed to generate upload URL
  STORAGE_UNAVAILABLE: 'MEDIA_004', // Storage service is currently unavailable
  STORAGE_PROVIDER_NOT_SUPPORTED: 'MEDIA_005', // Storage provider not supported
  ASSET_NOT_FOUND: 'MEDIA_005', // Media asset not found
  ASSET_ALREADY_CONFIRMED: 'MEDIA_006', // Media asset already confirmed
} as const;

export const UserErrorCode = {
  NOT_FOUND: 'USER_001', // User does not exist in the system.
  INACTIVE: 'USER_002', // This user account is deactivated.
  ACCOUNT_ALREADY_EXISTS: 'USER_003', // An account with this username already exists.
} as const;


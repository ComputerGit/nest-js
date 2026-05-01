// src/modules/uploads/application/dto/generate-url.dto.ts

import { IsIn, IsNumber, IsString, Max, Min, Matches } from 'class-validator';

export const SUPPORTED_PROVIDERS = ['r2', 'gcs'] as const;
export type StorageProviderType = (typeof SUPPORTED_PROVIDERS)[number];

// Must match frontend accept config exactly
export const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
] as const;

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB — matches frontend maxSize

export class GenerateUrlDto {
  @IsString()
  @Matches(/^[\w\-. ]+$/, { message: 'Filename contains invalid characters' })
  fileName!: string;

  @IsIn(ALLOWED_MIME_TYPES, { message: 'File type not allowed' })
  mimeType!: string;

  @IsNumber()
  @Min(1, { message: 'File size must be greater than 0' })
  @Max(MAX_FILE_SIZE, { message: 'File size exceeds 10MB limit' })
  fileSize!: number;

  @IsString()
  category!: string;

  @IsIn(SUPPORTED_PROVIDERS, { message: 'Unsupported storage provider' })
  provider!: StorageProviderType;
}

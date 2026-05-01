// src/modules/uploads/application/dto/confirm-upload.dto.ts

import { IsString } from 'class-validator';

export class ConfirmUploadDto {
  @IsString()
  fileKey!: string;
}

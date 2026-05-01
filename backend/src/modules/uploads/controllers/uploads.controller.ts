// src/modules/uploads/controllers/uploads.controller.ts

import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Req,
} from '@nestjs/common';
import { UploadsService } from '../application/services/uploads.service';
import { GenerateUrlDto } from '../application/dto/generate-url.dto';
import { Public } from 'src/common/decorators/roles.decorator';
import type { Request } from 'express'; // ← express Request, not @nestjs/common
import { ConfirmUploadDto } from '../application/dto/confirm-upload.dto';

@Controller('uploads')
@Public()
export class UploadsController {
  constructor(private readonly uploadsService: UploadsService) {}

  @Post('presigned-url')
  @HttpCode(HttpStatus.OK)
  async getPresignedUrl(@Body() dto: GenerateUrlDto, @Req() req: Request) {
    const { userId, name } = req.session.user!;

    return this.uploadsService.generateUploadUrl(
      dto.mimeType,
      dto.category,
      dto.provider,
      { adminId: userId, adminName: name },
      dto.fileName,
      dto.fileSize,
    );
  }

  @Post('confirm')
  @HttpCode(HttpStatus.OK)
  async confirmUpload(@Body() dto: ConfirmUploadDto) {
    const asset = await this.uploadsService.confirmUpload(dto.fileKey);
    const props = asset.getProps();

    return {
      fileKey: props.fileKey,
      publicUrl: props.publicUrl,
      status: props.status,
    };
  }
}

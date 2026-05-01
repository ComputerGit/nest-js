// src/modules/uploads/application/services/uploads.service.ts

import { Injectable, Inject, HttpStatus } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import {
  StorageFactory,
  SupportedProvider,
} from 'src/infrastructure/storage/factory/storage.factory';
import type { PresignedUrlResponse } from 'src/infrastructure/storage/interface/storage.interface';
import { ALLOWED_MIME_TYPES } from 'src/shared/constants/media.constants';
import { InfrastructureException } from 'src/common/exceptions/infrastructure.exception';
import { DomainException } from 'src/common/exceptions/domain.exception';
import { MediaErrorCode } from 'src/common/constants/error-codes.generated';
import {
  MediaAsset,
  UploadedBy,
} from 'src/modules/uploads/domain/entities/media-asset.entity';
import type { IMediaAssetRepository } from 'src/modules/uploads/domain/repositories/media-asset.repository.interface';
import { MEDIA_ASSET_REPOSITORY } from 'src/modules/uploads/domain/repositories/media-asset.repository.interface';

@Injectable()
export class UploadsService {
  constructor(
    private readonly storageFactory: StorageFactory,
    @Inject(MEDIA_ASSET_REPOSITORY)
    private readonly mediaAssetRepository: IMediaAssetRepository,
  ) {}

  async generateUploadUrl(
    contentType: string,
    category: string,
    providerType: SupportedProvider,
    uploadedBy: UploadedBy,
    fileName: string,
    fileSize: number,
  ): Promise<PresignedUrlResponse> {
    const [baseType, extension] = contentType.split('/');

    const folderType =
      baseType === 'image'
        ? 'images'
        : baseType === 'video'
          ? 'videos'
          : 'documents';

    const fileKey = `catalog/${folderType}/${category}/${uuidv4()}.${extension}`;

    const storageEngine = this.storageFactory.getProvider(providerType);

    let result: PresignedUrlResponse;

    try {
      result = await storageEngine.generatePresignedUrl(fileKey, contentType);
    } catch (error) {
      throw new InfrastructureException(
        'Failed to generate upload URL from cloud provider',
        MediaErrorCode.PRESIGNED_URL_FAILED,
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }

    // ✅ create pending record
    const asset = MediaAsset.createPending({
      publicUrl: result.publicUrl,
      fileKey,
      fileName,
      mimeType: contentType,
      fileSize,
      category,
      folder: 'catalog',
      provider: providerType,
      uploadedBy,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await this.mediaAssetRepository.create(asset);

    return result;
  }

  // add this method to existing UploadsService

  async confirmUpload(fileKey: string): Promise<MediaAsset> {
    const asset = await this.mediaAssetRepository.findByFileKey(fileKey);

    if (!asset) {
      throw new DomainException(
        'Media asset not found',
        MediaErrorCode.ASSET_NOT_FOUND,
      );
    }

    if (asset.getProps().status === 'confirmed') {
      throw new DomainException(
        'Media asset already confirmed',
        MediaErrorCode.ASSET_ALREADY_CONFIRMED,
      );
    }

    const confirmed = await this.mediaAssetRepository.updateStatus(
      fileKey,
      'confirmed',
    );

    return confirmed!;
  }
}

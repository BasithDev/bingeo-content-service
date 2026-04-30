import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import type { IPresignedUrlResult, IStoragePort } from '@domain/content/ports';

interface Dependencies {
  awsRegion: string;
  awsAccessKeyId: string;
  awsSecretAccessKey: string;
  s3BucketName: string;
  s3PresignedUrlExpiry: number;
}

export class S3StorageAdapter implements IStoragePort {
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly expiry: number;

  constructor({
    awsRegion,
    awsAccessKeyId,
    awsSecretAccessKey,
    s3BucketName,
    s3PresignedUrlExpiry,
  }: Dependencies) {
    this.bucket = s3BucketName;
    this.expiry = s3PresignedUrlExpiry;

    this.client = new S3Client({
      region: awsRegion,
      credentials: {
        accessKeyId: awsAccessKeyId,
        secretAccessKey: awsSecretAccessKey,
      },
    });
  }

  async generateUploadUrl(
    contentId: string,
    fileName: string,
    contentType: string,
  ): Promise<IPresignedUrlResult> {
    const ext = fileName.split('.').pop() ?? 'mp4';
    const key = `videos/${contentId}/original/${Date.now()}.${ext}`;

    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: contentType,
    });

    const uploadUrl = await getSignedUrl(this.client, command, {
      expiresIn: this.expiry,
    });

    return { uploadUrl, key };
  }

  async generateThumbnailUrl(
    contentId: string,
    fileName: string,
    contentType: string,
  ): Promise<IPresignedUrlResult> {
    const ext = fileName.split('.').pop() ?? 'jpg';
    const key = `thumbnails/${contentId}/${Date.now()}.${ext}`;

    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: contentType,
    });

    const uploadUrl = await getSignedUrl(this.client, command, {
      expiresIn: this.expiry,
    });

    return { uploadUrl, key };
  }

  async deleteObject(key: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });
    await this.client.send(command);
  }
}

function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] ?? defaultValue;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function getEnvNumber(key: string, defaultValue?: number): number {
  const value = process.env[key];
  if (value === undefined) {
    if (defaultValue === undefined) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
    return defaultValue;
  }
  const parsed = parseInt(value, 10);
  if (Number.isNaN(parsed)) {
    throw new Error(`Environment variable ${key} must be a number`);
  }
  return parsed;
}

export const config = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: getEnvNumber('PORT', 3000),
  isProduction: getEnv('NODE_ENV', 'development') === 'production',
  isDevelopment: getEnv('NODE_ENV', 'development') === 'development',
  databaseUrl: getEnv('databaseUrl', 'mongodb://localhost:27017/bingeo_content'),
  redisUrl: getEnv('REDIS_URL', 'redis://localhost:6379'),
  clientUrl: getEnv('CLIENT_URL', 'http://localhost:5173'),

  // AWS S3
  awsAccessKeyId: getEnv('AWS_ACCESS_KEY_ID', ''),
  awsSecretAccessKey: getEnv('AWS_SECRET_ACCESS_KEY', ''),
  awsRegion: getEnv('AWS_REGION', 'ap-south-1'),
  s3BucketName: getEnv('S3_BUCKET_NAME', 'bingeo-media-assets'),
  s3PresignedUrlExpiry: getEnvNumber('S3_PRESIGNED_URL_EXPIRY', 3600),
} as const;

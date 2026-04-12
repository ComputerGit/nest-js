import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService {
  private readonly logger = new Logger(RedisService.name);

  // Singleton Redis client instance
  private client!: Redis;

  constructor(private config: ConfigService) {}

  /*
   * Creates or returns a single Redis client (Singleton Pattern)
   */
  createClient(): Redis {
    // If client already exists, reuse it
    if (this.client) {
      this.logger.log('♻️ Reusing existing Redis connection');
      return this.client;
    }

    // Read Redis URL from environment variables
    const redisUrl = this.config.get<string>('REDIS_URL');

    // PRODUCTION MODE
    if (redisUrl) {
      this.logger.log('🚀 Connecting to Production Redis');

      this.client = new Redis(redisUrl, {
        maxRetriesPerRequest: 1,
        enableReadyCheck: true,
      });

      return this.client;
    }
    //DEVELOPMENT MODE

    this.logger.log('🐳 Connecting to Local Redis (Docker/Localhost)');

    this.client = new Redis({
      host: this.config.get<string>('REDIS_HOST'),
      port: this.config.get<number>('REDIS_PORT'),
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      enableReadyCheck: true,
    });

    return this.client;
  }
}

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService {
  // 📝 NestJS logger for structured logging

  private readonly logger = new Logger(RedisService.name);

  // 🧠 Singleton Redis client instance
  private client!: Redis;

  constructor(private config: ConfigService) {}

  /**
   * 🚀 Creates or returns a single Redis client (Singleton Pattern)
   * This prevents multiple Redis connections from being created.
   */
  createClient(): Redis {
    // 🔁 If client already exists, reuse it
    if (this.client) {
      this.logger.log('♻️ Reusing existing Redis connection');
      return this.client;
    }

    // 📦 Read Redis URL from environment variables
    const redisUrl = this.config.get<string>('REDIS_URL');

    /**
     * 🌐 PRODUCTION MODE
     * Usually uses managed Redis services like:
     * - Upstash
     * - Redis Cloud
     * - AWS ElastiCache
     * - GCP Memorystore
     */
    if (redisUrl) {
      this.logger.log('🚀 Connecting to Production Redis');

      this.client = new Redis(redisUrl, {
        maxRetriesPerRequest: 1,
        enableReadyCheck: true,
      });

      return this.client;
    }

    /**
     * 🐳 DEVELOPMENT MODE
     * Connects to local Redis (often running in Docker)
     */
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

// src/main.ts
import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import helmet from 'helmet';
import { createSession } from './infrastructure/session/session.config';
import { RedisService } from './infrastructure/cache/redis.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');

  // Firebase fallback to localhost
  const allowedOrigins = process.env.FRONTEND_URL
    ? [process.env.FRONTEND_URL, 'http://localhost:5173']
    : ['http://localhost:5173'];

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
  });

  // Trust proxy for Cloud Run HTTPS cookies
  app.getHttpAdapter().getInstance().set('trust proxy', 1);

  // ⚡ MINIMAL REDIS INITIALIZATION
  const redisService = app.get(RedisService);
  const redisClient = redisService.createClient();

  redisClient.on('error', (err) =>
    console.error('❌ Redis error:', err.message),
  );
  redisClient.on('connect', () => console.log('✅ Redis connected'));

  redisClient.on('ready', () => {
    console.log('✅ Redis is ready');
  });

  redisClient.on('end', () => console.log('⚠️ Redis connection closed'));

  redisClient.on('reconnecting', (delay) =>
    console.log(`🔄 Redis reconnecting in ${delay}ms`),
  );

  app.use(createSession(redisClient));

  //Instead of disabling CSP(Content Security Policy) completely, production should have a well-defined CSP policy. For development, we can disable it to avoid issues with inline scripts and styles.
  app.use(
    // helmet used for security headers to prevent clickjacking, XSS , mime sniffing, etc. In production, we should configure it properly instead of disabling CSP.
    helmet({
      contentSecurityPolicy: false,
    }),
  );

  // Graceful shutdown hooks for Redis
  app.enableShutdownHooks();

  //httpAdapterHost is needed for the GlobalExceptionFilter to access the underlying HTTP server and send proper responses
  const httpAdapterHost = app.get(HttpAdapterHost);

  // Global exception filter to catch all unhandled exceptions and return consistent error responses
  // app.useGlobalFilters(new GlobalExceptionFilter(httpAdapterHost));

  // Global validation pipe to automatically validate incoming requests based on DTOs and return 400 Bad Request for invalid data
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      stopAtFirstError: true,
    }),
  );

  // Start the server on the specified port, defaulting to 3000 if not set in environment variables
  const port = parseInt(process.env.PORT || '3000', 10);
  // Listen on all network interfaces
  await app.listen(port, '0.0.0.0');
  console.log(`🚀 Application is running on: http://localhost:${port}`);
}
bootstrap();

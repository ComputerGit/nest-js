import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EmployeeModule } from './modules/employee/employee.module';
import { HealthModule } from './health/health.module';
import { TerminusModule } from '@nestjs/terminus';
import { GracefulShutdownService } from './infrastructure/lifecycle/graceful-shutdown.service';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD, APP_INTERCEPTOR, Reflector } from '@nestjs/core';
import { RolesGuard } from './common/guards/roles.guard';
import { CacheModule } from './infrastructure/cache/cache.module';
// import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { QuotesModule } from './modules/quotes/quotes.module';
import { PrometheusModule } from './infrastructure/monitoring/prometheus.module';
import { MetricsInterceptor } from './common/interceptors/metrics.interceptor';
import { CatalogModule } from './modules/catalog/catalog.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { GqlThrottlerGuard } from './common/guards/gql-throttler.guard';
import { MediaModule } from './modules/media/media.module';

@Module({
  imports: [
    // 🌍 Global config
    ConfigModule.forRoot({ isGlobal: true }),

    // 🧠 MongoDB connection (Async & Safe for Serverless)
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
        // Serverless best practices to prevent connection hanging
        maxPoolSize: 10,
        maxIdleTimeMS: 60000,
        serverSelectionTimeoutMS: 5000,
      }),
      inject: [ConfigService],
    }),

    // 🚦 Rate limiting
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60,
          limit: 100,
        },
      ],
    }),
    // 📦 Feature modules
    TerminusModule,
    CacheModule,
    HealthModule,
    MediaModule,
    // EmployeeModule,
    // QuotesModule,
    PrometheusModule,
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'), // Auto-generates the schema here
      sortSchema: true,
      playground: true, // Enables the interactive UI in your browser
      path: '/graphql', // The endpoint for your GraphQL API
      context: ({ req, res }) => ({ req, res }),
    }),
    CatalogModule,
    AuthModule,
  ],
  providers: [
    Reflector,
    GracefulShutdownService,
    {
      provide: APP_GUARD,
      useClass: GqlThrottlerGuard, // Use the custom guard that handles both REST and GraphQL
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: MetricsInterceptor, // This applies the tracker globally
    },
  ],
})
export class AppModule {}

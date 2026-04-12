import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { QuoteController } from './controllers/quote.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { QuoteService } from './application/services/quote.service';
import {
  Quote,
  QuoteSchema,
} from './infrastructure/persistence/mongo/quote.schema';
import { makeCounterProvider } from '@willsoto/nestjs-prometheus'; // <-- ADD THIS IMPORT

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Quote.name, schema: QuoteSchema }]),
    ClientsModule.register([
      {
        name: 'KAFKA_SERVICE', // The injection token we will use in the service
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'jc-interiors-quotes',
            brokers: ['localhost:9092'], // This assumes Kafka is running locally
            retry: {
              retries: 1,
            },
          },
          consumer: {
            groupId: 'quote-consumer-group',
          },
        },
      },
    ]),
  ],
  controllers: [QuoteController],
  providers: [
    QuoteService,
    // Add the custom counter provider
    makeCounterProvider({
      name: 'quotes_created_total',
      help: 'Total number of successfully created quotes',
      labelNames: ['status'], // Optional: track if it was 'success' or 'failed'
    }),
  ],
  exports: [QuoteService],
})
export class QuotesModule {}

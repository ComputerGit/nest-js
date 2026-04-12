// src/modules/quotes/application/services/quote.service.ts
import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Quote } from '../../infrastructure/persistence/mongo/quote.schema';
import { CreateQuoteDto } from '../dto/create-quote.dto';
import { QuoteMapper } from 'src/infrastructure/mappers/quote.mapper';
import { InjectMetric } from '@willsoto/nestjs-prometheus';
import { Counter } from 'prom-client';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class QuoteService implements OnModuleInit {
  private readonly logger = new Logger(QuoteService.name);
  private kafkaReady = false;

  // 🔒 Secure Backend Pricing Configuration
  private readonly PRICING = {
    baseBhk: {
      '1 BHK': 100000,
      '2 BHK': 200000,
      '3 BHK': 300000,
      '4+ BHK / Villa': 800000,
    },
    rooms: {
      living: 30000,
      kitchen: 20000, // Modular kitchens cost more
      bedroom: 30000,
      bathroom: 20000,
      dining: 30000, // Dining rooms are optional, so default to 0 if not provided`
    },
    packageMultiplier: {
      Essential: 1.0,
      Premium: 1.4,
      Luxe: 2.0,
    },
  };

  constructor(
    @InjectModel(Quote.name) private quoteModel: Model<Quote>,
    @InjectMetric('quotes_created_total')
    private readonly quotesCreatedCounter: Counter<string>,
    @Inject('KAFKA_SERVICE') private readonly kafkaClient: ClientKafka,
  ) {}

  async onModuleInit() {
    this.kafkaClient.subscribeToResponseOf('quote.created');

    try {
      await this.kafkaClient.connect();
      this.kafkaReady = true;
    } catch (error) {
      this.logger.warn(
        'Kafka unavailable. Quote events will be skipped until it becomes reachable.',
      );
    }
  }

  // 🧠 The Calculation Engine
  private calculateEstimate(dto: CreateQuoteDto): number {
    const baseCost = this.PRICING.baseBhk[dto.bhkType] || 0;

    const roomCost =
      dto.rooms.living * this.PRICING.rooms.living +
      dto.rooms.kitchen * this.PRICING.rooms.kitchen +
      dto.rooms.bedroom * this.PRICING.rooms.bedroom +
      dto.rooms.bathroom * this.PRICING.rooms.bathroom +
      (dto.rooms.dining ?? 0) * this.PRICING.rooms.dining;

    const multiplier = this.PRICING.packageMultiplier[dto.package] || 1.0;

    return (baseCost + roomCost) * multiplier;
  }

  // 🚀 The Main Request Handler
  async createQuoteRequest(dto: CreateQuoteDto) {
    try {
      // 1. Backend calculates the price
      const calculatedPrice = this.calculateEstimate(dto);

      // 2. Attach the secure calculation to the data payload
      const quoteData = QuoteMapper.toPersistence(dto, calculatedPrice);

      // 3. Save to MongoDB
      const newQuote = new this.quoteModel(quoteData);
      const savedQuote = await newQuote.save();

      // 🟢 4. SUCCESS METRIC: Increment the counter!
      this.quotesCreatedCounter.inc({ status: 'success' });

      if (this.kafkaReady) {
        this.kafkaClient.emit('quote.created', {
          quoteId: savedQuote._id,
          bhkType: dto.bhkType,
          estimatedPrice: calculatedPrice,
          timestamp: new Date().toISOString(),
        });
      }

      // 5. Respond to the Frontend with the final number
      return {
        success: true,
        message: 'Quote generated successfully',
        quoteId: savedQuote._id,
        estimatedPrice: calculatedPrice, // Send only the final result!
      };
    } catch (error) {
      // 🔴 6. FAILURE METRIC: Track failed quote attempts
      this.quotesCreatedCounter.inc({ status: 'failed' });

      // Re-throw the error so your global exception filter catches it
      throw error;
    }
  }
}

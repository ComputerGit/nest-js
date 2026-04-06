import { Body, Controller, Post } from '@nestjs/common';
import { QuoteService } from '../application/services/quote.service';
import { CreateQuoteDto } from '../application/dto/create-quote.dto';
import { Public } from 'src/common/decorators/roles.decorator';

@Controller('quotes') // Matches your frontend Axios base URL
export class QuoteController {
  constructor(private readonly quoteService: QuoteService) {}

  @Public() // Allow public access to this endpoint
  @Post('request') // Final route becomes POST /quotes/request
  async requestQuote(@Body() createQuoteDto: CreateQuoteDto) {
    return this.quoteService.createQuoteRequest(createQuoteDto);
  }
}

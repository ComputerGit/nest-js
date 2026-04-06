//backend\src\modules\quotes\application\dto\create-quote.dto.ts

import {
  IsString,
  IsEmail,
  IsNotEmpty,
  ValidateNested,
  IsNumber,
  Min,
  IsPhoneNumber,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';

class RoomCountsDto {
  @IsNumber() @Min(0) living: number;
  @IsNumber() @Min(0) kitchen: number;
  @IsNumber() @Min(0) bedroom: number;
  @IsNumber() @Min(0) bathroom: number;
  @IsNumber() @Min(0) @IsOptional() dining: number;
}

export class CreateQuoteDto {
  @IsString()
  @IsNotEmpty()
  bhkType: string;

  @ValidateNested()
  @Type(() => RoomCountsDto)
  rooms: RoomCountsDto;

  @IsString()
  @IsNotEmpty()
  package: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsPhoneNumber('IN')
  @IsNotEmpty()
  phone: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;
}

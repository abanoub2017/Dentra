import {
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class UpdatePaymentDto {
  @IsNumber({}, { message: 'Cost must be a number' })
  @Min(0, { message: 'Cost must be 0 or greater' })
  @IsOptional()
  cost?: number;

  @IsNumber({}, { message: 'Amount paid must be a number' })
  @Min(0, { message: 'Amount paid must be 0 or greater' })
  @IsOptional()
  amountPaid?: number;

  @IsString({ message: 'Notes must be a string' })
  @IsOptional()
  @MaxLength(500, { message: 'Notes must not exceed 500 characters' })
  notes?: string;
}

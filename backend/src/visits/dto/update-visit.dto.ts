import {
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class UpdateVisitDto {
  @IsString({ message: 'Diagnosis must be a string' })
  @IsOptional()
  @MaxLength(500, { message: 'Diagnosis must not exceed 500 characters' })
  diagnosis?: string;

  @IsString({ message: 'Treatment must be a string' })
  @IsOptional()
  @MaxLength(500, { message: 'Treatment must not exceed 500 characters' })
  treatment?: string;

  @IsString({ message: 'Notes must be a string' })
  @IsOptional()
  @MaxLength(2000, { message: 'Notes must not exceed 2000 characters' })
  notes?: string;

  @IsDateString({}, { message: 'Invalid follow-up date format' })
  @IsOptional()
  followUpDate?: string;

  @IsNumber({}, { message: 'Cost must be a number' })
  @Min(0, { message: 'Cost must be 0 or greater' })
  @IsOptional()
  cost?: number;

  @IsNumber({}, { message: 'Amount paid must be a number' })
  @Min(0, { message: 'Amount paid must be 0 or greater' })
  @IsOptional()
  amountPaid?: number;
}

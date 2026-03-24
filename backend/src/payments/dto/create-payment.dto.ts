import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  Min,
} from 'class-validator';

export class CreatePaymentDto {
  @IsUUID('4', { message: 'Patient ID must be a valid UUID' })
  @IsNotEmpty({ message: 'Patient ID is required' })
  patientId!: string;

  @IsUUID('4', { message: 'Visit ID must be a valid UUID' })
  @IsOptional()
  visitId?: string;

  @IsNumber({}, { message: 'Cost must be a number' })
  @Min(0, { message: 'Cost must be 0 or greater' })
  cost!: number;

  @IsNumber({}, { message: 'Amount paid must be a number' })
  @Min(0, { message: 'Amount paid must be 0 or greater' })
  amountPaid!: number;

  @IsString({ message: 'Notes must be a string' })
  @IsOptional()
  @MaxLength(500, { message: 'Notes must not exceed 500 characters' })
  notes?: string;
}

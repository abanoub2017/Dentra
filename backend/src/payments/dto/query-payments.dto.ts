import {
  IsDateString,
  IsIn,
  IsNumber,
  IsOptional,
  IsUUID,
  Max,
  Min,
} from 'class-validator';

export type PaymentStatus = 'PAID' | 'PARTIAL' | 'UNPAID';

export class QueryPaymentsDto {
  @IsUUID('4', { message: 'Patient ID must be a valid UUID' })
  @IsOptional()
  patientId?: string;

  @IsDateString({}, { message: 'Invalid dateFrom format' })
  @IsOptional()
  dateFrom?: string;

  @IsDateString({}, { message: 'Invalid dateTo format' })
  @IsOptional()
  dateTo?: string;

  @IsIn(['PAID', 'PARTIAL', 'UNPAID'], {
    message: 'Status must be PAID, PARTIAL, or UNPAID',
  })
  @IsOptional()
  status?: PaymentStatus;

  @IsNumber()
  @IsOptional()
  @Min(1, { message: 'Page must be at least 1' })
  page?: number = 1;

  @IsNumber()
  @IsOptional()
  @Min(1, { message: 'Limit must be at least 1' })
  @Max(100, { message: 'Limit must not exceed 100' })
  limit?: number = 20;
}

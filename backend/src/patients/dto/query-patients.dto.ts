import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { PatientStatus } from '../../generated/prisma/client.js';

export class QueryPatientsDto {
  @IsString()
  @IsOptional()
  @MaxLength(100, { message: 'Search must not exceed 100 characters' })
  search?: string;

  @IsEnum(PatientStatus, {
    message: 'Status must be ACTIVE or ARCHIVED',
  })
  @IsOptional()
  status?: PatientStatus;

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

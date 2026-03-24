import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { Gender } from '../../generated/prisma/client.js';

export class UpdatePatientDto {
  @IsString({ message: 'Full name must be a string' })
  @IsOptional()
  @MaxLength(100, { message: 'Full name must not exceed 100 characters' })
  fullName?: string;

  @IsString({ message: 'Phone must be a string' })
  @IsOptional()
  @MaxLength(20, { message: 'Phone must not exceed 20 characters' })
  phone?: string;

  @IsEnum(Gender, { message: 'Gender must be MALE or FEMALE' })
  @IsOptional()
  gender?: Gender;

  @IsDateString({}, { message: 'Invalid date format' })
  @IsOptional()
  dateOfBirth?: string;

  @IsString({ message: 'Medical notes must be a string' })
  @IsOptional()
  @MaxLength(2000, { message: 'Medical notes must not exceed 2000 characters' })
  medicalNotes?: string;
}

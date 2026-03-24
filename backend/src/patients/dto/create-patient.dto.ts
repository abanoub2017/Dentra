import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { Gender, Religion } from '../../generated/prisma/client.js';

export class CreatePatientDto {
  @IsString({ message: 'Full name must be a string' })
  @IsNotEmpty({ message: 'Full name is required' })
  @MaxLength(100, { message: 'Full name must not exceed 100 characters' })
  fullName!: string;

  @IsString({ message: 'Phone must be a string' })
  @IsNotEmpty({ message: 'Phone number is required' })
  @MaxLength(20, { message: 'Phone must not exceed 20 characters' })
  phone!: string;

  @IsEnum(Gender, { message: 'Gender must be MALE or FEMALE' })
  gender!: Gender;

  @IsDateString({}, { message: 'Invalid date format' })
  @IsOptional()
  dateOfBirth?: string;

  @IsInt({ message: 'Age must be an integer' })
  @Min(0, { message: 'Age must be at least 0' })
  @Max(150, { message: 'Age must not exceed 150' })
  @IsOptional()
  age?: number;

  @IsEnum(Religion, { message: 'Religion must be CHRISTIAN or MUSLIM' })
  @IsOptional()
  religion?: Religion;

  @IsString({ message: 'Medical notes must be a string' })
  @IsOptional()
  @MaxLength(2000, { message: 'Medical notes must not exceed 2000 characters' })
  medicalNotes?: string;
}

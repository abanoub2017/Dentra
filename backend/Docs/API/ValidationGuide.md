# Validation Guide — Dentra Backend

## Validation Strategy

All incoming data is validated using **class-validator** + **class-transformer** via NestJS's global validation pipe.

## Global Validation Pipe

Set in `main.ts`:

```typescript
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true, // Strip unknown properties
    forbidNonWhitelisted: true, // Throw error if unknown properties sent
    transform: true, // Auto-transform types
    transformOptions: {
      enableImplicitConversion: true,
    },
  }),
);
```

**What this does:**

- `whitelist: true` — removes any fields not in the DTO (prevents injection)
- `forbidNonWhitelisted: true` — returns 400 if client sends extra fields
- `transform: true` — auto-converts query strings to numbers, booleans, etc.

## DTO Validation Decorators

### Common Decorators

```typescript
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEmail,
  IsNumber,
  IsIn,
  IsDateString,
  IsUUID,
  Min,
  Max,
  MinLength,
  MaxLength,
  IsPhoneNumber,
  IsBoolean,
} from "class-validator";
```

### Example DTOs

```typescript
// create-patient.dto.ts
export class CreatePatientDto {
  @IsString()
  @IsNotEmpty({ message: "Full name is required" })
  @MaxLength(100)
  fullName: string;

  @IsString()
  @IsNotEmpty({ message: "Phone number is required" })
  @MaxLength(20)
  phone: string;

  @IsIn(["MALE", "FEMALE"], { message: "Gender must be MALE or FEMALE" })
  gender: string;

  @IsDateString({}, { message: "Invalid date format" })
  @IsOptional()
  dateOfBirth?: string;

  @IsString()
  @IsOptional()
  @MaxLength(2000)
  medicalNotes?: string;
}

// login.dto.ts
export class LoginDto {
  @IsEmail({}, { message: "Invalid email address" })
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: "Password must be at least 8 characters" })
  password: string;
}

// create-visit.dto.ts
export class CreateVisitDto {
  @IsUUID()
  @IsNotEmpty()
  patientId: string;

  @IsString()
  @IsNotEmpty()
  diagnosis: string;

  @IsString()
  @IsNotEmpty()
  treatment: string;

  @IsString()
  @IsOptional()
  notes?: string;

  @IsDateString()
  @IsOptional()
  followUpDate?: string;

  @IsNumber()
  @Min(0)
  cost: number;

  @IsNumber()
  @Min(0)
  amountPaid: number;
}
```

## Update DTOs

Use `PartialType` to make all fields optional:

```typescript
import { PartialType } from "@nestjs/mapped-types";

export class UpdatePatientDto extends PartialType(CreatePatientDto) {}
```

## Query DTOs

```typescript
export class QueryPatientsDto {
  @IsString()
  @IsOptional()
  search?: string;

  @IsIn(["ACTIVE", "ARCHIVED"])
  @IsOptional()
  status?: string;

  @IsNumber()
  @IsOptional()
  @Min(1)
  page?: number = 1;

  @IsNumber()
  @IsOptional()
  @Min(1)
  @Max(100)
  limit?: number = 20;
}
```

## Validation Error Response

When validation fails, NestJS returns:

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": {
    "fullName": ["Full name is required"],
    "gender": ["Gender must be MALE or FEMALE"],
    "cost": ["cost must not be less than 0"]
  }
}
```

## Rules

1. **Every endpoint with a body must have a DTO** — no raw `@Body() body: any`
2. **Custom error messages** — always provide user-readable messages
3. **Whitelist enabled** — unknown fields are rejected
4. **Max lengths** — always set to prevent large payload attacks
5. **UUID validation** — all ID parameters must be validated as UUIDs

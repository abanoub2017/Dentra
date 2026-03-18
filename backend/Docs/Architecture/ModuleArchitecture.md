# Module Architecture — Dentra Backend (NestJS)

## NestJS Module Pattern

Every feature follows the same pattern:

```
[Feature]Module
  ├── [Feature]Controller    ← HTTP layer (routes, request/response)
  ├── [Feature]Service       ← Business logic layer
  └── dto/                   ← Input validation
       ├── create-[feature].dto.ts
       └── update-[feature].dto.ts
```

## Module Responsibilities

### Controller (HTTP Layer)

```typescript
@Controller("patients")
@UseGuards(JwtAuthGuard, RolesGuard)
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Get()
  @Roles("DOCTOR", "SECRETARY")
  findAll(@CurrentUser() user: JwtPayload, @Query() query: QueryDto) {
    return this.patientsService.findAll(user.clinicId, query);
  }

  @Post()
  @Roles("DOCTOR", "SECRETARY")
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreatePatientDto) {
    return this.patientsService.create(user.clinicId, dto);
  }
}
```

**Controller rules:**

- Parse request (params, query, body, user)
- Call the appropriate service method
- Return the response
- NO business logic
- NO database calls
- Decorators: `@UseGuards`, `@Roles`, route decorators

### Service (Business Logic Layer)

```typescript
@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) {}

  async findAll(clinicId: string, query: QueryDto) {
    return this.prisma.patient.findMany({
      where: {
        clinicId, // ← ALWAYS scope to clinic
        status: query.status || undefined,
        OR: query.search
          ? [
              { fullName: { contains: query.search, mode: "insensitive" } },
              { phone: { contains: query.search } },
            ]
          : undefined,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async create(clinicId: string, dto: CreatePatientDto) {
    const patient = await this.prisma.patient.create({
      data: {
        ...dto,
        clinicId,
        token: {
          create: { token: crypto.randomUUID() },
        },
      },
    });

    // Generate QR code
    const qrCode = await QRCode.toDataURL(
      `${process.env.APP_URL}/portal/${patient.token.token}`,
    );

    return { ...patient, qrCode };
  }
}
```

**Service rules:**

- ALL business logic lives here
- ALL database queries go through Prisma
- ALWAYS include `clinicId` in queries (multi-tenant)
- Handle errors with NestJS exceptions
- Can call other services via dependency injection

### DTO (Input Validation)

```typescript
// dto/create-patient.dto.ts
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsIn,
  IsDateString,
} from "class-validator";

export class CreatePatientDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsIn(["MALE", "FEMALE"])
  gender: string;

  @IsDateString()
  @IsOptional()
  dateOfBirth?: string;

  @IsString()
  @IsOptional()
  medicalNotes?: string;
}
```

**DTO rules:**

- Every field has class-validator decorators
- Required fields: `@IsNotEmpty()`
- Optional fields: `@IsOptional()`
- Strict types: `@IsString()`, `@IsNumber()`, `@IsDateString()`
- Enum values: `@IsIn(['MALE', 'FEMALE'])`

## Module Registration

```typescript
// app.module.ts
@Module({
  imports: [
    PrismaModule, // Global — database access
    AuthModule, // Authentication
    PatientsModule, // Patient CRUD
    VisitsModule, // Visit & treatment tracking
    AppointmentsModule, // Appointment management
    PaymentsModule, // Payment tracking
    DashboardModule, // Dashboard stats
    ImportModule, // Excel import
    PortalModule, // Public patient portal
    SettingsModule, // Clinic settings & user management
  ],
})
export class AppModule {}
```

## Multi-Tenant Pattern

**Every service method receives `clinicId` from the JWT payload:**

```typescript
// Controller extracts clinicId from JWT
@Get()
findAll(@CurrentUser() user: JwtPayload) {
  return this.service.findAll(user.clinicId)
}

// Service ALWAYS filters by clinicId
async findAll(clinicId: string) {
  return this.prisma.patient.findMany({
    where: { clinicId },   // ← NEVER omit this
  })
}
```

**Rules:**

1. NEVER return data without `clinicId` filter
2. NEVER trust client-sent clinicId — always use from JWT
3. The only exception: Portal module (public, uses token-based lookup)

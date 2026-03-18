# Error Handling — Dentra Backend

## Error Strategy

All errors are caught by a **global exception filter** that returns a consistent JSON format.

## Error Response Format

```json
{
  "statusCode": 404,
  "message": "Patient not found",
  "timestamp": "2025-01-15T10:30:00.000Z",
  "path": "/patients/invalid-id"
}
```

## Global Exception Filter

```typescript
// src/common/filters/http-exception.filter.ts
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let status = 500;
    let message = "Internal server error";

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      message =
        typeof exceptionResponse === "string"
          ? exceptionResponse
          : (exceptionResponse as any).message;
    }

    response.status(status).json({
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
```

## Throwing Errors in Services

```typescript
// Patient not found
throw new NotFoundException("Patient not found");

// Forbidden action
throw new ForbiddenException("Only doctors can delete patients");

// Validation error
throw new BadRequestException(
  "Invalid file format. Please upload .xlsx or .csv",
);

// Auth error
throw new UnauthorizedException("Invalid email or password");

// Conflict
throw new ConflictException("A user with this email already exists");
```

## Standard HTTP Exceptions

| Exception Class                | Status | When to Use                            |
| ------------------------------ | ------ | -------------------------------------- |
| `BadRequestException`          | 400    | Invalid input, business rule violation |
| `UnauthorizedException`        | 401    | Missing/invalid token, wrong password  |
| `ForbiddenException`           | 403    | Insufficient role/permissions          |
| `NotFoundException`            | 404    | Resource not found (for this clinic)   |
| `ConflictException`            | 409    | Duplicate resource (email exists)      |
| `InternalServerErrorException` | 500    | Unexpected error (catch-all)           |

## Multi-Tenant Error Safety

When a resource is not found, always check **both** the ID and clinicId:

```typescript
async findOne(clinicId: string, id: string) {
  const patient = await this.prisma.patient.findFirst({
    where: { id, clinicId },  // ← Both conditions!
  })

  if (!patient) {
    throw new NotFoundException('Patient not found')
  }

  return patient
}
```

This prevents Clinic A from accessing Clinic B's data by guessing IDs.

## Rules

1. **Never expose internal errors** — always return user-friendly messages
2. **Never expose stack traces** — the exception filter strips them
3. **Always check clinicId** — a 404 is safer than leaking data
4. **Use the right exception class** — 401 for auth, 403 for roles, 404 for missing
5. **Log errors server-side** — use NestJS Logger for debugging, never expose in response

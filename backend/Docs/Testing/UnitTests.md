# Unit Testing Guide — Dentra Backend

## Setup

Unit tests use **Jest** (included with NestJS). Each service has a `.spec.ts` file next to it.

```
src/patients/
  ├── patients.service.ts
  └── patients.service.spec.ts    ← unit test
```

## Mocking Prisma

```typescript
const mockPrisma = {
  patient: {
    findMany: jest.fn(),
    findFirst: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    count: jest.fn(),
  },
  visit: {
    findMany: jest.fn(),
    create: jest.fn(),
  },
  // ... repeat for each model used
};
```

## Test Structure

```typescript
describe('ServiceName', () => {
  // Setup
  let service: PatientsService
  let prisma: PrismaService

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        PatientsService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile()
    service = module.get(PatientsService)
    prisma = module.get(PrismaService)
    jest.clearAllMocks()
  })

  // Group by method
  describe('methodName', () => {
    // Happy path
    it('should do X when given Y', async () => { ... })

    // Edge cases
    it('should throw NotFoundException when not found', async () => { ... })

    // Security
    it('should scope query to clinicId', async () => { ... })
  })
})
```

## What to Assert

### 1. Prisma Was Called Correctly

```typescript
it("should scope to clinicId", async () => {
  await service.findAll("clinic-123", {});
  expect(mockPrisma.patient.findMany).toHaveBeenCalledWith(
    expect.objectContaining({
      where: expect.objectContaining({ clinicId: "clinic-123" }),
    }),
  );
});
```

### 2. Return Value Is Correct

```typescript
it("should return patients", async () => {
  const expected = [{ id: "1", fullName: "Test" }];
  mockPrisma.patient.findMany.mockResolvedValue(expected);
  const result = await service.findAll("clinic-123", {});
  expect(result).toEqual(expected);
});
```

### 3. Errors Are Thrown

```typescript
it("should throw NotFoundException", async () => {
  mockPrisma.patient.findFirst.mockResolvedValue(null);
  await expect(service.findOne("clinic-123", "bad-id")).rejects.toThrow(
    NotFoundException,
  );
});
```

### 4. Calculations Are Correct

```typescript
it("should calculate remaining payment", async () => {
  const result = await service.create("clinic-123", {
    cost: 500,
    amountPaid: 200,
  });
  expect(result.remaining).toBe(300);
});
```

## Minimum Tests Per Module

| Module       | Minimum Tests                                                         |
| ------------ | --------------------------------------------------------------------- |
| Auth         | Login success, login fail, token generation, password hashing         |
| Patients     | findAll scoped, create with token, findOne not found, search, archive |
| Visits       | Create with payment, list by patient, update                          |
| Appointments | Create, status change, filter by date, today's list                   |
| Payments     | Create, calculate remaining, summary stats                            |
| Import       | Parse valid Excel, reject invalid, column validation                  |
| Portal       | Valid token returns data, invalid token throws 404                    |
| Dashboard    | Stats aggregation, scoped to clinic                                   |
| Settings     | Update clinic, add user, role restriction                             |

# Testing Strategy — Dentra Backend

## Testing Layers

| Layer          | Tool             | What it Tests                    | Location                 |
| -------------- | ---------------- | -------------------------------- | ------------------------ |
| **Unit Tests** | Jest             | Service methods (business logic) | `src/[module]/*.spec.ts` |
| **E2E Tests**  | Jest + Supertest | Full HTTP request/response cycle | `test/*.e2e-spec.ts`     |

## Unit Tests

Test each service method in isolation, mocking Prisma.

```typescript
// src/patients/patients.service.spec.ts
describe('PatientsService', () => {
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
  })

  describe('findAll', () => {
    it('should return patients scoped to clinicId', async () => {
      mockPrisma.patient.findMany.mockResolvedValue(mockPatients)
      const result = await service.findAll('clinic-123', {})
      expect(mockPrisma.patient.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({ clinicId: 'clinic-123' })
        })
      )
      expect(result).toEqual(mockPatients)
    })

    it('should filter by search term', async () => { ... })
    it('should filter by status', async () => { ... })
  })

  describe('create', () => {
    it('should create patient with auto-generated token', async () => { ... })
    it('should scope to clinicId', async () => { ... })
  })

  describe('findOne', () => {
    it('should throw NotFoundException if not found', async () => { ... })
    it('should throw NotFoundException if wrong clinicId', async () => { ... })
  })
})
```

## E2E Tests

Test the full HTTP flow including auth, guards, validation, and database.

```typescript
// test/patients.e2e-spec.ts
describe('PatientsController (e2e)', () => {
  let app: INestApplication
  let accessToken: string

  beforeAll(async () => {
    // Setup test app with test database
    // Login to get accessToken
  })

  describe('GET /patients', () => {
    it('should return 401 without token', () => {
      return request(app.getHttpServer())
        .get('/patients')
        .expect(401)
    })

    it('should return patients for authenticated user', () => {
      return request(app.getHttpServer())
        .get('/patients')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect(res => {
          expect(res.body.data).toBeInstanceOf(Array)
        })
    })

    it('should not return patients from another clinic', () => { ... })
  })

  describe('POST /patients', () => {
    it('should return 400 with invalid data', () => {
      return request(app.getHttpServer())
        .post('/patients')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({}) // missing required fields
        .expect(400)
    })

    it('should create patient with valid data', () => {
      return request(app.getHttpServer())
        .post('/patients')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({ fullName: 'Test Patient', phone: '123456', gender: 'MALE' })
        .expect(201)
    })
  })
})
```

## What to Test Per Phase

| Phase                         | Unit Tests                                     | E2E Tests                                   |
| ----------------------------- | ---------------------------------------------- | ------------------------------------------- |
| **Phase 0**                   | Prisma connection                              | Basic app bootstrap                         |
| **Phase 1 (Auth)**            | Password hashing, token generation             | Login flow, refresh, unauthorized access    |
| **Phase 3 (Patients)**        | CRUD logic, search, QR generation              | Full CRUD endpoints, multi-tenant isolation |
| **Phase 4 (Visits/Payments)** | Visit creation with auto-payment, calculations | Create visit, payment recording             |
| **Phase 5 (Appointments)**    | Status transitions, date filtering             | Calendar endpoints, status updates          |
| **Phase 6 (Dashboard)**       | Aggregation logic, stats calculation           | Dashboard endpoint returns correct data     |
| **Phase 7 (Import)**          | Excel parsing, validation logic                | File upload, preview, confirm flow          |
| **Phase 8 (Portal)**          | Token lookup, data assembly                    | Public access, invalid token handling       |
| **Phase 9 (Settings)**        | Clinic update, user management                 | Settings CRUD, role restrictions            |

## Running Tests

```bash
# Run all unit tests
npm run test

# Run unit tests in watch mode
npm run test:watch

# Run specific test file
npm run test -- patients.service.spec.ts

# Run e2e tests
npm run test:e2e

# Run tests with coverage
npm run test:cov
```

## Rules

1. Every service method has at least one unit test
2. Every endpoint has at least one e2e test
3. Multi-tenant isolation tested for every CRUD module
4. Validation errors tested for every POST/PATCH endpoint
5. Auth/role restrictions tested for every protected endpoint
6. Tests run before every PR merge

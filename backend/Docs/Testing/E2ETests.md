# E2E Testing Guide — Dentra Backend

## Setup

E2E tests use **Jest + Supertest** and test the full HTTP request/response cycle with a real (test) database.

```
test/
  ├── jest-e2e.json           ← E2E Jest config
  ├── app.e2e-spec.ts         ← Basic app tests
  ├── auth.e2e-spec.ts        ← Auth flow tests
  ├── patients.e2e-spec.ts    ← Patient CRUD tests
  ├── visits.e2e-spec.ts
  ├── appointments.e2e-spec.ts
  ├── payments.e2e-spec.ts
  ├── import.e2e-spec.ts
  └── portal.e2e-spec.ts
```

## Test App Setup

```typescript
// test/setup.ts
let app: INestApplication;
let prisma: PrismaService;

beforeAll(async () => {
  const moduleFixture = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  app = moduleFixture.createNestApplication();
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  await app.init();

  prisma = app.get(PrismaService);
});

afterAll(async () => {
  await prisma.$disconnect();
  await app.close();
});
```

## Authentication in Tests

```typescript
// Helper: get access token
async function loginAs(role: "DOCTOR" | "SECRETARY"): Promise<string> {
  const email = role === "DOCTOR" ? "doctor@demo.com" : "secretary@demo.com";
  const res = await request(app.getHttpServer())
    .post("/auth/login")
    .send({ email, password: "Demo1234!" })
    .expect(200);
  return res.body.data.accessToken;
}
```

## Test Categories

### 1. Authentication Tests

```typescript
describe("Auth (e2e)", () => {
  it("POST /auth/login — valid credentials", async () => {
    const res = await request(app.getHttpServer())
      .post("/auth/login")
      .send({ email: "doctor@demo.com", password: "Demo1234!" })
      .expect(200);
    expect(res.body.data.accessToken).toBeDefined();
    expect(res.body.data.refreshToken).toBeDefined();
  });

  it("POST /auth/login — invalid password → 401", async () => {
    await request(app.getHttpServer())
      .post("/auth/login")
      .send({ email: "doctor@demo.com", password: "wrong" })
      .expect(401);
  });

  it("GET /patients — no token → 401", async () => {
    await request(app.getHttpServer()).get("/patients").expect(401);
  });
});
```

### 2. CRUD Tests

```typescript
describe("Patients (e2e)", () => {
  let token: string;

  beforeAll(async () => {
    token = await loginAs("DOCTOR");
  });

  it("POST /patients — create patient", async () => {
    const res = await request(app.getHttpServer())
      .post("/patients")
      .set("Authorization", `Bearer ${token}`)
      .send({ fullName: "Ahmed Ali", phone: "01234567890", gender: "MALE" })
      .expect(201);
    expect(res.body.data.id).toBeDefined();
    expect(res.body.data.fullName).toBe("Ahmed Ali");
  });

  it("GET /patients — list patients", async () => {
    const res = await request(app.getHttpServer())
      .get("/patients")
      .set("Authorization", `Bearer ${token}`)
      .expect(200);
    expect(res.body.data).toBeInstanceOf(Array);
  });

  it("POST /patients — missing required fields → 400", async () => {
    await request(app.getHttpServer())
      .post("/patients")
      .set("Authorization", `Bearer ${token}`)
      .send({ fullName: "" })
      .expect(400);
  });
});
```

### 3. Multi-Tenant Isolation Tests

```typescript
describe("Multi-Tenant Isolation (e2e)", () => {
  it("Clinic A cannot see Clinic B patients", async () => {
    const tokenClinicA = await loginAs("DOCTOR"); // Clinic A
    // tokenClinicB would be from a different clinic

    const res = await request(app.getHttpServer())
      .get("/patients")
      .set("Authorization", `Bearer ${tokenClinicA}`)
      .expect(200);

    // Should only contain Clinic A's patients
    res.body.data.forEach((patient) => {
      expect(patient.clinicId).toBe(clinicAId);
    });
  });
});
```

### 4. Role Restriction Tests

```typescript
describe("Role Restrictions (e2e)", () => {
  it("Secretary cannot delete users", async () => {
    const secretaryToken = await loginAs("SECRETARY");
    await request(app.getHttpServer())
      .delete("/settings/users/some-id")
      .set("Authorization", `Bearer ${secretaryToken}`)
      .expect(403);
  });
});
```

### 5. Portal (Public) Tests

```typescript
describe("Portal (e2e)", () => {
  it("GET /portal/:token — valid token", async () => {
    const res = await request(app.getHttpServer())
      .get("/portal/valid-token-uuid")
      .expect(200);
    expect(res.body.data.patient).toBeDefined();
  });

  it("GET /portal/:token — invalid token → 404", async () => {
    await request(app.getHttpServer()).get("/portal/invalid-token").expect(404);
  });
});
```

## Running E2E Tests

```bash
# Run all e2e tests
npm run test:e2e

# Run specific e2e test
npm run test:e2e -- patients.e2e-spec.ts

# Run with verbose output
npm run test:e2e -- --verbose
```

## Database Cleanup

```typescript
// Before each test suite — clean test data
beforeEach(async () => {
  await prisma.payment.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.visit.deleteMany();
  await prisma.patientToken.deleteMany();
  await prisma.patient.deleteMany();
  // Don't delete clinics/users — needed for auth
});
```

## Minimum E2E Tests Per Module

| Endpoint    | Tests                                      |
| ----------- | ------------------------------------------ |
| Auth Login  | Success, wrong password, missing fields    |
| Each GET    | With token, without token, with wrong role |
| Each POST   | Valid data, invalid data, missing fields   |
| Each PATCH  | Valid update, not found, wrong clinic      |
| Each DELETE | Success, forbidden role, not found         |
| Portal      | Valid token, invalid token, expired token  |

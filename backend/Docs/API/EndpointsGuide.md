# API Endpoints Guide — Dentra Backend

## Base URL

```
Development: http://localhost:4000
Production:  https://api.dentra.app
```

## Authentication

All endpoints except `/auth/login` and `/portal/:token` require a JWT Bearer token:

```
Authorization: Bearer <access_token>
```

## Endpoint Reference

### Auth Module

| Method | Endpoint        | Auth | Roles | Description                 |
| ------ | --------------- | ---- | ----- | --------------------------- |
| POST   | `/auth/login`   | No   | —     | Login with email + password |
| POST   | `/auth/refresh` | No   | —     | Refresh access token        |
| POST   | `/auth/logout`  | Yes  | Any   | Invalidate refresh token    |

### Dashboard Module

| Method | Endpoint           | Auth | Roles             | Description      |
| ------ | ------------------ | ---- | ----------------- | ---------------- |
| GET    | `/dashboard/stats` | Yes  | Doctor, Secretary | Get clinic stats |

### Patients Module

| Method | Endpoint        | Auth | Roles             | Description                              |
| ------ | --------------- | ---- | ----------------- | ---------------------------------------- |
| GET    | `/patients`     | Yes  | Doctor, Secretary | List patients (search, filter, paginate) |
| POST   | `/patients`     | Yes  | Doctor, Secretary | Create patient + auto QR                 |
| GET    | `/patients/:id` | Yes  | Doctor, Secretary | Get patient profile                      |
| PATCH  | `/patients/:id` | Yes  | Doctor, Secretary | Update patient                           |
| DELETE | `/patients/:id` | Yes  | Doctor, Secretary | Archive patient                          |

**Query params for GET /patients:**

- `search` — filter by name or phone
- `status` — `ACTIVE` or `ARCHIVED`
- `page` — page number (default: 1)
- `limit` — items per page (default: 20)

### Visits Module

| Method | Endpoint                     | Auth | Roles             | Description                     |
| ------ | ---------------------------- | ---- | ----------------- | ------------------------------- |
| POST   | `/visits`                    | Yes  | Doctor            | Create visit + optional payment |
| GET    | `/visits/patient/:patientId` | Yes  | Doctor, Secretary | List visits for patient         |
| GET    | `/visits/:id`                | Yes  | Doctor, Secretary | Get single visit                |
| PATCH  | `/visits/:id`                | Yes  | Doctor            | Update visit                    |

### Appointments Module

| Method | Endpoint              | Auth | Roles             | Description                                         |
| ------ | --------------------- | ---- | ----------------- | --------------------------------------------------- |
| GET    | `/appointments`       | Yes  | Doctor, Secretary | List appointments (filter by date, patient, status) |
| POST   | `/appointments`       | Yes  | Doctor, Secretary | Create appointment                                  |
| PATCH  | `/appointments/:id`   | Yes  | Doctor, Secretary | Update / reschedule                                 |
| DELETE | `/appointments/:id`   | Yes  | Doctor, Secretary | Cancel appointment                                  |
| GET    | `/appointments/today` | Yes  | Doctor, Secretary | Today's appointments                                |

### Payments Module

| Method | Endpoint            | Auth | Roles             | Description            |
| ------ | ------------------- | ---- | ----------------- | ---------------------- |
| GET    | `/payments`         | Yes  | Doctor, Secretary | List payments (filter) |
| POST   | `/payments`         | Yes  | Doctor, Secretary | Record payment         |
| PATCH  | `/payments/:id`     | Yes  | Doctor, Secretary | Update payment         |
| GET    | `/payments/summary` | Yes  | Doctor, Secretary | Payment summary stats  |

### Import Module

| Method | Endpoint                   | Auth | Roles             | Description             |
| ------ | -------------------------- | ---- | ----------------- | ----------------------- |
| POST   | `/import/patients`         | Yes  | Doctor, Secretary | Upload + parse Excel    |
| POST   | `/import/patients/confirm` | Yes  | Doctor, Secretary | Confirm batch import    |
| GET    | `/import/template`         | Yes  | Doctor, Secretary | Download Excel template |

### Portal Module (Public)

| Method | Endpoint         | Auth | Roles | Description             |
| ------ | ---------------- | ---- | ----- | ----------------------- |
| GET    | `/portal/:token` | No   | —     | Get patient portal data |

### Settings Module

| Method | Endpoint              | Auth | Roles  | Description           |
| ------ | --------------------- | ---- | ------ | --------------------- |
| GET    | `/settings/clinic`    | Yes  | Doctor | Get clinic profile    |
| PATCH  | `/settings/clinic`    | Yes  | Doctor | Update clinic profile |
| GET    | `/settings/users`     | Yes  | Doctor | List clinic users     |
| POST   | `/settings/users`     | Yes  | Doctor | Add user to clinic    |
| DELETE | `/settings/users/:id` | Yes  | Doctor | Remove user           |

## Response Format

### Success Response

```json
{
  "data": { ... },
  "message": "Patient created successfully"
}
```

### Paginated Response

```json
{
  "data": [ ... ],
  "meta": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "totalPages": 8
  }
}
```

### Error Response

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": {
    "fullName": ["Full name is required"],
    "phone": ["Phone number is required"]
  }
}
```

## HTTP Status Codes

| Code | Meaning      | When                                     |
| ---- | ------------ | ---------------------------------------- |
| 200  | OK           | Successful GET, PATCH                    |
| 201  | Created      | Successful POST                          |
| 400  | Bad Request  | Validation failed                        |
| 401  | Unauthorized | Missing/invalid JWT                      |
| 403  | Forbidden    | Insufficient role                        |
| 404  | Not Found    | Resource doesn't exist (for this clinic) |
| 500  | Server Error | Unexpected error                         |

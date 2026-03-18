# Authentication Guide — Dentra Backend

## Auth Flow

```
1. User sends email + password → POST /auth/login
2. Backend validates credentials → returns { accessToken, refreshToken }
3. Frontend stores tokens → sends accessToken in Authorization header
4. Access token expires (15m) → frontend calls POST /auth/refresh with refreshToken
5. Backend returns new accessToken
6. User logs out → POST /auth/logout → refresh token invalidated
```

## JWT Payload

```typescript
interface JwtPayload {
  sub: string; // user ID
  email: string; // user email
  role: Role; // 'DOCTOR' | 'SECRETARY'
  clinicId: string; // tenant ID
}
```

## Token Configuration

| Token             | Secret               | Expiry     | Storage                         |
| ----------------- | -------------------- | ---------- | ------------------------------- |
| **Access Token**  | `JWT_SECRET`         | 15 minutes | Memory / localStorage           |
| **Refresh Token** | `JWT_REFRESH_SECRET` | 7 days     | httpOnly cookie or localStorage |

## Guards

### JwtAuthGuard

Applied to all protected routes. Validates the access token.

```typescript
@UseGuards(JwtAuthGuard)
@Get()
findAll() { ... }
```

### RolesGuard

Applied after JwtAuthGuard. Checks user role.

```typescript
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('DOCTOR')
@Delete(':id')
remove() { ... }
```

## Decorators

### @CurrentUser()

Extracts the authenticated user from the JWT:

```typescript
@Get()
findAll(@CurrentUser() user: JwtPayload) {
  // user.clinicId, user.sub, user.role are available
  return this.service.findAll(user.clinicId)
}
```

### @Roles()

Specifies which roles can access an endpoint:

```typescript
@Roles('DOCTOR')              // Doctor only
@Roles('DOCTOR', 'SECRETARY') // Both roles
```

## Module without Auth

The Portal module is **public** — no JWT required:

```typescript
@Controller("portal")
// NO @UseGuards — intentionally public
export class PortalController {
  @Get(":token")
  findByToken(@Param("token") token: string) {
    return this.portalService.findByToken(token);
  }
}
```

## Password Hashing

```typescript
import * as bcrypt from "bcryptjs";

// On user creation — hash with bcryptjs
const hashedPassword = await bcrypt.hash(password, 12);

// On login — compare
const isValid = await bcrypt.compare(inputPassword, user.password);
```

## Security Rules

1. **Never store plain-text passwords** — always bcryptjs with salt rounds ≥ 12
2. **Access tokens are short-lived** — 15 minutes max
3. **Refresh tokens can be invalidated** — stored server-side for revocation
4. **clinicId comes from JWT** — never trust client-provided clinicId
5. **Rate limit login attempts** — prevent brute force (future enhancement)

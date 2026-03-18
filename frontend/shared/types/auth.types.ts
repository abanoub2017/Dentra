export type Role = 'DOCTOR' | 'SECRETARY';

export interface User {
    id: string;
    clinicId: string;
    name: string;
    email: string;
    role: Role;
}

export interface JwtPayload {
    sub: string;
    email: string;
    role: Role;
    clinicId: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}

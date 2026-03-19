import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { JwtPayload } from './decorators/current-user.decorator.js';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
        private configService: ConfigService,
    ) { }

    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(dto.password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload: JwtPayload = {
            sub: user.id,
            email: user.email,
            role: user.role,
            clinicId: user.clinicId,
        };

        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret: this.configService.get<string>('JWT_SECRET'),
                expiresIn: '15m',
            }),
            this.jwtService.signAsync(payload, {
                secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
                expiresIn: '7d',
            }),
        ]);

        return {
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                clinicId: user.clinicId,
            },
        };
    }

    async refresh(dto: RefreshTokenDto) {
        try {
            const payload: JwtPayload = await this.jwtService.verifyAsync(
                dto.refreshToken,
                {
                    secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
                },
            );

            // Verify user still exists
            const user = await this.prisma.user.findUnique({
                where: { id: payload.sub },
            });

            if (!user) {
                throw new UnauthorizedException('User no longer exists');
            }

            const newPayload: JwtPayload = {
                sub: user.id,
                email: user.email,
                role: user.role,
                clinicId: user.clinicId,
            };

            const accessToken = await this.jwtService.signAsync(newPayload, {
                secret: this.configService.get<string>('JWT_SECRET'),
                expiresIn: '15m',
            });

            return { accessToken };
        } catch {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }
    }

    async getProfile(userId: string, clinicId: string) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                clinicId: true,
                clinic: { select: { name: true } },
            },
        });

        if (!user || user.clinicId !== clinicId) {
            throw new UnauthorizedException('User not found');
        }

        return user;
    }
}

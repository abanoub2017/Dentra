import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
    public client: PrismaClient;

    constructor(private configService: ConfigService) {
        const connectionString = this.configService.get<string>('DATABASE_URL');
        const adapter = new PrismaPg({ connectionString });
        this.client = new PrismaClient({ adapter });
    }

    async onModuleInit() {
        await this.client.$connect();
    }

    async onModuleDestroy() {
        await this.client.$disconnect();
    }

    // Expose commonly used model accessors for convenience
    get clinic() {
        return this.client.clinic;
    }
    get user() {
        return this.client.user;
    }
    get patient() {
        return this.client.patient;
    }
    get visit() {
        return this.client.visit;
    }
    get appointment() {
        return this.client.appointment;
    }
    get payment() {
        return this.client.payment;
    }
    get patientToken() {
        return this.client.patientToken;
    }

    // Transaction support
    get $transaction() {
        return this.client.$transaction.bind(this.client);
    }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as QRCode from 'qrcode';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreatePatientDto } from './dto/create-patient.dto.js';
import type { UpdatePatientDto } from './dto/update-patient.dto.js';
import type { QueryPatientsDto } from './dto/query-patients.dto.js';

@Injectable()
export class PatientsService {
  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) { }

  async findAll(clinicId: string, query: QueryPatientsDto) {
    const { search, status, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;

    const where = {
      clinicId,
      ...(status && { status }),
      ...(search && {
        OR: [
          { fullName: { contains: search, mode: 'insensitive' as const } },
          { phone: { contains: search } },
        ],
      }),
    };

    const [data, total] = await Promise.all([
      this.prisma.patient.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          portalToken: { select: { token: true } },
        },
      }),
      this.prisma.patient.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(clinicId: string, id: string) {
    const patient = await this.prisma.patient.findFirst({
      where: { id, clinicId },
      include: {
        visits: { orderBy: { createdAt: 'desc' } },
        appointments: { orderBy: { date: 'desc' } },
        payments: { orderBy: { date: 'desc' } },
        portalToken: { select: { token: true } },
      },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return patient;
  }

  async create(clinicId: string, dto: CreatePatientDto) {
    const patient = await this.prisma.patient.create({
      data: {
        clinicId,
        fullName: dto.fullName,
        phone: dto.phone,
        gender: dto.gender,
        dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : null,
        age: dto.age ?? null,
        religion: dto.religion ?? null,
        medicalNotes: dto.medicalNotes ?? null,
        portalToken: {
          create: {},
        },
      },
      include: {
        portalToken: { select: { token: true } },
      },
    });

    const appUrl =
      this.configService.get<string>('APP_URL') ?? 'http://localhost:3000';
    const portalUrl = `${appUrl}/portal/${patient.portalToken!.token}`;
    const qrCode = await QRCode.toDataURL(portalUrl);

    return { ...patient, qrCode };
  }

  async update(clinicId: string, id: string, dto: UpdatePatientDto) {
    const patient = await this.prisma.patient.findFirst({
      where: { id, clinicId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return this.prisma.patient.update({
      where: { id },
      data: {
        ...(dto.fullName !== undefined && { fullName: dto.fullName }),
        ...(dto.phone !== undefined && { phone: dto.phone }),
        ...(dto.gender !== undefined && {
          gender: dto.gender,
        }),
        ...(dto.dateOfBirth !== undefined && {
          dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : null,
        }),
        ...(dto.age !== undefined && { age: dto.age }),
        ...(dto.religion !== undefined && { religion: dto.religion }),
        ...(dto.medicalNotes !== undefined && {
          medicalNotes: dto.medicalNotes,
        }),
      },
    });
  }

  async remove(clinicId: string, id: string) {
    const patient = await this.prisma.patient.findFirst({
      where: { id, clinicId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    return this.prisma.patient.update({
      where: { id },
      data: { status: 'ARCHIVED' },
    });
  }
}

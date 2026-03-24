import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreatePaymentDto } from './dto/create-payment.dto.js';
import type { UpdatePaymentDto } from './dto/update-payment.dto.js';
import type { QueryPaymentsDto, PaymentStatus } from './dto/query-payments.dto.js';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async findAll(clinicId: string, query: QueryPaymentsDto) {
    const { patientId, dateFrom, dateTo, status, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;

    const statusFilter = this.buildStatusFilter(status);

    const where = {
      patient: { clinicId },
      ...(patientId && { patientId }),
      ...(dateFrom || dateTo
        ? {
            date: {
              ...(dateFrom && { gte: new Date(dateFrom) }),
              ...(dateTo && { lte: new Date(dateTo) }),
            },
          }
        : {}),
      ...statusFilter,
    };

    const [data, total] = await Promise.all([
      this.prisma.payment.findMany({
        where,
        orderBy: { date: 'desc' },
        skip,
        take: limit,
        include: {
          patient: { select: { id: true, fullName: true } },
          visit: { select: { id: true, diagnosis: true, treatment: true } },
        },
      }),
      this.prisma.payment.count({ where }),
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

  async getSummary(clinicId: string) {
    const result = await this.prisma.payment.aggregate({
      where: { patient: { clinicId } },
      _sum: {
        cost: true,
        amountPaid: true,
        remaining: true,
      },
    });

    return {
      totalBilled: result._sum.cost ?? 0,
      totalCollected: result._sum.amountPaid ?? 0,
      totalOutstanding: result._sum.remaining ?? 0,
    };
  }

  async create(clinicId: string, dto: CreatePaymentDto) {
    // Verify patient belongs to this clinic
    const patient = await this.prisma.patient.findFirst({
      where: { id: dto.patientId, clinicId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    if (dto.amountPaid > dto.cost) {
      throw new BadRequestException('Amount paid cannot exceed cost');
    }

    // If visitId provided, verify it belongs to this patient
    if (dto.visitId) {
      const visit = await this.prisma.visit.findFirst({
        where: { id: dto.visitId, patientId: dto.patientId },
      });

      if (!visit) {
        throw new NotFoundException('Visit not found for this patient');
      }
    }

    const payment = await this.prisma.payment.create({
      data: {
        patientId: dto.patientId,
        visitId: dto.visitId ?? null,
        cost: dto.cost,
        amountPaid: dto.amountPaid,
        remaining: dto.cost - dto.amountPaid,
        notes: dto.notes ?? null,
      },
      include: {
        patient: { select: { id: true, fullName: true } },
        visit: { select: { id: true, diagnosis: true, treatment: true } },
      },
    });

    return payment;
  }

  async update(clinicId: string, id: string, dto: UpdatePaymentDto) {
    const payment = await this.prisma.payment.findFirst({
      where: {
        id,
        patient: { clinicId },
      },
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    const newCost = dto.cost !== undefined ? dto.cost : payment.cost;
    const newAmountPaid =
      dto.amountPaid !== undefined ? dto.amountPaid : payment.amountPaid;

    if (newAmountPaid > newCost) {
      throw new BadRequestException('Amount paid cannot exceed cost');
    }

    return this.prisma.payment.update({
      where: { id },
      data: {
        ...(dto.cost !== undefined && { cost: dto.cost }),
        ...(dto.amountPaid !== undefined && { amountPaid: dto.amountPaid }),
        remaining: newCost - newAmountPaid,
        ...(dto.notes !== undefined && { notes: dto.notes }),
      },
      include: {
        patient: { select: { id: true, fullName: true } },
        visit: { select: { id: true, diagnosis: true, treatment: true } },
      },
    });
  }

  // ─── Private helpers ───────────────────────────────────────────────────────

  private buildStatusFilter(status?: PaymentStatus) {
    if (!status) return {};

    switch (status) {
      case 'PAID':
        return { remaining: { equals: 0 } };
      case 'PARTIAL':
        return {
          remaining: { gt: 0 },
          amountPaid: { gt: 0 },
        };
      case 'UNPAID':
        return { amountPaid: { equals: 0 } };
    }
  }
}

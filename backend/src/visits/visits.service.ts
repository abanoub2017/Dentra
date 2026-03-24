import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateVisitDto } from './dto/create-visit.dto.js';
import type { UpdateVisitDto } from './dto/update-visit.dto.js';

@Injectable()
export class VisitsService {
  constructor(private prisma: PrismaService) {}

  async findAllByPatient(clinicId: string, patientId: string) {
    // Verify patient belongs to this clinic
    const patient = await this.prisma.patient.findFirst({
      where: { id: patientId, clinicId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    const visits = await this.prisma.visit.findMany({
      where: { patientId },
      orderBy: { createdAt: 'desc' },
      include: {
        payments: true,
      },
    });

    return { data: visits };
  }

  async findOne(clinicId: string, id: string) {
    const visit = await this.prisma.visit.findFirst({
      where: {
        id,
        patient: { clinicId },
      },
      include: {
        patient: { select: { id: true, fullName: true, clinicId: true } },
        payments: true,
      },
    });

    if (!visit) {
      throw new NotFoundException('Visit not found');
    }

    return visit;
  }

  async create(clinicId: string, dto: CreateVisitDto) {
    // Verify patient belongs to this clinic
    const patient = await this.prisma.patient.findFirst({
      where: { id: dto.patientId, clinicId },
    });

    if (!patient) {
      throw new NotFoundException('Patient not found');
    }

    const cost = dto.cost ?? 0;
    const amountPaid = dto.amountPaid ?? 0;

    if (amountPaid > cost) {
      throw new BadRequestException('Amount paid cannot exceed cost');
    }

    const visit = await this.prisma.visit.create({
      data: {
        patientId: dto.patientId,
        diagnosis: dto.diagnosis,
        treatment: dto.treatment,
        notes: dto.notes ?? null,
        followUpDate: dto.followUpDate ? new Date(dto.followUpDate) : null,
        cost,
        amountPaid,
      },
      include: {
        payments: true,
      },
    });

    // Auto-create a Payment record when cost > 0
    if (cost > 0) {
      await this.prisma.payment.create({
        data: {
          patientId: dto.patientId,
          visitId: visit.id,
          cost,
          amountPaid,
          remaining: cost - amountPaid,
          notes: null,
        },
      });
    }

    return this.findOne(clinicId, visit.id);
  }

  async update(clinicId: string, id: string, dto: UpdateVisitDto) {
    const visit = await this.prisma.visit.findFirst({
      where: {
        id,
        patient: { clinicId },
      },
      include: { payments: true },
    });

    if (!visit) {
      throw new NotFoundException('Visit not found');
    }

    const newCost = dto.cost !== undefined ? dto.cost : visit.cost;
    const newAmountPaid =
      dto.amountPaid !== undefined ? dto.amountPaid : visit.amountPaid;

    if (newAmountPaid > newCost) {
      throw new BadRequestException('Amount paid cannot exceed cost');
    }

    const updatedVisit = await this.prisma.visit.update({
      where: { id },
      data: {
        ...(dto.diagnosis !== undefined && { diagnosis: dto.diagnosis }),
        ...(dto.treatment !== undefined && { treatment: dto.treatment }),
        ...(dto.notes !== undefined && { notes: dto.notes }),
        ...(dto.followUpDate !== undefined && {
          followUpDate: dto.followUpDate ? new Date(dto.followUpDate) : null,
        }),
        ...(dto.cost !== undefined && { cost: dto.cost }),
        ...(dto.amountPaid !== undefined && { amountPaid: dto.amountPaid }),
      },
      include: { payments: true },
    });

    // Sync the linked payment record if cost or amountPaid changed
    const linkedPayment = visit.payments.find((p) => p.visitId === id);
    if (
      linkedPayment &&
      (dto.cost !== undefined || dto.amountPaid !== undefined)
    ) {
      await this.prisma.payment.update({
        where: { id: linkedPayment.id },
        data: {
          cost: newCost,
          amountPaid: newAmountPaid,
          remaining: newCost - newAmountPaid,
        },
      });
    }

    return updatedVisit;
  }
}

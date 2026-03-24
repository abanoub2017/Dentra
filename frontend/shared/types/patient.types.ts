import type { Visit } from './visit.types';
import type { Appointment } from './appointment.types';
import type { Payment } from './payment.types';

export type Gender = 'MALE' | 'FEMALE';
export type Religion = 'CHRISTIAN' | 'MUSLIM';
export type PatientStatus = 'ACTIVE' | 'ARCHIVED';

export interface Patient {
    id: string;
    clinicId: string;
    fullName: string;
    phone: string;
    gender: Gender;
    dateOfBirth?: string;
    age?: number;
    religion?: Religion;
    medicalNotes?: string;
    status: PatientStatus;
    createdAt: string;
    portalToken?: { token: string };
}

export interface PatientDetail extends Patient {
    visits: Visit[];
    appointments: Appointment[];
    payments: Payment[];
}

export interface CreatePatientDto {
    fullName: string;
    phone: string;
    gender: Gender;
    dateOfBirth?: string;
    age?: number;
    religion?: Religion;
    medicalNotes?: string;
}

export interface UpdatePatientDto extends Partial<CreatePatientDto> { }

export interface PatientsResponse {
    data: Patient[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface CreatePatientResponse extends Patient {
    qrCode: string;
}

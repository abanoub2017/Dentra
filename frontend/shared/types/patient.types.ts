export type Gender = 'MALE' | 'FEMALE';
export type PatientStatus = 'ACTIVE' | 'ARCHIVED';

export interface Patient {
    id: string;
    clinicId: string;
    fullName: string;
    phone: string;
    gender: Gender;
    dateOfBirth?: string;
    medicalNotes?: string;
    status: PatientStatus;
    createdAt: string;
}

export interface CreatePatientDto {
    fullName: string;
    phone: string;
    gender: Gender;
    dateOfBirth?: string;
    medicalNotes?: string;
}

export interface UpdatePatientDto extends Partial<CreatePatientDto> { }

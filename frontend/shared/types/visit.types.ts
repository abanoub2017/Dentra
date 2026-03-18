export interface Visit {
    id: string;
    patientId: string;
    diagnosis: string;
    treatment: string;
    notes?: string;
    followUpDate?: string;
    cost: number;
    amountPaid: number;
    createdAt: string;
}

export interface CreateVisitDto {
    patientId: string;
    diagnosis: string;
    treatment: string;
    notes?: string;
    followUpDate?: string;
    cost: number;
    amountPaid: number;
}

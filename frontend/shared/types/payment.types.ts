export interface Payment {
    id: string;
    patientId: string;
    visitId?: string;
    cost: number;
    amountPaid: number;
    remaining: number;
    notes?: string;
    date: string;
}

export interface CreatePaymentDto {
    patientId: string;
    visitId?: string;
    cost: number;
    amountPaid: number;
    remaining: number;
    notes?: string;
}

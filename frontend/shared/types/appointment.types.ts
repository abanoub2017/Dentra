export type AppointmentStatus = 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';

export interface Appointment {
    id: string;
    patientId: string;
    date: string;
    startTime: string;
    endTime: string;
    notes?: string;
    status: AppointmentStatus;
}

export interface CreateAppointmentDto {
    patientId: string;
    date: string;
    startTime: string;
    endTime: string;
    notes?: string;
}

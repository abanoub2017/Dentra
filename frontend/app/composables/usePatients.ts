import type {
    Patient,
    PatientDetail,
    CreatePatientDto,
    UpdatePatientDto,
    CreatePatientResponse,
    PatientsResponse,
} from '~/shared/types/patient.types';

interface PatientsQuery {
    search?: string;
    status?: string;
    page?: number;
    limit?: number;
}

export function usePatients() {
    const { fetchWithAuth } = useAuth();

    async function getPatients(params?: PatientsQuery) {
        const query: Record<string, string | number> = {};
        if (params?.search) query.search = params.search;
        if (params?.status) query.status = params.status;
        if (params?.page) query.page = params.page;
        if (params?.limit) query.limit = params.limit;

        return fetchWithAuth<PatientsResponse>('/api/patients', { query });
    }

    async function getPatient(id: string) {
        return fetchWithAuth<PatientDetail>(`/api/patients/${encodeURIComponent(id)}`);
    }

    async function createPatient(dto: CreatePatientDto) {
        return fetchWithAuth<CreatePatientResponse>('/api/patients', {
            method: 'POST',
            body: dto,
        });
    }

    async function updatePatient(id: string, dto: UpdatePatientDto) {
        return fetchWithAuth<Patient>(`/api/patients/${encodeURIComponent(id)}`, {
            method: 'PATCH',
            body: dto,
        });
    }

    async function archivePatient(id: string) {
        return fetchWithAuth<Patient>(`/api/patients/${encodeURIComponent(id)}`, {
            method: 'DELETE',
        });
    }

    return { getPatients, getPatient, createPatient, updatePatient, archivePatient };
}

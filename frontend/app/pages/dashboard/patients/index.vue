<script setup lang="ts">
import type { Patient, PatientsResponse } from '~/shared/types/patient.types';
import { refDebounced } from '@vueuse/core';
import { Plus, Search, ChevronLeft, ChevronRight, Loader2, Users, UserCheck, Archive, X } from 'lucide-vue-next';
import PatientTable from '@/components/patients/PatientTable.vue';
import PatientFormModal from '@/components/patients/PatientFormModal.vue';

const { t } = useI18n();
const localePath = useLocalePath();
const { getPatients, archivePatient } = usePatients();

// State
const search = ref('');
const debouncedSearch = refDebounced(search, 300);
const statusFilter = ref('');
const page = ref(1);
const loading = ref(true);
const patients = ref<Patient[]>([]);
const meta = ref<PatientsResponse['meta']>({ total: 0, page: 1, limit: 20, totalPages: 0 });

// Modal
const showModal = ref(false);
const editingPatient = ref<Patient | undefined>();

// Archive confirmation
const showArchiveDialog = ref(false);
const archiveTarget = ref<Patient | null>(null);

// Load patients
async function loadPatients() {
    loading.value = true;
    try {
        const res = await getPatients({
            search: debouncedSearch.value || undefined,
            status: statusFilter.value || undefined,
            page: page.value,
        });
        patients.value = res.data;
        meta.value = res.meta;
    } catch {
        // empty state shown on error
    } finally {
        loading.value = false;
    }
}

// Watch filters
watch([debouncedSearch, statusFilter], () => {
    page.value = 1;
    loadPatients();
});

watch(page, () => loadPatients());

// Initial load
onMounted(() => loadPatients());

// Actions
function openAddModal() {
    editingPatient.value = undefined;
    showModal.value = true;
}

function handleEdit(patient: Patient) {
    editingPatient.value = patient;
    showModal.value = true;
}

function handleView(patient: Patient) {
    navigateTo(localePath(`/dashboard/patients/${patient.id}`));
}

function handleArchive(patient: Patient) {
    archiveTarget.value = patient;
    showArchiveDialog.value = true;
}

async function confirmArchive() {
    if (!archiveTarget.value) return;
    try {
        await archivePatient(archiveTarget.value.id);
        await loadPatients();
    } catch {
        // silent
    } finally {
        showArchiveDialog.value = false;
        archiveTarget.value = null;
    }
}

function handleSaved() {
    loadPatients();
}

function clearSearch() {
    search.value = '';
}

const filterTabs = computed(() => [
    { key: '', label: t('patients.all'), icon: Users },
    { key: 'ACTIVE', label: t('patients.active'), icon: UserCheck },
    { key: 'ARCHIVED', label: t('patients.archived'), icon: Archive },
]);
</script>

<template>
    <div class="space-y-6">
        <!-- Page Header -->
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
                <h1 class="text-2xl font-bold text-foreground">{{ t('patients.title') }}</h1>
                <p class="text-sm text-muted-foreground mt-1">{{ t('patients.pageDescription') }}</p>
            </div>
            <Button @click="openAddModal" class="shrink-0">
                <Plus class="h-4 w-4 me-2" />
                {{ t('patients.addNew') }}
            </Button>
        </div>

        <!-- Search & Filter Bar -->
        <Card class="p-4">
            <div class="flex flex-col sm:flex-row gap-4">
                <!-- Search with clear -->
                <div class="relative flex-1">
                    <Search class="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input v-model="search" :placeholder="t('patients.search')" class="ps-9 pe-9" dir="auto" />
                    <button v-if="search" type="button"
                        class="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        @click="clearSearch">
                        <X class="h-4 w-4" />
                    </button>
                </div>

                <!-- Filter tabs -->
                <div class="flex gap-1.5 p-1 rounded-lg bg-muted/50">
                    <button v-for="tab in filterTabs" :key="tab.key" type="button"
                        class="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-all cursor-pointer"
                        :class="[
                            statusFilter === tab.key
                                ? 'bg-card text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground',
                        ]" @click="statusFilter = tab.key">
                        <component :is="tab.icon" class="h-3.5 w-3.5" />
                        {{ tab.label }}
                    </button>
                </div>
            </div>
        </Card>

        <!-- Loading State -->
        <div v-if="loading" class="flex flex-col items-center justify-center gap-3 py-16">
            <Loader2 class="h-8 w-8 animate-spin text-primary" />
            <p class="text-sm text-muted-foreground">{{ t('common.loading') }}</p>
        </div>

        <!-- Patients Table  -->
        <template v-else-if="patients.length > 0">
            <Card class="p-0 overflow-hidden">
                <PatientTable :patients="patients" @view="handleView" @edit="handleEdit" @archive="handleArchive" />
            </Card>

            <!-- Pagination -->
            <div v-if="meta.totalPages > 1" class="flex items-center justify-between text-sm text-muted-foreground">
                <span>{{ t('patients.totalCount', { count: meta.total }) }}</span>
                <div class="flex items-center gap-2">
                    <Button variant="outline" size="sm" :disabled="page <= 1" :aria-label="t('patients.previous')"
                        @click="page--">
                        <ChevronLeft class="h-4 w-4 rtl:rotate-180" />
                    </Button>
                    <span class="flex items-center px-3 text-sm font-medium">{{ page }} / {{ meta.totalPages }}</span>
                    <Button variant="outline" size="sm" :disabled="page >= meta.totalPages"
                        :aria-label="t('patients.next')" @click="page++">
                        <ChevronRight class="h-4 w-4 rtl:rotate-180" />
                    </Button>
                </div>
            </div>
        </template>

        <!-- Empty State -->
        <div v-else class="flex flex-col items-center justify-center py-16">
            <div class="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                <Users class="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 class="text-base font-semibold text-foreground">{{ t('patients.noPatients') }}</h3>
            <p class="text-sm text-muted-foreground mt-1 mb-4">{{ t('patients.emptyDescription') }}</p>
            <Button @click="openAddModal">
                <Plus class="h-4 w-4 me-2" />
                {{ t('patients.addNew') }}
            </Button>
        </div>

        <!-- Form Modal -->
        <PatientFormModal v-model:open="showModal" :patient="editingPatient" @saved="handleSaved" />

        <!-- Archive Confirmation Dialog -->
        <AlertDialog :open="showArchiveDialog" @update:open="showArchiveDialog = $event">
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{{ t('patients.confirmArchiveTitle') }}</AlertDialogTitle>
                    <AlertDialogDescription>{{ t('patients.confirmArchiveDescription') }}</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>{{ t('common.cancel') }}</AlertDialogCancel>
                    <AlertDialogAction @click="confirmArchive">{{ t('common.confirm') }}</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </div>
</template>

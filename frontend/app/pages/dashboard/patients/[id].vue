<script setup lang="ts">
import type { PatientDetail } from '~/shared/types/patient.types';
import { ArrowLeft, Download, Copy, Check, Loader2, Pencil, QrCode, Link2 } from 'lucide-vue-next';
import PatientCard from '@/components/patients/PatientCard.vue';
import PatientFormModal from '@/components/patients/PatientFormModal.vue';
import QRCode from 'qrcode';

const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const runtimeConfig = useRuntimeConfig();
const { getPatient } = usePatients();

const patient = ref<PatientDetail | null>(null);
const loading = ref(true);
const qrDataUrl = ref('');
const linkCopied = ref(false);
const showEditModal = ref(false);
const activeTab = ref('overview');

const patientId = computed(() => route.params.id as string);

const currentLocale = computed(() =>
    locale.value === 'ar' ? 'ar-EG' : 'en-US',
);

const portalUrl = computed(() => {
    if (!patient.value?.portalToken?.token) return '';
    const appUrl = runtimeConfig.public.appUrl as string;
    return `${appUrl}/portal/${patient.value.portalToken.token}`;
});

async function loadPatient() {
    loading.value = true;
    try {
        patient.value = await getPatient(patientId.value);
    } catch {
        patient.value = null;
    } finally {
        loading.value = false;
    }
}

// Generate QR code when portal URL is available
watch(portalUrl, async (url) => {
    if (url) {
        qrDataUrl.value = await QRCode.toDataURL(url, { width: 200, margin: 2 });
    }
}, { immediate: true });

function downloadQR() {
    if (!qrDataUrl.value || !patient.value) return;
    const link = document.createElement('a');
    link.download = `${patient.value.fullName}-qr.png`;
    link.href = qrDataUrl.value;
    link.click();
}

async function copyPortalLink() {
    if (!portalUrl.value) return;
    await navigator.clipboard.writeText(portalUrl.value);
    linkCopied.value = true;
    setTimeout(() => { linkCopied.value = false; }, 2000);
}

function handleSaved() {
    loadPatient();
}

onMounted(() => loadPatient());

const tabs = computed(() => [
    { key: 'overview', label: t('patients.overview') },
    { key: 'visits', label: t('visits.title') },
    { key: 'appointments', label: t('appointments.title') },
    { key: 'payments', label: t('payments.title') },
]);
</script>

<template>
    <div class="space-y-6">
        <!-- Back button -->
        <Button variant="ghost" size="sm" @click="navigateTo(localePath('/dashboard/patients'))">
            <ArrowLeft class="h-4 w-4 me-2 rtl:rotate-180" />
            {{ t('patients.back') }}
        </Button>

        <!-- Loading -->
        <div v-if="loading" class="flex flex-col items-center justify-center gap-3 py-16">
            <Loader2 class="h-8 w-8 animate-spin text-primary" />
            <p class="text-sm text-muted-foreground">{{ t('common.loading') }}</p>
        </div>

        <!-- Not found -->
        <div v-else-if="!patient" class="text-center py-16 text-muted-foreground">
            {{ t('common.noData') }}
        </div>

        <template v-else>
            <!-- Patient Header Card -->
            <PatientCard :patient="patient" />

            <!-- Actions Row -->
            <div class="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" @click="showEditModal = true">
                    <Pencil class="h-4 w-4 me-2" />
                    {{ t('common.edit') }}
                </Button>
                <Button v-if="portalUrl" variant="outline" size="sm" @click="copyPortalLink">
                    <component :is="linkCopied ? Check : Copy" class="h-4 w-4 me-2" />
                    {{ linkCopied ? t('patients.linkCopied') : t('patients.copyLink') }}
                </Button>
            </div>

            <!-- QR Code + Portal Section -->
            <div v-if="portalUrl" class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card class="flex flex-col items-center gap-3 p-5">
                    <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-1">
                        <QrCode class="h-5 w-5" />
                    </div>
                    <img v-if="qrDataUrl" :src="qrDataUrl" :alt="t('patients.qrCode')" class="rounded-lg border p-1" />
                    <Button variant="outline" size="sm" class="w-full" @click="downloadQR">
                        <Download class="h-4 w-4 me-2" />
                        {{ t('patients.downloadQr') }}
                    </Button>
                </Card>
                <Card class="sm:col-span-2 p-5">
                    <div class="flex items-center gap-2 mb-3">
                        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Link2 class="h-4 w-4" />
                        </div>
                        <h3 class="font-semibold text-foreground">{{ t('patients.portalLink') }}</h3>
                    </div>
                    <div class="rounded-lg bg-muted/50 border p-3">
                        <p dir="ltr" class="text-sm text-muted-foreground break-all font-mono">{{ portalUrl }}</p>
                    </div>
                </Card>
            </div>

            <!-- Tabs -->
            <Card class="p-0 overflow-hidden">
                <div class="border-b border-border px-4" role="tablist" :aria-label="t('patients.overview')">
                    <div class="flex gap-4">
                        <button v-for="tab in tabs" :key="tab.key" role="tab" :aria-selected="activeTab === tab.key"
                            :aria-controls="`tabpanel-${tab.key}`" :id="`tab-${tab.key}`"
                            class="py-3 text-sm font-medium transition-colors cursor-pointer border-b-2" :class="[
                                activeTab === tab.key
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-muted-foreground hover:text-foreground',
                            ]" @click="activeTab = tab.key">
                            {{ tab.label }}
                        </button>
                    </div>
                </div>

                <!-- Tab Content — Overview -->
                <div v-if="activeTab === 'overview'" id="tabpanel-overview" role="tabpanel"
                    aria-labelledby="tab-overview" class="p-6 space-y-4">
                    <div v-if="patient.medicalNotes">
                        <h3 class="text-sm font-medium text-muted-foreground">{{ t('patients.medicalNotes') }}</h3>
                        <p class="mt-1 text-foreground">{{ patient.medicalNotes }}</p>
                    </div>
                    <div>
                        <h3 class="text-sm font-medium text-muted-foreground">{{ t('patients.dateOfBirth') }}</h3>
                        <p class="mt-1 text-foreground">
                            {{ patient.dateOfBirth ? formatDate(patient.dateOfBirth, currentLocale) : '—' }}
                        </p>
                    </div>
                    <Separator />
                    <div class="grid grid-cols-3 gap-4 text-center">
                        <div class="rounded-lg bg-muted/40 p-4">
                            <p class="text-2xl font-bold text-foreground">{{ patient.visits?.length ?? 0 }}</p>
                            <p class="text-sm text-muted-foreground mt-0.5">{{ t('visits.title') }}</p>
                        </div>
                        <div class="rounded-lg bg-muted/40 p-4">
                            <p class="text-2xl font-bold text-foreground">{{ patient.appointments?.length ?? 0 }}</p>
                            <p class="text-sm text-muted-foreground mt-0.5">{{ t('appointments.title') }}</p>
                        </div>
                        <div class="rounded-lg bg-muted/40 p-4">
                            <p class="text-2xl font-bold text-foreground">{{ patient.payments?.length ?? 0 }}</p>
                            <p class="text-sm text-muted-foreground mt-0.5">{{ t('payments.title') }}</p>
                        </div>
                    </div>
                </div>

                <!-- Tab Content — Visits -->
                <div v-else-if="activeTab === 'visits'" id="tabpanel-visits" role="tabpanel"
                    aria-labelledby="tab-visits" class="p-6">
                    <div v-if="patient.visits?.length" class="space-y-3">
                        <div v-for="visit in patient.visits" :key="visit.id"
                            class="rounded-lg border p-4 hover:bg-muted/30 transition-colors">
                            <div class="flex justify-between items-start">
                                <div>
                                    <p class="font-medium text-foreground">{{ visit.diagnosis }}</p>
                                    <p class="text-sm text-muted-foreground mt-0.5">{{ visit.treatment }}</p>
                                </div>
                                <span class="text-sm text-muted-foreground shrink-0 ms-4">
                                    {{ formatDate(visit.createdAt, currentLocale) }}
                                </span>
                            </div>
                        </div>
                    </div>
                    <p v-else class="text-center py-8 text-muted-foreground">{{ t('common.noData') }}</p>
                </div>

                <!-- Tab Content — Appointments -->
                <div v-else-if="activeTab === 'appointments'" id="tabpanel-appointments" role="tabpanel"
                    aria-labelledby="tab-appointments" class="p-6">
                    <div v-if="patient.appointments?.length" class="space-y-3">
                        <div v-for="appt in patient.appointments" :key="appt.id"
                            class="rounded-lg border p-4 hover:bg-muted/30 transition-colors">
                            <div class="flex justify-between items-start">
                                <div>
                                    <p class="font-medium text-foreground" dir="ltr">
                                        {{ appt.startTime }} - {{ appt.endTime }}
                                    </p>
                                    <p v-if="appt.notes" class="text-sm text-muted-foreground mt-0.5">{{ appt.notes }}
                                    </p>
                                </div>
                                <div class="text-end shrink-0 ms-4">
                                    <span class="text-sm text-muted-foreground">
                                        {{ formatDate(appt.date, currentLocale) }}
                                    </span>
                                    <Badge class="ms-2"
                                        :variant="appt.status === 'SCHEDULED' ? 'default' : appt.status === 'COMPLETED' ? 'secondary' : 'destructive'">
                                        {{ t(`appointments.${appt.status.toLowerCase()}`) }}
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p v-else class="text-center py-8 text-muted-foreground">{{ t('common.noData') }}</p>
                </div>

                <!-- Tab Content — Payments -->
                <div v-else-if="activeTab === 'payments'" id="tabpanel-payments" role="tabpanel"
                    aria-labelledby="tab-payments" class="p-6">
                    <div v-if="patient.payments?.length" class="space-y-3">
                        <div v-for="payment in patient.payments" :key="payment.id"
                            class="rounded-lg border p-4 hover:bg-muted/30 transition-colors">
                            <div class="flex justify-between items-center">
                                <div>
                                    <p class="font-medium text-foreground">
                                        {{ payment.cost }} {{ t('payments.currency') }}
                                    </p>
                                    <p class="text-sm text-muted-foreground mt-0.5">
                                        {{ t('payments.amountPaid') }}: {{ payment.amountPaid }}
                                        {{ t('payments.currency') }}
                                    </p>
                                </div>
                                <div class="text-end shrink-0 ms-4">
                                    <Badge v-if="payment.remaining > 0" variant="destructive">
                                        {{ payment.remaining }} {{ t('payments.currency') }}
                                    </Badge>
                                    <span class="block text-sm text-muted-foreground mt-0.5">
                                        {{ formatDate(payment.date, currentLocale) }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p v-else class="text-center py-8 text-muted-foreground">{{ t('common.noData') }}</p>
                </div>
            </Card>

            <!-- Edit Modal -->
            <PatientFormModal v-model:open="showEditModal" :patient="patient" @saved="handleSaved" />
        </template>
    </div>
</template>

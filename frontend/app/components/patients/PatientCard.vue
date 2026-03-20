<script setup lang="ts">
import type { PatientDetail } from '~/shared/types/patient.types';
import { Phone, CalendarDays } from 'lucide-vue-next';

const props = defineProps<{
    patient: PatientDetail;
}>();

const { t } = useI18n();

const age = computed(() => {
    if (!props.patient.dateOfBirth) return null;
    const birth = new Date(props.patient.dateOfBirth);
    const now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    const monthDiff = now.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
        years--;
    }
    return years;
});
</script>

<template>
    <Card>
        <CardContent class="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6">
            <!-- Avatar -->
            <div
                class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary ring-2 ring-primary/20">
                {{ getInitials(patient.fullName) }}
            </div>

            <!-- Info -->
            <div class="flex-1 min-w-0">
                <h2 class="text-xl font-bold text-foreground">{{ patient.fullName }}</h2>
                <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                    <span class="flex items-center gap-1.5">
                        <Phone class="h-3.5 w-3.5" />
                        <span dir="ltr">{{ patient.phone }}</span>
                    </span>
                    <Badge variant="outline" class="font-normal">
                        {{ t(`patients.${patient.gender === 'MALE' ? 'male' : 'female'}`) }}
                    </Badge>
                    <span v-if="age !== null" class="flex items-center gap-1.5">
                        <CalendarDays class="h-3.5 w-3.5" />
                        {{ age }} {{ t('patients.age') }}
                    </span>
                </div>
            </div>

            <!-- Status Badge -->
            <Badge :variant="patient.status === 'ACTIVE' ? 'default' : 'secondary'" class="shrink-0">
                {{ t(`patients.${patient.status === 'ACTIVE' ? 'active' : 'archived'}`) }}
            </Badge>
        </CardContent>
    </Card>
</template>

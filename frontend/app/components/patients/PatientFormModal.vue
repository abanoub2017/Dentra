<script setup lang="ts">
import type { Patient, CreatePatientDto, Gender, Religion } from '~/shared/types/patient.types';
import type { DateValue } from '@internationalized/date';
import { CalendarDate, getLocalTimeZone, today, parseDate } from '@internationalized/date';
import { toTypedSchema } from '@vee-validate/zod';
import { useForm } from 'vee-validate';
import { z } from 'zod';
import { Loader2, User, Phone, UserPlus, Pencil, CalendarIcon, Hash } from 'lucide-vue-next';
import { toDate } from 'reka-ui/date';
import { cn } from '@/lib/utils';

const props = defineProps<{
    open: boolean;
    patient?: Patient;
}>();

const emit = defineEmits<{
    'update:open': [value: boolean];
    saved: [];
}>();

const { t } = useI18n();
const { createPatient, updatePatient } = usePatients();

const isEdit = computed(() => !!props.patient);
const loading = ref(false);
const serverError = ref('');

const formSchema = computed(() => toTypedSchema(z.object({
    fullName: z.string().min(1, { message: t('errors.requiredFields') }),
    phone: z.string().min(1, { message: t('errors.requiredFields') }),
    gender: z.enum(['MALE', 'FEMALE']).default('MALE'),
    dateOfBirth: z.string().optional(),
    age: z.coerce.number().int().min(0).max(150).optional(),
    religion: z.enum(['CHRISTIAN', 'MUSLIM']).optional(),
    medicalNotes: z.string().optional(),
})));

const { handleSubmit, resetForm, setValues } = useForm({
    validationSchema: formSchema,
    initialValues: {
        fullName: '',
        phone: '',
        gender: 'MALE' as Gender,
        dateOfBirth: '',
        age: undefined as number | undefined,
        religion: undefined as Religion | undefined,
        medicalNotes: '',
    },
});

// Date picker model (CalendarDate | undefined)
const dateValue = ref<DateValue>();

function dateToString(d: DateValue | undefined): string {
    if (!d) return '';
    return `${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}`;
}

function stringToDate(s: string): DateValue | undefined {
    if (!s) return undefined;
    try { return parseDate(s); } catch { return undefined; }
}

watch(() => props.open, (open) => {
    serverError.value = '';
    if (open && props.patient) {
        setValues({
            fullName: props.patient.fullName,
            phone: props.patient.phone,
            gender: props.patient.gender,
            dateOfBirth: props.patient.dateOfBirth ? props.patient.dateOfBirth.slice(0, 10) : '',
            age: props.patient.age ?? undefined,
            religion: props.patient.religion ?? undefined,
            medicalNotes: props.patient.medicalNotes ?? '',
        });
        dateValue.value = stringToDate(props.patient.dateOfBirth?.slice(0, 10) ?? '');
    } else if (open) {
        resetForm();
        dateValue.value = undefined;
    }
});

const onSubmit = handleSubmit(async (values) => {
    serverError.value = '';
    loading.value = true;
    try {
        const dto: CreatePatientDto = {
            fullName: values.fullName.trim(),
            phone: values.phone.trim(),
            gender: values.gender as Gender,
            ...(values.dateOfBirth && { dateOfBirth: values.dateOfBirth }),
            ...(values.age != null && { age: values.age }),
            ...(values.religion && { religion: values.religion as Religion }),
            ...(values.medicalNotes?.trim() && { medicalNotes: values.medicalNotes.trim() }),
        };

        if (isEdit.value && props.patient) {
            await updatePatient(props.patient.id, dto);
        } else {
            await createPatient(dto);
        }

        emit('saved');
        emit('update:open', false);
    } catch {
        serverError.value = t(isEdit.value ? 'errors.updateFailed' : 'errors.createFailed');
    } finally {
        loading.value = false;
    }
});
</script>

<template>
    <Dialog :open="open" @update:open="emit('update:open', $event)">
        <DialogContent class="sm:max-w-lg p-0 gap-0 overflow-hidden">
            <!-- Header -->
            <div class="px-6 pt-6 pb-2">
                <DialogHeader>
                    <DialogTitle class="flex items-center gap-3 text-lg">
                        <div
                            class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/15">
                            <component :is="isEdit ? Pencil : UserPlus" class="h-5 w-5 text-primary" />
                        </div>
                        {{ isEdit ? t('patients.editPatient') : t('patients.addNew') }}
                    </DialogTitle>
                    <DialogDescription class="mt-1 text-sm">
                        {{ t('patients.formDescription') }}
                    </DialogDescription>
                </DialogHeader>
            </div>

            <form class="flex flex-col" @submit="onSubmit">
                <!-- Scrollable form body -->
                <div class="px-6 py-5 space-y-5 max-h-[65vh] overflow-y-auto">
                    <!-- Server error alert -->
                    <div v-if="serverError"
                        class="flex items-center gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
                        <svg class="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="currentColor">
                            <path
                                d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1ZM7.25 5a.75.75 0 0 1 1.5 0v3a.75.75 0 0 1-1.5 0V5Zm.75 7.25a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
                        </svg>
                        {{ serverError }}
                    </div>

                    <!-- Full Name -->
                    <FormField v-slot="{ componentField }" name="fullName">
                        <FormItem>
                            <FormLabel>{{ t('patients.name') }}
                                <span class="text-destructive ms-0.5">*</span>
                            </FormLabel>
                            <FormControl>
                                <div class="relative">
                                    <User
                                        class="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                                    <Input class="ps-9" :placeholder="t('patients.namePlaceholder')"
                                        v-bind="componentField" />
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    </FormField>

                    <!-- Phone + Gender -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField v-slot="{ componentField }" name="phone">
                            <FormItem>
                                <FormLabel>{{ t('patients.phone') }}
                                    <span class="text-destructive ms-0.5">*</span>
                                </FormLabel>
                                <FormControl>
                                    <div class="relative">
                                        <Phone
                                            class="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                                        <Input type="tel" class="ps-9" :placeholder="t('patients.phonePlaceholder')"
                                            v-bind="componentField" />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        </FormField>

                        <FormField v-slot="{ componentField }" name="gender">
                            <FormItem>
                                <FormLabel>{{ t('patients.gender') }}</FormLabel>
                                <Select v-bind="componentField">
                                    <FormControl>
                                        <SelectTrigger class="w-full">
                                            <SelectValue />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="MALE">{{ t('patients.male') }}</SelectItem>
                                        <SelectItem value="FEMALE">{{ t('patients.female') }}</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                    </div>

                    <!-- Date of Birth -->
                    <FormField v-slot="{ setValue }" name="dateOfBirth">
                        <FormItem class="flex flex-col">
                            <FormLabel>{{ t('patients.dateOfBirth') }}</FormLabel>
                            <Popover>
                                <PopoverTrigger as-child>
                                    <FormControl>
                                        <Button variant="outline"
                                            :class="cn('w-full justify-start text-start font-normal', !dateValue && 'text-muted-foreground')">
                                            <CalendarIcon class="h-4 w-4 me-2 opacity-50" />
                                            <span v-if="dateValue">
                                                {{ toDate(dateValue).toLocaleDateString() }}
                                            </span>
                                            <span v-else>{{ t('patients.dateOfBirth') }}</span>
                                        </Button>
                                    </FormControl>
                                </PopoverTrigger>
                                <PopoverContent class="w-auto p-0" align="start">
                                    <Calendar :model-value="dateValue" :max-value="today(getLocalTimeZone())"
                                        layout="month-and-year" initial-focus @update:model-value="(v: DateValue | undefined) => {
                                            dateValue = v;
                                            setValue(dateToString(v));
                                        }" />
                                </PopoverContent>
                            </Popover>
                            <FormMessage />
                        </FormItem>
                    </FormField>

                    <!-- Age + Religion -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField v-slot="{ componentField }" name="age">
                            <FormItem>
                                <FormLabel>{{ t('patients.age') }}</FormLabel>
                                <FormControl>
                                    <div class="relative">
                                        <Hash
                                            class="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                                        <Input type="number" class="ps-9" min="0" max="150"
                                            :placeholder="t('patients.agePlaceholder')" v-bind="componentField" />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        </FormField>

                        <FormField v-slot="{ componentField }" name="religion">
                            <FormItem>
                                <FormLabel>{{ t('patients.religion') }}</FormLabel>
                                <Select v-bind="componentField">
                                    <FormControl>
                                        <SelectTrigger class="w-full">
                                            <SelectValue />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="CHRISTIAN">{{ t('patients.christian') }}</SelectItem>
                                        <SelectItem value="MUSLIM">{{ t('patients.muslim') }}</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                    </div>

                    <!-- Medical Notes -->
                    <FormField v-slot="{ componentField }" name="medicalNotes">
                        <FormItem>
                            <FormLabel>{{ t('patients.medicalNotes') }}</FormLabel>
                            <FormControl>
                                <Textarea rows="3" :placeholder="t('patients.medicalNotesPlaceholder')"
                                    v-bind="componentField" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    </FormField>
                </div>

                <!-- Footer -->
                <div class="px-6 py-4 flex items-center justify-end gap-3">
                    <Button type="button" variant="ghost" @click="emit('update:open', false)">
                        {{ t('common.cancel') }}
                    </Button>
                    <Button type="submit" :disabled="loading">
                        <Loader2 v-if="loading" class="h-4 w-4 me-2 animate-spin" />
                        {{ loading ? t('common.loading') : t('common.save') }}
                    </Button>
                </div>
            </form>
        </DialogContent>
    </Dialog>
</template>

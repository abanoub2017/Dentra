<script setup lang="ts">
import type { Patient } from '~/shared/types/patient.types';
import type { ColumnDef } from '@tanstack/vue-table';
import { FlexRender, getCoreRowModel, useVueTable } from '@tanstack/vue-table';
import { Eye, Pencil, Archive, MoreHorizontal } from 'lucide-vue-next';
import { h } from 'vue';

const props = defineProps<{
    patients: Patient[];
}>();

const emit = defineEmits<{
    view: [patient: Patient];
    edit: [patient: Patient];
    archive: [patient: Patient];
}>();

const { t } = useI18n();

const columns: ColumnDef<Patient>[] = [
    {
        accessorKey: 'fullName',
        header: () => t('patients.name'),
        cell: ({ row }) => {
            const patient = row.original;
            return h('div', { class: 'flex items-center gap-3' }, [
                h('div', {
                    class: 'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary ring-1 ring-primary/20',
                }, getInitials(patient.fullName)),
                h('span', { class: 'font-medium text-foreground' }, patient.fullName),
            ]);
        },
    },
    {
        accessorKey: 'phone',
        header: () => t('patients.phone'),
        cell: ({ row }) => h('span', { dir: 'ltr', class: 'tabular-nums' }, row.getValue('phone') as string),
    },
    {
        accessorKey: 'gender',
        header: () => t('patients.gender'),
        cell: ({ row }) => {
            const gender = row.getValue('gender') as string;
            return h(Badge, { variant: 'outline' }, () =>
                t(`patients.${gender === 'MALE' ? 'male' : 'female'}`),
            );
        },
    },
    {
        accessorKey: 'status',
        header: () => t('patients.status'),
        cell: ({ row }) => {
            const status = row.getValue('status') as string;
            return h(Badge, { variant: status === 'ACTIVE' ? 'default' : 'secondary' }, () =>
                t(`patients.${status === 'ACTIVE' ? 'active' : 'archived'}`),
            );
        },
    },
    {
        id: 'actions',
        header: () => h('span', { class: 'text-end block' }, t('common.actions')),
        cell: ({ row }) => {
            const patient = row.original;
            return h('div', { class: 'flex justify-end' }, [
                h(resolveComponent('DropdownMenu'), null, {
                    default: () => [
                        h(resolveComponent('DropdownMenuTrigger'), { asChild: true }, {
                            default: () => h(Button, { variant: 'ghost', size: 'icon-sm' }, () =>
                                h(MoreHorizontal, { class: 'h-4 w-4' }),
                            ),
                        }),
                        h(resolveComponent('DropdownMenuContent'), { align: 'end' }, {
                            default: () => [
                                h(resolveComponent('DropdownMenuItem'), {
                                    onClick: () => emit('view', patient),
                                }, {
                                    default: () => [
                                        h(Eye, { class: 'h-4 w-4' }),
                                        t('patients.viewProfile'),
                                    ],
                                }),
                                h(resolveComponent('DropdownMenuItem'), {
                                    onClick: () => emit('edit', patient),
                                }, {
                                    default: () => [
                                        h(Pencil, { class: 'h-4 w-4' }),
                                        t('common.edit'),
                                    ],
                                }),
                                ...(patient.status === 'ACTIVE'
                                    ? [
                                        h(resolveComponent('DropdownMenuSeparator')),
                                        h(resolveComponent('DropdownMenuItem'), {
                                            class: 'text-destructive focus:text-destructive',
                                            onClick: () => emit('archive', patient),
                                        }, {
                                            default: () => [
                                                h(Archive, { class: 'h-4 w-4' }),
                                                t('patients.archivePatient'),
                                            ],
                                        }),
                                    ]
                                    : []),
                            ],
                        }),
                    ],
                }),
            ]);
        },
    },
];

const table = useVueTable({
    get data() { return props.patients; },
    columns,
    getCoreRowModel: getCoreRowModel(),
});
</script>

<template>
    <div class="overflow-x-auto">
        <Table>
            <TableHeader>
                <TableRow v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id"
                    class="bg-muted/30 hover:bg-muted/30">
                    <TableHead v-for="header in headerGroup.headers" :key="header.id">
                        <FlexRender v-if="!header.isPlaceholder" :render="header.column.columnDef.header"
                            :props="header.getContext()" />
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                <template v-if="table.getRowModel().rows.length">
                    <TableRow v-for="row in table.getRowModel().rows" :key="row.id"
                        class="cursor-pointer hover:bg-muted/50 transition-colors">
                        <TableCell v-for="cell in row.getVisibleCells()" :key="cell.id">
                            <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
                        </TableCell>
                    </TableRow>
                </template>
                <TableRow v-else>
                    <TableCell :colspan="columns.length" class="h-24 text-center text-muted-foreground">
                        {{ t('common.noData') }}
                    </TableCell>
                </TableRow>
            </TableBody>
        </Table>
    </div>
</template>

<script setup lang="ts">
const { t } = useI18n();
const route = useRoute();
const localePath = useLocalePath();

interface NavItem {
    key: string;
    path: string;
    icon: string;
}

const navItems: NavItem[] = [
    { key: 'dashboard', path: '/dashboard', icon: 'home' },
    { key: 'patients', path: '/dashboard/patients', icon: 'users' },
    { key: 'appointments', path: '/dashboard/appointments', icon: 'calendar' },
    { key: 'payments', path: '/dashboard/payments', icon: 'credit-card' },
    { key: 'settings', path: '/dashboard/settings', icon: 'settings' },
];

const collapsed = ref(false);

onMounted(() => {
    const saved = localStorage.getItem('dentra_sidebar');
    if (saved === 'collapsed') collapsed.value = true;
});

function toggleCollapse() {
    collapsed.value = !collapsed.value;
    localStorage.setItem('dentra_sidebar', collapsed.value ? 'collapsed' : 'expanded');
}

function isActive(path: string) {
    const lp = localePath(path);
    if (path === '/dashboard') {
        return route.path === lp;
    }
    return route.path === lp || route.path.startsWith(lp + '/');
}

defineExpose({ collapsed, toggleCollapse });
</script>

<template>
    <aside
        class="flex h-full flex-col border-e border-sidebar-border/60 dark:border-sidebar-border/30 bg-sidebar transition-all duration-200"
        :class="collapsed ? 'w-16' : 'w-64'">
        <!-- Logo area -->
        <div class="flex h-14 items-center border-b border-sidebar-border/60 dark:border-sidebar-border/30 px-4">
            <NuxtLink :to="localePath('/dashboard')" class="flex items-center gap-2">
                <span class="text-xl font-bold text-sidebar-primary">D</span>
                <span v-if="!collapsed" class="text-lg font-bold text-sidebar-foreground">
                    Dentra
                </span>
            </NuxtLink>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 space-y-1 p-2">
            <NuxtLink v-for="item in navItems" :key="item.key" :to="localePath(item.path)"
                class="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors" :class="[
                    isActive(item.path)
                        ? 'bg-sidebar-accent text-sidebar-primary'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                    collapsed ? 'justify-center' : '',
                ]" :aria-current="isActive(item.path) ? 'page' : undefined"
                :title="collapsed ? t(`nav.${item.key}`) : undefined">
                <!-- Icons (inline SVG for zero dependencies) -->
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="shrink-0" aria-hidden="true">
                    <!-- Home -->
                    <template v-if="item.icon === 'home'">
                        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                    </template>
                    <!-- Users -->
                    <template v-else-if="item.icon === 'users'">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </template>
                    <!-- Calendar -->
                    <template v-else-if="item.icon === 'calendar'">
                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                        <line x1="16" x2="16" y1="2" y2="6" />
                        <line x1="8" x2="8" y1="2" y2="6" />
                        <line x1="3" x2="21" y1="10" y2="10" />
                    </template>
                    <!-- Credit Card -->
                    <template v-else-if="item.icon === 'credit-card'">
                        <rect width="20" height="14" x="2" y="5" rx="2" />
                        <line x1="2" x2="22" y1="10" y2="10" />
                    </template>
                    <!-- Settings -->
                    <template v-else-if="item.icon === 'settings'">
                        <path
                            d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                        <circle cx="12" cy="12" r="3" />
                    </template>
                </svg>
                <span v-if="!collapsed">{{ t(`nav.${item.key}`) }}</span>
            </NuxtLink>
        </nav>

        <!-- Collapse toggle -->
        <div class="border-t border-sidebar-border/60 dark:border-sidebar-border/30 p-2">
            <button type="button"
                class="flex w-full cursor-pointer items-center justify-center rounded-md px-3 py-2 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
                :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'" :aria-expanded="!collapsed"
                @click="toggleCollapse">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="transition-transform" :class="collapsed ? 'rotate-180 rtl:rotate-0' : 'rtl:rotate-180'">
                    <path d="m11 17-5-5 5-5" />
                    <path d="m18 17-5-5 5-5" />
                </svg>
            </button>
        </div>
    </aside>
</template>

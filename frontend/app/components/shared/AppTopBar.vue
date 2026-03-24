<script setup lang="ts">
const { t } = useI18n();
const { user, logout } = useAuth();
const route = useRoute();

const showMenu = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);

// Close dropdown on click outside
function onClickOutside(e: MouseEvent) {
    if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) {
        showMenu.value = false;
    }
}

watch(showMenu, (open) => {
    if (open) {
        document.addEventListener('click', onClickOutside, { capture: true });
    } else {
        document.removeEventListener('click', onClickOutside, { capture: true });
    }
});

// Close dropdown on route change
watch(() => route.path, () => {
    showMenu.value = false;
});

onUnmounted(() => {
    document.removeEventListener('click', onClickOutside, { capture: true });
});

function handleLogout() {
    showMenu.value = false;
    logout();
}

defineProps<{
    onToggleSidebar?: () => void;
}>();
</script>

<template>
    <header class="flex h-14 items-center justify-between border-b border-border/60 dark:border-border/30 bg-background px-4">
        <!-- Left: sidebar toggle (mobile) + clinic name -->
        <div class="flex items-center gap-3">
            <button type="button"
                class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground md:hidden"
                aria-label="Toggle sidebar" @click="onToggleSidebar?.()">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="4" x2="20" y1="12" y2="12" />
                    <line x1="4" x2="20" y1="6" y2="6" />
                    <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
            </button>
            <span class="text-sm font-medium text-foreground">
                <ClientOnly fallback-tag="span">
                    {{ user?.name ?? 'Dentra' }}
                    <template #fallback>Dentra</template>
                </ClientOnly>
            </span>
        </div>

        <!-- Right: toggles + user menu -->
        <div class="flex items-center gap-1">
            <SharedLanguageToggle />
            <SharedDarkModeToggle />

            <!-- User dropdown -->
            <div ref="dropdownRef" class="relative">
                <button type="button"
                    class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary"
                    :aria-expanded="showMenu" aria-haspopup="true" @click="showMenu = !showMenu">
                    <ClientOnly fallback-tag="span">
                        {{ user?.name?.charAt(0) ?? 'U' }}
                        <template #fallback>U</template>
                    </ClientOnly>
                </button>

                <!-- Dropdown menu -->
                <Transition enter-active-class="transition duration-100 ease-out" enter-from-class="scale-95 opacity-0"
                    enter-to-class="scale-100 opacity-100" leave-active-class="transition duration-75 ease-in"
                    leave-from-class="scale-100 opacity-100" leave-to-class="scale-95 opacity-0">
                    <div v-if="showMenu"
                        class="absolute inset-e-0 top-full z-50 mt-1 w-48 rounded-lg border border-border/50 dark:border-border/20 bg-popover py-1 shadow-md dark:shadow-xl"
                        role="menu">
                        <div class="border-b border-border/50 dark:border-border/20 px-3 py-2">
                            <p class="text-sm font-medium text-foreground">{{ user?.name }}</p>
                            <p class="text-xs text-muted-foreground">{{ user?.email }}</p>
                        </div>
                        <button type="button"
                            class="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10"
                            role="menuitem" @click="handleLogout">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                stroke-linejoin="round">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <polyline points="16 17 21 12 16 7" />
                                <line x1="21" x2="9" y1="12" y2="12" />
                            </svg>
                            {{ t('nav.logout') }}
                        </button>
                    </div>
                </Transition>
            </div>
        </div>
    </header>
</template>

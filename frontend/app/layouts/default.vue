<script setup lang="ts">
const showMobileSidebar = ref(false);
const sidebarRef = ref<{ collapsed: boolean; toggleCollapse: () => void } | null>(null);

function toggleMobileSidebar() {
    showMobileSidebar.value = !showMobileSidebar.value;
}
</script>

<template>
    <div class="flex h-screen overflow-hidden bg-background">
        <!-- Desktop sidebar -->
        <div class="hidden md:flex">
            <SharedAppSidebar ref="sidebarRef" />
        </div>

        <!-- Mobile sidebar overlay -->
        <Teleport to="body">
            <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0"
                enter-to-class="opacity-100" leave-active-class="transition duration-150 ease-in"
                leave-from-class="opacity-100" leave-to-class="opacity-0">
                <div v-if="showMobileSidebar" class="fixed inset-0 z-40 bg-foreground/50 md:hidden"
                    @click="showMobileSidebar = false" />
            </Transition>
            <Transition enter-active-class="transition duration-200 ease-out"
                enter-from-class="-translate-x-full rtl:translate-x-full" enter-to-class="translate-x-0"
                leave-active-class="transition duration-150 ease-in" leave-from-class="translate-x-0"
                leave-to-class="-translate-x-full rtl:translate-x-full">
                <div v-if="showMobileSidebar" class="fixed inset-y-0 start-0 z-50 w-64 md:hidden">
                    <SharedAppSidebar @click.stop />
                </div>
            </Transition>
        </Teleport>

        <!-- Main content area -->
        <div class="flex flex-1 flex-col overflow-hidden">
            <SharedAppTopBar :on-toggle-sidebar="toggleMobileSidebar" />
            <main class="flex-1 overflow-y-auto p-4 md:p-6">
                <slot />
            </main>
        </div>
    </div>
</template>

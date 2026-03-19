<template>
    <div class="flex min-h-screen flex-col bg-background">
        <!-- Header -->
        <header class="flex h-14 items-center justify-between border-b border-border px-4">
            <span class="text-lg font-bold text-primary">Dentra</span>
            <div class="flex items-center gap-1">
                <SharedLanguageToggle />
                <SharedDarkModeToggle />
            </div>
        </header>

        <!-- Content -->
        <main class="flex-1">
            <slot />
        </main>

        <!-- Footer -->
        <footer class="border-t border-border px-4 py-3 text-center text-xs text-muted-foreground">
            Dentra &copy; {{ new Date().getFullYear() }}
        </footer>
    </div>
</template>

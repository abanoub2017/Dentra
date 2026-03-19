<script setup lang="ts">
const { locale, setLocale } = useI18n();

function toggle() {
    const next = locale.value === 'ar' ? 'en' : 'ar';
    setLocale(next);
}
</script>

<template>
    <button type="button"
        class="inline-flex h-9 cursor-pointer items-center justify-center rounded-md px-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        :aria-label="$t('settings.language')" @click="toggle">
        {{ locale === 'ar' ? 'EN' : 'ع' }}
    </button>
</template>

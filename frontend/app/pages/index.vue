<script setup lang="ts">
definePageMeta({ layout: false });

const { isLoggedIn, loadFromStorage } = useAuth();
const localePath = useLocalePath();
loadFromStorage();

await navigateTo(localePath(isLoggedIn.value ? '/dashboard' : '/login'), { replace: true });
</script>

<template>
    <div />
</template>

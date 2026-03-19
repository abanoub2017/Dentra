<script setup lang="ts">
const head = useLocaleHead({ addDirAttribute: true, addSeoAttributes: true });
</script>

<template>
  <Html :lang="head.htmlAttrs?.lang" :dir="head.htmlAttrs?.dir">

  <Body>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </Body>

  </Html>
</template>

<script setup lang="js">
defineOptions({
  name: 'ListItemComponent',
});

const { label, url } = defineProps({
  label: String,
  url: String,
});
</script>

<template>
  <a :href="url" target="_blank" class="hover:underline">{{ label }}</a>
</template>

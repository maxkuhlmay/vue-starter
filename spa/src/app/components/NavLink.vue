<script setup lang="js">
defineOptions({
  name: 'NavLinkComponent',
});

const { path, className, isMagnoliaEdit } = defineProps({
  path: String,
  className: String,
  isMagnoliaEdit: Boolean,
});
</script>

<template>
  <span v-if="isMagnoliaEdit" :class="className">
    <slot></slot>
  </span>
  <RouterLink v-if="!isMagnoliaEdit" :class="className" :to="path">
    <slot></slot>
  </RouterLink>
</template>

<script setup lang="js">
import { environment } from '@/environments/environment';
import { computed } from 'vue';

defineOptions({ name: 'ImageComponent' });

const { image, altText } = defineProps({
  image: Object,
  altText: String,
  caption: String,
});

const damUrl = computed(() => {
  if (!image) {
    return '#';
  }
  const imageLink = image['@link'];
  return imageLink?.startsWith('https')
    ? `${imageLink}`
    : `${environment.damRawBase}${imageLink}`;
});
</script>

<template>
  <div>
    <img :src="damUrl" :alt="altText" />
    <div v-if="caption" class="text-center">{{ caption }}</div>
  </div>
</template>

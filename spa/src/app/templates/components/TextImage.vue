<script setup lang="js">
import { decodeIfEscaped } from '../../services/content-service';
import ImageComponent from '../fragments/Image.vue';

defineOptions({
  name: 'TextImageComponent',
});

const { image, text, altText, caption } = defineProps({
  image: Object,
  caption: String,
  text: String,
  altText: String,
});
</script>

<template>
  <div>
    <div class="py-6 px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div v-html="decodeIfEscaped(text)"></div>
        <ImageComponent :image="image" :alt-text="altText" :caption="caption" />
      </div>
    </div>
  </div>
</template>

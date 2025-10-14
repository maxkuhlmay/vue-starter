<script setup lang="js">
import { decodeIfEscaped } from '../../services/content-service';

defineOptions({
  name: 'TextComponent',
});

const { text } = defineProps({
  text: String,
});
</script>

<template>
  <div>
    <div class="py-6 px-8 bg-light-green" v-html="decodeIfEscaped(text)"></div>
  </div>
</template>

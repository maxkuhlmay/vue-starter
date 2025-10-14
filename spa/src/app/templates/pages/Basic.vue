<script setup lang="js">
import FooterComponent from '@/app/templates/fragments/Footer.vue';
import { EditableArea } from '@magnolia/vue-editor';

defineOptions({
  name: 'BasicPage',
});

const { title = '', main, footer } = defineProps({
  title: String,
  main: Object,
  footer: Object,
});
</script>

<template>
  <div class="flex flex-col justify-between min-h-[calc(100vh-5rem)]">
    <header v-if="title" class="hidden">
      <h1 class="sr-only">{{ title }}</h1>
    </header>

    <main>
      <EditableArea v-if="main" :content="main" />
    </main>

    <EditableArea
      v-if="footer"
      :content="footer"
      :customView="FooterComponent"
    />
  </div>
</template>

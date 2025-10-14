<script setup lang="js">
import { EditableComponent } from '@magnolia/vue-editor';
import { computed } from 'vue';

defineOptions({
  name: 'FooterComponent',
});

const { content } = defineProps({
  content: Object,
});
const components = computed(() => {
  return content['@nodes'].map((nodeName) => {
    return content[nodeName];
  });
});
</script>

<template>
  <footer class="bg-dark-teal text-white px-8">
    <div class="grid grid-cols-3 gap-12">
      <a href="https://www.magnolia-cms.com" target="_blank">
        <img
          class="py-6 max-w-64"
          src="/Magnolia_icon_white.svg"
          alt="Magnolia Logo"
        />
      </a>
      <div class="col-span-2">
        <EditableComponent
          v-for="component in components"
          :key="component.path"
          :content="component"
        />
      </div>
    </div>
    <div class="text-center text-light-green py-6">
      <p>2024 Magnolia International Ltd. Some rights reserved.</p>
    </div>
  </footer>
</template>

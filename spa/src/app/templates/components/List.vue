<script setup lang="js">
import { EditableArea, EditableComponent } from '@magnolia/vue-editor';
import { computed } from 'vue';

defineOptions({
  name: 'ListComponent',
});

const { title, items } = defineProps({
  title: String,
  theme: String,
  items: Object,
  metadata: Object,
});
const components = computed(() => {
  return items['@nodes'].map((nodeName) => {
    return items[nodeName];
  });
});
</script>

<template>
  <div class="px-8 py-6" :class="{ 'bg-dark-teal': theme === 'dark' }">
    <p
      class="pb-4"
      :class="{
        'text-light-green': theme === 'dark',
        'text-dark-teal': theme === 'light',
      }"
    >
      {{ title }}
    </p>
    <EditableArea
      v-if="items"
      :content="items"
      elementType="ul"
      class="space-y-2"
    >
      <li v-for="component in components" :key="component['@name']">
        <EditableComponent :content="component" />
      </li>
    </EditableArea>
  </div>
</template>

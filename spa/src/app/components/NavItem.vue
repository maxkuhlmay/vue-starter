<script setup lang="js">
import { environment } from '@/environments/environment';
import { computed } from 'vue';
import NavLink from './NavLink.vue';

defineOptions({
  name: 'NavItemComponent',
});

const { item, nodeName, currentLanguage, isMagnoliaEdit } = defineProps({
  item: Object,
  nodeName: String,
  currentLanguage: String,
  isMagnoliaEdit: Boolean,
});

const items = computed(() => {
  return item?.['@nodes'].map((nodeName) => {
    return item[nodeName];
  });
});
const baseName = computed(() => {
  return currentLanguage === environment.languages[0]
    ? ''
    : '/' + currentLanguage;
});
</script>

<template>
  <NavLink
    className="navbar-item"
    :path="baseName + item['@path'].replace(nodeName, '') || '/'"
    :isMagnoliaEdit="isMagnoliaEdit"
  >
    {{ item.navigationTitle || item.title || item['@name'] }}
  </NavLink>

  <NavItemComponent
    v-for="subItem in items"
    :item="subItem"
    :key="subItem['@name']"
    :current-language="currentLanguage"
    :is-magnolia-edit="isMagnoliaEdit"
    :node-name="nodeName"
  />
</template>

<script setup lang="js">
import NavItem from '@/app/components/NavItem.vue';
import { fetchPageNav } from '@/app/services/magnolia-service';
import { environment } from '@/environments/environment';
import { onMounted, ref } from 'vue';

defineOptions({
  name: 'NavigationComponent',
});

const { nodeName, currentLanguage, isMagnoliaEdit } = defineProps({
  nodeName: String,
  content: Object,
  currentLanguage: String,
  isMagnoliaEdit: Boolean,
});

const navContent = ref(null);

onMounted(async () => {
  const pageNavContent = await fetchPageNav(nodeName, environment.navBase);
  navContent.value = pageNavContent;
});
</script>

<template>
  <header
    class="sticky top-0 h-20 px-8 z-50 flex justify-between items-center bg-white border-b border-[#a9a9a9]"
  >
    <a href="/">
      <img src="/Magnolia_logo.png" class="w-52" alt="Magnolia logo" />
    </a>
    <nav>
      <ul class="flex space-x-6">
        <NavItem
          v-if="navContent"
          :item="navContent"
          :nodeName="nodeName"
          :current-language="currentLanguage"
          :isMagnoliaEdit="isMagnoliaEdit"
        />
      </ul>
    </nav>
  </header>
</template>

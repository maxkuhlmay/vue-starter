<script setup lang="js">
import Navigation from '@/app/components/Navigation.vue';
import { environment } from '@/environments/environment';
import { EditorContextService } from '@magnolia/frontend-helpers-base';
import { RouterView } from 'vue-router';

const nodeName = environment.appBase;
const magnoliaContext = EditorContextService.getMagnoliaContext(
  window.location.href,
  nodeName,
  environment.languages
);
</script>

<template>
  <div
    :class="
      magnoliaContext?.isMagnoliaEdit
        ? 'disable-a-pointer-events flex-grow'
        : 'flex-grow'
    "
  >
    <Navigation
      :nodeName="nodeName"
      :currentLanguage="magnoliaContext.currentLanguage"
      :is-magnolia-edit="magnoliaContext.isMagnoliaEdit"
    />
    <RouterView />
  </div>
</template>

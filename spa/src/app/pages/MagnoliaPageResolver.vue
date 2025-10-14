<script setup lang="js">
import {
  fetchPageContent,
  fetchTemplateAnnotations,
} from '@/app/services/magnolia-service';
import { environment } from '@/environments/environment';
import config from '@/magnolia.config';
import { EditorContextService } from '@magnolia/frontend-helpers-base';
import { EditablePage } from '@magnolia/vue-editor';
import { onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';

defineOptions({
  name: 'MagnoliaPageResolver',
});

const content = ref(null);
const templateAnnotations = ref(null);
const configRef = ref(config);
const magnoliaContextRef = ref(null);
const route = useRoute();

const loadPageContent = async () => {
  const languages = environment.languages;
  const nodeName = environment.appBase;

  const magnoliaContext = EditorContextService.getMagnoliaContext(
    window.location.href,
    nodeName,
    languages
  );
  magnoliaContextRef.value = magnoliaContext;

  const content = await fetchPageContent(magnoliaContext, environment.pageBase);

  const templateId = content['mgnl:template'];
  if (!templateId) {
    return;
  }

  const templateAnnotations = await fetchTemplateAnnotations(
    magnoliaContext,
    environment.templateAnnotationsBase
  );

  return {
    content,
    templateAnnotations,
  };
};


watch(
  () => route.path,
  async () => {
    const data = await loadPageContent();
    content.value = data.content;
    templateAnnotations.value = data.templateAnnotations;
  }
);

onMounted(async () => {
  const data = await loadPageContent();
  content.value = data.content;
  templateAnnotations.value = data.templateAnnotations;
});
</script>

<template>
  <EditablePage
    v-if="content"
    :content="content"
    :templateAnnotations="templateAnnotations"
    :magnoliaContext="magnoliaContextRef"
    :config="configRef"
  />
</template>

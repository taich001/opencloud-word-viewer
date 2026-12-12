<template>
  <main class="office-viewer-app oc-height-100 oc-width-100">
    <WordViewer
      v-if="currentContent"
      :key="resource?.id"
      :content="currentContent"
      :file-name="resource?.name"
    />
    <p v-else class="office-viewer-empty">
      {{ $gettext('Kein Dokumentinhalt verfügbar.') }}
    </p>
  </main>
</template>

<script lang="ts">
import { defineAsyncComponent, defineComponent } from 'vue'
import { useGettext } from 'vue3-gettext'

// AppWrapper inspects props/emits to decide what to load; the wrapper itself
// must stay synchronous. The heavy renderer is pulled in lazily.
const WordViewer = defineAsyncComponent({
  loader: () => import('./components/WordViewer.vue')
})

export default defineComponent({
  name: 'OfficeViewerApp',
  components: { WordViewer },
  props: {
    resource: { type: Object, default: null },
    currentContent: { type: null, default: null },
    isReadOnly: { type: Boolean, default: true },
    isDirty: { type: Boolean, default: false },
    currentFileContext: { type: Object, default: null }
  },
  setup() {
    const { $gettext } = useGettext()
    return { $gettext }
  }
})
</script>

<style>
.office-viewer-app {
  overflow: auto;
}
.office-viewer-empty {
  padding: 1rem;
  opacity: 0.7;
}
/* docx-preview renders white pages; keep them readable in dark mode */
.office-viewer-app .docx-wrapper {
  background: transparent;
  padding: 1rem 0;
}
.office-viewer-app .docx-wrapper > section.docx {
  background: #fff;
  color: #000;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
  margin-bottom: 1rem;
}
</style>
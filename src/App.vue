<template>
  <main class="office-viewer-app flex size-full flex-col">
    <div class="relative flex min-h-0 flex-1">
      <div class="relative min-w-0 flex-1">
        <div class="office-viewer-container absolute inset-0 overflow-auto overscroll-contain">
          <WordViewer
            v-if="currentContent"
            :key="resource?.id"
            :content="currentContent"
            :file-name="resource?.name"
          />
          <p v-else class="office-viewer-empty">
            {{ $gettext('Kein Dokumentinhalt verfügbar.') }}
          </p>
        </div>
      </div>
    </div>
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
/* Layout comes from host stylesheet classes (flex size-full flex-col,
   min-h-0, absolute inset-0, overflow-auto) - same pattern as the built-in
   pdf-viewer. oc-height-100/oc-width-100 do NOT exist in the host CSS.
   Only app-specific rules here: */
.office-viewer-empty {
  padding: 1rem;
  opacity: 0.7;
}
/* docx-preview renders white pages; keep them readable in dark mode */
.office-viewer-app .docx-wrapper {
  background: transparent;
  padding: 1rem 0;
  /* Das Host-Design faerbt alle p/h1-h6-Elemente per Role-Variablen ein
     (body,h1..h6,p {color:var(--color-role-on-surface)}). Im Dark-Theme
     wird das Dokumententext dadurch verblassend hell. Wir shadown die
     Variablen fuer den Dokument-Subtree -> Text wird schwarz auf Weiss.
     Explizite Dokumentfarben sind Inline-Styles und gewinnen weiterhin. */
  --color-role-on-surface: #000;
  --oc-role-on-surface: #000;
}
.office-viewer-app .docx-wrapper > section.docx {
  background: #fff;
  color: #000;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
  margin-bottom: 1rem;
}
</style>
<template>
  <div ref="containerEl" class="word-viewer" data-testid="word-viewer" />
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { renderAsync } from 'docx-preview'

const props = defineProps<{
  content: ArrayBuffer | null
  fileName?: string
}>()

const containerEl = ref<HTMLElement | null>(null)
// Every render invalidates the previous one; slow files must not
// overwrite the content of a newer document.
let renderToken = 0

async function render() {
  const el = containerEl.value
  if (!el) return
  const token = ++renderToken
  el.innerHTML = ''
  if (!props.content) return
  try {
    await renderAsync(props.content, el, undefined, {
      inWrapper: true,
      breakPages: true,
      ignoreWidth: false,
      ignoreHeight: false,
      ignoreFonts: false,
      renderHeaders: true,
      renderFooters: true,
      renderFootnotes: true,
      renderEndnotes: true
    })
  } catch (err) {
    if (token !== renderToken) return
    el.innerHTML = ''
    const p = document.createElement('p')
    p.className = 'word-viewer-error'
    p.textContent = String(err)
    el.appendChild(p)
  }
}

onMounted(render)
watch(
  () => props.content,
  render
)
</script>

<style>
.word-viewer-error {
  padding: 1rem;
  color: var(--oc-color-text-danger, #d33);
}
</style>
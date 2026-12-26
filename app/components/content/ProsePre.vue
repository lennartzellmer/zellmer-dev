<script setup lang="ts">
defineProps<{
  code?: string
  language?: string
  filename?: string
  highlights?: number[]
  meta?: string
  class?: string
}>()
</script>

<template>
  <div class="relative">
    <pre :class="$props.class"><slot /></pre>
    <!-- Clipboard support is only known in the browser -->
    <ClientOnly v-if="code">
      <AppCopyButton
        :text-to-copy="code"
        class="absolute top-1 right-1"
      />
    </ClientOnly>
  </div>
</template>

<style>
pre code .line {
  display: block;
}
</style>

<script lang="ts" setup>
interface Props {
  textToCopy: string
}

defineProps<Props>()

const { copy, copied, isSupported } = useClipboard()
</script>

<template>
  <div v-if="isSupported">
    <button
      type="button"
      class="border-slate-7 bg-slate-1 text-slate-11 hover:bg-slate-4 hover:text-slate-12 dark:border-slate-dark-7 dark:bg-slate-dark-5 dark:text-slate-dark-11 dark:hover:bg-slate-dark-6 dark:hover:text-slate-dark-12 rounded-sm border size-10 transition-colors"
      @click="copy(textToCopy)"
    >
      <span v-if="!copied">
        <Icon name="ph:copy" />
        <span class="sr-only">Copy</span>
      </span>
      <span v-else>
        <Icon name="ph:check-square-offset" />
        <span class="sr-only">Copied</span>
      </span>
    </button>
  </div>
</template>

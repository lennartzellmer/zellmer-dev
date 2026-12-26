<script lang="ts" setup>
const options = [
  { label: 'Light', value: 'light', icon: 'ph:sun' },
  { label: 'Dark', value: 'dark', icon: 'ph:moon' },
  { label: 'System', value: 'system', icon: 'ph:computer-tower' },
]

const colorMode = useColorMode()

const isOption = (value: unknown) => options.some(option => option.value === value)

// Clicking the active item deselects it and emits `undefined`, which must not become the preference.
function setPreference(value: unknown) {
  if (isOption(value)) {
    colorMode.preference = value as string
  }
}

// Earlier versions stored that `undefined`, so repair it for returning visitors.
watch(() => colorMode.preference, (preference) => {
  if (!isOption(preference)) {
    colorMode.preference = 'system'
  }
}, { immediate: true })
</script>

<template>
  <ColorScheme tag="span">
    <ToggleGroupRoot
      :model-value="colorMode.preference"
      class="flex text-slate-11 dark:text-slate-dark-11 border-slate-5 dark:border-slate-dark-6 border-2 rounded-full overflow-hidden"
      @update:model-value="setPreference"
    >
      <ToggleGroupItem
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        class="flex items-center data-[state=on]:bg-slate-3 dark:data-[state=on]:bg-slate-dark-3 py-2 first:pl-3 first:pr-2 last:pl-2  last:pr-3 px-2 justify-center hover:bg-slate-3 dark:hover:bg-slate-dark-3"
      >
        <Icon
          :name="option.icon"
          class="size-4 block"
        />
        <span class="sr-only">
          {{ option.label }}
        </span>
      </ToggleGroupItem>
    </ToggleGroupRoot>
  </ColorScheme>
</template>

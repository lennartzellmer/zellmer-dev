<script lang="ts" setup>
import AppSocialLinks from '~/components/AppSocialLinks.vue'

const { data, status } = await useAsyncData('about_data', () => queryCollection('root').first())

usePageSeo({
  title: 'About',
  socialTitle: 'About Lennart',
  description: 'Lennart Zellmer is a Technical Analyst at EPI (the company behind Wero), proud dad of three, tech enthusiast and Master of Science.',
  share: {
    headline: 'Hi, I’m Lennart',
    tagline: 'Technical Analyst, dad of three, tinkerer at heart',
  },
})
</script>

<template>
  <main>
    <div class="py-12 relative mx-auto max-w-2xl px-4 lg:max-w-5xl">
      <div v-if="data">
        <div class="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
          <div class="lg:order-first lg:row-span-2">
            <h1 class="text-4xl font-bold tracking-tight text-slate-12 dark:text-slate-dark-12 sm:text-5xl">
              {{ data.title }}
              <span class="block text-slate-11 dark:text-slate-dark-12">{{ data.description }}</span>
            </h1>
            <ContentRenderer
              :value="data"
              class="prose dark:prose-invert prose-headings:text-5xl mt-6"
            />
          </div>
          <div class="order-first aspect-square max-w-xs rotate-3 px-2.5 lg:max-w-none lg:pl-20">
            <NuxtImg
              :src="data.image"
              alt="Portrait of Lennart"
              width="800"
              height="800"
              class="self-start rounded-xl object-contain"
              :modifiers="{ tint: 'hsl(216 50% 21%)' }"
            />
            <AppSocialLinks class="mt-2" />
          </div>
        </div>
      </div>
      <div v-if="status === 'pending'">
        <div class="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
          <div class="lg:order-first lg:row-span-2 space-y-2">
            <div class="space-y-2">
              <AppSkeleton
                v-for="index in 3"
                :key="index"
                :height="'3em'"
              />
            </div>
            <div>
              <AppSkeleton
                v-for="index in 24"
                :key="index"
              />
            </div>
          </div>
          <div class="order-first aspect-square max-w-xs rotate-3 px-2.5 lg:max-w-none lg:pl-20">
            <AppSkeleton
              custom-style
              class="w-full aspect-square"
            />
            <AppSocialLinks class="mt-2" />
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

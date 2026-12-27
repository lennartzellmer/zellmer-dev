<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
function getRotateClass(index: number) {
  const classes = [
    'rotate-2',
    '-rotate-2',
    'rotate-2',
    'rotate-2',
    '-rotate-2',
  ]
  return classes[index % classes.length]
}

function getYearsBuildingProducts(): string {
  const startDate = new Date('2017-01-15')
  const now = new Date()
  const diffInMs = now.getTime() - startDate.getTime()
  const yearsDecimal = diffInMs / (1000 * 60 * 60 * 24 * 365.25)
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(yearsDecimal)
}

// Hydrate with the value from the build, then update it to today. Computing it
// during hydration would not match the prerendered HTML.
const yearsBuildingProducts = useState('years-building-products', getYearsBuildingProducts)
onMounted(() => {
  yearsBuildingProducts.value = getYearsBuildingProducts()
})

const images = [
  { src: '/header_2.jpeg', alt: '3D scan of Lennart on a computer screen' },
  { src: '/header_3.jpeg', alt: 'Workbench with circuit boards, cables, pliers and a soldering station' },
  { src: '/header_5.png', alt: 'Lennart smiling into a mirror in a workshop' },
  { src: '/header_4.jpeg', alt: 'Hand holding a replica portal gun with a glowing green tube at an outdoor bar' },
  { src: '/header_1.jpeg', alt: 'Two people in a home workshop full of tools and electronics' },
]
</script>

<template>
  <section>
    <div class="mx-auto mt-20 px-4 md:mt-28 max-w-5xl">
      <div class="flex max-w-2xl flex-col">
        <h1 class="text-3xl leading-tight dark:text-slate-dark-12 md:text-5xl md:leading-none text-slate-12 font-bold">
          Product Builder and Tinkerer
        </h1>
        <p class="mt-6 text-base leading-7 text-slate-11 dark:text-slate-dark-11">
          I am Lennart. A technical analyst, father of three, master of science, geek, tech enthusiast, programmer, tinkerer and creator. I have been building digital products for {{ yearsBuildingProducts }} years. Now I work on value-added services at EPI, the company behind Wero.
        </p>
        <AppSocialLinks class="mt-4" />
      </div>
    </div>
    <div class="mt-16 sm:mt-24">
      <div class="-my-4 flex justify-center gap-5 py-4 sm:gap-8">
        <div
          v-for="(image, index) in images"
          :key="index"
          :class="getRotateClass(index)"
          class="relative flex aspect-[9/10] shadow-putiful-close duration-300 ring-4 ring-white/20 dark:ring-white/5 transition-all hover:shadow-putiful w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 object-cover dark:bg-zinc-800 sm:w-72 sm:rounded-2xl"
        >
          <NuxtPicture
            :alt="image.alt"
            :src="image.src"
            height="330"
            width="300"
            :img-attrs="{ class: 'absolute inset-0 size-full object-cover' }"
            class="flex w-full object-cover"
            sizes="xs:150px sm:300px xl:500px"
            :modifiers="{ tint: 'hsl(216 50% 21%)' }"
          />
        </div>
      </div>
    </div>
  </section>
</template>

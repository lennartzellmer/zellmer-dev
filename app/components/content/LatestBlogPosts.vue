<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
const { data: posts } = await useAsyncData(() => queryCollection('posts')
  .select(
    'title',
    'id',
    'slug',
    'description',
    'thumbnail',
    'date',
  )
  .order('date', 'DESC')
  .order('stem', 'ASC')
  .limit(3)
  .all(),
)

const { data: postsMore } = await useAsyncData(() => queryCollection('posts')
  .select(
    'id',
    'thumbnail',
  )
  .order('date', 'DESC')
  .order('stem', 'ASC')
  .limit(3)
  .skip(3)
  .all(),
)
</script>

<template>
  <div>
    <ul>
      <li
        v-for="post in posts"
        :key="post.id"
        class="border-b border-slate-4 last:border-0 dark:border-slate-dark-2"
      >
        <AppArticlePreview
          :title="post.title"
          :description="post.description"
          :slug="post.slug"
          :thumbnail="post.thumbnail"
          :date="post.date"
        />
      </li>
    </ul>
    <nav>
      <NuxtLink
        class="group flex cursor-pointer flex-row items-center py-8"
        to="/articles"
      >
        <div
          v-for="post in postsMore"
          :key="post.id"
          class="relative z-20 -mr-6 flex h-auto w-12 shrink-0 overflow-hidden rounded-xl bg-slate-6 shadow-md ring-3 ring-slate-1 transition-all dark:bg-slate-dark-6 dark:ring-slate-dark-4 sm:-mr-8 sm:w-16 sm:group-hover:-mr-7"
        >
          <NuxtPicture
            alt=""
            :src="post.thumbnail"
            :img-attrs="{ class: 'object-cover' }"
            class="flex w-full object-cover"
            height="64"
            width="64"
            sizes="64px"
          />
        </div>
        <span class="ml-8 flex items-center space-x-1 rounded-lg px-3 py-3 text-green-700 dark:text-green-500 group-hover:bg-slate-3 dark:group-hover:bg-slate-dark-1 sm:ml-12 sm:px-4">
          <p>See more posts</p>
          <Icon
            name="ph:caret-right-bold"
            class="size-4"
          />
        </span>
      </NuxtLink>
    </nav>
  </div>
</template>

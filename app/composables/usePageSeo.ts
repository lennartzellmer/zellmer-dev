interface PageSeo {
  /** Goes into the `<title>`, where the template appends the site name. */
  title: string
  description: string
  /** Shorter headline for social previews and the OG image. Defaults to `title`. */
  socialTitle?: string
  type?: 'website' | 'article'
}

/**
 * Sets title, description, canonical URL, social tags and the OG image of a page.
 */
export function usePageSeo({ title, description, socialTitle = title, type = 'website' }: PageSeo) {
  const { path } = useRoute()
  const { url: siteUrl } = useSiteConfig()
  const canonical = new URL(path === '/' ? path : path.replace(/\/+$/, ''), siteUrl).href

  useHead({
    link: [{ rel: 'canonical', href: canonical }],
  })

  useSeoMeta({
    title,
    description,
    ogTitle: socialTitle,
    ogDescription: description,
    ogType: type,
    ogUrl: canonical,
  })

  defineOgImage('DefaultPage', { title: socialTitle, description })
}

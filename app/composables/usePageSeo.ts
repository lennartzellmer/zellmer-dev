/** Copy made for the share image only. */
interface ShareCard {
  headline: string
  tagline: string
}

interface PageSeo {
  /** Goes into the `<title>`, where the template appends the site name. */
  title: string
  description: string
  /** Title shown below the share image. Defaults to `title`. */
  socialTitle?: string
  /** Marks the page as an article. */
  publishedAt?: string
  share?: ShareCard
}

// What fits the share image without being truncated
const MAX_HEADLINE = 40
const MAX_TAGLINE = 70

/**
 * Sets title, description, canonical URL, social tags and the share image of a page.
 */
export function usePageSeo({ title, description, socialTitle = title, publishedAt, share }: PageSeo) {
  const { path } = useRoute()
  const { url: siteUrl } = useSiteConfig()
  const canonical = new URL(path === '/' ? path : path.replace(/\/+$/, ''), siteUrl).href

  // Fail the static build rather than publish a share image that looks broken.
  if (import.meta.prerender) {
    if (!share?.headline || !share.tagline) {
      throw new Error(`${path}: share.headline and share.tagline are required`)
    }
    if (share.headline.length > MAX_HEADLINE || share.tagline.length > MAX_TAGLINE) {
      throw new Error(`${path}: share.headline allows ${MAX_HEADLINE} characters (has ${share.headline.length}), share.tagline ${MAX_TAGLINE} (has ${share.tagline.length})`)
    }
  }

  useHead({
    link: [{ rel: 'canonical', href: canonical }],
  })

  useSeoMeta({
    title,
    description,
    ogTitle: socialTitle,
    ogDescription: description,
    ogType: publishedAt ? 'article' : 'website',
    ogUrl: canonical,
    articlePublishedTime: publishedAt,
  })

  if (publishedAt) {
    useHead({
      script: [{
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          'headline': socialTitle,
          description,
          'datePublished': publishedAt.slice(0, 10),
          'url': canonical,
          'author': {
            '@type': 'Person',
            'name': 'Lennart Zellmer',
            'url': new URL('/about', siteUrl).href,
          },
        }),
      }],
    })
  }

  const card = share ?? { headline: socialTitle, tagline: description }
  defineOgImage('ShareCard', { ...card }, { alt: `${card.headline}. ${card.tagline}` })
}

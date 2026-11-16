'use client'

import { WithContext, WebSite, SiteNavigationElement } from 'schema-dts'
import { canonicalUrl, getLocalePath } from '@/lib/seo'
import { usePathname } from 'next/navigation'

export function NavigationStructuredData() {
  const pathname = usePathname()
  const localeSegment = pathname?.split('/')[1] || 'en'
  const currentLocale = ['es', 'de', 'ja'].includes(localeSegment) ? localeSegment : 'en'

  const homeUrl = canonicalUrl(getLocalePath('/', currentLocale))
  const websiteData: WithContext<WebSite> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'BWConverter - Free Black and White Image Converter',
    alternateName: 'Black and White Image Converter Online',
    url: homeUrl,
    description: 'Convert images to black and white online with local processing and practical tonal controls.',
    hasPart: [
      {
        '@type': 'WebPage',
        '@id': homeUrl,
        url: homeUrl,
        name: 'Black and White Image Converter',
        description: 'Convert image files to black and white in your browser.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': homeUrl
        }
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl(getLocalePath('/batch-black-and-white-converter', currentLocale)),
        url: canonicalUrl(getLocalePath('/batch-black-and-white-converter', currentLocale)),
        name: 'Batch Black and White Converter',
        description: 'Convert multiple image files in one workflow.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': homeUrl
        }
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl(getLocalePath('/logo-to-black-and-white', currentLocale)),
        url: canonicalUrl(getLocalePath('/logo-to-black-and-white', currentLocale)),
        name: 'Logo to Black and White',
        description: 'Convert PNG and SVG logo assets while preserving transparency.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': homeUrl
        }
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl(getLocalePath('/examples', currentLocale)),
        url: canonicalUrl(getLocalePath('/examples', currentLocale)),
        name: 'Black and White Examples',
        description: 'Before and after conversion examples with style notes.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': homeUrl
        }
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl(getLocalePath('/newborn-photography-guide', currentLocale)),
        url: canonicalUrl(getLocalePath('/newborn-photography-guide', currentLocale)),
        name: 'Newborn Photography Guide',
        description: 'Lighting and workflow notes for newborn black and white edits.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': homeUrl
        }
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl(getLocalePath('/how-to-use', currentLocale)),
        url: canonicalUrl(getLocalePath('/how-to-use', currentLocale)),
        name: 'How to Use',
        description: 'Step-by-step workflow and troubleshooting guidance.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': homeUrl
        }
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl(getLocalePath('/blog', currentLocale)),
        url: canonicalUrl(getLocalePath('/blog', currentLocale)),
        name: 'Photography Blog',
        description: 'Guides and practical notes for black and white editing.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': homeUrl
        }
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl(getLocalePath('/faq', currentLocale)),
        url: canonicalUrl(getLocalePath('/faq', currentLocale)),
        name: 'FAQ',
        description: 'Common questions about conversion, exports, and privacy.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': homeUrl
        }
      },
      {
        '@type': 'WebPage',
        '@id': canonicalUrl(getLocalePath('/contact', currentLocale)),
        url: canonicalUrl(getLocalePath('/contact', currentLocale)),
        name: 'Contact',
        description: 'Contact BWConverter support.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': homeUrl
        }
      }
    ]
  }

  const navigationData: WithContext<SiteNavigationElement> = {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    name: 'Main Navigation',
    url: homeUrl,
    hasPart: [
      {
        '@type': 'WebPage',
        name: 'Home',
        url: homeUrl
      },
      {
        '@type': 'WebPage',
        name: 'Batch Converter',
        url: canonicalUrl(getLocalePath('/batch-black-and-white-converter', currentLocale))
      },
      {
        '@type': 'WebPage',
        name: 'Logo Converter',
        url: canonicalUrl(getLocalePath('/logo-to-black-and-white', currentLocale))
      },
      {
        '@type': 'WebPage',
        name: 'Examples',
        url: canonicalUrl(getLocalePath('/examples', currentLocale))
      },
      {
        '@type': 'WebPage',
        name: 'How to Use',
        url: canonicalUrl(getLocalePath('/how-to-use', currentLocale))
      },
      {
        '@type': 'WebPage',
        name: 'Blog',
        url: canonicalUrl(getLocalePath('/blog', currentLocale))
      },
      {
        '@type': 'WebPage',
        name: 'FAQ',
        url: canonicalUrl(getLocalePath('/faq', currentLocale))
      },
      {
        '@type': 'WebPage',
        name: 'Contact',
        url: canonicalUrl(getLocalePath('/contact', currentLocale))
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteData, null, 2)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(navigationData, null, 2)
        }}
      />
    </>
  )
}

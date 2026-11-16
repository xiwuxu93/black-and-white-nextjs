'use client'

import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'
import { WithContext, BreadcrumbList } from 'schema-dts'
import { canonicalUrl, getLocalePath } from '@/lib/seo'
import { useParams } from 'next/navigation'

interface BreadcrumbItem {
  name: string
  url?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const params = useParams()
  const locale = (params?.locale as string) || 'en'

  const localizeUrl = (url: string) => {
    if (url.startsWith('/') && !url.startsWith('//')) {
      return getLocalePath(url, locale)
    }
    return url
  }

  // Always include Home as the first item
  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    ...items
  ]

  // Build structured data for breadcrumbs
  const breadcrumbStructuredData: WithContext<BreadcrumbList> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url && {
        item: {
          '@type': 'WebPage',
          '@id': canonicalUrl(localizeUrl(item.url))
        }
      })
    }))
  }

  return (
    <>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData, null, 2)
        }}
      />
      
      {/* Visual breadcrumb navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
        {breadcrumbItems.map((item, index) => (
          <div key={index} className="flex items-center">
            {index > 0 && (
              <ChevronRight className="h-4 w-4 mx-2 text-gray-400" />
            )}
            {index === 0 && (
              <Home className="h-4 w-4 mr-2 text-gray-500" />
            )}
            {item.url ? (
              <Link 
                href={localizeUrl(item.url)}
                className="hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
              >
                {item.name}
              </Link>
            ) : (
              <span className="text-gray-900 dark:text-gray-100 font-medium">
                {item.name}
              </span>
            )}
          </div>
        ))}
      </nav>
    </>
  )
}

// Predefined breadcrumb paths
export const breadcrumbPaths = {
  '/batch-black-and-white-converter': [
    { name: 'Batch Converter' }
  ],
  '/logo-to-black-and-white': [
    { name: 'Logo Converter' }
  ],
  '/invert-image-colors': [
    { name: 'Invert Colors' }
  ],
  '/examples': [
    { name: 'Examples' }
  ],
  '/newborn-photography-guide': [
    { name: 'Photography', url: '/examples' },
    { name: 'Newborn Photography Guide' }
  ],
  '/how-to-use': [
    { name: 'How to Use' }
  ],
  '/blog': [
    { name: 'Blog' }
  ],
  '/faq': [
    { name: 'Support', url: '/contact' },
    { name: 'FAQ' }
  ],
  '/about': [
    { name: 'About' }
  ],
  '/contact': [
    { name: 'Contact' }
  ],
  '/privacy': [
    { name: 'Legal' },
    { name: 'Privacy Policy' }
  ],
  '/terms': [
    { name: 'Legal' },
    { name: 'Terms of Service' }
  ]
} as const

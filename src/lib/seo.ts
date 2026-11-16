export const SITE_URL = 'https://bwconverter.com'
export const DEFAULT_LOCALE = 'en'
export const SUPPORTED_LOCALES = ['en', 'es', 'de', 'ja'] as const

const normalizePath = (path: string): string => {
  if (!path || path === '/') {
    return '/'
  }

  const hasLeadingSlash = path.startsWith('/')
  const cleanedPath = hasLeadingSlash ? path : `/${path}`
  return cleanedPath.endsWith('/') ? cleanedPath : `${cleanedPath}/`
}

export const getLocalePath = (path: string = '/', locale: string = DEFAULT_LOCALE): string => {
  let cleanPath = (path || '/').trim()
  if (!cleanPath.startsWith('/')) {
    cleanPath = `/${cleanPath}`
  }

  // Strip any existing locale prefix (/en, /es, /de, /ja)
  cleanPath = cleanPath.replace(/^\/(en|es|de|ja)(?=\/|$)/, '') || '/'
  const normalizedSubpath = normalizePath(cleanPath)

  if (!locale || locale === DEFAULT_LOCALE) {
    return normalizedSubpath
  }

  return normalizedSubpath === '/' ? `/${locale}/` : `/${locale}${normalizedSubpath}`
}

export const canonicalUrl = (path: string = '/'): string => {
  const normalizedPath = normalizePath(path)
  return normalizedPath === '/'
    ? `${SITE_URL}/`
    : `${SITE_URL}${normalizedPath}`
}

export const absoluteUrl = (path: string = '/'): string => {
  const normalizedPath = normalizePath(path)
  return `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`
}

export const getPageAlternates = (path: string, locale: string) => {
  const enPath = getLocalePath(path, 'en')
  const canonical = canonicalUrl(getLocalePath(path, locale))
  
  return {
    canonical,
    languages: {
      'en': canonicalUrl(enPath),
      'es': canonicalUrl(getLocalePath(path, 'es')),
      'de': canonicalUrl(getLocalePath(path, 'de')),
      'ja': canonicalUrl(getLocalePath(path, 'ja')),
      'x-default': canonicalUrl(enPath)
    }
  }
}

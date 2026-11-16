/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['lucide-react']
  },
  images: {
    domains: [
      'localhost',
      'images.unsplash.com',
      'magicbox.tools',
      'cdn.prod.website-files.com',
      'imglab.dev',
      'fwfw.app',
      'acidtools.com'
    ],
    unoptimized: true
  },
  trailingSlash: true,
  async redirects() {
    return [
      {
        source: '/ads.txt',
        destination: 'https://adstxt.journeymv.com/sites/6be4f521-ca9d-4437-9b0c-41cf46b08702/ads.txt',
        permanent: true
      },
      { source: '/batch/', destination: '/batch-black-and-white-converter/', permanent: true },
      { source: '/en/batch/', destination: '/batch-black-and-white-converter/', permanent: true },
      { source: '/:locale(es|de|ja)/batch/', destination: '/:locale/batch-black-and-white-converter/', permanent: true },
      { source: '/black-and-white-converter/', destination: '/', permanent: true },
      { source: '/en/black-and-white-converter/', destination: '/', permanent: true },
      { source: '/es/black-and-white-converter/', destination: '/es/', permanent: true },
      { source: '/de/black-and-white-converter/', destination: '/de/', permanent: true },
      { source: '/ja/black-and-white-converter/', destination: '/ja/', permanent: true },
      {
        source: '/en/',
        destination: '/',
        permanent: true
      },
      {
        source: '/en/:path+/',
        destination: '/:path+/',
        permanent: true
      },
      {
        source: '/:path*/index.html',
        destination: '/:path*/',
        permanent: true
      },
      {
        source: '/:path*.html',
        destination: '/:path*/',
        permanent: true
      },
      {
        source: '/black-and-white-image/:path*',
        destination: '/',
        permanent: true
      },
      {
        source: '/convert-image-to-black-and-white/:path*',
        destination: '/',
        permanent: true
      },
      {
        source: '/black-and-white-converte/:path*',
        destination: '/',
        permanent: true
      },
      {
        source: '/black-and-white-newborn-images/',
        destination: '/newborn-photography-guide/',
        permanent: true
      },
      {
        source: '/newborn-black-and-white-images/',
        destination: '/newborn-photography-guide/',
        permanent: true
      },
      {
        source: '/jpg-to-black-and-white/',
        destination: '/',
        permanent: true
      },
      {
        source: '/image-black-and-white-converter/',
        destination: '/',
        permanent: true
      },
      {
        source: '/black-and-white-photo-converter/',
        destination: '/',
        permanent: true
      },
      {
        source: '/black-and-white-photo-generator/',
        destination: '/',
        permanent: true
      },
      {
        source: '/tools/',
        destination: '/',
        permanent: true
      },
      {
        source: '/changelog/',
        destination: '/',
        permanent: true
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.bwconverter.com'
          }
        ],
        destination: 'https://bwconverter.com/:path*',
        permanent: true
      }
    ]
  },
  async rewrites() {
    return {
      afterFiles: [
        {
          source: '/',
          destination: '/en/'
        },
        {
          source: '/:path((?!es(?:/|$)|de(?:/|$)|ja(?:/|$)|en(?:/|$)|api(?:/|$)|_next(?:/|$)).*)',
          destination: '/en/:path'
        }
      ]
    }
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=604800, stale-while-revalidate=2592000',
          },
        ],
      },
      {
        source: '/(sitemap|robots|manifest).:ext*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000',
          },
        ],
      },
      {
        source: '/_next/image(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  }
}

module.exports = nextConfig

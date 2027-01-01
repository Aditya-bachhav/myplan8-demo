function httpsOrigin(value) {
  const url = new URL(value.includes('://') ? value : 'https://' + value)
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Use a public HTTPS origin without credentials, a path, a query or a fragment.')
  }
  return url.origin
}

// Vite also builds previews in production mode. Only the Vercel target can enable indexing.
export function searchPolicy(env) {
  const production = env.VERCEL_ENV === 'production'
  const domain = env.VITE_SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL
  if (production && !domain) {
    throw new Error('Set VITE_SITE_URL or expose VERCEL_PROJECT_PRODUCTION_URL for the production build.')
  }

  const canonical = production ? httpsOrigin(domain) + '/' : undefined
  const shareOrigin = canonical || (env.VERCEL_URL ? httpsOrigin(env.VERCEL_URL) : undefined)
  const image = shareOrigin ? new URL('/preview.jpg', shareOrigin).href : '/preview.jpg'
  const sitemap = canonical && [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url><loc>' + canonical + '</loc></url>',
    '</urlset>',
    '',
  ].join('\n')

  return {
    canonical,
    image,
    sitemap,
    // Keep preview HTML crawlable so search engines can read its noindex directive.
    robots: 'User-agent: *\nAllow: /\n' + (canonical ? 'Sitemap: ' + canonical + 'sitemap.xml\n' : ''),
    directive: production ? 'index, follow, max-image-preview:large' : 'noindex, nofollow, noarchive',
  }
}

export function socialMetadata({ canonical, image }, title, description) {
  const alt = 'A container ship crossing the water off San Francisco, photographed from above by Venti Views.'
  const meta = {
    'og:type': 'website',
    'og:locale': 'en_GB',
    'og:site_name': 'Arceaus | Independent design concepts',
    'og:title': title,
    'og:description': description,
    'og:url': canonical,
    'og:image': image,
    'og:image:type': 'image/jpeg',
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:alt': alt,
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image,
    'twitter:image:alt': alt,
  }
  const tags = Object.entries(meta).filter(([, value]) => value).map(([key, value]) => {
    const attribute = key.startsWith('og:') ? 'property' : 'name'
    const escaped = value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
    return '<meta ' + attribute + '="' + key + '" content="' + escaped + '" />'
  })

  if (canonical) {
    tags.push('<link rel="canonical" href="' + canonical + '" />')
    const page = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url: canonical,
      inLanguage: 'en-GB',
      author: { '@type': 'Organization', name: 'Arceaus' },
      about: { '@type': 'Organization', name: 'Myplan8', url: 'https://myplan8.earth/' },
      primaryImageOfPage: {
        '@type': 'ImageObject', contentUrl: image, width: 1200, height: 630,
        creditText: 'Venti Views / Unsplash',
      },
    }
    tags.push('<script type="application/ld+json">' + JSON.stringify(page).replaceAll('<', '\\u003c') + '</script>')
  }
  return tags.join('\n    ')
}

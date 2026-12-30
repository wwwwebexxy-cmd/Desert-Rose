import { business, destinations } from './site.js'

// Set VITE_SITE_ORIGIN for prerendering when the final domain is known.
const configuredOrigin = import.meta.env?.VITE_SITE_ORIGIN
  || (typeof process !== 'undefined' ? process.env.VITE_SITE_ORIGIN : '')
export const siteOrigin = (configuredOrigin || (typeof window !== 'undefined' ? window.location.origin : '')).replace(/\/$/, '')

export const seoPages = [
  {
    path: '/',
    title: 'Desert Rose Passengers Transport LLC | Dubai',
    description: 'Desert Rose Passengers Transport LLC has been based in Dubai since 2006. Contact us about group, staff and passenger transport.',
    image: '/images/desert-rose-coach.webp',
  },
  {
    path: '/destinations/',
    title: 'Transport Options | Desert Rose Transport Dubai',
    description: 'Ask Desert Rose Transport about passenger journeys, group travel, staff transport and transfers in Dubai.',
    image: '/images/desert-rose-options-hero.webp',
  },
  {
    path: '/careers/',
    title: 'Careers | Desert Rose Passengers Transport LLC',
    description: 'Interested in working with Desert Rose Passengers Transport LLC in Dubai? Send your details and CV through WhatsApp.',
    image: '/images/desert-rose-careers-hero.webp',
  },
  ...destinations.map(destination => ({
    path: `/destinations/${destination.id}/`,
    title: `${destination.name} Enquiry | Desert Rose Transport`,
    description: `${destination.description} Contact Desert Rose Passengers Transport LLC in Dubai with your trip details.`,
    image: destination.detailImage,
    destination,
  })),
]

export function normalizePath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return path === '/' ? path : `${path}/`
}

export function getSeoPage(pathname) {
  return seoPages.find(page => page.path === normalizePath(pathname)) || seoPages[0]
}

export function pageUrl(page) {
  return `${siteOrigin}${page.path}`
}

export function pageStructuredData(page) {
  const url = pageUrl(page)
  const businessId = `${siteOrigin}/#business`
  const graph = [
    {
      '@type': 'LocalBusiness', '@id': businessId,
      name: business.name,
      ...(siteOrigin ? { url: `${siteOrigin}/` } : {}),
      logo: `${siteOrigin}/images/desert-rose-logo-transparent.png`,
      description: 'Passenger transport company based in Dubai, established in 2006.',
      foundingDate: String(business.established),
      telephone: business.mobile,
      email: business.emails[0],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jasem Mohammed Darwish Building, Office 407, Al Qusais Industrial Area 4',
        addressLocality: 'Dubai', addressCountry: 'AE',
      },
      areaServed: { '@type': 'City', name: 'Dubai' },
    },
    {
      '@type': 'WebPage', '@id': `${url}#webpage`, url,
      name: page.title, description: page.description,
      primaryImageOfPage: { '@type': 'ImageObject', url: `${siteOrigin}${page.image}` },
      ...(page.destination ? { about: { '@id': `${url}#service` } } : {}),
    },
  ]

  if (page.path !== '/') {
    const items = [{ name: 'Home', path: '/' }]
    if (page.path === '/careers/') items.push({ name: 'Careers', path: page.path })
    else {
      items.push({ name: 'Transport options', path: '/destinations/' })
      if (page.destination) items.push({ name: page.destination.name, path: page.path })
    }
    graph.push({
      '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem', position: index + 1,
        name: item.name, item: `${siteOrigin}${item.path}`,
      })),
    })
  }

  if (page.destination) {
    graph.push({
      '@type': 'Service', '@id': `${url}#service`,
      name: page.destination.name,
      description: page.destination.overview,
      provider: { '@id': businessId },
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

export function safeJsonLd(page) {
  return JSON.stringify(pageStructuredData(page)).replace(/</g, '\\u003c')
}

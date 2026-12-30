import { getSeoPage, pageUrl, safeJsonLd, siteOrigin } from '../data/seo.js'

function setMeta(attribute, key, content) {
  let element = document.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

export function updateSeo(pathname) {
  const page = getSeoPage(pathname)
  const url = siteOrigin ? pageUrl(page) : `${window.location.origin}${page.path}`
  document.title = page.title
  setMeta('name', 'description', page.description)
  setMeta('property', 'og:type', 'website')
  setMeta('property', 'og:locale', 'en_AE')
  setMeta('property', 'og:site_name', 'Desert Rose Passengers Transport LLC')
  setMeta('property', 'og:title', page.title)
  setMeta('property', 'og:description', page.description)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:image', `${siteOrigin || window.location.origin}${page.image}`)
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'twitter:title', page.title)
  setMeta('name', 'twitter:description', page.description)
  setMeta('name', 'twitter:image', `${siteOrigin || window.location.origin}${page.image}`)

  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = url

  let structuredData = document.getElementById('site-structured-data')
  if (!structuredData) {
    structuredData = document.createElement('script')
    structuredData.id = 'site-structured-data'
    structuredData.type = 'application/ld+json'
    document.head.appendChild(structuredData)
  }
  structuredData.textContent = safeJsonLd(page)
}

import { chromium } from 'playwright'

const routes = [
  '/', '/destinations/', '/careers/',
  ...['staff-transport', 'group-travel', 'airport-transfers', 'event-transport', 'city-transfers', 'custom-routes'].map(id => `/destinations/${id}/`),
]
const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' })

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const response = await page.goto(`http://127.0.0.1:4173${route}`, { waitUntil: 'networkidle' })
  const state = await page.evaluate(async () => {
    const images = [...document.images]
    const photos = images.map(img => img.getAttribute('src')).filter(src => src?.endsWith('.webp'))
    const failed = (await Promise.all(images.map(async img => {
      const response = await fetch(img.src)
      return response.ok ? null : img.getAttribute('src')
    }))).filter(Boolean)
    return {
      photos: photos.length,
      repeatedPhotos: photos.filter((src, index) => photos.indexOf(src) !== index),
      logoCount: images.filter(img => img.getAttribute('src') === '/images/desert-rose-logo-transparent.png').length,
      failed,
      overflow: document.documentElement.scrollWidth > innerWidth,
    }
  })
  console.log(JSON.stringify({ route, status: response.status(), errors, ...state }))
  if (route === '/' || route === '/destinations/' || route === '/careers/') {
    await page.screenshot({ path: `C:/Users/BADU/AppData/Local/Temp/desert-rose-unique-${route === '/' ? 'home' : route.split('/')[1]}.png`, fullPage: true })
  }
  await page.close()
}

await browser.close()

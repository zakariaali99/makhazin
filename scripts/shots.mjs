/**
 * Visual QA helper. Drives the local Chrome via puppeteer-core and captures
 * each section at desktop + mobile widths.
 *
 *   node scripts/shots.mjs <url> <outDir> [lang]
 *
 * Not part of the site bundle — dev tooling only.
 */
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const [url = 'http://localhost:5173', outDir = 'shots', lang = 'ar'] = process.argv.slice(2)
const SECTIONS = ['hero', 'about', 'why', 'products', 'identity', 'contact']
const VIEWPORTS = [
  { name: 'd', width: 1440, height: 900 },
  { name: 'm', width: 390, height: 844, isMobile: true, hasTouch: true },
]

mkdirSync(outDir, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--hide-scrollbars', '--disable-gpu'],
})

for (const vp of VIEWPORTS) {
  const page = await browser.newPage()
  await page.setViewport(vp)
  await page.goto(url, { waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  // Sit out the preloader + hero intro, or the first shots catch them midway.
  await new Promise((r) => setTimeout(r, 2600))

  if (lang === 'en') {
    await page.evaluate(() => {
      // The language toggle is the button whose visible label is the target
      // language code.
      const btn = [...document.querySelectorAll('button')].find(
        (b) => b.textContent.trim() === 'EN'
      )
      btn?.click()
    })
    await new Promise((r) => setTimeout(r, 400))
  }

  for (const id of SECTIONS) {
    await page.evaluate((sid) => {
      document.getElementById(sid)?.scrollIntoView({ block: 'start' })
    }, id)
    // Let scroll-triggered reveals settle before capturing.
    await new Promise((r) => setTimeout(r, 900))
    await page.screenshot({ path: `${outDir}/${vp.name}-${id}.png` })
  }
  await page.close()
}

await browser.close()
console.log('captured', SECTIONS.length * VIEWPORTS.length, 'shots →', outDir)

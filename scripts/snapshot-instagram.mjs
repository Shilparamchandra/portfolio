// Saves each profile's latest post images (from Instagram's public profile
// embed) into public/instagram/posts/ and records them in
// src/instagram-data.json, so the phone mockups render the same grid on every
// device without depending on an iframe.
//
// Also fills in profile details (name, counts, bio, avatar) for any handle that
// doesn't have them yet, from the public profile page's metadata.
//
// Usage: npm run snapshot:instagram                 (every handle in src/data.js)
//        npm run snapshot:instagram -- handle1 ...  (only these handles)
//   (first time only: npx playwright install chromium)

import { chromium } from 'playwright'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dataFile = path.join(root, 'src/instagram-data.json')
const outDir = path.join(root, 'public/instagram/posts')
const MAX_POSTS = 9
const TILE_WIDTH = 360

const data = JSON.parse(await fs.readFile(dataFile, 'utf8'))
const { instagram } = await import(path.join(root, 'src/data.js'))
await fs.mkdir(outDir, { recursive: true })
const only = process.argv.slice(2)
const targets = instagram.filter(({ handle }) => !only.length || only.includes(handle))

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 360, height: 900 } })
const encoder = await browser.newPage()

// Re-encode in the browser (canvas → WebP) so no image library is needed.
async function toWebp(buffer, contentType) {
  return encoder.evaluate(
    async ({ b64, type, width }) => {
      const blob = await (await fetch(`data:${type};base64,${b64}`)).blob()
      const bmp = await createImageBitmap(blob)
      const scale = Math.min(1, width / bmp.width)
      const c = new OffscreenCanvas(Math.round(bmp.width * scale), Math.round(bmp.height * scale))
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
      const out = await c.convertToBlob({ type: 'image/webp', quality: 0.82 })
      const bytes = new Uint8Array(await out.arrayBuffer())
      let s = ''
      for (const x of bytes) s += String.fromCharCode(x)
      return btoa(s)
    },
    { b64: buffer.toString('base64'), type: contentType || 'image/jpeg', width: TILE_WIDTH },
  )
}

// "3,620 Followers, 2 Following, 8 Posts - @handle on Instagram: \"bio\"" + og:title "Full Name (@handle) • …"
async function fetchProfile(handle) {
  await page.goto(`https://www.instagram.com/${handle}/`, { waitUntil: 'domcontentloaded', timeout: 45000 })
  await page.waitForTimeout(2500)
  const meta = await page.evaluate(() => {
    const get = (sel) => document.querySelector(sel)?.getAttribute('content') || ''
    return { desc: get('meta[name="description"]'), title: get('meta[property="og:title"]'), image: get('meta[property="og:image"]') }
  })
  const counts = meta.desc.match(/([\d.,]+[KMB]?) Followers, ([\d.,]+[KMB]?) Following, ([\d.,]+[KMB]?) Posts/i)
  if (!counts) throw new Error('profile metadata not found')
  const bio = (meta.desc.match(/on Instagram: "([\s\S]*)"\s*$/) || [])[1] || ''
  const fullName = meta.title.split('(@')[0].trim()
  let avatar
  if (meta.image) {
    const res = await page.request.get(meta.image)
    if (res.ok()) {
      await fs.writeFile(path.join(root, 'public/instagram', `${handle}.jpg`), await res.body())
      avatar = `/instagram/${handle}.jpg`
    }
  }
  return { fullName, followers: counts[1], following: counts[2], posts: counts[3], bio, avatar }
}

for (const { handle } of targets) {
  if (!data[handle]?.avatar) {
    try {
      data[handle] = { ...(data[handle] || {}), ...(await fetchProfile(handle)) }
      console.log(`${handle}: profile ${data[handle].followers} followers`)
    } catch (err) {
      console.warn(`${handle}: profile failed (${err.message})`)
    }
  }
  try {
    await page.goto(`https://www.instagram.com/${handle}/embed/`, { waitUntil: 'load', timeout: 45000 })
    await page.waitForTimeout(4000)
    // Post tiles are the square images below the profile header.
    const srcs = await page.evaluate(() =>
      [...document.querySelectorAll('img')]
        .filter((i) => {
          const r = i.getBoundingClientRect()
          return r.width > 80 && Math.abs(r.width - r.height) < 4
        })
        .map((i) => i.currentSrc || i.src),
    )
    const items = []
    for (const [n, src] of srcs.slice(0, MAX_POSTS).entries()) {
      const res = await page.request.get(src)
      if (!res.ok()) continue
      const webp = await toWebp(await res.body(), res.headers()['content-type'])
      const file = `${handle}-${n + 1}.webp`
      await fs.writeFile(path.join(outDir, file), Buffer.from(webp, 'base64'))
      items.push({ img: `/instagram/posts/${file}`, url: `https://www.instagram.com/${handle}/` })
    }
    data[handle] = { ...(data[handle] || {}), items }
    console.log(`${handle}: ${items.length} posts`)
  } catch (err) {
    console.warn(`${handle}: failed (${err.message}) — keeping previous posts`)
  }
}

await browser.close()
await fs.writeFile(dataFile, JSON.stringify(data, null, 2) + '\n')

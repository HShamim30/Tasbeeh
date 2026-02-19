import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { writeFileSync, readFileSync } from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const rootDir = join(__dirname, '..')

// Base SVG icon
const baseSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#4CAF50;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2E7D32;stop-opacity:1" />
    </linearGradient>
  </defs>
  <circle cx="256" cy="256" r="230" fill="url(#grad)"/>
  <circle cx="256" cy="256" r="180" fill="none" stroke="white" stroke-width="15" opacity="0.3"/>
  <circle cx="256" cy="256" r="130" fill="none" stroke="white" stroke-width="10" opacity="0.2"/>
  <circle cx="256" cy="256" r="40" fill="white"/>
  <path d="M256 128 L256 256" stroke="white" stroke-width="20" stroke-linecap="round"/>
  <path d="M256 256 L332 307" stroke="white" stroke-width="15" stroke-linecap="round"/>
</svg>`

// Maskable icon with safe zone (40% padding for the safe area)
const maskableSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#2E7D32"/>
  <defs>
    <linearGradient id="gradM" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#4CAF50;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2E7D32;stop-opacity:1" />
    </linearGradient>
  </defs>
  <circle cx="256" cy="256" r="160" fill="url(#gradM)"/>
  <circle cx="256" cy="256" r="125" fill="none" stroke="white" stroke-width="10" opacity="0.3"/>
  <circle cx="256" cy="256" r="90" fill="none" stroke="white" stroke-width="7" opacity="0.2"/>
  <circle cx="256" cy="256" r="28" fill="white"/>
  <path d="M256 170 L256 256" stroke="white" stroke-width="14" stroke-linecap="round"/>
  <path d="M256 256 L310 295" stroke="white" stroke-width="10" stroke-linecap="round"/>
</svg>`

async function generateIcons() {
  const publicDir = join(rootDir, 'public')
  
  console.log('Generating PWA icons...')

  // Generate 192x192 icon
  await sharp(Buffer.from(baseSvg))
    .resize(192, 192)
    .png()
    .toFile(join(publicDir, 'icon-192.png'))
  console.log('Created icon-192.png')

  // Generate 512x512 icon
  await sharp(Buffer.from(baseSvg))
    .resize(512, 512)
    .png()
    .toFile(join(publicDir, 'icon-512.png'))
  console.log('Created icon-512.png')

  // Generate maskable 192x192 icon
  await sharp(Buffer.from(maskableSvg))
    .resize(192, 192)
    .png()
    .toFile(join(publicDir, 'icon-maskable-192.png'))
  console.log('Created icon-maskable-192.png')

  // Generate maskable 512x512 icon
  await sharp(Buffer.from(maskableSvg))
    .resize(512, 512)
    .png()
    .toFile(join(publicDir, 'icon-maskable-512.png'))
  console.log('Created icon-maskable-512.png')

  // Generate Apple touch icon (180x180)
  await sharp(Buffer.from(baseSvg))
    .resize(180, 180)
    .png()
    .toFile(join(publicDir, 'apple-touch-icon.png'))
  console.log('Created apple-touch-icon.png')

  console.log('All icons generated successfully!')
}

generateIcons().catch(console.error)

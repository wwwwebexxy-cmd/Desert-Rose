import sharp from 'sharp'

const source = 'C:/Users/BADU/.codex/generated_images/01a2c6bb-7813-7203-9598-6bcd1fc19856/'
const images = [
  ['exec-ce1988e0-4be6-4cee-bda8-538af2e1db6c.png', 'desert-rose-shuttle.webp'],
  ['exec-38e0620c-c4cd-453d-ad01-e9ba7d4e66ee.png', 'desert-rose-road.webp'],
]

for (const [filename, output] of images) {
  await sharp(source + filename).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile('public/images/' + output)
}

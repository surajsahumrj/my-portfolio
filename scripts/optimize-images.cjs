// Image optimization script — converts large PNGs to WebP
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const publicDir = path.join(__dirname, '..', 'public');

const images = [
  // [input, output, resize width, quality]
  ['profile.png', 'profile.webp', 800, 85],
  ['project-reporadar.png', 'project-reporadar.webp', 900, 82],
  ['project-shajgallery.png', 'project-shajgallery.webp', 900, 82],
  ['project-skillmatch.png', 'project-skillmatch.webp', 900, 82],
  ['project-echos.png', 'project-echos.webp', 900, 82],
  ['project-emojigame.png', 'project-emojigame.webp', 900, 80],
  ['favicon.png', 'favicon-opt.png', 64, 90],
];

async function optimize() {
  for (const [input, output, width, quality] of images) {
    const inputPath = path.join(publicDir, input);
    const outputPath = path.join(publicDir, output);
    if (!fs.existsSync(inputPath)) {
      console.log(`Skipping ${input} — not found`);
      continue;
    }
    try {
      const info = await sharp(inputPath)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality })
        .toFile(outputPath.replace('.png', '.webp').replace('.webp.webp', '.webp'));
      const beforeSize = fs.statSync(inputPath).size;
      const afterPath = outputPath.endsWith('.png')
        ? path.join(publicDir, output.replace('.png', '.webp'))
        : path.join(publicDir, output);
      // Write separately for favicon
      if (output === 'favicon-opt.png') {
        await sharp(inputPath).resize({ width, withoutEnlargement: true }).png({ quality }).toFile(outputPath);
        const afterSize = fs.statSync(outputPath).size;
        console.log(`✓ ${input} → ${output}: ${(beforeSize/1024).toFixed(1)}KB → ${(afterSize/1024).toFixed(1)}KB`);
      } else {
        const finalOut = path.join(publicDir, output.replace('.png', '.webp'));
        const afterSize = fs.statSync(finalOut).size;
        console.log(`✓ ${input} → ${output}: ${(beforeSize/1024).toFixed(1)}KB → ${(afterSize/1024).toFixed(1)}KB`);
      }
    } catch (e) {
      console.error(`Error processing ${input}:`, e.message);
    }
  }
}

optimize();

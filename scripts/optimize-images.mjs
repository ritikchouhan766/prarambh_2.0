import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const galleryDir = "public/images/gallery";
const optimizedDir = path.join(galleryDir, "optimized");
fs.mkdirSync(optimizedDir, { recursive: true });

const galleryFiles = fs.readdirSync(galleryDir).filter((file) => /\.(png|jpe?g)$/i.test(file));
for (const file of galleryFiles) {
  const source = path.join(galleryDir, file);
  const base = file.replace(/\.(png|jpe?g)$/i, "");
  await sharp(source)
    .rotate()
    .resize({ width: 1600, height: 1200, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(path.join(optimizedDir, `${base}.webp`));
}

const serviceDir = "src/assets/services";
const serviceFiles = fs.readdirSync(serviceDir).filter((file) => /\.(png|jpe?g)$/i.test(file));
for (const file of serviceFiles) {
  const source = path.join(serviceDir, file);
  const base = file.replace(/\.(png|jpe?g)$/i, "");
  await sharp(source)
    .rotate()
    .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(path.join(serviceDir, `${base}.webp`));
}

const socialSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#ecf9f8"/>
  <rect x="70" y="70" width="1060" height="490" rx="34" fill="#ffffff"/>
  <text x="600" y="280" text-anchor="middle" font-family="Arial" font-size="74" font-weight="700" fill="#0d7b7a">Prarambh</text>
  <text x="600" y="350" text-anchor="middle" font-family="Arial" font-size="34" fill="#1f3e4e">Child Rehabilitation Centre • Jodhpur</text>
</svg>`;

await sharp(Buffer.from(socialSvg))
  .jpeg({ quality: 88 })
  .toFile("public/images/prarambh-social-sharing.jpg");

console.log(`Optimized ${galleryFiles.length} gallery images, ${serviceFiles.length} service images, and created the social sharing image.`);

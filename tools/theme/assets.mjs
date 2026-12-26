/** Makes the dark-mode logos, the Santa hat and the Christmas tab icon. Run: node tools/theme/assets.mjs */
import sharp from 'sharp';

/** Recolours the navy lettering white and leaves the orange door alone. */
async function darkLogo(file, out) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) if (data[i + 2] > data[i]) data.set([244, 242, 239], i);
  await sharp(data, { raw: info }).png({ compressionLevel: 9 }).toFile(out);
}

await darkLogo('public/images/Ocs5ycFPrY1OrwO0VlsaYGvY.png', 'public/images/evc-logo-dark.png');
await darkLogo('public/images/WiBIxL9lfO7Y5JoMESN7Dxl1Iw.png', 'public/images/evc-logo-compact-dark.png');

const hat = 'tools/theme/assets/plush-santa-hat.png';
await sharp(hat).resize(205).png({ compressionLevel: 9 }).toFile('public/seasonal/santa-hat.png');

const icon = await sharp('public/images/SOYxpOWeDRgswspC9laulqTxpsk.png').resize(200, 200, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
await sharp({ create: { width: 256, height: 256, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: icon, left: 14, top: 56 }, { input: await sharp(hat).resize(150).png().toBuffer(), left: 96, top: 0 }])
  .png()
  .toFile('public/seasonal/favicon-christmas.png');

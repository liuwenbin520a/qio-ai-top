const sharp = require('sharp');
sharp('./public/og-image.svg')
  .resize(1200, 630)
  .png()
  .toFile('./public/og-image.png')
  .then(() => console.log('OG image generated: public/og-image.png'))
  .catch(e => console.error(e.message));

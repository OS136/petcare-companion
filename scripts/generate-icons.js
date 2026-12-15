const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const iconsDir = path.join(__dirname, '../assets/images/tabIcons');

const icons = [
  { name: 'calendar', svg: 'calendar.svg' },
  { name: 'pills', svg: 'pills.svg' },
  { name: 'document', svg: 'document.svg' },
  { name: 'food', svg: 'food.svg' },
];

async function generateIcons() {
  for (const icon of icons) {
    const svgPath = path.join(iconsDir, icon.svg);
    
    if (!fs.existsSync(svgPath)) {
      console.error(`SVG not found: ${svgPath}`);
      continue;
    }

    // Generate regular (1x) icon
    await sharp(svgPath)
      .resize(24, 24, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(iconsDir, `${icon.name}.png`));

    // Generate 2x icon
    await sharp(svgPath)
      .resize(48, 48, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(iconsDir, `${icon.name}@2x.png`));

    // Generate 3x icon
    await sharp(svgPath)
      .resize(72, 72, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(path.join(iconsDir, `${icon.name}@3x.png`));

    console.log(`Generated ${icon.name} icons`);
  }

  console.log('Icon generation complete!');
}

generateIcons().catch(console.error);

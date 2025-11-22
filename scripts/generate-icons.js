const fs = require('fs');
const sharp = require('sharp');

// Convert SVG to PNG for better compatibility
async function convertIcons() {
  const sizes = [192, 512];
  
  for (const size of sizes) {
    await sharp(`public/icon-${size}x${size}.svg`)
      .resize(size, size)
      .png()
      .toFile(`public/icon-${size}x${size}.png`);
    
    console.log(`Created icon-${size}x${size}.png`);
  }
}

convertIcons().catch(console.error);

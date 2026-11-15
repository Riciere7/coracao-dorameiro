import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SVG_ICON = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <!-- Background Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#180e29" />
      <stop offset="50%" stop-color="#0c0714" />
      <stop offset="100%" stop-color="#050308" />
    </linearGradient>

    <!-- Border Glow Gradient -->
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f43f5e" stop-opacity="0.8" />
      <stop offset="50%" stop-color="#ec4899" stop-opacity="0.5" />
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.8" />
    </linearGradient>

    <!-- Heart Gradient -->
    <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff3377" />
      <stop offset="35%" stop-color="#f43f5e" />
      <stop offset="70%" stop-color="#e11d48" />
      <stop offset="100%" stop-color="#f59e0b" />
    </linearGradient>

    <!-- Heart Glossy 3D Highlight -->
    <linearGradient id="highlightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.5" />
      <stop offset="60%" stop-color="#ffffff" stop-opacity="0.05" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>

    <!-- Play Button Gradient -->
    <linearGradient id="playGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#ffe4e6" />
    </linearGradient>
  </defs>

  <!-- Background Base (Deep dark squircle) -->
  <rect width="512" height="512" rx="112" fill="url(#bgGrad)" />

  <!-- Subtle Rim Light / Border -->
  <rect x="8" y="8" width="496" height="496" rx="106" fill="none" stroke="url(#borderGrad)" stroke-width="4" stroke-opacity="0.5" />

  <!-- Ambient Glow Behind Heart -->
  <circle cx="256" cy="245" r="140" fill="#f43f5e" opacity="0.28" />
  <circle cx="280" cy="230" r="100" fill="#f59e0b" opacity="0.18" />

  <!-- Heart Shape -->
  <path d="M 256,415 C 256,415 85,305 85,190 C 85,115 142,65 210,65 C 236,65 256,82 256,82 C 256,82 276,65 302,65 C 370,65 427,115 427,190 C 427,305 256,415 256,415 Z"
        fill="url(#heartGrad)" />

  <!-- Heart Glossy Top Highlight -->
  <path d="M 256,82 C 276,65 302,65 302,65 C 370,65 427,115 427,190 C 427,225 405,265 370,300 C 330,235 275,175 256,82 Z"
        fill="url(#highlightGrad)" />

  <!-- Play Symbol (Triangle) Centered inside Heart -->
  <polygon points="230,195 230,305 320,250"
           fill="url(#playGrad)" />

  <!-- Sparkles / Little Stars -->
  <!-- Top Right Sparkle -->
  <path d="M 390,95 Q 400,95 400,85 Q 400,95 410,95 Q 400,95 400,105 Q 400,95 390,95 Z" fill="#fde047" />
  <!-- Bottom Left Small Sparkle -->
  <path d="M 115,340 Q 122,340 122,333 Q 122,340 129,340 Q 122,340 122,347 Q 122,340 115,340 Z" fill="#fda4af" />
</svg>`;

async function main() {
  const publicDir = path.resolve('public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // 1. Save SVG
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), SVG_ICON, 'utf-8');
  console.log('✓ Created public/favicon.svg');

  // 2. Generate 512x512 PNG
  await sharp(Buffer.from(SVG_ICON))
    .resize(512, 512)
    .png()
    .toFile(path.join(publicDir, 'pwa-512x512.png'));
  console.log('✓ Created public/pwa-512x512.png');

  // 3. Generate 192x192 PNG
  await sharp(Buffer.from(SVG_ICON))
    .resize(192, 192)
    .png()
    .toFile(path.join(publicDir, 'pwa-192x192.png'));
  console.log('✓ Created public/pwa-192x192.png');

  // 4. Generate Apple Touch Icon 180x180 PNG (for iPhone Home Screen)
  await sharp(Buffer.from(SVG_ICON))
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('✓ Created public/apple-touch-icon.png');

  // 5. Generate Favicon 64x64 PNG
  await sharp(Buffer.from(SVG_ICON))
    .resize(64, 64)
    .png()
    .toFile(path.join(publicDir, 'favicon.png'));
  console.log('✓ Created public/favicon.png');
}

main().catch(console.error);

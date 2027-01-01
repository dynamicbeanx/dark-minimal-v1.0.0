import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="78%" cy="20%" r="70%">
      <stop offset="0%" stop-color="#a476ff" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#101010" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#a476ff"/>
      <stop offset="100%" stop-color="#e2d1ff"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#101010"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="64" y="64" width="1072" height="502" rx="32" fill="#161616" stroke="#ffffff1c" stroke-width="2"/>
  <rect x="112" y="116" width="150" height="42" rx="21" fill="#a9ff5b1f" stroke="#a9ff5b66"/>
  <text x="187" y="144" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="700" fill="#a9ff5b" letter-spacing="2">FREE</text>
  <text x="112" y="280" font-family="Arial, Helvetica, sans-serif" font-size="82" font-weight="800" fill="#ececec">Dynamicbean</text>
  <text x="112" y="372" font-family="Arial, Helvetica, sans-serif" font-size="82" font-weight="800" fill="url(#accent)">APIs</text>
  <text x="112" y="446" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#a3a3a3">2,856 free public APIs · Direct docs links · Auth, HTTPS &amp; CORS details</text>
  <rect x="112" y="496" width="976" height="1" fill="#ffffff1c"/>
  <text x="112" y="534" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#a3a3a3">Curated from public-apis/public-apis · 51 categories</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("public/og.image.png");
console.log("Generated public/og.image.png");

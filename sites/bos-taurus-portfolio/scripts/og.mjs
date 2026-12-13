import sharp from '/home/user/KYW-test-restaurant/node_modules/.pnpm/sharp@0.33.5/node_modules/sharp/lib/index.js';
await sharp('public/photos/14-salle-vache.webp').resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile('public/og.jpg');
console.log('og ok');

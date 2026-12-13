const fs = require('fs');
const path = require('path');

const BACKUP_ROOT = path.join('scratch', 'backup_20261213');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function emptyDir(dir) {
  if (!fs.existsSync(dir)) {
    ensureDir(dir);
    return;
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      emptyDir(p);
      fs.rmdirSync(p);
    } else {
      fs.unlinkSync(p);
    }
  }
}

// 1. Backup existing garden-pond-plants, data-service, seed.sql before modifications
console.log('Creating backup at', BACKUP_ROOT);
copyDir('public/images/garden-pond-plants', path.join(BACKUP_ROOT, 'public/images/garden-pond-plants'));
if (fs.existsSync('public/images/plant-production')) {
  copyDir('public/images/plant-production', path.join(BACKUP_ROOT, 'public/images/plant-production'));
}
ensureDir(path.join(BACKUP_ROOT, 'src/lib'));
ensureDir(path.join(BACKUP_ROOT, 'supabase'));
fs.copyFileSync('src/lib/data-service.ts', path.join(BACKUP_ROOT, 'src/lib/data-service.ts.bak'));
fs.copyFileSync('supabase/seed.sql', path.join(BACKUP_ROOT, 'supabase/seed.sql.bak'));
console.log('Backup complete.');

// 2. Empty existing garden-pond-plants & prepare clean plant-production (DO NOT touch plants-bunch, potted-plants, tissue-culture!)
emptyDir('public/images/garden-pond-plants');
emptyDir('public/images/plant-production');
ensureDir('public/images/manual-verification');

// 3. Copy ONLY new original photos from Photos/Garden Pond Plants & Photos/Plant Production
const copies = [
  // Garden Pond Plants (8 verified)
  ['Photos/Garden Pond Plants/Aeshanomeme fluitans & Azolla.JPG', 'public/images/garden-pond-plants/aeschynomeme-fluitans.jpg'],
  ['Photos/Garden Pond Plants/Ceratophyllum demersum.jpg', 'public/images/garden-pond-plants/ceratophyllum-demersum.jpg'],
  ['Photos/Garden Pond Plants/Hygroyza aristata.JPG', 'public/images/garden-pond-plants/hygroyza-aristata.jpg'],
  ['Photos/Garden Pond Plants/Ludwegia helminthorhita.JPG', 'public/images/garden-pond-plants/ludwigia-helminthorhitza.jpg'],
  ['Photos/Garden Pond Plants/Ludwegia sedioides.JPG', 'public/images/garden-pond-plants/ludwigia-sedioides.jpg'],
  ['Photos/Garden Pond Plants/Pistia stratiodes.JPG', 'public/images/garden-pond-plants/pistia-stratiotes.jpg'],
  ['Photos/Garden Pond Plants/Packing Salvinia.jpg', 'public/images/garden-pond-plants/salvinia-auriculata.jpg'],
  ['Photos/Garden Pond Plants/Trapa Natans packing.jpg', 'public/images/garden-pond-plants/trapa-natans.jpg'],

  // Plant Production (7 verified)
  ['Photos/Plant Production/Bacopa caroliniana (In Field ).JPG', 'public/images/plant-production/bacopa-caroliniana-field.jpg'],
  ["Photos/Plant Production/Hygrophila cordata 'Red'          ( In Field ).JPG", 'public/images/plant-production/hygrophila-cordata-red-field.jpg'],
  ['Photos/Plant Production/Ludwigia inclinata ( Submersed ).JPG', 'public/images/plant-production/ludwigia-inclinata-submersed.jpg'],
  ['Photos/Plant Production/Myriophyllum aquaticum.JPG', 'public/images/plant-production/myriophyllum-aquaticum-field.jpg'],
  ['Photos/Plant Production/Rotala nanjenshan in production Field.JPG', 'public/images/plant-production/rotala-nanjenshan-field.jpg'],
  ['Photos/Plant Production/Rotala macrandra in Field.JPG', 'public/images/plant-production/rotala-macrandra-in-field.jpg'],
  ["Photos/Plant Production/Rotala rotundifolia 'Red' in Field.JPG", 'public/images/plant-production/rotala-rotundifolia-red-field.jpg'],

  // Manual Verification (5 kept aside, unpublished)
  ['Photos/Garden Pond Plants/Salvinia ariculata.JPG', 'public/images/manual-verification/pond-salvinia-cucullata-review.jpg'],
  ['Photos/Plant Production/Mayaca fluviatilis in Field.JPG', 'public/images/manual-verification/prod-mayaca-fluviatilis-field.jpg'],
  ['Photos/Plant Production/Rotala Varieties Field.JPG', 'public/images/manual-verification/prod-rotala-varieties-field.jpg'],
  ['Photos/Plant Production/Rotala Varieties in Production Field.JPG', 'public/images/manual-verification/prod-rotala-varieties-production-field.jpg'],
  ['Photos/Plant Production/Submerse Plants in Tanks.JPG', 'public/images/manual-verification/prod-submerse-plants-in-tanks.jpg'],
];

for (const [src, dest] of copies) {
  if (!fs.existsSync(src)) throw new Error('Missing source: ' + src);
  fs.copyFileSync(src, dest);
  if (fs.statSync(src).size !== fs.statSync(dest).size) {
    throw new Error('Byte size mismatch on copy: ' + src);
  }
}

console.log('Copied & verified', copies.length, 'new original photos.');
console.log('public/images/garden-pond-plants count:', fs.readdirSync('public/images/garden-pond-plants').length);
console.log('public/images/plant-production count:', fs.readdirSync('public/images/plant-production').length);

const fs = require('fs');
const path = require('path');

const BACKUP_ROOT = path.join('scratch', 'backup_20261209');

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

// 1. Backup existing files before any changes
console.log('Creating backup at', BACKUP_ROOT);
copyDir('public/images/plants-bunch', path.join(BACKUP_ROOT, 'public/images/plants-bunch'));
copyDir('public/images/potted-plants', path.join(BACKUP_ROOT, 'public/images/potted-plants'));
copyDir('public/images/tissue-culture', path.join(BACKUP_ROOT, 'public/images/tissue-culture'));
ensureDir(path.join(BACKUP_ROOT, 'src/lib'));
ensureDir(path.join(BACKUP_ROOT, 'supabase'));
fs.copyFileSync('src/lib/data-service.ts', path.join(BACKUP_ROOT, 'src/lib/data-service.ts'));
fs.copyFileSync('supabase/seed.sql', path.join(BACKUP_ROOT, 'supabase/seed.sql'));
console.log('Backup complete.');

// 2. Empty existing 3 category public image folders + prepare manual-verification folder
const targetDirs = [
  'public/images/plants-bunch',
  'public/images/potted-plants',
  'public/images/tissue-culture',
  'public/images/manual-verification',
];
for (const d of targetDirs) emptyDir(d);

// 3. Copy ONLY genuine original photos from Photos/
const verifiedCopies = [
  // PLANTS BUNCH (10)
  ['Photos/Plants Bunch/Alternanthera lilacina.jpg', 'public/images/plants-bunch/alternanthera-lilacina-bunch.jpg'],
  ['Photos/Plants Bunch/Hygrophila Balsamica.jpg', 'public/images/plants-bunch/hygrophila-balsamica-bunch.jpg'],
  ['Photos/Plants Bunch/Bacopa salzmanii Purple.jpg', 'public/images/plants-bunch/bacopa-salzmannii-purple-bunch.jpg'],
  ['Photos/Plants Bunch/Hygrophila cordata Red.jpg', 'public/images/plants-bunch/hygrophila-cordata-red-bunch.jpg'],
  ["Photos/Plants Bunch/Hygrophila 'Parawitota'.jpg", 'public/images/plants-bunch/hygrophila-parawitota-bunch.jpg'],
  ['Photos/Plants Bunch/Bacopa caroliniana Yellow flame.jpg', 'public/images/plants-bunch/bacopa-caroliniana-yellow-flame-bunch.jpg'],
  ['Photos/Plants Bunch/Myriophyllum mattogrossene.jpg', 'public/images/plants-bunch/myriophyllum-mattogrossense-bunch.jpg'],
  ['Photos/Plants Bunch/Ludwigia inclinata.jpg', 'public/images/plants-bunch/ludwigia-inclinata-bunch.jpg'],
  ['Photos/Plants Bunch/Rotala mexicana.jpg', 'public/images/plants-bunch/rotala-mexicana-bunch.jpg'],
  ['Photos/Plants Bunch/Alternanthera reineckii.jpg', 'public/images/plants-bunch/alternanthera-reineckii-bunch.jpg'],

  // POTTED PLANTS (29)
  ['Photos/Potted Plants/Blyxa aubertii.jpg', 'public/images/potted-plants/blyxa-aubertii.jpg'],
  ['Photos/Potted Plants/Nymphaea micrantha.jpg', 'public/images/potted-plants/nymphaea-micrantha.jpg'],
  ['Photos/Potted Plants/Bacopa caroliniana.jpg', 'public/images/potted-plants/bacopa-caroliniana.jpg'],
  ['Photos/Potted Plants/Cabomba pulcherrima.jpg', 'public/images/potted-plants/cabomba-pulcherrima.jpg'],
  ['Photos/Potted Plants/Nomaphila stricta.jpg', 'public/images/potted-plants/nomaphila-stricta.jpg'],
  ['Photos/Potted Plants/Limnophila sessiliflora.jpg', 'public/images/potted-plants/limnophila-sessiliflora.jpg'],
  ['Photos/Potted Plants/Vallisneria spiralis.jpg', 'public/images/potted-plants/vallisneria-spiralis.jpg'],
  ['Photos/Potted Plants/Cabomba caroliniana.jpg', 'public/images/potted-plants/cabomba-caroliniana.jpg'],
  ['Photos/Potted Plants/Cabomba piahueyensis.jpg', 'public/images/potted-plants/cabomba-piauhyensis.jpg'],
  ['Photos/Potted Plants/Aponogeton natans.jpg', 'public/images/potted-plants/aponogeton-natans.jpg'],
  ["Photos/Potted Plants/Rotala macrandra 'Yellow leaf'.jpg", 'public/images/potted-plants/rotala-macrandra-yellow-leaf.jpg'],
  ['Photos/Potted Plants/Polygonum pedunculare.jpg', 'public/images/potted-plants/polygonum-pedunculare.jpg'],
  ['Photos/Potted Plants/Limnophila aromaticoides.jpg', 'public/images/potted-plants/limnophila-aromaticoides.jpg'],
  ['Photos/Potted Plants/Hygrophila polisperma.jpg', 'public/images/potted-plants/hygrophila-polysperma.jpg'],
  ["Photos/Potted Plants/Bacopa crenata 'variegated.jpg", 'public/images/potted-plants/bacopa-crenata-variegated.jpg'],
  ['Photos/Potted Plants/Bacopa madagascariensis.jpg', 'public/images/potted-plants/bacopa-madagascariensis.jpg'],
  ['Photos/Potted Plants/Ammania gracilis.jpg', 'public/images/potted-plants/ammannia-gracilis.jpg'],
  ['Photos/Potted Plants/Myriophyllum tuberculatum.jpg', 'public/images/potted-plants/myriophyllum-tuberculatum.jpg'],
  ['Photos/Potted Plants/Limnophila aromatica.jpg', 'public/images/potted-plants/limnophila-aromatica.jpg'],
  ['Photos/Potted Plants/Alternanthera reineckii.jpg', 'public/images/potted-plants/alternanthera-reineckii.jpg'],
  ['Photos/Potted Plants/Mayaca sellowiniana.jpg', 'public/images/potted-plants/mayaca-sellowiana.jpg'],
  ["Photos/Potted Plants/Echinodorus parvifolius 'Tropica'.jpg", 'public/images/potted-plants/echinodorus-parviflorus-tropica.jpg'],
  ['Photos/Potted Plants/Echinodorus subalatus.jpg', 'public/images/potted-plants/echinodorus-subalatus.jpg'],
  ['Photos/Potted Plants/Vallisneria gigantea.jpg', 'public/images/potted-plants/vallisneria-gigantea.jpg'],
  ['Photos/Potted Plants/Nomaphila siamensis.jpg', 'public/images/potted-plants/nomaphila-siamensis.jpg'],
  ["Photos/Potted Plants/Tonina species 'Belem'.jpg", 'public/images/potted-plants/tonina-belem.jpg'],
  ['Photos/Potted Plants/Hydrocotyle leucocephala.jpg', 'public/images/potted-plants/hydrocotyle-leucocephala.jpg'],
  ['Photos/Potted Plants/Eustralis stellata.jpg', 'public/images/potted-plants/eustralis-stellata.jpg'],
  ['Photos/Potted Plants/Cabomba aquatica.jpg', 'public/images/potted-plants/cabomba-aquatica.jpg'],

  // TISSUE CULTURE (9)
  ['Photos/Tissueculture cups/Alternanathera reinekii mini.jpeg', 'public/images/tissue-culture/alternanthera-reineckii-mini-cup.jpg'],
  ['Photos/Tissueculture cups/Anubias barteri broad leaf.jpeg', 'public/images/tissue-culture/anubias-barteri-broad-leaf-cup.jpg'],
  ["Photos/Tissueculture cups/Micranthemum callitrichoides 'Cuba'.jpeg", 'public/images/tissue-culture/micranthemum-callitrichoides-cuba-cup.jpg'],
  ['Photos/Tissueculture cups/Lobelia cardinelis small leaf.jpeg', 'public/images/tissue-culture/lobelia-cardinalis-small-leaf-cup.jpg'],
  ['Photos/Tissueculture cups/Eleocharis acicularis mini.jpeg', 'public/images/tissue-culture/eleocharis-acicularis-mini-cup.jpg'],
  ['Photos/Tissueculture cups/Rotala macrandra big leaf.jpeg', 'public/images/tissue-culture/rotala-macrandra-big-leaf-cup.jpg'],
  ['Photos/Tissueculture cups/Glossotigma elatinoides.jpg', 'public/images/tissue-culture/glossostigma-elatinoides-cup.jpg'],
  ['Photos/Tissueculture cups/Hydrocotyle tripartia Japan.jpeg', 'public/images/tissue-culture/hydrocotyle-tripartita-japan-cup.jpg'],
  ['Photos/Tissueculture cups/Hygrophyla difformis.jpeg', 'public/images/tissue-culture/hygrophila-difformis-cup.jpg'],

  // MANUAL VERIFICATION (kept aside, unpublished)
  ['Photos/Plants Bunch/Hygrophila Stricta.jpg', 'public/images/manual-verification/hygrophila-stricta-bunch.jpg'],
  ['Photos/Plants Bunch/Ludwigia palustris Super red.jpg', 'public/images/manual-verification/ludwigia-palustris-super-red-bunch.jpg'],
  ["Photos/Potted Plants/Eustralis spe. 'Brown leaf'.jpg", 'public/images/manual-verification/eustralis-brown-leaf-potted.jpg'],
  ["Photos/Potted Plants/Limnophila aromaticoides 'Colour'.jpg", 'public/images/manual-verification/limnophila-aromaticoides-colour-potted.jpg'],
  ['Photos/Potted Plants/Ludwegia repens.jpg', 'public/images/manual-verification/ludwegia-repens-potted.jpg'],
  ['Photos/Potted Plants/Ludwegia repens - Pot.jpg', 'public/images/manual-verification/ludwegia-repens-pot-potted.jpg'],
  ['Photos/Potted Plants/Mayaca fluviatilis.jpg', 'public/images/manual-verification/mayaca-fluviatilis-potted.jpg'],
  ["Photos/Potted Plants/Nomaphila corymbosa 'Green leaf'.jpg", 'public/images/manual-verification/nomaphila-corymbosa-green-leaf-potted.jpg'],
  ['Photos/Tissueculture cups/Ludwigia glandulosa.jpg', 'public/images/manual-verification/ludwigia-glandulosa-cup.jpg'],
];

for (const [src, dest] of verifiedCopies) {
  if (!fs.existsSync(src)) throw new Error('Missing original source: ' + src);
  fs.copyFileSync(src, dest);
  if (fs.statSync(src).size !== fs.statSync(dest).size) {
    throw new Error('Copy byte-size mismatch: ' + src);
  }
}

console.log('Copied & verified', verifiedCopies.length, 'original photos.');
console.log('public/images/plants-bunch count:', fs.readdirSync('public/images/plants-bunch').length);
console.log('public/images/potted-plants count:', fs.readdirSync('public/images/potted-plants').length);
console.log('public/images/tissue-culture count:', fs.readdirSync('public/images/tissue-culture').length);
console.log('public/images/manual-verification count:', fs.readdirSync('public/images/manual-verification').length);

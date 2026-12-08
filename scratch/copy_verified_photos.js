const fs = require('fs');
const path = require('path');

const copies = [
  // Plants Bunch (12)
  ['Photos/Plants Bunch/Alternanthera lilacina.jpg', 'public/images/plants-bunch/alternanthera-lilacina-bunch.jpg'],
  ['Photos/Plants Bunch/Hygrophila Balsamica.jpg', 'public/images/plants-bunch/hygrophila-balsamica-bunch.jpg'],
  ['Photos/Plants Bunch/Bacopa salzmanii Purple.jpg', 'public/images/plants-bunch/bacopa-salzmannii-purple-bunch.jpg'],
  ['Photos/Plants Bunch/Hygrophila cordata Red.jpg', 'public/images/plants-bunch/hygrophila-cordata-red-bunch.jpg'],
  ["Photos/Plants Bunch/Hygrophila 'Parawitota'.jpg", 'public/images/plants-bunch/hygrophila-parawitota-bunch.jpg'],
  ['Photos/Plants Bunch/Bacopa caroliniana Yellow flame.jpg', 'public/images/plants-bunch/bacopa-caroliniana-yellow-flame-bunch.jpg'],
  ['Photos/Plants Bunch/Ludwigia palustris Super red.jpg', 'public/images/plants-bunch/ludwigia-palustris-super-red-bunch.jpg'],
  ['Photos/Plants Bunch/Myriophyllum mattogrossene.jpg', 'public/images/plants-bunch/myriophyllum-mattogrossense-bunch.jpg'],
  ['Photos/Plants Bunch/Ludwigia inclinata.jpg', 'public/images/plants-bunch/ludwigia-inclinata-bunch.jpg'],
  ['Photos/Plants Bunch/Rotala mexicana.jpg', 'public/images/plants-bunch/rotala-mexicana-bunch.jpg'],
  ['Photos/Plants Bunch/Alternanthera reineckii.jpg', 'public/images/plants-bunch/alternanthera-reineckii-bunch.jpg'],
  ['Photos/Plants Bunch/Hygrophila Stricta.jpg', 'public/images/plants-bunch/hygrophila-stricta-bunch.jpg'],

  // Potted Plants (33 verified aquatic)
  ['Photos/Potted Plants/Blyxa aubertii.jpg', 'public/images/potted-plants/blyxa-aubertii.jpg'],
  ['Photos/Potted Plants/Nymphaea micrantha.jpg', 'public/images/potted-plants/nymphaea-micrantha.jpg'],
  ['Photos/Potted Plants/Bacopa caroliniana.jpg', 'public/images/potted-plants/bacopa-caroliniana.jpg'],
  ['Photos/Potted Plants/Mayaca fluviatilis.jpg', 'public/images/potted-plants/mayaca-fluviatilis.jpg'],
  ['Photos/Potted Plants/Ludwegia repens.jpg', 'public/images/potted-plants/ludwigia-repens-rubin.jpg'],
  ['Photos/Potted Plants/Limnophila sessiliflora.jpg', 'public/images/potted-plants/limnophila-sessiliflora.jpg'],
  ['Photos/Potted Plants/Vallisneria spiralis.jpg', 'public/images/potted-plants/vallisneria-spiralis.jpg'],
  ["Photos/Potted Plants/Eustralis spe. 'Brown leaf'.jpg", 'public/images/potted-plants/eustralis-brown-leaf.jpg'],
  ['Photos/Potted Plants/Cabomba caroliniana.jpg', 'public/images/potted-plants/cabomba-caroliniana.jpg'],
  ['Photos/Potted Plants/Cabomba piahueyensis.jpg', 'public/images/potted-plants/cabomba-piauhyensis.jpg'],
  ['Photos/Potted Plants/Aponogeton natans.jpg', 'public/images/potted-plants/aponogeton-natans.jpg'],
  ["Photos/Potted Plants/Rotala macrandra 'Yellow leaf'.jpg", 'public/images/potted-plants/rotala-macrandra-yellow-leaf.jpg'],
  ['Photos/Potted Plants/Limnophila aromaticoides.jpg', 'public/images/potted-plants/limnophila-aromaticoides.jpg'],
  ['Photos/Potted Plants/Polygonum pedunculare.jpg', 'public/images/potted-plants/polygonum-pedunculare.jpg'],
  ['Photos/Potted Plants/Bacopa madagascariensis.jpg', 'public/images/potted-plants/bacopa-madagascariensis.jpg'],
  ['Photos/Potted Plants/Hygrophila polisperma.jpg', 'public/images/potted-plants/hygrophila-polysperma.jpg'],
  ["Photos/Potted Plants/Nomaphila corymbosa 'Green leaf'.jpg", 'public/images/potted-plants/nomaphila-corymbosa-green-leaf.jpg'],
  ['Photos/Potted Plants/Cabomba pulcherrima.jpg', 'public/images/potted-plants/cabomba-pulcherrima.jpg'],
  ["Photos/Potted Plants/Limnophila aromaticoides 'Colour'.jpg", 'public/images/potted-plants/limnophila-aromaticoides-colour.jpg'],
  ['Photos/Potted Plants/Ammania gracilis.jpg', 'public/images/potted-plants/ammannia-gracilis.jpg'],
  ['Photos/Potted Plants/Myriophyllum tuberculatum.jpg', 'public/images/potted-plants/myriophyllum-tuberculatum.jpg'],
  ['Photos/Potted Plants/Limnophila aromatica.jpg', 'public/images/potted-plants/limnophila-aromatica.jpg'],
  ['Photos/Potted Plants/Alternanthera reineckii.jpg', 'public/images/potted-plants/alternanthera-reineckii.jpg'],
  ['Photos/Potted Plants/Mayaca sellowiniana.jpg', 'public/images/potted-plants/mayaca-sellowiana.jpg'],
  ['Photos/Potted Plants/Nomaphila stricta.jpg', 'public/images/potted-plants/nomaphila-stricta.jpg'],
  ['Photos/Potted Plants/Echinodorus subalatus.jpg', 'public/images/potted-plants/echinodorus-subalatus.jpg'],
  ["Photos/Potted Plants/Echinodorus parvifolius 'Tropica'.jpg", 'public/images/potted-plants/echinodorus-parviflorus-tropica.jpg'],
  ['Photos/Potted Plants/Vallisneria gigantea.jpg', 'public/images/potted-plants/vallisneria-gigantea.jpg'],
  ['Photos/Potted Plants/Nomaphila siamensis.jpg', 'public/images/potted-plants/nomaphila-siamensis.jpg'],
  ["Photos/Potted Plants/Tonina species 'Belem'.jpg", 'public/images/potted-plants/tonina-belem.jpg'],
  ["Photos/Potted Plants/Bacopa crenata 'variegated.jpg", 'public/images/potted-plants/bacopa-crenata-variegated.jpg'],
  ['Photos/Potted Plants/Hydrocotyle leucocephala.jpg', 'public/images/potted-plants/hydrocotyle-leucocephala.jpg'],
  ['Photos/Potted Plants/Eustralis stellata.jpg', 'public/images/potted-plants/eustralis-stellata.jpg'],

  // Tissue Culture Cups (10)
  ['Photos/Tissueculture cups/Alternanathera reinekii mini.jpeg', 'public/images/tissue-culture/alternanthera-reineckii-mini-cup.jpg'],
  ['Photos/Tissueculture cups/Anubias barteri broad leaf.jpeg', 'public/images/tissue-culture/anubias-barteri-broad-leaf-cup.jpg'],
  ["Photos/Tissueculture cups/Micranthemum callitrichoides 'Cuba'.jpeg", 'public/images/tissue-culture/micranthemum-callitrichoides-cuba-cup.jpg'],
  ['Photos/Tissueculture cups/Ludwigia glandulosa.jpg', 'public/images/tissue-culture/ludwigia-glandulosa-cup.jpg'],
  ['Photos/Tissueculture cups/Lobelia cardinelis small leaf.jpeg', 'public/images/tissue-culture/lobelia-cardinalis-small-leaf-cup.jpg'],
  ['Photos/Tissueculture cups/Eleocharis acicularis mini.jpeg', 'public/images/tissue-culture/eleocharis-acicularis-mini-cup.jpg'],
  ['Photos/Tissueculture cups/Rotala macrandra big leaf.jpeg', 'public/images/tissue-culture/rotala-macrandra-big-leaf-cup.jpg'],
  ['Photos/Tissueculture cups/Glossotigma elatinoides.jpg', 'public/images/tissue-culture/glossostigma-elatinoides-cup.jpg'],
  ['Photos/Tissueculture cups/Hydrocotyle tripartia Japan.jpeg', 'public/images/tissue-culture/hydrocotyle-tripartita-japan-cup.jpg'],
  ['Photos/Tissueculture cups/Hygrophyla difformis.jpeg', 'public/images/tissue-culture/hygrophila-difformis-cup.jpg'],
];

let count = 0;
for (const [src, dest] of copies) {
  if (!fs.existsSync(src)) {
    throw new Error('Missing source: ' + src);
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  const stat = fs.statSync(dest);
  if (stat.size === 0) throw new Error('Empty dest: ' + dest);
  count++;
}
console.log('Successfully copied ' + count + ' verified photos.');

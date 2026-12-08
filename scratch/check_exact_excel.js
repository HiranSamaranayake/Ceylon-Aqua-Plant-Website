const fs = require('fs');
const dump = fs.readFileSync('scratch/excel_dump.txt', 'utf8').split(/\r?\n/);

const excelRows = [];
for (const line of dump) {
  const m = line.match(/^A(\d+):([^|]*)\|\s*B\d+:([^|]*)\|\s*C\d+:([^|]*)\|\s*D\d+:(.*)$/);
  if (m && !m[2].includes('Plant') && !m[2].includes('Nr')) {
    excelRows.push({
      row: Number(m[1]),
      nr: m[2].trim(),
      code: m[3].trim(),
      sci: m[4].trim(),
      common: m[5].trim(),
    });
  }
}

const checks = [
  // Plants Bunch
  ['Bunch', 'Alternanthera lilacina.jpg', 'Alternanthera lilacina'],
  ['Bunch', 'Alternanthera reineckii.jpg', 'Alternanthera reineckii'],
  ['Bunch', 'Bacopa caroliniana Yellow flame.jpg', 'Yellow flame'],
  ['Bunch', 'Bacopa salzmanii Purple.jpg', 'Bacopa salzmannii'],
  ['Bunch', "Hygrophila 'Parawitota'.jpg", 'Parawitota'],
  ['Bunch', 'Hygrophila Balsamica.jpg', 'Hygrophila balsamica'],
  ['Bunch', 'Hygrophila cordata Red.jpg', 'Hygrophila cordata'],
  ['Bunch', 'Hygrophila Stricta.jpg', 'stricta'],
  ['Bunch', 'Ludwigia inclinata.jpg', 'inclinata'],
  ['Bunch', 'Ludwigia palustris Super red.jpg', 'Super Red'],
  ['Bunch', 'Myriophyllum mattogrossene.jpg', 'mattogrossene'],
  ['Bunch', 'Rotala mexicana.jpg', 'Rotala mexicana'],

  // Potted Plants
  ['Potted', 'Alternanthera reineckii.jpg', 'Alternanthera reineckii'],
  ['Potted', 'Ammania gracilis.jpg', 'Ammania gracilis'],
  ['Potted', 'Aponogeton natans.jpg', 'Aponogeton natans'],
  ['Potted', 'Bacopa caroliniana.jpg', 'Bacopa caroliniana'],
  ['Potted', "Bacopa crenata 'variegated.jpg", 'Bacopa crenata'],
  ['Potted', 'Bacopa madagascariensis.jpg', 'Bacopa madagascari'],
  ['Potted', 'Blyxa aubertii.jpg', 'Blyxa aubertii'],
  ['Potted', 'Cabomba aquatica.jpg', 'Cabomba aquatica'],
  ['Potted', 'Cabomba caroliniana.jpg', 'Cabomba caroliniana'],
  ['Potted', 'Cabomba piahueyensis.jpg', 'Cabomba piauhyensis'],
  ['Potted', 'Cabomba pulcherrima.jpg', 'Cabomba pulcherrima'],
  ['Potted', "Echinodorus parvifolius 'Tropica'.jpg", 'Tropica'],
  ['Potted', 'Echinodorus subalatus.jpg', 'Echinodorus subalatus'],
  ['Potted', "Eustralis spe. 'Brown leaf'.jpg", 'Eustralis'],
  ['Potted', 'Eustralis stellata.jpg', 'Eustralis stellata'],
  ['Potted', 'Hydrocotyle leucocephala.jpg', 'Hydrocotyle leucocephala'],
  ['Potted', 'Hygrophila polisperma.jpg', 'Hygrophila polisperma'],
  ['Potted', 'Limnophila aromatica.jpg', 'Limnophila aromatica'],
  ['Potted', "Limnophila aromaticoides 'Colour'.jpg", 'Limnophila aromaticoides'],
  ['Potted', 'Limnophila aromaticoides.jpg', 'Limnophila aromaticoides'],
  ['Potted', 'Limnophila sessiliflora.jpg', 'Limnophila sessiliflora'],
  ['Potted', 'Ludwegia repens - Pot.jpg', 'Ludwegia repens'],
  ['Potted', 'Ludwegia repens.jpg', 'Ludwegia repens'],
  ['Potted', 'Mayaca fluviatilis.jpg', 'Mayaca'],
  ['Potted', 'Mayaca sellowiniana.jpg', 'Mayaca'],
  ['Potted', 'Myriophyllum tuberculatum.jpg', 'Myriophyllum tuberculatum'],
  ['Potted', "Nomaphila corymbosa 'Green leaf'.jpg", 'Nomaphila'],
  ['Potted', 'Nomaphila siamensis - Pot.jpg', 'Nomaphila siamensis'],
  ['Potted', 'Nomaphila siamensis.jpg', 'Nomaphila siamensis'],
  ['Potted', 'Nomaphila stricta.jpg', 'Nomaphila stricta'],
  ['Potted', 'Nymphaea micrantha.jpg', 'Nymphaea micrantha'],
  ['Potted', 'Polygonum pedunculare.jpg', 'Polygonum pedunculare'],
  ['Potted', "Rotala macrandra 'Yellow leaf'.jpg", 'Rotala macrandra'],
  ['Potted', "Tonina species 'Belem'.jpg", 'Belem'],
  ['Potted', 'Vallisneria gigantea.jpg', 'Vallisneria gigantea'],
  ['Potted', 'Vallisneria spiralis.jpg', 'Vallisneria spiralis'],

  // Tissue Culture
  ['TC', 'Alternanathera reinekii mini.jpeg', 'Mini'],
  ['TC', 'Anubias barteri broad leaf.jpeg', 'Broad leaf'],
  ['TC', 'Eleocharis acicularis mini.jpeg', 'acicularius mini'],
  ['TC', 'Glossotigma elatinoides.jpg', 'Glossostigma'],
  ['TC', 'Hydrocotyle tripartia Japan.jpeg', 'Hydrocotyle tripartita'],
  ['TC', 'Hygrophyla difformis.jpeg', 'Hygrophila difformis'],
  ['TC', 'Lobelia cardinelis small leaf.jpeg', 'Small leaf'],
  ['TC', 'Ludwigia glandulosa.jpg', 'glandulosa'],
  ['TC', "Micranthemum callitrichoides 'Cuba'.jpeg", 'Cuba'],
  ['TC', 'Rotala macrandra big leaf.jpeg', 'Rotala macrandra'],

  // Pond
  ['Pond', 'asian-water-grass-hygroryza-aristata.jpg', 'aristata'],
  ['Pond', 'water-primrose-ludwigia-adscendens.jpg', 'helminthor'],
  ['Pond', 'mosaic-flower-ludwigia-sedioides.jpg', 'sedioides'],
  ['Pond', 'floating-water-fern-salvinia-auriculata.jpg', 'Salvinia'],
  ['Pond', 'asian-hooded-fern-salvinia-cucullata.jpg', 'Salvinia'],
  ['Pond', 'hornwort-ceratophyllum-demersum.jpg', 'Ceratophyllum'],
  ['Pond', 'water-chestnut-trapa-natans.jpg', 'Trapa'],
  ['Pond', 'water-lettuce-pistia-stratiotes.jpg', 'Pistia'],
  ['Pond', 'water-mimosa-neptunia-oleracea.jpg', 'Mimosa'],
];

for (const [cat, file, q] of checks) {
  const hits = excelRows.filter(r => (r.sci + ' ' + r.common).toLowerCase().includes(q.toLowerCase()));
  console.log(`\n[${cat}] ${file} (query="${q}"):`);
  if (hits.length === 0) console.log('  NO EXCEL MATCH');
  for (const h of hits) {
    console.log(`  Row ${h.row} | ${h.code} | Sci: "${h.sci}" | Common: "${h.common}"`);
  }
}

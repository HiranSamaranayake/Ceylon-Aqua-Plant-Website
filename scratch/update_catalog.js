const fs = require('fs');

const CAT_BUNCH = 'c1000000-0000-0000-0000-000000000001';
const CAT_POTTED = 'c1000000-0000-0000-0000-000000000002';
const CAT_POND = 'c1000000-0000-0000-0000-000000000003';
const CAT_TERRARIUM = 'c1000000-0000-0000-0000-000000000004';
const CAT_TC = 'c1000000-0000-0000-0000-000000000005';
const CAT_PRODUCTION = 'c1000000-0000-0000-0000-000000000007';

function makePlant({
  id,
  category_id,
  slug,
  name,
  scientific_name,
  main_image_url,
  short_description,
  full_description,
  origin,
  growth_rate,
  plant_height,
  light_demand,
  co2_requirement,
  temperature_range,
  placement,
  care_instructions,
  is_featured = false,
  is_published = true,
}) {
  return {
    id,
    category_id,
    slug,
    name,
    scientific_name,
    short_description,
    full_description: full_description || short_description,
    main_image_url,
    origin: origin || 'Tropical Asia / Sri Lanka',
    growth_rate: growth_rate || 'Medium',
    plant_height: plant_height || '15 - 35 cm',
    light_demand: light_demand || 'Medium',
    co2_requirement: co2_requirement || 'Optional',
    temperature_range: temperature_range || '20 - 28 °C',
    placement: placement || 'Midground to Background',
    care_instructions:
      care_instructions ||
      'Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.',
    is_featured,
    is_published,
    seo_title: `${name} | Ceylon Aquatic Plants`,
    seo_description: `${name} (${scientific_name}) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.`,
  };
}

function sortByCommonName(list) {
  return [...list].sort((a, b) =>
    a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })
  );
}

function sortByNormalName(list) {
  return [...list].sort((a, b) =>
    (a.scientific_name || a.name).localeCompare(b.scientific_name || b.name, 'en', {
      sensitivity: 'base',
    })
  );
}

// 1. PLANTS BUNCH (10 Verified Exact Excel Matches + 2 Needs Manual Verification)
const bunchPlants = sortByCommonName([
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000031',
    category_id: CAT_BUNCH,
    slug: 'alternanthera-lilacina-bunch',
    name: "Alternanthera 'Lila'",
    scientific_name: 'Alternanthera lilacina',
    main_image_url: '/images/plants-bunch/alternanthera-lilacina-bunch.jpg',
    short_description:
      'Broad opposite leaves with vibrant lilac-magenta undersides and rich olive-burgundy upper foliage.',
    full_description:
      'Alternanthera lilacina is a striking stem bunch plant prized for its contrasting magenta-violet undersides and hardy growth. Under moderate to high lighting, the stems form lush colorful focal clusters in midground and background layouts.',
    origin: 'South America',
    growth_rate: 'Medium',
    plant_height: '20 - 40 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '20 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Maintain iron and potassium levels to preserve rich violet undersides. Replant trimmed tops directly into substrate.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000035',
    category_id: CAT_BUNCH,
    slug: 'hygrophila-balsamica-bunch',
    name: 'Aromatic swampweed',
    scientific_name: 'Hygrophila balsamica',
    main_image_url: '/images/plants-bunch/hygrophila-balsamica-bunch.jpg',
    short_description:
      'Deeply pinnatifid feathery bright green foliage on sturdy upright stems creating dramatic texture.',
    full_description:
      'Hygrophila balsamica produces finely serrated, aromatic needle-like submerged leaves along robust green stems. Ideal for creating airy, lacy background backdrops in planted aquariums.',
    origin: 'South & Southeast Asia',
    growth_rate: 'Fast',
    plant_height: '25 - 50 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Optional',
    temperature_range: '22 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Thrives in submerged aquariums with ample light and nutrient dosing. Prune tops regularly to prevent shading lower leaves.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000001',
    category_id: CAT_BUNCH,
    slug: 'bacopa-salzmannii-purple-bunch',
    name: 'Bacopa sp. Araguaia',
    scientific_name: "Bacopa salzmannii 'Purple'",
    main_image_url: '/images/plants-bunch/bacopa-salzmannii-purple-bunch.jpg',
    short_description:
      'Rare deep burgundy-purple stems and rounded opposite leaves adding rich dark contrast.',
    full_description:
      "Bacopa salzmannii 'Purple' (Bacopa sp. Araguaia) is a prized stem cultivar distinguished by its sturdy plum-colored stems and thick opposite rounded leaves that flush deep wine-purple under strong illumination.",
    origin: 'South America (Araguaia Basin)',
    growth_rate: 'Slow to Medium',
    plant_height: '15 - 35 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '20 - 28 °C',
    placement: 'Midground',
    care_instructions:
      'Benefits from CO2 injection and iron supplementation for deep burgundy tones. Easy to propagate by stem cuttings.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000034',
    category_id: CAT_BUNCH,
    slug: 'hygrophila-cordata-red-bunch',
    name: 'Gangster red plant',
    scientific_name: "Hygrophila cordata 'Red'",
    main_image_url: '/images/plants-bunch/hygrophila-cordata-red-bunch.jpg',
    short_description:
      'Elongated lance-shaped bronze-red leaves with bright contrasting central midribs.',
    full_description:
      "Hygrophila cordata 'Red' develops upright stems clad in narrow pointed leaves that shift from olive-green to warm bronze and crimson under good aquarium light.",
    origin: 'Southeast Asia',
    growth_rate: 'Medium to Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Adaptable to a wide range of water hardness levels. Trim tops periodically to promote denser branching.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000036',
    category_id: CAT_BUNCH,
    slug: 'hygrophila-parawitota-bunch',
    name: 'Hygrophila corymbosa',
    scientific_name: "Hygrophila corymbosa 'Parawitota'",
    main_image_url: '/images/plants-bunch/hygrophila-parawitota-bunch.jpg',
    short_description:
      'Hardy lush emerald-green elliptical leaves bundled with strong healthy white root development.',
    full_description:
      "Cultivated in Sri Lankan sun-drenched basins, Hygrophila corymbosa 'Parawitota' is a resilient stem plant offering vibrant bright green foliage and rapid nutrient uptake.",
    origin: 'Sri Lanka / Southeast Asia',
    growth_rate: 'Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Ideal for beginners and low-tech planted aquariums. Plant bunch stems spaced slightly apart for root aeration.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000033',
    category_id: CAT_BUNCH,
    slug: 'bacopa-caroliniana-yellow-flame-bunch',
    name: 'Lemon bacopa',
    scientific_name: "Bacopa caroliniana 'Yellow flame'",
    main_image_url: '/images/plants-bunch/bacopa-caroliniana-yellow-flame-bunch.jpg',
    short_description:
      'Thick aromatic stems with fleshy golden-olive to yellow-blushed opposite rounded leaves.',
    full_description:
      "Bacopa caroliniana 'Yellow flame' features upright stems bearing paired, thick leaves that shimmer warm chartreuse and amber-gold near the surface. Very durable and easy to grow.",
    origin: 'North America',
    growth_rate: 'Slow to Medium',
    plant_height: '15 - 35 cm',
    light_demand: 'Medium',
    co2_requirement: 'Optional',
    temperature_range: '18 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Very forgiving stem plant; thrives with basic liquid nutrients and moderate illumination.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000039',
    category_id: CAT_BUNCH,
    slug: 'myriophyllum-mattogrossense-bunch',
    name: 'Mattogrosso milfoil',
    scientific_name: 'Myriophyllum mattogrossene',
    main_image_url: '/images/plants-bunch/myriophyllum-mattogrossense-bunch.jpg',
    short_description:
      'Fine feathery emerald-green whorled foliage forming soft textured clouds in the background.',
    full_description:
      'Myriophyllum mattogrossene grows rapidly into delicate, finely divided plumes of bright green leaves, offering excellent refuge for small fish and shrimp.',
    origin: 'South America (Mato Grosso)',
    growth_rate: 'Fast',
    plant_height: '25 - 50 cm',
    light_demand: 'Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Trim tall stems above mid-height and replant shoots to keep dense background foliage.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000038',
    category_id: CAT_BUNCH,
    slug: 'ludwigia-inclinata-bunch',
    name: 'primrose inclinata',
    scientific_name: 'Ludwegia inclinata',
    main_image_url: '/images/plants-bunch/ludwigia-inclinata-bunch.jpg',
    short_description:
      'Lustrous coppery-amber and reddish-orange lanceolate leaves on tall graceful stems.',
    full_description:
      'Ludwegia inclinata produces striking warm bronze-orange foliage with contrasting pale undersides, creating vibrant warm transitions in nature-style aquariums.',
    origin: 'Central & South America',
    growth_rate: 'Medium to Fast',
    plant_height: '25 - 45 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '22 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Requires soft to moderately soft water, regular micronutrients, and bright lighting for best color.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000040',
    category_id: CAT_BUNCH,
    slug: 'rotala-mexicana-bunch',
    name: 'Rotala mexicana',
    scientific_name: 'Rotala mexicana',
    main_image_url: '/images/plants-bunch/rotala-mexicana-bunch.jpg',
    short_description:
      'Fine whorled linear leaves shifting from fresh green below to vivid rose-pink apical crowns.',
    full_description:
      'Rotala mexicana features delicate narrow whorled leaves that develop soft pink and violet hues along upper stems when grown under strong tropical light.',
    origin: 'Central & South America',
    growth_rate: 'Medium to Fast',
    plant_height: '15 - 35 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '20 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Keep well-lit and dose iron and nitrate steadily for lush pink-tipped shoots.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000032',
    category_id: CAT_BUNCH,
    slug: 'alternanthera-reineckii-bunch',
    name: 'Scarlet Temple',
    scientific_name: 'Alternanthera reineckii',
    main_image_url: '/images/plants-bunch/alternanthera-reineckii-bunch.jpg',
    short_description:
      'Classic crimson and rose-pink lance-shaped stem plant creating bright vertical color accents.',
    full_description:
      'Alternanthera reineckii (Scarlet Temple) is an iconic red aquarium stem plant. Its slender pointed leaves exhibit intense scarlet tones under high illumination.',
    origin: 'South America',
    growth_rate: 'Medium',
    plant_height: '20 - 45 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '20 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Provide iron-rich liquid fertilizer and CO2 for optimal magenta coloration and compact internodes.',
  }),
  // Needs Manual Verification (kept unpublished to avoid guessing or duplicating names)
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000037',
    category_id: CAT_BUNCH,
    slug: 'hygrophila-stricta-bunch',
    name: 'Needs Manual Verification - Hygrophila Stricta',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/hygrophila-stricta-bunch.jpg',
    short_description:
      'Needs Manual Verification: photo filename Hygrophila Stricta.jpg has no separate Excel entry (Excel lists WP179 Nomaphila stricta / corymbosa stricta, already matched in Potted Plants).',
    origin: 'Southeast Asia',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000002',
    category_id: CAT_BUNCH,
    slug: 'ludwigia-palustris-super-red-bunch',
    name: 'Needs Manual Verification - Ludwigia palustris Super red',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/ludwigia-palustris-super-red-bunch.jpg',
    short_description:
      "Needs Manual Verification: photo filename Ludwigia palustris Super red.jpg could correspond to Excel WP265 (Ludwegia species 'Super Red'), WP157 (Ludwegia palustris), or WP296 (Ludwigia super Red Bonsai).",
    origin: 'North & Central America',
    is_featured: false,
    is_published: false,
  }),
]);

// 2. POTTED PLANTS (29 Verified Exact Excel Matches + 6 Needs Manual Verification)
const pottedPlants = sortByCommonName([
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000081',
    category_id: CAT_POTTED,
    slug: 'blyxa-aubertii-potted',
    name: 'Bamboo plant',
    scientific_name: 'Blyxa aubertii',
    main_image_url: '/images/potted-plants/blyxa-aubertii.jpg',
    short_description:
      'Graceful grass-like rosette with upright arching ribbon blades and delicate transverse striping.',
    full_description:
      'Blyxa aubertii forms a dense, tall fountain of translucent green narrow leaves in mineral wool pots, ideal for adding natural riverbed movement.',
    origin: 'Tropical Asia / Madagascar',
    growth_rate: 'Medium',
    plant_height: '20 - 45 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '22 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Benefits from nutrient-rich substrate or root tabs beneath the rosette.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000082',
    category_id: CAT_POTTED,
    slug: 'nymphaea-micrantha-potted',
    name: 'Blue star water lily',
    scientific_name: 'Nymphaea micrantha (Tri colour)',
    main_image_url: '/images/potted-plants/nymphaea-micrantha.jpg',
    short_description:
      'Striking potted aquatic lily with vibrant green leaves heavily mottled in deep burgundy blotches.',
    full_description:
      'Nymphaea micrantha (Tri colour) produces dramatic arrowhead-to-cordate underwater foliage speckled with crimson spots, serving as an eye-catching solitary centerpiece.',
    origin: 'West Africa',
    growth_rate: 'Medium',
    plant_height: '15 - 40 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Optional',
    temperature_range: '22 - 28 °C',
    placement: 'Midground / Centerpiece',
    care_instructions:
      'Insert root fertilizer tabs near the bulb/crown and trim floating runners if keeping foliage compact and submerged.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000054',
    category_id: CAT_POTTED,
    slug: 'bacopa-caroliniana-potted',
    name: 'Blue Water Hyssop',
    scientific_name: 'Bacopa caroliniana',
    main_image_url: '/images/potted-plants/bacopa-caroliniana.jpg',
    short_description:
      'Sturdy potted stems lined with thick, aromatic emerald rounded leaves for easy placement.',
    full_description:
      'Established in rockwool pots, Bacopa caroliniana is one of the easiest and hardiest stem plants for freshwater aquariums, producing neat vertical pillars of green foliage.',
    origin: 'North America',
    growth_rate: 'Slow to Medium',
    plant_height: '15 - 35 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Optional',
    temperature_range: '18 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Very undemanding. Thrives in low-tech aquariums without CO2 supplementation.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000089',
    category_id: CAT_POTTED,
    slug: 'cabomba-pulcherrima-potted',
    name: "Carolina fanwort 'Purple'",
    scientific_name: 'Cabomba pulcherrima',
    main_image_url: '/images/potted-plants/cabomba-pulcherrima.jpg',
    short_description:
      'Delicate feathery green fan foliage accented by warm bronze-purple crown tips.',
    full_description:
      'Cabomba pulcherrima develops intricate finely divided submerged leaves that acquire violet-bronze apical coloration under strong overhead illumination.',
    origin: 'Southeastern North America',
    growth_rate: 'Medium to Fast',
    plant_height: '25 - 45 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '20 - 27 °C',
    placement: 'Background',
    care_instructions:
      'Provide strong lighting and gentle water movement; avoid burying rockwool deeply over stem bases.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000095',
    category_id: CAT_POTTED,
    slug: 'nomaphila-stricta-potted',
    name: 'corymbosa stricta',
    scientific_name: 'Nomaphila stricta',
    main_image_url: '/images/potted-plants/nomaphila-stricta.jpg',
    short_description:
      'Strong upright stems with bold narrow-lanceolate emerald leaves and pale silver undersides.',
    full_description:
      'Nomaphila stricta delivers sturdy vertical architecture, clean emerald foliage, and reliable resilience in established planted tanks.',
    origin: 'Southeast Asia',
    growth_rate: 'Fast',
    plant_height: '25 - 50 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Pinch growing tips when stems reach height to promote multi-stemmed bushy growth.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000059',
    category_id: CAT_POTTED,
    slug: 'limnophila-sessiliflora-potted',
    name: 'Dwarf Ambulia',
    scientific_name: 'Limnophila sessiliflora',
    main_image_url: '/images/potted-plants/limnophila-sessiliflora.jpg',
    short_description:
      'Radiating pinwheel whorls of finely divided bright green leaves offering rapid water filtration.',
    full_description:
      'Limnophila sessiliflora produces symmetrical circular whorls of feathery bright green leaves, quickly absorbing excess aquarium nutrients while staying softer and easier than Cabomba.',
    origin: 'Southeast Asia / Sri Lanka',
    growth_rate: 'Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Excellent starter stem plant; closes its top whorls slightly at night as part of its natural rhythm.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000057',
    category_id: CAT_POTTED,
    slug: 'vallisneria-spiralis-potted',
    name: 'Eel weed',
    scientific_name: 'Vallisneria spiralis',
    main_image_url: '/images/potted-plants/vallisneria-spiralis.jpg',
    short_description:
      'Classic bright green ribbon-leaved background plant that propagates rapidly by runners.',
    full_description:
      'Vallisneria spiralis forms graceful vertical curtains of narrow emerald blades that sway naturally with filter currents.',
    origin: 'Southern Europe / Asia',
    growth_rate: 'Fast',
    plant_height: '30 - 60 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Low / Optional',
    temperature_range: '18 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Plant with the crown sitting just above substrate level; avoid liquid glutaraldehyde carbon products which may melt Vallisneria.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000061',
    category_id: CAT_POTTED,
    slug: 'cabomba-caroliniana-potted',
    name: 'Fanwort',
    scientific_name: 'Cabomba caroliniana',
    main_image_url: '/images/potted-plants/cabomba-caroliniana.jpg',
    short_description:
      'Delicate opposite feathery green fan-like leaves forming lush soft background thickets.',
    full_description:
      'Cabomba caroliniana is a classic oxygenating stem plant featuring finely divided opposite fan leaves that provide natural cover for small community fish and fry.',
    origin: 'North & South America',
    growth_rate: 'Fast',
    plant_height: '25 - 55 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Optional',
    temperature_range: '18 - 27 °C',
    placement: 'Background',
    care_instructions:
      'Ensure clean water free of suspended debris so fine fan leaves stay bright and healthy.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000060',
    category_id: CAT_POTTED,
    slug: 'cabomba-piauhyensis-potted',
    name: "Fanwort 'Red'",
    scientific_name: 'Cabomba piauhyensis',
    main_image_url: '/images/potted-plants/cabomba-piauhyensis.jpg',
    short_description:
      'Exquisite finely dissected fan leaves crowned with rich burgundy-crimson growing tips.',
    full_description:
      'Cabomba piauhyensis stands out for its delicate feathery fan structure flushed deep wine-red under intense aquarium illumination.',
    origin: 'South America',
    growth_rate: 'Medium to Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '22 - 28 °C',
    placement: 'Background Focal',
    care_instructions:
      'Requires bright lighting, soft acidic water, and CO2 supplementation to sustain vivid red tops.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000051',
    category_id: CAT_POTTED,
    slug: 'aponogeton-natans-potted',
    name: 'Floating Lace Plant',
    scientific_name: 'Aponogeton natans',
    main_image_url: '/images/potted-plants/aponogeton-natans.jpg',
    short_description:
      'Graceful tuberous rosette with slender petioles and wavy-margined oblong bright green leaves.',
    full_description:
      'Aponogeton natans is a native Sri Lankan and South Asian aquatic rosette producing both undulating submerged blades and long-petioled surface leaves.',
    origin: 'Sri Lanka / India',
    growth_rate: 'Medium to Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Enjoys nutrient-rich substrate and bright light; prune surface leaves if desired to encourage denser submerged rosettes.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000084',
    category_id: CAT_POTTED,
    slug: 'rotala-macrandra-yellow-leaf-potted',
    name: 'Giant Yellow Rotala',
    scientific_name: "Rotala macrandra 'Yellow'",
    main_image_url: '/images/potted-plants/rotala-macrandra-yellow-leaf.jpg',
    short_description:
      'Luminous chartreuse-yellow broad opposite leaves tipped with delicate coral-pink new growth.',
    full_description:
      "Rotala macrandra 'Yellow' offers rare golden-yellow foliage accented with soft rose apices, providing extraordinary sunlit contrast in Dutch and nature aquascapes.",
    origin: 'India (Cultivar)',
    growth_rate: 'Medium',
    plant_height: '20 - 40 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '22 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Maintain steady CO2 and balanced macro/micronutrients for large vibrant leaves.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000086',
    category_id: CAT_POTTED,
    slug: 'polygonum-pedunculare-potted',
    name: 'largeleaf jointweed',
    scientific_name: 'Polygonum pedunculare',
    main_image_url: '/images/potted-plants/polygonum-pedunculare.jpg',
    short_description:
      'Graceful jointed stems lined with alternate tapering bronze-green pointed leaves.',
    full_description:
      'Polygonum pedunculare features articulated stems with warm copper-tinted upper foliage, offering a distinctive Asian stream-bank silhouette.',
    origin: 'South & Southeast Asia',
    growth_rate: 'Medium to Fast',
    plant_height: '25 - 45 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Thrives in moderate to high light with rich substrate or liquid fertilization.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000085',
    category_id: CAT_POTTED,
    slug: 'limnophila-aromaticoides-potted',
    name: 'Limnophila aromaticoides',
    scientific_name: 'Limnophila aromaticoides',
    main_image_url: '/images/potted-plants/limnophila-aromaticoides.jpg',
    short_description:
      'Thick fresh green stems bearing neat whorls of serrated bright emerald lance leaves.',
    full_description:
      'Limnophila aromaticoides grows as compact, sturdy emerald stems with crisp toothed foliage, bringing bright green structural rhythm to midground groups.',
    origin: 'Southeast Asia',
    growth_rate: 'Medium',
    plant_height: '15 - 35 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '20 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Responsive to regular trimming; cut tops can be replanted for dense bush-like clusters.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000087',
    category_id: CAT_POTTED,
    slug: 'hygrophila-polysperma-potted',
    name: 'Miramar weed',
    scientific_name: 'Hygrophila polisperma',
    main_image_url: '/images/potted-plants/hygrophila-polysperma.jpg',
    short_description:
      'One of the hardiest fast-growing aquatic stem plants with bronze-tipped olive-green leaves.',
    full_description:
      'Hygrophila polisperma is celebrated for effortless growth and vigorous biological filtration. Under bright aquarium lighting, top leaves take on a warm golden-bronze blush.',
    origin: 'South & Southeast Asia',
    growth_rate: 'Very Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Optional',
    temperature_range: '18 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Ideal for newly established tanks to outcompete algae; prune regularly as stems reach the water surface.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000055',
    category_id: CAT_POTTED,
    slug: 'bacopa-crenata-variegated-potted',
    name: "Money wort 'Variegated'",
    scientific_name: "Bacopa crenata 'Variegated'",
    main_image_url: '/images/potted-plants/bacopa-crenata-variegated.jpg',
    short_description:
      'Bright green serrated leaves marbled with luminous golden-yellow variegation.',
    full_description:
      "Bacopa crenata 'Variegated' brightens planted layouts with mottled lemon-gold patterning across neat opposite serrated leaves.",
    origin: 'Tropical / Cultivar',
    growth_rate: 'Medium',
    plant_height: '15 - 30 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Midground',
    care_instructions:
      'Brighter lighting enhances gold variegation patterns across upper stems.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000056',
    category_id: CAT_POTTED,
    slug: 'bacopa-madagascariensis-potted',
    name: 'Pennell',
    scientific_name: 'Bacopa madagascarienesis',
    main_image_url: '/images/potted-plants/bacopa-madagascariensis.jpg',
    short_description:
      'Erect light-green stems with thick opposite oblong-spatulate leaves and compact habit.',
    full_description:
      'Bacopa madagascarienesis is an uncommon, structurally crisp Bacopa species whose upright pale green leaves hold a clean architectural posture.',
    origin: 'Madagascar',
    growth_rate: 'Slow to Medium',
    plant_height: '15 - 30 cm',
    light_demand: 'Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Midground',
    care_instructions:
      'Provide clean water and medium lighting; propagates readily from stem cuttings.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000091',
    category_id: CAT_POTTED,
    slug: 'ammannia-gracilis-potted',
    name: 'Red Ammania',
    scientific_name: 'Ammania gracilis',
    main_image_url: '/images/potted-plants/ammannia-gracilis.jpg',
    short_description:
      'Bold upright stems adorned with broad terracotta-orange to scarlet opposite leaves.',
    full_description:
      'Ammania gracilis is one of the largest and most striking red stem plants in aquascaping, radiating warm copper and cognac tones in background groupings.',
    origin: 'West Africa',
    growth_rate: 'Medium',
    plant_height: '25 - 50 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '22 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Demands strong light, CO2 injection, and steady iron/potassium levels.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000092',
    category_id: CAT_POTTED,
    slug: 'myriophyllum-tuberculatum-potted',
    name: 'Red watermilfoil',
    scientific_name: 'Myriophyllum tuberculatum',
    main_image_url: '/images/potted-plants/myriophyllum-tuberculatum.jpg',
    short_description:
      'Luminous rusty-orange to copper-red feathery needle whorls forming dramatic soft plumes.',
    full_description:
      'Myriophyllum tuberculatum brings both ultra-fine feathery texture and glowing orange-red coloration to high-light planted aquariums.',
    origin: 'South & Southeast Asia',
    growth_rate: 'Medium to Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '22 - 28 °C',
    placement: 'Background Focal',
    care_instructions:
      'Keep water clean of detritus and supply high light plus CO2 for bright red whorls.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000093',
    category_id: CAT_POTTED,
    slug: 'limnophila-aromatica-potted',
    name: 'Rice paddy herb',
    scientific_name: 'Limnophila aromatica',
    main_image_url: '/images/potted-plants/limnophila-aromatica.jpg',
    short_description:
      'Aromatic whorled narrow serrated stems with emerald lower foliage and deep violet-red tops.',
    full_description:
      'Limnophila aromatica is an iconic aquascaping stem plant valued for its sculptural whorls that flush magenta-purple along the upper portions under intense light.',
    origin: 'Southeast Asia',
    growth_rate: 'Medium',
    plant_height: '25 - 50 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '22 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Thrives with CO2, soft water, and low-to-moderate nitrates for maximum purple coloration.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000052',
    category_id: CAT_POTTED,
    slug: 'alternanthera-reineckii-potted',
    name: 'Scarlet Temple',
    scientific_name: 'Alternanthera reineckii',
    main_image_url: '/images/potted-plants/alternanthera-reineckii.jpg',
    short_description:
      'Established net-pot specimen featuring slender pointed stems with ruby-red leaf undersides.',
    full_description:
      'Rooted cleanly in inert mineral wool pots, Alternanthera reineckii adapts seamlessly to midground clusters, bringing vivid red contrast.',
    origin: 'South America',
    growth_rate: 'Medium',
    plant_height: '20 - 40 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '20 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Provide iron fertilization and trim stems regularly to keep lower leaves well-lit.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000094',
    category_id: CAT_POTTED,
    slug: 'mayaca-sellowiana-potted',
    name: 'Stream Bogmoss',
    scientific_name: 'Mayaca sellowiniana',
    main_image_url: '/images/potted-plants/mayaca-sellowiana.jpg',
    short_description:
      'Dense bushy plumes of soft needle-like emerald foliage with delicate warm tip highlights.',
    full_description:
      'Mayaca sellowiniana is a graceful soft-leaved stem plant forming tall, lush feathery curtains ideal for filling aquarium backgrounds softly.',
    origin: 'South America',
    growth_rate: 'Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '20 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Thrives in soft, slightly acidic water with iron supplementation.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000003',
    category_id: CAT_POTTED,
    slug: 'echinodorus-parviflorus-tropica-potted',
    name: "Sword 'Tropica'",
    scientific_name: "Echinodorus par. 'Tropica'",
    main_image_url: '/images/potted-plants/echinodorus-parviflorus-tropica.jpg',
    short_description:
      'Compact broad-leaved dwarf sword forming neat dark-veined rosettes in rockwool pots.',
    full_description:
      "Echinodorus par. 'Tropica' is prized for its compact size and wide, textured green leaves with pronounced veins, ideal for foreground-to-midground accents in smaller tanks.",
    origin: 'South America (Cultivar)',
    growth_rate: 'Slow to Medium',
    plant_height: '10 - 20 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Foreground to Midground',
    care_instructions:
      'Benefits from nutrient-rich substrate; stays pleasantly compact even under low-tech lighting.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000004',
    category_id: CAT_POTTED,
    slug: 'echinodorus-subalatus-potted',
    name: 'Sword subalatus',
    scientific_name: 'Echinodorus subalatus',
    main_image_url: '/images/potted-plants/echinodorus-subalatus.jpg',
    short_description:
      'Majestic solitary rosette sword with tall upright lance-shaped emerald blades.',
    full_description:
      'Echinodorus subalatus grows into an impressive structural centerpiece in medium and large aquariums, featuring strong petioles and broad bright green sword leaves.',
    origin: 'Central & South America',
    growth_rate: 'Medium',
    plant_height: '25 - 50 cm',
    light_demand: 'Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Background / Centerpiece',
    care_instructions:
      'Heavy root feeder; place root fertilizer tabs into substrate around the pot.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000096',
    category_id: CAT_POTTED,
    slug: 'vallisneria-gigantea-potted',
    name: 'Tape grass',
    scientific_name: 'Vallisneria gigantea',
    main_image_url: '/images/potted-plants/vallisneria-gigantea.jpg',
    short_description:
      'Broad, sturdy dark-olive to emerald ribbon blades tailored for tall aquarium backgrounds.',
    full_description:
      'Vallisneria gigantea forms dramatic tall ribbons that arch across the aquarium surface, ideal for large cichlid, discus, or biotope aquariums.',
    origin: 'Asia / Australia',
    growth_rate: 'Fast',
    plant_height: '40 - 90 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Optional',
    temperature_range: '18 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Very hardy in medium-hard water; keep crown uncovered when planting.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000097',
    category_id: CAT_POTTED,
    slug: 'nomaphila-siamensis-potted',
    name: 'Temple plant',
    scientific_name: 'Nomaphila siamensis',
    main_image_url: '/images/potted-plants/nomaphila-siamensis.jpg',
    short_description:
      'Dense bushy potted stems with tapered bright emerald leaves and rapid healthy growth.',
    full_description:
      'Nomaphila siamensis develops closely spaced internodes and long bright green leaves, making it effortless to shape into vibrant bushes.',
    origin: 'Thailand / Southeast Asia',
    growth_rate: 'Fast',
    plant_height: '20 - 40 cm',
    light_demand: 'Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Easy and fast-growing; trim regularly to maintain dense compact form.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000098',
    category_id: CAT_POTTED,
    slug: 'tonina-belem-potted',
    name: "Tonina 'Belem'",
    scientific_name: "Tonina spe. 'Belem'",
    main_image_url: '/images/potted-plants/tonina-belem.jpg',
    short_description:
      'Star-shaped spiraling bright green terminal rosettes for connoisseur soft-water aquascapes.',
    full_description:
      "Tonina spe. 'Belem' is a sought-after botanical rarity forming symmetrical palm-like crowns of vibrant lime-green linear leaves.",
    origin: 'Brazil (Belem / Amazon)',
    growth_rate: 'Medium',
    plant_height: '15 - 30 cm',
    light_demand: 'High',
    co2_requirement: 'Required',
    temperature_range: '22 - 28 °C',
    placement: 'Midground Focal',
    care_instructions:
      'Requires soft acidic water (low KH), CO2 injection, and bright lighting.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000058',
    category_id: CAT_POTTED,
    slug: 'hydrocotyle-leucocephala-potted',
    name: 'water pennywort',
    scientific_name: 'Hydrocotyle leucocephala',
    main_image_url: '/images/potted-plants/hydrocotyle-leucocephala.jpg',
    short_description:
      'Bright round umbrella-like green leaves on vigorous climbing or floating stems.',
    full_description:
      'Hydrocotyle leucocephala produces cheerful scalloped round leaves along trailing stems that can either root into substrate or drape near the surface.',
    origin: 'South America',
    growth_rate: 'Fast',
    plant_height: '20 - 50 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Optional',
    temperature_range: '18 - 28 °C',
    placement: 'Midground / Background / Surface',
    care_instructions:
      'Very forgiving nutrient absorber; easily shaped by trimming runners.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000063',
    category_id: CAT_POTTED,
    slug: 'eustralis-stellata-potted',
    name: 'Water star',
    scientific_name: 'Eustralis stellata',
    main_image_url: '/images/potted-plants/eustralis-stellata.jpg',
    short_description:
      'Dramatic violet-magenta whorled star crowns creating an unmistakable vertical centerpiece.',
    full_description:
      'Eustralis stellata forms thick upright stems surrounded by slender serrated leaves blushing vivid rose-purple at the crown.',
    origin: 'Australia / Southeast Asia',
    growth_rate: 'Medium',
    plant_height: '20 - 50 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '22 - 28 °C',
    placement: 'Background Centerpiece',
    care_instructions:
      'Needs high light, CO2, and steady micronutrients to maintain vivid magenta crown tones.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000064',
    category_id: CAT_POTTED,
    slug: 'cabomba-aquatica-potted',
    name: 'Yellow Cabomba',
    scientific_name: 'Cabomba aquatica',
    main_image_url: '/images/potted-plants/cabomba-aquatica.jpg',
    short_description:
      'Classic golden-green finely divided opposite fan foliage with warm bronze-yellow crown hues.',
    full_description:
      'Cabomba aquatica displays extraordinarily delicate round fan whorls of bright green and warm amber-yellow, lending classic botanical movement.',
    origin: 'South America',
    growth_rate: 'Medium',
    plant_height: '25 - 50 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '22 - 28 °C',
    placement: 'Background',
    care_instructions:
      'Demands bright illumination, soft water, and regular micronutrient dosing.',
  }),
  // Needs Manual Verification (kept unpublished to avoid guessing or conflicting names)
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000062',
    category_id: CAT_POTTED,
    slug: 'eustralis-brown-leaf-potted',
    name: "Needs Manual Verification - Eustralis spe. 'Brown leaf'",
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/eustralis-brown-leaf-potted.jpg',
    short_description:
      "Needs Manual Verification: photo filename Eustralis spe. 'Brown leaf'.jpg has no matching Excel entry.",
    origin: 'Australia / Southeast Asia',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000090',
    category_id: CAT_POTTED,
    slug: 'limnophila-aromaticoides-colour-potted',
    name: "Needs Manual Verification - Limnophila aromaticoides 'Colour'",
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/limnophila-aromaticoides-colour-potted.jpg',
    short_description:
      "Needs Manual Verification: photo filename Limnophila aromaticoides 'Colour'.jpg does not match Excel's 'hybrid Purple' or 'Variegated' cultivar names exactly.",
    origin: 'Southeast Asia',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000053',
    category_id: CAT_POTTED,
    slug: 'ludwigia-repens-rubin-potted',
    name: 'Needs Manual Verification - Ludwegia repens',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/ludwegia-repens-potted.jpg',
    short_description:
      "Needs Manual Verification: two different photos (Ludwegia repens.jpg and Ludwegia repens - Pot.jpg) exist alongside Excel WP146 (Evening primrose) and WP155 (Creeping primrose 'Purple').",
    origin: 'North America',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000099',
    category_id: CAT_POTTED,
    slug: 'ludwigia-repens-green-pot-review',
    name: 'Needs Manual Verification - Ludwegia repens - Pot',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/ludwegia-repens-pot-potted.jpg',
    short_description:
      'Needs Manual Verification: second Ludwigia repens pot photo (Ludwegia repens - Pot.jpg) awaiting cultivar confirmation.',
    origin: 'North America',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000083',
    category_id: CAT_POTTED,
    slug: 'mayaca-fluviatilis-potted',
    name: 'Needs Manual Verification - Mayaca fluviatilis',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/mayaca-fluviatilis-potted.jpg',
    short_description:
      'Needs Manual Verification: Mayaca fluviatilis does not appear in the Excel list (Excel only lists WP167 Mayaca sellowiniana and WP168 Mayaca vandelii).',
    origin: 'South America',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000088',
    category_id: CAT_POTTED,
    slug: 'nomaphila-corymbosa-green-leaf-potted',
    name: "Needs Manual Verification - Nomaphila corymbosa 'Green leaf'",
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/nomaphila-corymbosa-green-leaf-potted.jpg',
    short_description:
      "Needs Manual Verification: could correspond to Excel WP177 (Nomaphila 'Green Leaf') or WP265 (Nomaphila corymbosa 'Green').",
    origin: 'Southeast Asia',
    is_featured: false,
    is_published: false,
  }),
]);

// 3. GARDEN-POND PLANTS (8 Verified Exact Excel Matches sorted A-Z by Normal Plant Name + 1 Needs Manual Verification)
const pondPlants = sortByNormalName([
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000005',
    category_id: CAT_POND,
    slug: 'water-mimosa-neptunia-oleracea',
    name: 'Giant water sensitive plant',
    scientific_name: 'Aeschynomeme fluitans (Mimosa)',
    main_image_url: '/images/garden-pond-plants/aeschynomeme-fluitans.jpg',
    short_description:
      'Sensitive floating pond botanical with spongy white stems and delicate feathery leaflets.',
    full_description:
      'Aeschynomeme fluitans (Mimosa) spreads across sunny garden ponds with touch-sensitive bipinnate foliage supported by naturally buoyant white spongy stems.',
    origin: 'Tropical / Pond Cultivar',
    growth_rate: 'Fast',
    plant_height: 'Floating / 10 - 25 cm',
    light_demand: 'High / Full Sun',
    co2_requirement: 'Low',
    temperature_range: '22 - 32 °C',
    placement: 'Pond Surface / Floating',
    care_instructions:
      'Place directly on calm sunny water surfaces with organic pond nutrients.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000022',
    category_id: CAT_POND,
    slug: 'hornwort-ceratophyllum-demersum',
    name: 'Hornwort',
    scientific_name: 'Ceratophyllum demersum',
    main_image_url: '/images/garden-pond-plants/ceratophyllum-demersum.jpg',
    short_description:
      'Essential submerged oxygenating pond plant providing rapid biological water purification.',
    full_description:
      'Ceratophyllum demersum absorbs excess nitrates and phosphates directly from the pond water column, outcompeting algae while releasing vital oxygen.',
    origin: 'Cosmopolitan / Sri Lanka',
    growth_rate: 'Very Fast',
    plant_height: '30 - 100 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Low',
    temperature_range: '15 - 30 °C',
    placement: 'Submerged Oxygenator',
    care_instructions:
      'Allow to float submerged or anchor bundles lightly in pond baskets.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000023',
    category_id: CAT_POND,
    slug: 'asian-water-grass-hygroryza-aristata',
    name: 'Assames',
    scientific_name: 'Hygroyza aristata',
    main_image_url: '/images/garden-pond-plants/hygroyza-aristata.jpg',
    short_description:
      'Distinctive floating grass featuring swollen spindle-shaped petioles and graceful bamboo-like leaves.',
    full_description:
      'Hygroyza aristata is a distinctive floating aquatic grass native to South Asia. Inflated leaf stalks act as natural floats supporting neat horizontal foliage mats.',
    origin: 'Sri Lanka / South Asia',
    growth_rate: 'Medium',
    plant_height: 'Floating / 5 - 15 cm',
    light_demand: 'High / Full Sunlight',
    co2_requirement: 'Low',
    temperature_range: '20 - 30 °C',
    placement: 'Pond Surface / Floating',
    care_instructions:
      'Float on calm pond water receiving ample sunlight; fine roots shelter fish fry.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000024',
    category_id: CAT_POND,
    slug: 'water-primrose-ludwigia-adscendens',
    name: 'creeping primrose-willow',
    scientific_name: 'Ludwigia helminthorhitza',
    main_image_url: '/images/garden-pond-plants/ludwigia-helminthorhitza.jpg',
    short_description:
      'Trailing water primrose with glossy emerald leaves and reddish stems for sunny pond margins.',
    full_description:
      'Ludwigia helminthorhitza spreads gracefully across calm garden pond margins with lush rounded opposite leaves and natural surface buoyancy.',
    origin: 'South & Central America / Tropical Pond Basins',
    growth_rate: 'Fast',
    plant_height: '10 - 25 cm',
    light_demand: 'High / Full Sun',
    co2_requirement: 'Low',
    temperature_range: '20 - 32 °C',
    placement: 'Pond Surface / Shallow Margin',
    care_instructions:
      'Anchor in shallow pond baskets or allow runners to float freely across sunlit water.',
    is_published: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000025',
    category_id: CAT_POND,
    slug: 'mosaic-flower-ludwigia-sedioides',
    name: 'False loosestrife',
    scientific_name: 'Ludwigia sedioides',
    main_image_url: '/images/garden-pond-plants/ludwigia-sedioides.jpg',
    short_description:
      'Geometric diamond-shaped floating leaf rosettes arranged like natural stained-glass mosaics.',
    full_description:
      'Ludwigia sedioides forms exquisite floating rosettes of dark green serrated leaves edged in warm red, accompanied by cheerful yellow surface flowers.',
    origin: 'South America',
    growth_rate: 'Medium to Fast',
    plant_height: 'Floating Surface Rosette',
    light_demand: 'High / Full Sunlight',
    co2_requirement: 'Low',
    temperature_range: '22 - 32 °C',
    placement: 'Pond Surface',
    care_instructions:
      'Plant roots in submerged pond pots allowing rosette stems to spread across sunny water.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000027',
    category_id: CAT_POND,
    slug: 'water-lettuce-pistia-stratiotes',
    name: 'water cabbage',
    scientific_name: 'Pistia stratiotes',
    main_image_url: '/images/garden-pond-plants/pistia-stratiotes.jpg',
    short_description:
      'Velvety pale-emerald floating rosettes with trailing feathery roots ideal for Koi ponds.',
    full_description:
      'Pistia stratiotes forms sculptural fluted lettuce-like rosettes floating atop garden ponds, filtering water while giving fry and pond fish extensive root shelter.',
    origin: 'Pantropical',
    growth_rate: 'Very Fast',
    plant_height: 'Floating / 5 - 15 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Low',
    temperature_range: '20 - 30 °C',
    placement: 'Pond Surface',
    care_instructions:
      'Keep leaves dry from top-down overhead splashing; thin excess runners periodically.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000026',
    category_id: CAT_POND,
    slug: 'floating-water-fern-salvinia-auriculata',
    name: 'African payal',
    scientific_name: 'Salvinia auriculata',
    main_image_url: '/images/garden-pond-plants/salvinia-auriculata.jpg',
    short_description:
      'Velvety water-repellent floating fern pads providing natural shade and biological nutrient control.',
    full_description:
      'Salvinia auriculata creates lush emerald surface mats lined with fine trichome hairs that protect fish from harsh midday sun while absorbing excess pond nitrates.',
    origin: 'Central & South America',
    growth_rate: 'Very Fast',
    plant_height: 'Floating / 2 - 5 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Low',
    temperature_range: '18 - 30 °C',
    placement: 'Pond Surface',
    care_instructions:
      'Float gently in calm pond zones away from heavy waterfall splash.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000029',
    category_id: CAT_POND,
    slug: 'water-chestnut-trapa-natans',
    name: 'Water chesnut',
    scientific_name: 'Trapa natans',
    main_image_url: '/images/garden-pond-plants/trapa-natans.jpg',
    short_description:
      'Ornamental floating pond rosettes featuring toothed triangular leaves and buoyant air bladders.',
    full_description:
      'Trapa natans forms broad, geometric rosettes of serrated shiny green leaves buoyed by swollen petioles, offering dense shade and natural filtration.',
    origin: 'Tropical Asia / Europe',
    growth_rate: 'Fast',
    plant_height: 'Floating Rosette',
    light_demand: 'High / Full Sun',
    co2_requirement: 'Low',
    temperature_range: '18 - 30 °C',
    placement: 'Pond Surface',
    care_instructions:
      'Place directly onto sunny pond surface during warm seasons.',
  }),
  // Needs Manual Verification (kept unpublished to avoid duplicate Salvinia auriculata or species mismatch)
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000028',
    category_id: CAT_POND,
    slug: 'asian-hooded-fern-salvinia-cucullata',
    name: 'Needs Manual Verification - Salvinia ariculata.JPG',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/pond-salvinia-cucullata-review.jpg',
    short_description:
      'Needs Manual Verification: filename states Salvinia ariculata.JPG while cupped leaves visually resemble Salvinia cucullata (not in Excel), and Packing Salvinia.jpg already represents FP02 Salvinia auriculata.',
    origin: 'Southeast Asia',
    is_featured: false,
    is_published: false,
  }),
]);

// 4. TERRARIUM PLANTS (Hidden / Inactive Category — All Unpublished Preserved DB Records)
const terrariumPlants = sortByCommonName([
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000071',
    category_id: CAT_TERRARIUM,
    slug: 'aglaonema-species-maria-terrarium',
    name: "Aglaonema species 'Maria'",
    scientific_name: "Aglaonema species 'Maria'",
    main_image_url: '/images/terrarium-plants/aglaonema-silver-queen-terrarium.jpg',
    short_description:
      'Deep emerald lanceolate leaves accented with striking silvery-green chevron variegation.',
    origin: 'Southeast Asia',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000075',
    category_id: CAT_TERRARIUM,
    slug: 'aglaonema-silver-queen-terrarium',
    name: 'Chinese Evergreen',
    scientific_name: "Aglaonema 'Silver queen'",
    main_image_url: '/images/terrarium-plants/aglaonema-nitidum-silver-king-terrarium.jpg',
    short_description:
      'Lustrous bright pewter-silver blades bordered in deep forest green for humid vivariums.',
    origin: 'Southeast Asia',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000074',
    category_id: CAT_TERRARIUM,
    slug: 'lucky-bamboo-florida-terrarium',
    name: 'lucky bamboo',
    scientific_name: "Dracenae sanderiana 'Florida'",
    main_image_url: '/images/terrarium-plants/dracaena-sanderiana-variegated-terrarium.jpg',
    short_description:
      'Bold ivory-white central leaf stripes bordered in rich dark emerald for paludarium borders.',
    origin: 'Tropical Central Africa',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000073',
    category_id: CAT_TERRARIUM,
    slug: 'lucky-bamboo-gold-terrarium',
    name: 'lucky bamboo Gold',
    scientific_name: 'Dracenae variegatus (Gold)',
    main_image_url: '/images/terrarium-plants/dracaena-sanderiana-gold-terrarium.jpg',
    short_description:
      'Vibrant chartreuse and golden-yellow leaf borders adding radiant warmth to vivariums.',
    origin: 'Tropical Africa / Asia',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000072',
    category_id: CAT_TERRARIUM,
    slug: 'lucky-bamboo-victory-striped-terrarium',
    name: 'lucky bamboo Victory',
    scientific_name: "Dracenae deremensis 'Striped'",
    main_image_url: '/images/terrarium-plants/dracaena-sanderiana-white-stripe-terrarium.jpg',
    short_description:
      'Architectural upright foliage etched with alternating white and forest-green longitudinal bands.',
    origin: 'Tropical Central Africa',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000077',
    category_id: CAT_TERRARIUM,
    slug: 'lucky-bamboo-white-terrarium',
    name: 'Lucky bamboo white',
    scientific_name: 'Dracenae sanderiana',
    main_image_url: '/images/terrarium-plants/dracaena-sanderiana-compacta-terrarium.jpg',
    short_description:
      'Clean white-margined arching ribbon blades in compact established mineral wool pots.',
    origin: 'West & Central Africa',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000076',
    category_id: CAT_TERRARIUM,
    slug: 'madagascar-dragon-tree-red-terrarium',
    name: 'Madagascar dragon tree',
    scientific_name: 'Dracena marginata colorada (Red)',
    main_image_url: '/images/terrarium-plants/dracaena-marginata-tricolor-terrarium.jpg',
    short_description:
      'Fine upright needle-like leaves richly edged in brilliant crimson-magenta stripes.',
    origin: 'Madagascar',
    is_featured: false,
    is_published: false,
  }),
]);

// 5. TISSUE CULTURE CUPS (9 Verified Exact Excel Matches + 2 Needs Manual Verification)
const tissueCulturePlants = sortByCommonName([
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000008',
    category_id: CAT_TC,
    slug: 'alternanthera-reineckii-mini',
    name: 'Alternanthera reineckii minor',
    scientific_name: "Alternanthera reineckii 'Mini'",
    main_image_url: '/images/tissue-culture/alternanthera-reineckii-mini-cup.jpg',
    short_description:
      'Compact, slow-growing ruby-crimson foreground rosette propagated in sterile nutrient agar.',
    full_description:
      "Alternanthera reineckii 'Mini' stays neatly compact (5 - 10 cm), making it ideal for vibrant crimson carpets and red foreground focal pockets in nano and Iwagumi aquascapes.",
    origin: 'Laboratory Propagated (South America)',
    growth_rate: 'Slow to Medium',
    plant_height: '5 - 12 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '20 - 28 °C',
    placement: 'Foreground / Midground',
    care_instructions:
      'Rinse agar gel gently before planting tiny clusters. Bright light and CO2 deepen burgundy coloration.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000009',
    category_id: CAT_TC,
    slug: 'anubias-barteri-broad-leaf-in-vitro',
    name: 'Anubias Broad leaf',
    scientific_name: "Anubias barteri 'Broad leaf'",
    main_image_url: '/images/tissue-culture/anubias-barteri-broad-leaf-cup.jpg',
    short_description:
      'Sterile laboratory-grown broad-leaved Anubias clusters with thick dark emerald leaves.',
    full_description:
      "Anubias barteri 'Broad leaf' propagated in sterile agar cups is 100% free of algae, snails, and pathogens, ready to attach onto driftwood or lava rock.",
    origin: 'Laboratory Propagated (West Africa)',
    growth_rate: 'Slow',
    plant_height: '8 - 20 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Low / Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Midground / Epiphyte Hardscape',
    care_instructions:
      'Do not bury the rhizome beneath gravel; wedge or tie gently to wood and stone.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000007',
    category_id: CAT_TC,
    slug: 'micranthemum-callitrichoides-cuba',
    name: "Baby tears 'Cuba'",
    scientific_name: "Micranthemum calithroides 'Cuba'",
    main_image_url: '/images/tissue-culture/micranthemum-callitrichoides-cuba-cup.jpg',
    short_description:
      'Microscopic miniature carpeting plant forming lush emerald-green foreground lawns.',
    full_description:
      "Micranthemum calithroides 'Cuba' sterile in-vitro cups contain pure pest-free plantlets that rapidly knit together into a velvety miniature foreground carpet.",
    origin: 'Laboratory Propagated (Cuba)',
    growth_rate: 'Medium',
    plant_height: '1 - 3 cm',
    light_demand: 'High',
    co2_requirement: 'Required',
    temperature_range: '20 - 28 °C',
    placement: 'Foreground Carpet',
    care_instructions:
      'Divide rinsed mat into 6-8 small portions and plant shallowly across nutrient soil with CO2 injection.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000012',
    category_id: CAT_TC,
    slug: 'lobelia-cardinalis-small-leaf-in-vitro',
    name: 'Dwarf Cardinal flower',
    scientific_name: "Lobelia cardinalis 'Small leaf'",
    main_image_url: '/images/tissue-culture/lobelia-cardinalis-small-leaf-cup.jpg',
    short_description:
      'Compact bright green oval rosettes forming tidy Dutch-style aquarium streets and midground clusters.',
    full_description:
      "Lobelia cardinalis 'Small leaf' grows into clean, slow-spreading bright green mounds with thick glossy leaves, completely free of pests in sterile agar.",
    origin: 'Laboratory Propagated (North America)',
    growth_rate: 'Slow to Medium',
    plant_height: '5 - 15 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Optional',
    temperature_range: '18 - 26 °C',
    placement: 'Foreground to Midground',
    care_instructions:
      'Trim top shoots and replant beside existing stems to create dense curving plant streets.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000006',
    category_id: CAT_TC,
    slug: 'eleocharis-acicularis-mini-in-vitro',
    name: 'Dwarf hairgrass',
    scientific_name: 'Eleocharis acicularius mini',
    main_image_url: '/images/tissue-culture/eleocharis-acicularis-mini-cup.jpg',
    short_description:
      'Ultra-short curved needle grass forming low-maintenance natural Iwagumi meadows.',
    full_description:
      'Eleocharis acicularius mini stays significantly shorter than standard hairgrass (3 - 6 cm), creating dense bright green lawns with minimal trimming.',
    origin: 'Laboratory Propagated (Cosmopolitan)',
    growth_rate: 'Medium',
    plant_height: '3 - 6 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '18 - 28 °C',
    placement: 'Foreground Carpet',
    care_instructions:
      'Separate into small fingernail-sized tufts and plant 2 cm apart in aquasoil.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000011',
    category_id: CAT_TC,
    slug: 'rotala-macrandra-in-vitro',
    name: 'Giant Red Rotala',
    scientific_name: 'Rotala macrandra',
    main_image_url: '/images/tissue-culture/rotala-macrandra-big-leaf-cup.jpg',
    short_description:
      'Vibrant broad rounded opposite leaves flushed rose-pink in clean sterile agar cups.',
    full_description:
      'Rotala macrandra is celebrated for its delicate ruffled pink-crimson leaves. Starting from tissue culture allows clean adaptation directly into submersed water.',
    origin: 'Laboratory Propagated (India)',
    growth_rate: 'Medium',
    plant_height: '20 - 40 cm',
    light_demand: 'High',
    co2_requirement: 'Required',
    temperature_range: '22 - 28 °C',
    placement: 'Midground to Background Focal',
    care_instructions:
      'Provide soft water, CO2 injection, and bright light for rich ruby-pink foliage.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000013',
    category_id: CAT_TC,
    slug: 'glossostigma-elatinoides-in-vitro',
    name: 'Small mud mat',
    scientific_name: 'Glossostigma elatinoides',
    main_image_url: '/images/tissue-culture/glossostigma-elatinoides-cup.jpg',
    short_description:
      'Classic spoon-leaved creeping carpeting plant in sterile pest-free nutrient gel.',
    full_description:
      'Glossostigma elatinoides forms low creeping runners of bright green spatula-shaped leaves across the aquarium floor when given bright lighting.',
    origin: 'Laboratory Propagated (Australia / New Zealand)',
    growth_rate: 'Fast',
    plant_height: '2 - 4 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '18 - 26 °C',
    placement: 'Foreground Carpet',
    care_instructions:
      'Plant tiny 2-node sprigs slightly deep under bright light so stems creep horizontally.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000016',
    category_id: CAT_TC,
    slug: 'hydrocotyle-tripartita-japan-in-vitro',
    name: "water pennywort 'Japan'",
    scientific_name: 'Hydrocotyle tripartita',
    main_image_url: '/images/tissue-culture/hydrocotyle-tripartita-japan-cup.jpg',
    short_description:
      'Cheerful tri-lobed miniature bright green clover carpets growing cleanly in sterile cups.',
    full_description:
      'Hydrocotyle tripartita forms fast-growing dense mounds and creeping clover mats over aquascaping rockwork and driftwood crevices.',
    origin: 'Laboratory Propagated (Southeast Asia)',
    growth_rate: 'Fast',
    plant_height: '3 - 8 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Optional',
    temperature_range: '18 - 28 °C',
    placement: 'Foreground / Epiphyte Crevices',
    care_instructions:
      'Press runners gently downward during trimming to keep clover cushions compact.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000014',
    category_id: CAT_TC,
    slug: 'hygrophila-difformis-in-vitro',
    name: 'Water wisteria',
    scientific_name: 'Hygrophila difformis',
    main_image_url: '/images/tissue-culture/hygrophila-difformis-cup.jpg',
    short_description:
      'Feathery lobed emerald-green Water wisteria plantlets completely free of algae and snails.',
    full_description:
      'Hygrophila difformis propagated in-vitro rapidly transitions into intricate lace-like submerged foliage, absorbing excess aquarium nutrients safely.',
    origin: 'Laboratory Propagated (South Asia)',
    growth_rate: 'Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'Low to Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Midground to Background',
    care_instructions:
      'Easy starter tissue culture; rinse agar and plant small clusters into substrate.',
  }),
  // Needs Manual Verification (kept unpublished to avoid non-Excel guessed names)
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000010',
    category_id: CAT_TC,
    slug: 'ludwigia-glandulosa-in-vitro',
    name: 'Needs Manual Verification - Ludwigia glandulosa',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/ludwigia-glandulosa-cup.jpg',
    short_description:
      'Needs Manual Verification: Ludwigia glandulosa does not appear in the provided Excel plant list.',
    origin: 'Laboratory Propagated (North America)',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000015',
    category_id: CAT_TC,
    slug: 'pogostemon-helferi-downoi-in-vitro',
    name: 'Needs Manual Verification - Pogostemon helferi',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '',
    short_description:
      'Needs Manual Verification: legacy placeholder record without a cup photograph or Excel entry.',
    origin: 'Thailand',
    is_featured: false,
    is_published: false,
  }),
]);

// 6. PLANT PRODUCTION (7 Verified Exact Excel Matches sorted A-Z by Normal Plant Name + 4 Needs Manual Verification)
const productionPlants = sortByNormalName([
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000101',
    category_id: CAT_PRODUCTION,
    slug: 'bacopa-caroliniana-production',
    name: 'Blue Water Hyssop',
    scientific_name: 'Bacopa caroliniana',
    main_image_url: '/images/plant-production/bacopa-caroliniana-field.jpg',
    short_description:
      'Cultivated in sunlit Sri Lankan open-air nursery fields showing natural flowering growth.',
    full_description:
      'Bacopa caroliniana cultivated in dedicated nursery beds under pure tropical sunlight, yielding vigorous disease-free stock for bunch and potted export.',
    origin: 'Sri Lanka Field Cultivation (Native: North America)',
    growth_rate: 'Medium',
    plant_height: '15 - 35 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Optional',
    temperature_range: '18 - 28 °C',
    placement: 'Nursery Field / Midground to Background',
    care_instructions:
      'Grown in shallow mineral-rich irrigated nursery terraces under natural Ceylon sunshine.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000102',
    category_id: CAT_PRODUCTION,
    slug: 'hygrophila-cordata-red-production',
    name: 'Gangster red plant',
    scientific_name: "Hygrophila cordata 'Red'",
    main_image_url: '/images/plant-production/hygrophila-cordata-red-field.jpg',
    short_description:
      'Sun-grown bronze-red emergent stands of Hygrophila cordata in irrigated field terraces.',
    full_description:
      "Hygrophila cordata 'Red' propagated outdoors in controlled water tables develops sturdy stems and warm bronze-crimson pigmentation.",
    origin: 'Sri Lanka Field Cultivation (Southeast Asia)',
    growth_rate: 'Medium to Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'Medium',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Nursery Field / Background',
    care_instructions:
      'Flood-bed cultivation ensures hardy stem girth and clean transition into aquaria.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000103',
    category_id: CAT_PRODUCTION,
    slug: 'ludwigia-inclinata-production',
    name: 'primrose inclinata',
    scientific_name: 'Ludwegia inclinata',
    main_image_url: '/images/plant-production/ludwigia-inclinata-submersed.jpg',
    short_description:
      'Vibrant submersed reddish-amber canopy cultivated under pure nursery water clarity.',
    full_description:
      'Ludwegia inclinata propagated completely submersed under tropical sunlight develops rich amber-crimson crowns and clean submerged foliage.',
    origin: 'Sri Lanka Submersed Tank Production (Americas)',
    growth_rate: 'Medium to Fast',
    plant_height: '25 - 45 cm',
    light_demand: 'High',
    co2_requirement: 'Recommended',
    temperature_range: '22 - 28 °C',
    placement: 'Submersed Production / Background',
    care_instructions:
      'Cultivated submersed for immediate tank acclimatization without emersed melt.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000104',
    category_id: CAT_PRODUCTION,
    slug: 'myriophyllum-aquaticum-production',
    name: 'Parrot feather',
    scientific_name: 'Myriophyllum aquaticum',
    main_image_url: '/images/plant-production/myriophyllum-aquaticum-field.jpg',
    short_description:
      'Thick feathery emerald-green whorls rising across fertile Sri Lankan water beds.',
    full_description:
      'Myriophyllum aquaticum grown in outdoor sunlit water channels produces dense feathery whorls suited for ponds, fountains, and large aquaria.',
    origin: 'Sri Lanka Field Cultivation (South America)',
    growth_rate: 'Fast',
    plant_height: '25 - 50 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Optional',
    temperature_range: '18 - 28 °C',
    placement: 'Nursery Field / Pond & Background',
    care_instructions:
      'Sunlit shallow water propagation maintains compact, pest-free feathery foliage.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000105',
    category_id: CAT_PRODUCTION,
    slug: 'rotala-nanjenshan-production',
    name: 'Nanjenshan Rotala',
    scientific_name: "Rotala 'nanjenshan'",
    main_image_url: '/images/plant-production/rotala-nanjenshan-field.jpg',
    short_description:
      'Dense bright chartreuse-green pine-like nursery lawns in irrigated cultivation fields.',
    full_description:
      "Rotala 'nanjenshan' grown in open-air moist nursery terraces forms lush dense mats of soft needle-whorled shoots ready for export harvesting.",
    origin: 'Sri Lanka Field Cultivation (Taiwan / East Asia)',
    growth_rate: 'Fast',
    plant_height: '15 - 35 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Recommended',
    temperature_range: '20 - 28 °C',
    placement: 'Nursery Field / Midground to Background',
    care_instructions:
      'High-density horizontal propagation yields uniform tender stems.',
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000106',
    category_id: CAT_PRODUCTION,
    slug: 'rotala-macrandra-production',
    name: 'Giant Red Rotala',
    scientific_name: 'Rotala macrandra',
    main_image_url: '/images/plant-production/rotala-macrandra-in-field.jpg',
    short_description:
      'Deep scarlet broad-leaved Rotala macrandra thriving under intense tropical nursery sunshine.',
    full_description:
      'Rotala macrandra cultivated across sunlit Ceylon production basins develops vivid crimson foliage and sturdy rooting systems.',
    origin: 'Sri Lanka Field Cultivation (India)',
    growth_rate: 'Medium',
    plant_height: '20 - 40 cm',
    light_demand: 'High',
    co2_requirement: 'Required',
    temperature_range: '22 - 28 °C',
    placement: 'Nursery Field / Midground to Background',
    care_instructions:
      'Grown in mineral-balanced flooded beds under full Ceylon sunlight.',
    is_featured: true,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000107',
    category_id: CAT_PRODUCTION,
    slug: 'rotala-rotundifolia-red-production',
    name: "Dwarf rotala 'Red'",
    scientific_name: "Rotala rotundifolia 'Red'",
    main_image_url: '/images/plant-production/rotala-rotundifolia-red-field.jpg',
    short_description:
      'Dense creeping round-leaved Rotala mats propagated across irrigated field plots.',
    full_description:
      "Rotala rotundifolia 'Red' propagated outdoors establishes vigorous densely branched colonies ready to transition into radiant submersed red stems.",
    origin: 'Sri Lanka Field Cultivation (Southeast Asia)',
    growth_rate: 'Fast',
    plant_height: '20 - 45 cm',
    light_demand: 'Medium to High',
    co2_requirement: 'Optional',
    temperature_range: '20 - 28 °C',
    placement: 'Nursery Field / Background',
    care_instructions:
      'Harvested regularly for thick uniform bunch and potted export stock.',
  }),
  // Needs Manual Verification (kept unpublished: non-Excel species or mixed-species overview photos)
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000108',
    category_id: CAT_PRODUCTION,
    slug: 'mayaca-fluviatilis-production-review',
    name: 'Needs Manual Verification - Mayaca fluviatilis in Field',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/prod-mayaca-fluviatilis-field.jpg',
    short_description:
      'Needs Manual Verification: Mayaca fluviatilis does not appear in the Excel list (Excel lists WP167 Mayaca sellowiniana and WP168 Mayaca vandelii).',
    origin: 'South America',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000109',
    category_id: CAT_PRODUCTION,
    slug: 'rotala-varieties-field-review',
    name: 'Needs Manual Verification - Rotala Varieties Field',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/prod-rotala-varieties-field.jpg',
    short_description:
      'Needs Manual Verification: multi-species nursery field overview containing multiple unnamed Rotala varieties.',
    origin: 'Sri Lanka',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000110',
    category_id: CAT_PRODUCTION,
    slug: 'rotala-varieties-in-production-field-review',
    name: 'Needs Manual Verification - Rotala Varieties in Production Field',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/prod-rotala-varieties-production-field.jpg',
    short_description:
      'Needs Manual Verification: terraced cultivation overview showing multiple mixed Rotala species.',
    origin: 'Sri Lanka',
    is_featured: false,
    is_published: false,
  }),
  makePlant({
    id: 'p1000000-0000-0000-0000-000000000111',
    category_id: CAT_PRODUCTION,
    slug: 'submerse-plants-in-tanks-review',
    name: 'Needs Manual Verification - Submerse Plants in Tanks',
    scientific_name: 'Needs Manual Verification',
    main_image_url: '/images/manual-verification/prod-submerse-plants-in-tanks.jpg',
    short_description:
      'Needs Manual Verification: multi-species submersed outdoor nursery tank overview.',
    origin: 'Sri Lanka',
    is_featured: false,
    is_published: false,
  }),
]);

const allPlants = [
  ...bunchPlants,
  ...pottedPlants,
  ...pondPlants,
  ...terrariumPlants,
  ...tissueCulturePlants,
  ...productionPlants,
];

// Verify uniqueness of IDs, slugs, per-category names, and published image paths
const idSet = new Set();
const slugSet = new Set();
const catNameSet = new Set();
const publishedImgSet = new Set();

for (const p of allPlants) {
  if (idSet.has(p.id)) throw new Error('Duplicate id: ' + p.id);
  if (slugSet.has(p.slug)) throw new Error('Duplicate slug: ' + p.slug);
  idSet.add(p.id);
  slugSet.add(p.slug);

  const catNameKey = `${p.category_id}::${p.name.toLowerCase()}`;
  if (catNameSet.has(catNameKey)) {
    throw new Error('Duplicate name in category: ' + catNameKey);
  }
  catNameSet.add(catNameKey);

  if (p.is_published) {
    if (publishedImgSet.has(p.main_image_url)) {
      throw new Error('Duplicate published image: ' + p.main_image_url);
    }
    publishedImgSet.add(p.main_image_url);
  }

  const pubPath = p.main_image_url ? 'public' + p.main_image_url : '';
  if (pubPath && !fs.existsSync(pubPath)) throw new Error('Missing public image: ' + pubPath);
}

console.log(
  'Validated',
  allPlants.length,
  'total records (published:',
  allPlants.filter((p) => p.is_published).length +
    ', unpublished/manual verification:',
  allPlants.filter((p) => !p.is_published).length + ')'
);

// 1. Update src/lib/data-service.ts initialPlants block (preserving getPlants logic)
let ts = fs.readFileSync('src/lib/data-service.ts', 'utf8');
const startIdx = ts.indexOf('const initialPlants: Plant[] = [');
const endIdx = ts.indexOf('const initialAlbums: GalleryAlbum[] = [');
if (startIdx === -1 || endIdx === -1) {
  throw new Error('Markers not found in data-service.ts');
}

const plantsCode = allPlants
  .map(
    (p) =>
      `  {\n` +
      `    id: ${JSON.stringify(p.id)},\n` +
      `    category_id: ${JSON.stringify(p.category_id)},\n` +
      `    slug: ${JSON.stringify(p.slug)},\n` +
      `    name: ${JSON.stringify(p.name)},\n` +
      `    scientific_name: ${JSON.stringify(p.scientific_name)},\n` +
      `    short_description: ${JSON.stringify(p.short_description)},\n` +
      `    full_description: ${JSON.stringify(p.full_description)},\n` +
      `    main_image_url: ${JSON.stringify(p.main_image_url)},\n` +
      `    origin: ${JSON.stringify(p.origin)},\n` +
      `    growth_rate: ${JSON.stringify(p.growth_rate)},\n` +
      `    plant_height: ${JSON.stringify(p.plant_height)},\n` +
      `    light_demand: ${JSON.stringify(p.light_demand)},\n` +
      `    co2_requirement: ${JSON.stringify(p.co2_requirement)},\n` +
      `    temperature_range: ${JSON.stringify(p.temperature_range)},\n` +
      `    placement: ${JSON.stringify(p.placement)},\n` +
      `    care_instructions: ${JSON.stringify(p.care_instructions)},\n` +
      `    is_featured: ${p.is_featured},\n` +
      `    is_published: ${p.is_published},\n` +
      `    seo_title: ${JSON.stringify(p.seo_title)},\n` +
      `    seo_description: ${JSON.stringify(p.seo_description)},\n` +
      `    created_at: new Date().toISOString(),\n  }`
  )
  .join(',\n');

ts =
  ts.slice(0, startIdx) +
  `const initialPlants: Plant[] = [\n${plantsCode}\n];\n\n` +
  ts.slice(endIdx);

fs.writeFileSync('src/lib/data-service.ts', ts, 'utf8');
console.log('Updated src/lib/data-service.ts');

// 2. Update supabase/seed.sql
let sql = fs.readFileSync('supabase/seed.sql', 'utf8');
const sqlStart = sql.indexOf('-- 2. INSERT FEATURED & SHOWCASE PLANTS');
const sqlEnd = sql.indexOf('-- 3. INSERT GALLERY ALBUMS');
if (sqlStart === -1 || sqlEnd === -1) {
  throw new Error('Markers not found in supabase/seed.sql');
}

const esc = (s) => String(s).replace(/'/g, "''");
const sqlRows = allPlants
  .map(
    (p) => `(
    '${esc(p.id)}',
    '${esc(p.category_id)}',
    '${esc(p.slug)}',
    '${esc(p.name)}',
    '${esc(p.scientific_name)}',
    '${esc(p.short_description)}',
    '${esc(p.full_description)}',
    '${esc(p.main_image_url)}',
    '${esc(p.origin)}',
    '${esc(p.growth_rate)}',
    '${esc(p.plant_height)}',
    '${esc(p.light_demand)}',
    '${esc(p.co2_requirement)}',
    '${esc(p.temperature_range)}',
    '${esc(p.placement)}',
    '${esc(p.care_instructions)}',
    ${p.is_featured},
    ${p.is_published},
    '${esc(p.seo_title)}',
    '${esc(p.seo_description)}'
)`
  )
  .join(',\n');

const newSqlPlants = `-- 2. INSERT FEATURED & SHOWCASE PLANTS
INSERT INTO public.plants (
    id, category_id, slug, name, scientific_name, short_description, full_description,
    main_image_url, origin, growth_rate, plant_height, light_demand, co2_requirement,
    temperature_range, placement, care_instructions, is_featured, is_published, seo_title, seo_description
)
VALUES
${sqlRows}
ON CONFLICT (id) DO UPDATE SET
    category_id = EXCLUDED.category_id,
    slug = EXCLUDED.slug,
    name = EXCLUDED.name,
    scientific_name = EXCLUDED.scientific_name,
    short_description = EXCLUDED.short_description,
    full_description = EXCLUDED.full_description,
    main_image_url = EXCLUDED.main_image_url,
    is_featured = EXCLUDED.is_featured,
    is_published = EXCLUDED.is_published,
    seo_title = EXCLUDED.seo_title,
    seo_description = EXCLUDED.seo_description;

`;

sql = sql.slice(0, sqlStart) + newSqlPlants + sql.slice(sqlEnd);
fs.writeFileSync('supabase/seed.sql', sql, 'utf8');
console.log('Updated supabase/seed.sql');

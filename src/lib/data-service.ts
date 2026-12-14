import { supabase, isSupabaseConfigured } from "./supabase";
import { supabaseAdmin, isSupabaseAdminConfigured } from "./supabase-admin";
import {
  PlantCategory,
  Plant,
  GalleryAlbum,
  GalleryImage,
  Video,
  DocumentItem,
  WebsiteSettings,
  ContactInquiry,
  ContactEmailStatus,
} from "@/types";

// =========================================================================
// DEFAULT DATA STORE (Used if Supabase is unconfigured or in offline fallback)
// =========================================================================

const initialCategories: PlantCategory[] = [
  {
    id: "c1000000-0000-0000-0000-000000000001",
    slug: "plants-bunch",
    name: "Plants Bunch",
    short_description: "Freshly harvested healthy bunches of stem and rooted aquatic flora, carefully bundled for vibrant aquarium backgrounds and midgrounds.",
    full_description: "Our bunched plants are cultivated under optimal tropical sunshine and water quality in Ceylon. Each bunch is carefully selected, trimmed, and banded to ensure rapid root establishment and lush submersed foliage in aquatic ecosystems.",
    image_url: "/images/plants-bunch/alternanthera-lilacina-bunch.jpg",
    display_order: 1,
    is_active: true,
    seo_title: "Bunched Aquarium Plants | Ceylon Aquatic Plants (Pvt) Ltd",
    seo_description: "Explore premium bunched aquatic plants organically cultivated in Sri Lanka. Ideal for aquascaping and natural aquarium filtration.",
    created_at: new Date().toISOString(),
  },
  {
    id: "c1000000-0000-0000-0000-000000000002",
    slug: "potted-plants",
    name: "Potted Plants",
    short_description: "Established aquatic plants in mineral wool pots, featuring developed root structures ready for direct aquarium placement.",
    full_description: "Our potted plant collection includes robust specimens of Anubias, Echinodorus, and Cryptocoryne established in nutrient-inert rockwool mesh pots, ensuring zero transplant shock and immediate growth upon delivery.",
    image_url: "/images/potted-plants/echinodorus-parviflorus-tropica.jpg",
    display_order: 2,
    is_active: true,
    seo_title: "Potted Aquarium Plants | Ceylon Aquatic Plants (Pvt) Ltd",
    seo_description: "Hardy potted aquatic plants with fully developed root networks. Grown under controlled nursery conditions in Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "c1000000-0000-0000-0000-000000000003",
    slug: "garden-pond-plants",
    name: "Garden-Pond Plants",
    short_description: "Hardy marginal, floating, and deep-water botanical specimens suitable for natural garden ponds, water features, and bio-filters.",
    full_description: "Ceylon Aquatic Plants provides indigenous and tropical pond flora designed to create healthy pond ecosystems, clarity, natural shade for pond fish, and breathtaking surface blooms.",
    image_url: "/images/garden-pond-plants/ludwigia-sedioides.jpg",
    display_order: 3,
    is_active: true,
    seo_title: "Garden & Pond Aquatic Plants | Ceylon Aquatic Plants (Pvt) Ltd",
    seo_description: "Tropical pond plants and hardy water lilies cultivated for outdoor garden ponds, koi ponds, and natural water features.",
    created_at: new Date().toISOString(),
  },
  {
    id: "c1000000-0000-0000-0000-000000000004",
    slug: "terrarium-plants",
    name: "Terrarium Plants",
    short_description: "Moisture-loving epiphytes, mosses, and high-humidity foliage tailored for vivariums, paludariums, and closed terrarium habitats.",
    full_description: "Specially conditioned plants that thrive in high humidity microclimates, featuring delicate foliage textures, vibrant emersed colors, and compact growth habits.",
    image_url: "/images/terrarium-plants/terrarium-plants-category.jpg",
    display_order: 4,
    is_active: false,
    seo_title: "Terrarium & Paludarium Plants | Ceylon Aquatic Plants (Pvt) Ltd",
    seo_description: "Lush tropical moisture-loving plants curated for terrariums, vivariums, and bioactive reptile enclosures.",
    created_at: new Date().toISOString(),
  },
  {
    id: "c1000000-0000-0000-0000-000000000005",
    slug: "tissue-culture",
    name: "Tissue Culture",
    short_description: "100% sterile laboratory-propagated in-vitro cups guaranteed free from algae, snails, parasites, and chemical pesticides.",
    full_description: "Propagated in state-of-the-art sterile tissue culture laboratories. Each sealed cup contains clean plantlets suspended in nutrient-rich agar gel, guaranteeing the purest start for competitive aquascaping and biosecure aquaria.",
    image_url: "/images/tissue-culture/alternanthera-reineckii-mini-cup.jpg",
    display_order: 5,
    is_active: true,
    seo_title: "Tissue Culture In-Vitro Aquarium Plants | Ceylon Aquatic Plants",
    seo_description: "Sterile 1-2-Grow in-vitro tissue cultured aquarium plants. Free from snails, spores, and algae. Produced in Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "c1000000-0000-0000-0000-000000000007",
    slug: "plant-production",
    name: "Plant Production",
    short_description: "Sunlit Sri Lankan nursery field beds and submersed cultivation tanks producing clean, acclimatized aquatic plant stock.",
    full_description: "Our open-air cultivation terraces and submersed glasshouse tanks across Ceylon propagate hardy stem and rosette species under natural tropical sunlight and mineral-pure spring water.",
    image_url: "/images/plant-production/rotala-macrandra-in-field.jpg",
    display_order: 6,
    is_active: true,
    seo_title: "Aquatic Plant Production & Field Nursery | Ceylon Aquatic Plants",
    seo_description: "Sunlit tropical field cultivation and submersed production basins at Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "c1000000-0000-0000-0000-000000000006",
    slug: "other-products",
    name: "Other Products",
    short_description: "Natural driftwood, botanicals, aquatic moss pads, stone mounts, and specialized aquascaping foundation accessories.",
    full_description: "Complementary natural aquascaping materials, natural seed pads, pre-mounted driftwood pieces, and specialized natural aquarium accessories.",
    image_url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=80",
    display_order: 7,
    is_active: true,
    seo_title: "Aquascaping Botanicals & Accessories | Ceylon Aquatic Plants",
    seo_description: "Natural driftwood, moss pads, and botanical decor for planted aquariums and biotope scapes.",
    created_at: new Date().toISOString(),
  },
];

const initialPlants: Plant[] = [
  {
    id: "p1000000-0000-0000-0000-000000000031",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "alternanthera-lilacina-bunch",
    name: "Alternanthera 'Lila'",
    scientific_name: "Alternanthera lilacina",
    short_description: "Broad opposite leaves with vibrant lilac-magenta undersides and rich olive-burgundy upper foliage.",
    full_description: "Alternanthera lilacina is a striking stem bunch plant prized for its contrasting magenta-violet undersides and hardy growth. Under moderate to high lighting, the stems form lush colorful focal clusters in midground and background layouts.",
    main_image_url: "/images/plants-bunch/alternanthera-lilacina-bunch.jpg",
    origin: "South America",
    growth_rate: "Medium",
    plant_height: "20 - 40 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Maintain iron and potassium levels to preserve rich violet undersides. Replant trimmed tops directly into substrate.",
    is_featured: true,
    is_published: true,
    seo_title: "Alternanthera 'Lila' | Ceylon Aquatic Plants",
    seo_description: "Alternanthera 'Lila' (Alternanthera lilacina) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000035",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "hygrophila-balsamica-bunch",
    name: "Aromatic swampweed",
    scientific_name: "Hygrophila balsamica",
    short_description: "Deeply pinnatifid feathery bright green foliage on sturdy upright stems creating dramatic texture.",
    full_description: "Hygrophila balsamica produces finely serrated, aromatic needle-like submerged leaves along robust green stems. Ideal for creating airy, lacy background backdrops in planted aquariums.",
    main_image_url: "/images/plants-bunch/hygrophila-balsamica-bunch.jpg",
    origin: "South & Southeast Asia",
    growth_rate: "Fast",
    plant_height: "25 - 50 cm",
    light_demand: "Medium to High",
    co2_requirement: "Optional",
    temperature_range: "22 - 28 °C",
    placement: "Background",
    care_instructions: "Thrives in submerged aquariums with ample light and nutrient dosing. Prune tops regularly to prevent shading lower leaves.",
    is_featured: false,
    is_published: true,
    seo_title: "Aromatic swampweed | Ceylon Aquatic Plants",
    seo_description: "Aromatic swampweed (Hygrophila balsamica) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000001",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "bacopa-salzmannii-purple-bunch",
    name: "Bacopa sp. Araguaia",
    scientific_name: "Bacopa salzmannii 'Purple'",
    short_description: "Rare deep burgundy-purple stems and rounded opposite leaves adding rich dark contrast.",
    full_description: "Bacopa salzmannii 'Purple' (Bacopa sp. Araguaia) is a prized stem cultivar distinguished by its sturdy plum-colored stems and thick opposite rounded leaves that flush deep wine-purple under strong illumination.",
    main_image_url: "/images/plants-bunch/bacopa-salzmannii-purple-bunch.jpg",
    origin: "South America (Araguaia Basin)",
    growth_rate: "Slow to Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "20 - 28 °C",
    placement: "Midground",
    care_instructions: "Benefits from CO2 injection and iron supplementation for deep burgundy tones. Easy to propagate by stem cuttings.",
    is_featured: true,
    is_published: true,
    seo_title: "Bacopa sp. Araguaia | Ceylon Aquatic Plants",
    seo_description: "Bacopa sp. Araguaia (Bacopa salzmannii 'Purple') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000034",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "hygrophila-cordata-red-bunch",
    name: "Gangster red plant",
    scientific_name: "Hygrophila cordata 'Red'",
    short_description: "Elongated lance-shaped bronze-red leaves with bright contrasting central midribs.",
    full_description: "Hygrophila cordata 'Red' develops upright stems clad in narrow pointed leaves that shift from olive-green to warm bronze and crimson under good aquarium light.",
    main_image_url: "/images/plants-bunch/hygrophila-cordata-red-bunch.jpg",
    origin: "Southeast Asia",
    growth_rate: "Medium to Fast",
    plant_height: "20 - 45 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Background",
    care_instructions: "Adaptable to a wide range of water hardness levels. Trim tops periodically to promote denser branching.",
    is_featured: false,
    is_published: true,
    seo_title: "Gangster red plant | Ceylon Aquatic Plants",
    seo_description: "Gangster red plant (Hygrophila cordata 'Red') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000036",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "hygrophila-parawitota-bunch",
    name: "Hygrophila corymbosa",
    scientific_name: "Hygrophila corymbosa 'Parawitota'",
    short_description: "Hardy lush emerald-green elliptical leaves bundled with strong healthy white root development.",
    full_description: "Cultivated in Sri Lankan sun-drenched basins, Hygrophila corymbosa 'Parawitota' is a resilient stem plant offering vibrant bright green foliage and rapid nutrient uptake.",
    main_image_url: "/images/plants-bunch/hygrophila-parawitota-bunch.jpg",
    origin: "Sri Lanka / Southeast Asia",
    growth_rate: "Fast",
    plant_height: "20 - 45 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Ideal for beginners and low-tech planted aquariums. Plant bunch stems spaced slightly apart for root aeration.",
    is_featured: false,
    is_published: true,
    seo_title: "Hygrophila corymbosa | Ceylon Aquatic Plants",
    seo_description: "Hygrophila corymbosa (Hygrophila corymbosa 'Parawitota') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000033",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "bacopa-caroliniana-yellow-flame-bunch",
    name: "Lemon bacopa",
    scientific_name: "Bacopa caroliniana 'Yellow flame'",
    short_description: "Thick aromatic stems with fleshy golden-olive to yellow-blushed opposite rounded leaves.",
    full_description: "Bacopa caroliniana 'Yellow flame' features upright stems bearing paired, thick leaves that shimmer warm chartreuse and amber-gold near the surface. Very durable and easy to grow.",
    main_image_url: "/images/plants-bunch/bacopa-caroliniana-yellow-flame-bunch.jpg",
    origin: "North America",
    growth_rate: "Slow to Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "18 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Very forgiving stem plant; thrives with basic liquid nutrients and moderate illumination.",
    is_featured: false,
    is_published: true,
    seo_title: "Lemon bacopa | Ceylon Aquatic Plants",
    seo_description: "Lemon bacopa (Bacopa caroliniana 'Yellow flame') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000039",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "myriophyllum-mattogrossense-bunch",
    name: "Mattogrosso milfoil",
    scientific_name: "Myriophyllum mattogrossene",
    short_description: "Fine feathery emerald-green whorled foliage forming soft textured clouds in the background.",
    full_description: "Myriophyllum mattogrossene grows rapidly into delicate, finely divided plumes of bright green leaves, offering excellent refuge for small fish and shrimp.",
    main_image_url: "/images/plants-bunch/myriophyllum-mattogrossense-bunch.jpg",
    origin: "South America (Mato Grosso)",
    growth_rate: "Fast",
    plant_height: "25 - 50 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Background",
    care_instructions: "Trim tall stems above mid-height and replant shoots to keep dense background foliage.",
    is_featured: false,
    is_published: true,
    seo_title: "Mattogrosso milfoil | Ceylon Aquatic Plants",
    seo_description: "Mattogrosso milfoil (Myriophyllum mattogrossene) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000037",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "hygrophila-stricta-bunch",
    name: "Needs Manual Verification - Hygrophila Stricta",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: photo filename Hygrophila Stricta.jpg has no separate Excel entry (Excel lists WP179 Nomaphila stricta / corymbosa stricta, already matched in Potted Plants).",
    full_description: "Needs Manual Verification: photo filename Hygrophila Stricta.jpg has no separate Excel entry (Excel lists WP179 Nomaphila stricta / corymbosa stricta, already matched in Potted Plants).",
    main_image_url: "/images/manual-verification/hygrophila-stricta-bunch.jpg",
    origin: "Southeast Asia",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Hygrophila Stricta | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Hygrophila Stricta (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000002",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "ludwigia-palustris-super-red-bunch",
    name: "Needs Manual Verification - Ludwigia palustris Super red",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: photo filename Ludwigia palustris Super red.jpg could correspond to Excel WP265 (Ludwegia species 'Super Red'), WP157 (Ludwegia palustris), or WP296 (Ludwigia super Red Bonsai).",
    full_description: "Needs Manual Verification: photo filename Ludwigia palustris Super red.jpg could correspond to Excel WP265 (Ludwegia species 'Super Red'), WP157 (Ludwegia palustris), or WP296 (Ludwigia super Red Bonsai).",
    main_image_url: "/images/manual-verification/ludwigia-palustris-super-red-bunch.jpg",
    origin: "North & Central America",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Ludwigia palustris Super red | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Ludwigia palustris Super red (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000038",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "ludwigia-inclinata-bunch",
    name: "primrose inclinata",
    scientific_name: "Ludwegia inclinata",
    short_description: "Lustrous coppery-amber and reddish-orange lanceolate leaves on tall graceful stems.",
    full_description: "Ludwegia inclinata produces striking warm bronze-orange foliage with contrasting pale undersides, creating vibrant warm transitions in nature-style aquariums.",
    main_image_url: "/images/plants-bunch/ludwigia-inclinata-bunch.jpg",
    origin: "Central & South America",
    growth_rate: "Medium to Fast",
    plant_height: "25 - 45 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "22 - 28 °C",
    placement: "Background",
    care_instructions: "Requires soft to moderately soft water, regular micronutrients, and bright lighting for best color.",
    is_featured: false,
    is_published: true,
    seo_title: "primrose inclinata | Ceylon Aquatic Plants",
    seo_description: "primrose inclinata (Ludwegia inclinata) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000040",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "rotala-mexicana-bunch",
    name: "Rotala mexicana",
    scientific_name: "Rotala mexicana",
    short_description: "Fine whorled linear leaves shifting from fresh green below to vivid rose-pink apical crowns.",
    full_description: "Rotala mexicana features delicate narrow whorled leaves that develop soft pink and violet hues along upper stems when grown under strong tropical light.",
    main_image_url: "/images/plants-bunch/rotala-mexicana-bunch.jpg",
    origin: "Central & South America",
    growth_rate: "Medium to Fast",
    plant_height: "15 - 35 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Keep well-lit and dose iron and nitrate steadily for lush pink-tipped shoots.",
    is_featured: false,
    is_published: true,
    seo_title: "Rotala mexicana | Ceylon Aquatic Plants",
    seo_description: "Rotala mexicana (Rotala mexicana) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000032",
    category_id: "c1000000-0000-0000-0000-000000000001",
    slug: "alternanthera-reineckii-bunch",
    name: "Scarlet Temple",
    scientific_name: "Alternanthera reineckii",
    short_description: "Classic crimson and rose-pink lance-shaped stem plant creating bright vertical color accents.",
    full_description: "Alternanthera reineckii (Scarlet Temple) is an iconic red aquarium stem plant. Its slender pointed leaves exhibit intense scarlet tones under high illumination.",
    main_image_url: "/images/plants-bunch/alternanthera-reineckii-bunch.jpg",
    origin: "South America",
    growth_rate: "Medium",
    plant_height: "20 - 45 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide iron-rich liquid fertilizer and CO2 for optimal magenta coloration and compact internodes.",
    is_featured: false,
    is_published: true,
    seo_title: "Scarlet Temple | Ceylon Aquatic Plants",
    seo_description: "Scarlet Temple (Alternanthera reineckii) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000081",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "blyxa-aubertii-potted",
    name: "Bamboo plant",
    scientific_name: "Blyxa aubertii",
    short_description: "Graceful grass-like rosette with upright arching ribbon blades and delicate transverse striping.",
    full_description: "Blyxa aubertii forms a dense, tall fountain of translucent green narrow leaves in mineral wool pots, ideal for adding natural riverbed movement.",
    main_image_url: "/images/potted-plants/blyxa-aubertii.jpg",
    origin: "Tropical Asia / Madagascar",
    growth_rate: "Medium",
    plant_height: "20 - 45 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "22 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Benefits from nutrient-rich substrate or root tabs beneath the rosette.",
    is_featured: false,
    is_published: true,
    seo_title: "Bamboo plant | Ceylon Aquatic Plants",
    seo_description: "Bamboo plant (Blyxa aubertii) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000082",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "nymphaea-micrantha-potted",
    name: "Blue star water lily",
    scientific_name: "Nymphaea micrantha (Tri colour)",
    short_description: "Striking potted aquatic lily with vibrant green leaves heavily mottled in deep burgundy blotches.",
    full_description: "Nymphaea micrantha (Tri colour) produces dramatic arrowhead-to-cordate underwater foliage speckled with crimson spots, serving as an eye-catching solitary centerpiece.",
    main_image_url: "/images/potted-plants/nymphaea-micrantha.jpg",
    origin: "West Africa",
    growth_rate: "Medium",
    plant_height: "15 - 40 cm",
    light_demand: "Medium to High",
    co2_requirement: "Optional",
    temperature_range: "22 - 28 °C",
    placement: "Midground / Centerpiece",
    care_instructions: "Insert root fertilizer tabs near the bulb/crown and trim floating runners if keeping foliage compact and submerged.",
    is_featured: true,
    is_published: true,
    seo_title: "Blue star water lily | Ceylon Aquatic Plants",
    seo_description: "Blue star water lily (Nymphaea micrantha (Tri colour)) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000054",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "bacopa-caroliniana-potted",
    name: "Blue Water Hyssop",
    scientific_name: "Bacopa caroliniana",
    short_description: "Sturdy potted stems lined with thick, aromatic emerald rounded leaves for easy placement.",
    full_description: "Established in rockwool pots, Bacopa caroliniana is one of the easiest and hardiest stem plants for freshwater aquariums, producing neat vertical pillars of green foliage.",
    main_image_url: "/images/potted-plants/bacopa-caroliniana.jpg",
    origin: "North America",
    growth_rate: "Slow to Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Optional",
    temperature_range: "18 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Very undemanding. Thrives in low-tech aquariums without CO2 supplementation.",
    is_featured: false,
    is_published: true,
    seo_title: "Blue Water Hyssop | Ceylon Aquatic Plants",
    seo_description: "Blue Water Hyssop (Bacopa caroliniana) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000089",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "cabomba-pulcherrima-potted",
    name: "Carolina fanwort 'Purple'",
    scientific_name: "Cabomba pulcherrima",
    short_description: "Delicate feathery green fan foliage accented by warm bronze-purple crown tips.",
    full_description: "Cabomba pulcherrima develops intricate finely divided submerged leaves that acquire violet-bronze apical coloration under strong overhead illumination.",
    main_image_url: "/images/potted-plants/cabomba-pulcherrima.jpg",
    origin: "Southeastern North America",
    growth_rate: "Medium to Fast",
    plant_height: "25 - 45 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "20 - 27 °C",
    placement: "Background",
    care_instructions: "Provide strong lighting and gentle water movement; avoid burying rockwool deeply over stem bases.",
    is_featured: false,
    is_published: true,
    seo_title: "Carolina fanwort 'Purple' | Ceylon Aquatic Plants",
    seo_description: "Carolina fanwort 'Purple' (Cabomba pulcherrima) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000095",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "nomaphila-stricta-potted",
    name: "corymbosa stricta",
    scientific_name: "Nomaphila stricta",
    short_description: "Strong upright stems with bold narrow-lanceolate emerald leaves and pale silver undersides.",
    full_description: "Nomaphila stricta delivers sturdy vertical architecture, clean emerald foliage, and reliable resilience in established planted tanks.",
    main_image_url: "/images/potted-plants/nomaphila-stricta.jpg",
    origin: "Southeast Asia",
    growth_rate: "Fast",
    plant_height: "25 - 50 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Background",
    care_instructions: "Pinch growing tips when stems reach height to promote multi-stemmed bushy growth.",
    is_featured: false,
    is_published: true,
    seo_title: "corymbosa stricta | Ceylon Aquatic Plants",
    seo_description: "corymbosa stricta (Nomaphila stricta) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000059",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "limnophila-sessiliflora-potted",
    name: "Dwarf Ambulia",
    scientific_name: "Limnophila sessiliflora",
    short_description: "Radiating pinwheel whorls of finely divided bright green leaves offering rapid water filtration.",
    full_description: "Limnophila sessiliflora produces symmetrical circular whorls of feathery bright green leaves, quickly absorbing excess aquarium nutrients while staying softer and easier than Cabomba.",
    main_image_url: "/images/potted-plants/limnophila-sessiliflora.jpg",
    origin: "Southeast Asia / Sri Lanka",
    growth_rate: "Fast",
    plant_height: "20 - 45 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Background",
    care_instructions: "Excellent starter stem plant; closes its top whorls slightly at night as part of its natural rhythm.",
    is_featured: false,
    is_published: true,
    seo_title: "Dwarf Ambulia | Ceylon Aquatic Plants",
    seo_description: "Dwarf Ambulia (Limnophila sessiliflora) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000057",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "vallisneria-spiralis-potted",
    name: "Eel weed",
    scientific_name: "Vallisneria spiralis",
    short_description: "Classic bright green ribbon-leaved background plant that propagates rapidly by runners.",
    full_description: "Vallisneria spiralis forms graceful vertical curtains of narrow emerald blades that sway naturally with filter currents.",
    main_image_url: "/images/potted-plants/vallisneria-spiralis.jpg",
    origin: "Southern Europe / Asia",
    growth_rate: "Fast",
    plant_height: "30 - 60 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Low / Optional",
    temperature_range: "18 - 28 °C",
    placement: "Background",
    care_instructions: "Plant with the crown sitting just above substrate level; avoid liquid glutaraldehyde carbon products which may melt Vallisneria.",
    is_featured: false,
    is_published: true,
    seo_title: "Eel weed | Ceylon Aquatic Plants",
    seo_description: "Eel weed (Vallisneria spiralis) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000061",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "cabomba-caroliniana-potted",
    name: "Fanwort",
    scientific_name: "Cabomba caroliniana",
    short_description: "Delicate opposite feathery green fan-like leaves forming lush soft background thickets.",
    full_description: "Cabomba caroliniana is a classic oxygenating stem plant featuring finely divided opposite fan leaves that provide natural cover for small community fish and fry.",
    main_image_url: "/images/potted-plants/cabomba-caroliniana.jpg",
    origin: "North & South America",
    growth_rate: "Fast",
    plant_height: "25 - 55 cm",
    light_demand: "Medium to High",
    co2_requirement: "Optional",
    temperature_range: "18 - 27 °C",
    placement: "Background",
    care_instructions: "Ensure clean water free of suspended debris so fine fan leaves stay bright and healthy.",
    is_featured: false,
    is_published: true,
    seo_title: "Fanwort | Ceylon Aquatic Plants",
    seo_description: "Fanwort (Cabomba caroliniana) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000060",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "cabomba-piauhyensis-potted",
    name: "Fanwort 'Red'",
    scientific_name: "Cabomba piauhyensis",
    short_description: "Exquisite finely dissected fan leaves crowned with rich burgundy-crimson growing tips.",
    full_description: "Cabomba piauhyensis stands out for its delicate feathery fan structure flushed deep wine-red under intense aquarium illumination.",
    main_image_url: "/images/potted-plants/cabomba-piauhyensis.jpg",
    origin: "South America",
    growth_rate: "Medium to Fast",
    plant_height: "20 - 45 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "22 - 28 °C",
    placement: "Background Focal",
    care_instructions: "Requires bright lighting, soft acidic water, and CO2 supplementation to sustain vivid red tops.",
    is_featured: false,
    is_published: true,
    seo_title: "Fanwort 'Red' | Ceylon Aquatic Plants",
    seo_description: "Fanwort 'Red' (Cabomba piauhyensis) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000051",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "aponogeton-natans-potted",
    name: "Floating Lace Plant",
    scientific_name: "Aponogeton natans",
    short_description: "Graceful tuberous rosette with slender petioles and wavy-margined oblong bright green leaves.",
    full_description: "Aponogeton natans is a native Sri Lankan and South Asian aquatic rosette producing both undulating submerged blades and long-petioled surface leaves.",
    main_image_url: "/images/potted-plants/aponogeton-natans.jpg",
    origin: "Sri Lanka / India",
    growth_rate: "Medium to Fast",
    plant_height: "20 - 45 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Enjoys nutrient-rich substrate and bright light; prune surface leaves if desired to encourage denser submerged rosettes.",
    is_featured: false,
    is_published: true,
    seo_title: "Floating Lace Plant | Ceylon Aquatic Plants",
    seo_description: "Floating Lace Plant (Aponogeton natans) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000084",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "rotala-macrandra-yellow-leaf-potted",
    name: "Giant Yellow Rotala",
    scientific_name: "Rotala macrandra 'Yellow'",
    short_description: "Luminous chartreuse-yellow broad opposite leaves tipped with delicate coral-pink new growth.",
    full_description: "Rotala macrandra 'Yellow' offers rare golden-yellow foliage accented with soft rose apices, providing extraordinary sunlit contrast in Dutch and nature aquascapes.",
    main_image_url: "/images/potted-plants/rotala-macrandra-yellow-leaf.jpg",
    origin: "India (Cultivar)",
    growth_rate: "Medium",
    plant_height: "20 - 40 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "22 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Maintain steady CO2 and balanced macro/micronutrients for large vibrant leaves.",
    is_featured: false,
    is_published: true,
    seo_title: "Giant Yellow Rotala | Ceylon Aquatic Plants",
    seo_description: "Giant Yellow Rotala (Rotala macrandra 'Yellow') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000086",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "polygonum-pedunculare-potted",
    name: "largeleaf jointweed",
    scientific_name: "Polygonum pedunculare",
    short_description: "Graceful jointed stems lined with alternate tapering bronze-green pointed leaves.",
    full_description: "Polygonum pedunculare features articulated stems with warm copper-tinted upper foliage, offering a distinctive Asian stream-bank silhouette.",
    main_image_url: "/images/potted-plants/polygonum-pedunculare.jpg",
    origin: "South & Southeast Asia",
    growth_rate: "Medium to Fast",
    plant_height: "25 - 45 cm",
    light_demand: "Medium to High",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Background",
    care_instructions: "Thrives in moderate to high light with rich substrate or liquid fertilization.",
    is_featured: false,
    is_published: true,
    seo_title: "largeleaf jointweed | Ceylon Aquatic Plants",
    seo_description: "largeleaf jointweed (Polygonum pedunculare) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000085",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "limnophila-aromaticoides-potted",
    name: "Limnophila aromaticoides",
    scientific_name: "Limnophila aromaticoides",
    short_description: "Thick fresh green stems bearing neat whorls of serrated bright emerald lance leaves.",
    full_description: "Limnophila aromaticoides grows as compact, sturdy emerald stems with crisp toothed foliage, bringing bright green structural rhythm to midground groups.",
    main_image_url: "/images/potted-plants/limnophila-aromaticoides.jpg",
    origin: "Southeast Asia",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Responsive to regular trimming; cut tops can be replanted for dense bush-like clusters.",
    is_featured: false,
    is_published: true,
    seo_title: "Limnophila aromaticoides | Ceylon Aquatic Plants",
    seo_description: "Limnophila aromaticoides (Limnophila aromaticoides) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000087",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "hygrophila-polysperma-potted",
    name: "Miramar weed",
    scientific_name: "Hygrophila polisperma",
    short_description: "One of the hardiest fast-growing aquatic stem plants with bronze-tipped olive-green leaves.",
    full_description: "Hygrophila polisperma is celebrated for effortless growth and vigorous biological filtration. Under bright aquarium lighting, top leaves take on a warm golden-bronze blush.",
    main_image_url: "/images/potted-plants/hygrophila-polysperma.jpg",
    origin: "South & Southeast Asia",
    growth_rate: "Very Fast",
    plant_height: "20 - 45 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Optional",
    temperature_range: "18 - 28 °C",
    placement: "Background",
    care_instructions: "Ideal for newly established tanks to outcompete algae; prune regularly as stems reach the water surface.",
    is_featured: false,
    is_published: true,
    seo_title: "Miramar weed | Ceylon Aquatic Plants",
    seo_description: "Miramar weed (Hygrophila polisperma) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000055",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "bacopa-crenata-variegated-potted",
    name: "Money wort 'Variegated'",
    scientific_name: "Bacopa crenata 'Variegated'",
    short_description: "Bright green serrated leaves marbled with luminous golden-yellow variegation.",
    full_description: "Bacopa crenata 'Variegated' brightens planted layouts with mottled lemon-gold patterning across neat opposite serrated leaves.",
    main_image_url: "/images/potted-plants/bacopa-crenata-variegated.jpg",
    origin: "Tropical / Cultivar",
    growth_rate: "Medium",
    plant_height: "15 - 30 cm",
    light_demand: "Medium to High",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground",
    care_instructions: "Brighter lighting enhances gold variegation patterns across upper stems.",
    is_featured: false,
    is_published: true,
    seo_title: "Money wort 'Variegated' | Ceylon Aquatic Plants",
    seo_description: "Money wort 'Variegated' (Bacopa crenata 'Variegated') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000062",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "eustralis-brown-leaf-potted",
    name: "Needs Manual Verification - Eustralis spe. 'Brown leaf'",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: photo filename Eustralis spe. 'Brown leaf'.jpg has no matching Excel entry.",
    full_description: "Needs Manual Verification: photo filename Eustralis spe. 'Brown leaf'.jpg has no matching Excel entry.",
    main_image_url: "/images/manual-verification/eustralis-brown-leaf-potted.jpg",
    origin: "Australia / Southeast Asia",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Eustralis spe. 'Brown leaf' | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Eustralis spe. 'Brown leaf' (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000090",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "limnophila-aromaticoides-colour-potted",
    name: "Needs Manual Verification - Limnophila aromaticoides 'Colour'",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: photo filename Limnophila aromaticoides 'Colour'.jpg does not match Excel's 'hybrid Purple' or 'Variegated' cultivar names exactly.",
    full_description: "Needs Manual Verification: photo filename Limnophila aromaticoides 'Colour'.jpg does not match Excel's 'hybrid Purple' or 'Variegated' cultivar names exactly.",
    main_image_url: "/images/manual-verification/limnophila-aromaticoides-colour-potted.jpg",
    origin: "Southeast Asia",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Limnophila aromaticoides 'Colour' | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Limnophila aromaticoides 'Colour' (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000053",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "ludwigia-repens-rubin-potted",
    name: "Needs Manual Verification - Ludwegia repens",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: two different photos (Ludwegia repens.jpg and Ludwegia repens - Pot.jpg) exist alongside Excel WP146 (Evening primrose) and WP155 (Creeping primrose 'Purple').",
    full_description: "Needs Manual Verification: two different photos (Ludwegia repens.jpg and Ludwegia repens - Pot.jpg) exist alongside Excel WP146 (Evening primrose) and WP155 (Creeping primrose 'Purple').",
    main_image_url: "/images/manual-verification/ludwegia-repens-potted.jpg",
    origin: "North America",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Ludwegia repens | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Ludwegia repens (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000099",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "ludwigia-repens-green-pot-review",
    name: "Needs Manual Verification - Ludwegia repens - Pot",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: second Ludwigia repens pot photo (Ludwegia repens - Pot.jpg) awaiting cultivar confirmation.",
    full_description: "Needs Manual Verification: second Ludwigia repens pot photo (Ludwegia repens - Pot.jpg) awaiting cultivar confirmation.",
    main_image_url: "/images/manual-verification/ludwegia-repens-pot-potted.jpg",
    origin: "North America",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Ludwegia repens - Pot | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Ludwegia repens - Pot (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000083",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "mayaca-fluviatilis-potted",
    name: "Needs Manual Verification - Mayaca fluviatilis",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: Mayaca fluviatilis does not appear in the Excel list (Excel only lists WP167 Mayaca sellowiniana and WP168 Mayaca vandelii).",
    full_description: "Needs Manual Verification: Mayaca fluviatilis does not appear in the Excel list (Excel only lists WP167 Mayaca sellowiniana and WP168 Mayaca vandelii).",
    main_image_url: "/images/manual-verification/mayaca-fluviatilis-potted.jpg",
    origin: "South America",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Mayaca fluviatilis | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Mayaca fluviatilis (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000088",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "nomaphila-corymbosa-green-leaf-potted",
    name: "Needs Manual Verification - Nomaphila corymbosa 'Green leaf'",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: could correspond to Excel WP177 (Nomaphila 'Green Leaf') or WP265 (Nomaphila corymbosa 'Green').",
    full_description: "Needs Manual Verification: could correspond to Excel WP177 (Nomaphila 'Green Leaf') or WP265 (Nomaphila corymbosa 'Green').",
    main_image_url: "/images/manual-verification/nomaphila-corymbosa-green-leaf-potted.jpg",
    origin: "Southeast Asia",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Nomaphila corymbosa 'Green leaf' | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Nomaphila corymbosa 'Green leaf' (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000056",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "bacopa-madagascariensis-potted",
    name: "Pennell",
    scientific_name: "Bacopa madagascarienesis",
    short_description: "Erect light-green stems with thick opposite oblong-spatulate leaves and compact habit.",
    full_description: "Bacopa madagascarienesis is an uncommon, structurally crisp Bacopa species whose upright pale green leaves hold a clean architectural posture.",
    main_image_url: "/images/potted-plants/bacopa-madagascariensis.jpg",
    origin: "Madagascar",
    growth_rate: "Slow to Medium",
    plant_height: "15 - 30 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground",
    care_instructions: "Provide clean water and medium lighting; propagates readily from stem cuttings.",
    is_featured: false,
    is_published: true,
    seo_title: "Pennell | Ceylon Aquatic Plants",
    seo_description: "Pennell (Bacopa madagascarienesis) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000091",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "ammannia-gracilis-potted",
    name: "Red Ammania",
    scientific_name: "Ammania gracilis",
    short_description: "Bold upright stems adorned with broad terracotta-orange to scarlet opposite leaves.",
    full_description: "Ammania gracilis is one of the largest and most striking red stem plants in aquascaping, radiating warm copper and cognac tones in background groupings.",
    main_image_url: "/images/potted-plants/ammannia-gracilis.jpg",
    origin: "West Africa",
    growth_rate: "Medium",
    plant_height: "25 - 50 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "22 - 28 °C",
    placement: "Background",
    care_instructions: "Demands strong light, CO2 injection, and steady iron/potassium levels.",
    is_featured: true,
    is_published: true,
    seo_title: "Red Ammania | Ceylon Aquatic Plants",
    seo_description: "Red Ammania (Ammania gracilis) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000092",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "myriophyllum-tuberculatum-potted",
    name: "Red watermilfoil",
    scientific_name: "Myriophyllum tuberculatum",
    short_description: "Luminous rusty-orange to copper-red feathery needle whorls forming dramatic soft plumes.",
    full_description: "Myriophyllum tuberculatum brings both ultra-fine feathery texture and glowing orange-red coloration to high-light planted aquariums.",
    main_image_url: "/images/potted-plants/myriophyllum-tuberculatum.jpg",
    origin: "South & Southeast Asia",
    growth_rate: "Medium to Fast",
    plant_height: "20 - 45 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "22 - 28 °C",
    placement: "Background Focal",
    care_instructions: "Keep water clean of detritus and supply high light plus CO2 for bright red whorls.",
    is_featured: false,
    is_published: true,
    seo_title: "Red watermilfoil | Ceylon Aquatic Plants",
    seo_description: "Red watermilfoil (Myriophyllum tuberculatum) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000093",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "limnophila-aromatica-potted",
    name: "Rice paddy herb",
    scientific_name: "Limnophila aromatica",
    short_description: "Aromatic whorled narrow serrated stems with emerald lower foliage and deep violet-red tops.",
    full_description: "Limnophila aromatica is an iconic aquascaping stem plant valued for its sculptural whorls that flush magenta-purple along the upper portions under intense light.",
    main_image_url: "/images/potted-plants/limnophila-aromatica.jpg",
    origin: "Southeast Asia",
    growth_rate: "Medium",
    plant_height: "25 - 50 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "22 - 28 °C",
    placement: "Background",
    care_instructions: "Thrives with CO2, soft water, and low-to-moderate nitrates for maximum purple coloration.",
    is_featured: false,
    is_published: true,
    seo_title: "Rice paddy herb | Ceylon Aquatic Plants",
    seo_description: "Rice paddy herb (Limnophila aromatica) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000052",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "alternanthera-reineckii-potted",
    name: "Scarlet Temple",
    scientific_name: "Alternanthera reineckii",
    short_description: "Established net-pot specimen featuring slender pointed stems with ruby-red leaf undersides.",
    full_description: "Rooted cleanly in inert mineral wool pots, Alternanthera reineckii adapts seamlessly to midground clusters, bringing vivid red contrast.",
    main_image_url: "/images/potted-plants/alternanthera-reineckii.jpg",
    origin: "South America",
    growth_rate: "Medium",
    plant_height: "20 - 40 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide iron fertilization and trim stems regularly to keep lower leaves well-lit.",
    is_featured: false,
    is_published: true,
    seo_title: "Scarlet Temple | Ceylon Aquatic Plants",
    seo_description: "Scarlet Temple (Alternanthera reineckii) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000094",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "mayaca-sellowiana-potted",
    name: "Stream Bogmoss",
    scientific_name: "Mayaca sellowiniana",
    short_description: "Dense bushy plumes of soft needle-like emerald foliage with delicate warm tip highlights.",
    full_description: "Mayaca sellowiniana is a graceful soft-leaved stem plant forming tall, lush feathery curtains ideal for filling aquarium backgrounds softly.",
    main_image_url: "/images/potted-plants/mayaca-sellowiana.jpg",
    origin: "South America",
    growth_rate: "Fast",
    plant_height: "20 - 45 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "20 - 28 °C",
    placement: "Background",
    care_instructions: "Thrives in soft, slightly acidic water with iron supplementation.",
    is_featured: false,
    is_published: true,
    seo_title: "Stream Bogmoss | Ceylon Aquatic Plants",
    seo_description: "Stream Bogmoss (Mayaca sellowiniana) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000003",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "echinodorus-parviflorus-tropica-potted",
    name: "Sword 'Tropica'",
    scientific_name: "Echinodorus par. 'Tropica'",
    short_description: "Compact broad-leaved dwarf sword forming neat dark-veined rosettes in rockwool pots.",
    full_description: "Echinodorus par. 'Tropica' is prized for its compact size and wide, textured green leaves with pronounced veins, ideal for foreground-to-midground accents in smaller tanks.",
    main_image_url: "/images/potted-plants/echinodorus-parviflorus-tropica.jpg",
    origin: "South America (Cultivar)",
    growth_rate: "Slow to Medium",
    plant_height: "10 - 20 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Foreground to Midground",
    care_instructions: "Benefits from nutrient-rich substrate; stays pleasantly compact even under low-tech lighting.",
    is_featured: true,
    is_published: true,
    seo_title: "Sword 'Tropica' | Ceylon Aquatic Plants",
    seo_description: "Sword 'Tropica' (Echinodorus par. 'Tropica') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000004",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "echinodorus-subalatus-potted",
    name: "Sword subalatus",
    scientific_name: "Echinodorus subalatus",
    short_description: "Majestic solitary rosette sword with tall upright lance-shaped emerald blades.",
    full_description: "Echinodorus subalatus grows into an impressive structural centerpiece in medium and large aquariums, featuring strong petioles and broad bright green sword leaves.",
    main_image_url: "/images/potted-plants/echinodorus-subalatus.jpg",
    origin: "Central & South America",
    growth_rate: "Medium",
    plant_height: "25 - 50 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Background / Centerpiece",
    care_instructions: "Heavy root feeder; place root fertilizer tabs into substrate around the pot.",
    is_featured: true,
    is_published: true,
    seo_title: "Sword subalatus | Ceylon Aquatic Plants",
    seo_description: "Sword subalatus (Echinodorus subalatus) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000096",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "vallisneria-gigantea-potted",
    name: "Tape grass",
    scientific_name: "Vallisneria gigantea",
    short_description: "Broad, sturdy dark-olive to emerald ribbon blades tailored for tall aquarium backgrounds.",
    full_description: "Vallisneria gigantea forms dramatic tall ribbons that arch across the aquarium surface, ideal for large cichlid, discus, or biotope aquariums.",
    main_image_url: "/images/potted-plants/vallisneria-gigantea.jpg",
    origin: "Asia / Australia",
    growth_rate: "Fast",
    plant_height: "40 - 90 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Optional",
    temperature_range: "18 - 28 °C",
    placement: "Background",
    care_instructions: "Very hardy in medium-hard water; keep crown uncovered when planting.",
    is_featured: false,
    is_published: true,
    seo_title: "Tape grass | Ceylon Aquatic Plants",
    seo_description: "Tape grass (Vallisneria gigantea) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000097",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "nomaphila-siamensis-potted",
    name: "Temple plant",
    scientific_name: "Nomaphila siamensis",
    short_description: "Dense bushy potted stems with tapered bright emerald leaves and rapid healthy growth.",
    full_description: "Nomaphila siamensis develops closely spaced internodes and long bright green leaves, making it effortless to shape into vibrant bushes.",
    main_image_url: "/images/potted-plants/nomaphila-siamensis.jpg",
    origin: "Thailand / Southeast Asia",
    growth_rate: "Fast",
    plant_height: "20 - 40 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Easy and fast-growing; trim regularly to maintain dense compact form.",
    is_featured: false,
    is_published: true,
    seo_title: "Temple plant | Ceylon Aquatic Plants",
    seo_description: "Temple plant (Nomaphila siamensis) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000098",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "tonina-belem-potted",
    name: "Tonina 'Belem'",
    scientific_name: "Tonina spe. 'Belem'",
    short_description: "Star-shaped spiraling bright green terminal rosettes for connoisseur soft-water aquascapes.",
    full_description: "Tonina spe. 'Belem' is a sought-after botanical rarity forming symmetrical palm-like crowns of vibrant lime-green linear leaves.",
    main_image_url: "/images/potted-plants/tonina-belem.jpg",
    origin: "Brazil (Belem / Amazon)",
    growth_rate: "Medium",
    plant_height: "15 - 30 cm",
    light_demand: "High",
    co2_requirement: "Required",
    temperature_range: "22 - 28 °C",
    placement: "Midground Focal",
    care_instructions: "Requires soft acidic water (low KH), CO2 injection, and bright lighting.",
    is_featured: false,
    is_published: true,
    seo_title: "Tonina 'Belem' | Ceylon Aquatic Plants",
    seo_description: "Tonina 'Belem' (Tonina spe. 'Belem') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000058",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "hydrocotyle-leucocephala-potted",
    name: "water pennywort",
    scientific_name: "Hydrocotyle leucocephala",
    short_description: "Bright round umbrella-like green leaves on vigorous climbing or floating stems.",
    full_description: "Hydrocotyle leucocephala produces cheerful scalloped round leaves along trailing stems that can either root into substrate or drape near the surface.",
    main_image_url: "/images/potted-plants/hydrocotyle-leucocephala.jpg",
    origin: "South America",
    growth_rate: "Fast",
    plant_height: "20 - 50 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Optional",
    temperature_range: "18 - 28 °C",
    placement: "Midground / Background / Surface",
    care_instructions: "Very forgiving nutrient absorber; easily shaped by trimming runners.",
    is_featured: false,
    is_published: true,
    seo_title: "water pennywort | Ceylon Aquatic Plants",
    seo_description: "water pennywort (Hydrocotyle leucocephala) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000063",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "eustralis-stellata-potted",
    name: "Water star",
    scientific_name: "Eustralis stellata",
    short_description: "Dramatic violet-magenta whorled star crowns creating an unmistakable vertical centerpiece.",
    full_description: "Eustralis stellata forms thick upright stems surrounded by slender serrated leaves blushing vivid rose-purple at the crown.",
    main_image_url: "/images/potted-plants/eustralis-stellata.jpg",
    origin: "Australia / Southeast Asia",
    growth_rate: "Medium",
    plant_height: "20 - 50 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "22 - 28 °C",
    placement: "Background Centerpiece",
    care_instructions: "Needs high light, CO2, and steady micronutrients to maintain vivid magenta crown tones.",
    is_featured: true,
    is_published: true,
    seo_title: "Water star | Ceylon Aquatic Plants",
    seo_description: "Water star (Eustralis stellata) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000064",
    category_id: "c1000000-0000-0000-0000-000000000002",
    slug: "cabomba-aquatica-potted",
    name: "Yellow Cabomba",
    scientific_name: "Cabomba aquatica",
    short_description: "Classic golden-green finely divided opposite fan foliage with warm bronze-yellow crown hues.",
    full_description: "Cabomba aquatica displays extraordinarily delicate round fan whorls of bright green and warm amber-yellow, lending classic botanical movement.",
    main_image_url: "/images/potted-plants/cabomba-aquatica.jpg",
    origin: "South America",
    growth_rate: "Medium",
    plant_height: "25 - 50 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "22 - 28 °C",
    placement: "Background",
    care_instructions: "Demands bright illumination, soft water, and regular micronutrient dosing.",
    is_featured: false,
    is_published: true,
    seo_title: "Yellow Cabomba | Ceylon Aquatic Plants",
    seo_description: "Yellow Cabomba (Cabomba aquatica) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000005",
    category_id: "c1000000-0000-0000-0000-000000000003",
    slug: "water-mimosa-neptunia-oleracea",
    name: "Giant water sensitive plant",
    scientific_name: "Aeschynomeme fluitans (Mimosa)",
    short_description: "Sensitive floating pond botanical with spongy white stems and delicate feathery leaflets.",
    full_description: "Aeschynomeme fluitans (Mimosa) spreads across sunny garden ponds with touch-sensitive bipinnate foliage supported by naturally buoyant white spongy stems.",
    main_image_url: "/images/garden-pond-plants/aeschynomeme-fluitans.jpg",
    origin: "Tropical / Pond Cultivar",
    growth_rate: "Fast",
    plant_height: "Floating / 10 - 25 cm",
    light_demand: "High / Full Sun",
    co2_requirement: "Low",
    temperature_range: "22 - 32 °C",
    placement: "Pond Surface / Floating",
    care_instructions: "Place directly on calm sunny water surfaces with organic pond nutrients.",
    is_featured: true,
    is_published: true,
    seo_title: "Giant water sensitive plant | Ceylon Aquatic Plants",
    seo_description: "Giant water sensitive plant (Aeschynomeme fluitans (Mimosa)) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000022",
    category_id: "c1000000-0000-0000-0000-000000000003",
    slug: "hornwort-ceratophyllum-demersum",
    name: "Hornwort",
    scientific_name: "Ceratophyllum demersum",
    short_description: "Essential submerged oxygenating pond plant providing rapid biological water purification.",
    full_description: "Ceratophyllum demersum absorbs excess nitrates and phosphates directly from the pond water column, outcompeting algae while releasing vital oxygen.",
    main_image_url: "/images/garden-pond-plants/ceratophyllum-demersum.jpg",
    origin: "Cosmopolitan / Sri Lanka",
    growth_rate: "Very Fast",
    plant_height: "30 - 100 cm",
    light_demand: "Medium to High",
    co2_requirement: "Low",
    temperature_range: "15 - 30 °C",
    placement: "Submerged Oxygenator",
    care_instructions: "Allow to float submerged or anchor bundles lightly in pond baskets.",
    is_featured: true,
    is_published: true,
    seo_title: "Hornwort | Ceylon Aquatic Plants",
    seo_description: "Hornwort (Ceratophyllum demersum) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000023",
    category_id: "c1000000-0000-0000-0000-000000000003",
    slug: "asian-water-grass-hygroryza-aristata",
    name: "Assames",
    scientific_name: "Hygroyza aristata",
    short_description: "Distinctive floating grass featuring swollen spindle-shaped petioles and graceful bamboo-like leaves.",
    full_description: "Hygroyza aristata is a distinctive floating aquatic grass native to South Asia. Inflated leaf stalks act as natural floats supporting neat horizontal foliage mats.",
    main_image_url: "/images/garden-pond-plants/hygroyza-aristata.jpg",
    origin: "Sri Lanka / South Asia",
    growth_rate: "Medium",
    plant_height: "Floating / 5 - 15 cm",
    light_demand: "High / Full Sunlight",
    co2_requirement: "Low",
    temperature_range: "20 - 30 °C",
    placement: "Pond Surface / Floating",
    care_instructions: "Float on calm pond water receiving ample sunlight; fine roots shelter fish fry.",
    is_featured: true,
    is_published: true,
    seo_title: "Assames | Ceylon Aquatic Plants",
    seo_description: "Assames (Hygroyza aristata) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000024",
    category_id: "c1000000-0000-0000-0000-000000000003",
    slug: "water-primrose-ludwigia-adscendens",
    name: "creeping primrose-willow",
    scientific_name: "Ludwigia helminthorhitza",
    short_description: "Trailing water primrose with glossy emerald leaves and reddish stems for sunny pond margins.",
    full_description: "Ludwigia helminthorhitza spreads gracefully across calm garden pond margins with lush rounded opposite leaves and natural surface buoyancy.",
    main_image_url: "/images/garden-pond-plants/ludwigia-helminthorhitza.jpg",
    origin: "South & Central America / Tropical Pond Basins",
    growth_rate: "Fast",
    plant_height: "10 - 25 cm",
    light_demand: "High / Full Sun",
    co2_requirement: "Low",
    temperature_range: "20 - 32 °C",
    placement: "Pond Surface / Shallow Margin",
    care_instructions: "Anchor in shallow pond baskets or allow runners to float freely across sunlit water.",
    is_featured: false,
    is_published: true,
    seo_title: "creeping primrose-willow | Ceylon Aquatic Plants",
    seo_description: "creeping primrose-willow (Ludwigia helminthorhitza) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000025",
    category_id: "c1000000-0000-0000-0000-000000000003",
    slug: "mosaic-flower-ludwigia-sedioides",
    name: "False loosestrife",
    scientific_name: "Ludwigia sedioides",
    short_description: "Geometric diamond-shaped floating leaf rosettes arranged like natural stained-glass mosaics.",
    full_description: "Ludwigia sedioides forms exquisite floating rosettes of dark green serrated leaves edged in warm red, accompanied by cheerful yellow surface flowers.",
    main_image_url: "/images/garden-pond-plants/ludwigia-sedioides.jpg",
    origin: "South America",
    growth_rate: "Medium to Fast",
    plant_height: "Floating Surface Rosette",
    light_demand: "High / Full Sunlight",
    co2_requirement: "Low",
    temperature_range: "22 - 32 °C",
    placement: "Pond Surface",
    care_instructions: "Plant roots in submerged pond pots allowing rosette stems to spread across sunny water.",
    is_featured: true,
    is_published: true,
    seo_title: "False loosestrife | Ceylon Aquatic Plants",
    seo_description: "False loosestrife (Ludwigia sedioides) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000028",
    category_id: "c1000000-0000-0000-0000-000000000003",
    slug: "asian-hooded-fern-salvinia-cucullata",
    name: "Needs Manual Verification - Salvinia ariculata.JPG",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: filename states Salvinia ariculata.JPG while cupped leaves visually resemble Salvinia cucullata (not in Excel), and Packing Salvinia.jpg already represents FP02 Salvinia auriculata.",
    full_description: "Needs Manual Verification: filename states Salvinia ariculata.JPG while cupped leaves visually resemble Salvinia cucullata (not in Excel), and Packing Salvinia.jpg already represents FP02 Salvinia auriculata.",
    main_image_url: "/images/manual-verification/pond-salvinia-cucullata-review.jpg",
    origin: "Southeast Asia",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Salvinia ariculata.JPG | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Salvinia ariculata.JPG (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000027",
    category_id: "c1000000-0000-0000-0000-000000000003",
    slug: "water-lettuce-pistia-stratiotes",
    name: "water cabbage",
    scientific_name: "Pistia stratiotes",
    short_description: "Velvety pale-emerald floating rosettes with trailing feathery roots ideal for Koi ponds.",
    full_description: "Pistia stratiotes forms sculptural fluted lettuce-like rosettes floating atop garden ponds, filtering water while giving fry and pond fish extensive root shelter.",
    main_image_url: "/images/garden-pond-plants/pistia-stratiotes.jpg",
    origin: "Pantropical",
    growth_rate: "Very Fast",
    plant_height: "Floating / 5 - 15 cm",
    light_demand: "Medium to High",
    co2_requirement: "Low",
    temperature_range: "20 - 30 °C",
    placement: "Pond Surface",
    care_instructions: "Keep leaves dry from top-down overhead splashing; thin excess runners periodically.",
    is_featured: false,
    is_published: true,
    seo_title: "water cabbage | Ceylon Aquatic Plants",
    seo_description: "water cabbage (Pistia stratiotes) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000026",
    category_id: "c1000000-0000-0000-0000-000000000003",
    slug: "floating-water-fern-salvinia-auriculata",
    name: "African payal",
    scientific_name: "Salvinia auriculata",
    short_description: "Velvety water-repellent floating fern pads providing natural shade and biological nutrient control.",
    full_description: "Salvinia auriculata creates lush emerald surface mats lined with fine trichome hairs that protect fish from harsh midday sun while absorbing excess pond nitrates.",
    main_image_url: "/images/garden-pond-plants/salvinia-auriculata.jpg",
    origin: "Central & South America",
    growth_rate: "Very Fast",
    plant_height: "Floating / 2 - 5 cm",
    light_demand: "Medium to High",
    co2_requirement: "Low",
    temperature_range: "18 - 30 °C",
    placement: "Pond Surface",
    care_instructions: "Float gently in calm pond zones away from heavy waterfall splash.",
    is_featured: false,
    is_published: true,
    seo_title: "African payal | Ceylon Aquatic Plants",
    seo_description: "African payal (Salvinia auriculata) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000029",
    category_id: "c1000000-0000-0000-0000-000000000003",
    slug: "water-chestnut-trapa-natans",
    name: "Water chesnut",
    scientific_name: "Trapa natans",
    short_description: "Ornamental floating pond rosettes featuring toothed triangular leaves and buoyant air bladders.",
    full_description: "Trapa natans forms broad, geometric rosettes of serrated shiny green leaves buoyed by swollen petioles, offering dense shade and natural filtration.",
    main_image_url: "/images/garden-pond-plants/trapa-natans.jpg",
    origin: "Tropical Asia / Europe",
    growth_rate: "Fast",
    plant_height: "Floating Rosette",
    light_demand: "High / Full Sun",
    co2_requirement: "Low",
    temperature_range: "18 - 30 °C",
    placement: "Pond Surface",
    care_instructions: "Place directly onto sunny pond surface during warm seasons.",
    is_featured: false,
    is_published: true,
    seo_title: "Water chesnut | Ceylon Aquatic Plants",
    seo_description: "Water chesnut (Trapa natans) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000071",
    category_id: "c1000000-0000-0000-0000-000000000004",
    slug: "aglaonema-species-maria-terrarium",
    name: "Aglaonema species 'Maria'",
    scientific_name: "Aglaonema species 'Maria'",
    short_description: "Deep emerald lanceolate leaves accented with striking silvery-green chevron variegation.",
    full_description: "Deep emerald lanceolate leaves accented with striking silvery-green chevron variegation.",
    main_image_url: "/images/terrarium-plants/aglaonema-silver-queen-terrarium.jpg",
    origin: "Southeast Asia",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Aglaonema species 'Maria' | Ceylon Aquatic Plants",
    seo_description: "Aglaonema species 'Maria' (Aglaonema species 'Maria') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000075",
    category_id: "c1000000-0000-0000-0000-000000000004",
    slug: "aglaonema-silver-queen-terrarium",
    name: "Chinese Evergreen",
    scientific_name: "Aglaonema 'Silver queen'",
    short_description: "Lustrous bright pewter-silver blades bordered in deep forest green for humid vivariums.",
    full_description: "Lustrous bright pewter-silver blades bordered in deep forest green for humid vivariums.",
    main_image_url: "/images/terrarium-plants/aglaonema-nitidum-silver-king-terrarium.jpg",
    origin: "Southeast Asia",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Chinese Evergreen | Ceylon Aquatic Plants",
    seo_description: "Chinese Evergreen (Aglaonema 'Silver queen') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000074",
    category_id: "c1000000-0000-0000-0000-000000000004",
    slug: "lucky-bamboo-florida-terrarium",
    name: "lucky bamboo",
    scientific_name: "Dracenae sanderiana 'Florida'",
    short_description: "Bold ivory-white central leaf stripes bordered in rich dark emerald for paludarium borders.",
    full_description: "Bold ivory-white central leaf stripes bordered in rich dark emerald for paludarium borders.",
    main_image_url: "/images/terrarium-plants/dracaena-sanderiana-variegated-terrarium.jpg",
    origin: "Tropical Central Africa",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "lucky bamboo | Ceylon Aquatic Plants",
    seo_description: "lucky bamboo (Dracenae sanderiana 'Florida') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000073",
    category_id: "c1000000-0000-0000-0000-000000000004",
    slug: "lucky-bamboo-gold-terrarium",
    name: "lucky bamboo Gold",
    scientific_name: "Dracenae variegatus (Gold)",
    short_description: "Vibrant chartreuse and golden-yellow leaf borders adding radiant warmth to vivariums.",
    full_description: "Vibrant chartreuse and golden-yellow leaf borders adding radiant warmth to vivariums.",
    main_image_url: "/images/terrarium-plants/dracaena-sanderiana-gold-terrarium.jpg",
    origin: "Tropical Africa / Asia",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "lucky bamboo Gold | Ceylon Aquatic Plants",
    seo_description: "lucky bamboo Gold (Dracenae variegatus (Gold)) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000072",
    category_id: "c1000000-0000-0000-0000-000000000004",
    slug: "lucky-bamboo-victory-striped-terrarium",
    name: "lucky bamboo Victory",
    scientific_name: "Dracenae deremensis 'Striped'",
    short_description: "Architectural upright foliage etched with alternating white and forest-green longitudinal bands.",
    full_description: "Architectural upright foliage etched with alternating white and forest-green longitudinal bands.",
    main_image_url: "/images/terrarium-plants/dracaena-sanderiana-white-stripe-terrarium.jpg",
    origin: "Tropical Central Africa",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "lucky bamboo Victory | Ceylon Aquatic Plants",
    seo_description: "lucky bamboo Victory (Dracenae deremensis 'Striped') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000077",
    category_id: "c1000000-0000-0000-0000-000000000004",
    slug: "lucky-bamboo-white-terrarium",
    name: "Lucky bamboo white",
    scientific_name: "Dracenae sanderiana",
    short_description: "Clean white-margined arching ribbon blades in compact established mineral wool pots.",
    full_description: "Clean white-margined arching ribbon blades in compact established mineral wool pots.",
    main_image_url: "/images/terrarium-plants/dracaena-sanderiana-compacta-terrarium.jpg",
    origin: "West & Central Africa",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Lucky bamboo white | Ceylon Aquatic Plants",
    seo_description: "Lucky bamboo white (Dracenae sanderiana) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000076",
    category_id: "c1000000-0000-0000-0000-000000000004",
    slug: "madagascar-dragon-tree-red-terrarium",
    name: "Madagascar dragon tree",
    scientific_name: "Dracena marginata colorada (Red)",
    short_description: "Fine upright needle-like leaves richly edged in brilliant crimson-magenta stripes.",
    full_description: "Fine upright needle-like leaves richly edged in brilliant crimson-magenta stripes.",
    main_image_url: "/images/terrarium-plants/dracaena-marginata-tricolor-terrarium.jpg",
    origin: "Madagascar",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Madagascar dragon tree | Ceylon Aquatic Plants",
    seo_description: "Madagascar dragon tree (Dracena marginata colorada (Red)) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000008",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "alternanthera-reineckii-mini",
    name: "Alternanthera reineckii minor",
    scientific_name: "Alternanthera reineckii 'Mini'",
    short_description: "Compact, slow-growing ruby-crimson foreground rosette propagated in sterile nutrient agar.",
    full_description: "Alternanthera reineckii 'Mini' stays neatly compact (5 - 10 cm), making it ideal for vibrant crimson carpets and red foreground focal pockets in nano and Iwagumi aquascapes.",
    main_image_url: "/images/tissue-culture/alternanthera-reineckii-mini-cup.jpg",
    origin: "Laboratory Propagated (South America)",
    growth_rate: "Slow to Medium",
    plant_height: "5 - 12 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "20 - 28 °C",
    placement: "Foreground / Midground",
    care_instructions: "Rinse agar gel gently before planting tiny clusters. Bright light and CO2 deepen burgundy coloration.",
    is_featured: true,
    is_published: true,
    seo_title: "Alternanthera reineckii minor | Ceylon Aquatic Plants",
    seo_description: "Alternanthera reineckii minor (Alternanthera reineckii 'Mini') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000009",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "anubias-barteri-broad-leaf-in-vitro",
    name: "Anubias Broad leaf",
    scientific_name: "Anubias barteri 'Broad leaf'",
    short_description: "Sterile laboratory-grown broad-leaved Anubias clusters with thick dark emerald leaves.",
    full_description: "Anubias barteri 'Broad leaf' propagated in sterile agar cups is 100% free of algae, snails, and pathogens, ready to attach onto driftwood or lava rock.",
    main_image_url: "/images/tissue-culture/anubias-barteri-broad-leaf-cup.jpg",
    origin: "Laboratory Propagated (West Africa)",
    growth_rate: "Slow",
    plant_height: "8 - 20 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Low / Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground / Epiphyte Hardscape",
    care_instructions: "Do not bury the rhizome beneath gravel; wedge or tie gently to wood and stone.",
    is_featured: true,
    is_published: true,
    seo_title: "Anubias Broad leaf | Ceylon Aquatic Plants",
    seo_description: "Anubias Broad leaf (Anubias barteri 'Broad leaf') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000007",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "micranthemum-callitrichoides-cuba",
    name: "Baby tears 'Cuba'",
    scientific_name: "Micranthemum calithroides 'Cuba'",
    short_description: "Microscopic miniature carpeting plant forming lush emerald-green foreground lawns.",
    full_description: "Micranthemum calithroides 'Cuba' sterile in-vitro cups contain pure pest-free plantlets that rapidly knit together into a velvety miniature foreground carpet.",
    main_image_url: "/images/tissue-culture/micranthemum-callitrichoides-cuba-cup.jpg",
    origin: "Laboratory Propagated (Cuba)",
    growth_rate: "Medium",
    plant_height: "1 - 3 cm",
    light_demand: "High",
    co2_requirement: "Required",
    temperature_range: "20 - 28 °C",
    placement: "Foreground Carpet",
    care_instructions: "Divide rinsed mat into 6-8 small portions and plant shallowly across nutrient soil with CO2 injection.",
    is_featured: true,
    is_published: true,
    seo_title: "Baby tears 'Cuba' | Ceylon Aquatic Plants",
    seo_description: "Baby tears 'Cuba' (Micranthemum calithroides 'Cuba') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000012",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "lobelia-cardinalis-small-leaf-in-vitro",
    name: "Dwarf Cardinal flower",
    scientific_name: "Lobelia cardinalis 'Small leaf'",
    short_description: "Compact bright green oval rosettes forming tidy Dutch-style aquarium streets and midground clusters.",
    full_description: "Lobelia cardinalis 'Small leaf' grows into clean, slow-spreading bright green mounds with thick glossy leaves, completely free of pests in sterile agar.",
    main_image_url: "/images/tissue-culture/lobelia-cardinalis-small-leaf-cup.jpg",
    origin: "Laboratory Propagated (North America)",
    growth_rate: "Slow to Medium",
    plant_height: "5 - 15 cm",
    light_demand: "Medium to High",
    co2_requirement: "Optional",
    temperature_range: "18 - 26 °C",
    placement: "Foreground to Midground",
    care_instructions: "Trim top shoots and replant beside existing stems to create dense curving plant streets.",
    is_featured: false,
    is_published: true,
    seo_title: "Dwarf Cardinal flower | Ceylon Aquatic Plants",
    seo_description: "Dwarf Cardinal flower (Lobelia cardinalis 'Small leaf') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000006",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "eleocharis-acicularis-mini-in-vitro",
    name: "Dwarf hairgrass",
    scientific_name: "Eleocharis acicularius mini",
    short_description: "Ultra-short curved needle grass forming low-maintenance natural Iwagumi meadows.",
    full_description: "Eleocharis acicularius mini stays significantly shorter than standard hairgrass (3 - 6 cm), creating dense bright green lawns with minimal trimming.",
    main_image_url: "/images/tissue-culture/eleocharis-acicularis-mini-cup.jpg",
    origin: "Laboratory Propagated (Cosmopolitan)",
    growth_rate: "Medium",
    plant_height: "3 - 6 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "18 - 28 °C",
    placement: "Foreground Carpet",
    care_instructions: "Separate into small fingernail-sized tufts and plant 2 cm apart in aquasoil.",
    is_featured: true,
    is_published: true,
    seo_title: "Dwarf hairgrass | Ceylon Aquatic Plants",
    seo_description: "Dwarf hairgrass (Eleocharis acicularius mini) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000011",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "rotala-macrandra-in-vitro",
    name: "Giant Red Rotala",
    scientific_name: "Rotala macrandra",
    short_description: "Vibrant broad rounded opposite leaves flushed rose-pink in clean sterile agar cups.",
    full_description: "Rotala macrandra is celebrated for its delicate ruffled pink-crimson leaves. Starting from tissue culture allows clean adaptation directly into submersed water.",
    main_image_url: "/images/tissue-culture/rotala-macrandra-big-leaf-cup.jpg",
    origin: "Laboratory Propagated (India)",
    growth_rate: "Medium",
    plant_height: "20 - 40 cm",
    light_demand: "High",
    co2_requirement: "Required",
    temperature_range: "22 - 28 °C",
    placement: "Midground to Background Focal",
    care_instructions: "Provide soft water, CO2 injection, and bright light for rich ruby-pink foliage.",
    is_featured: false,
    is_published: true,
    seo_title: "Giant Red Rotala | Ceylon Aquatic Plants",
    seo_description: "Giant Red Rotala (Rotala macrandra) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000010",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "ludwigia-glandulosa-in-vitro",
    name: "Needs Manual Verification - Ludwigia glandulosa",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: Ludwigia glandulosa does not appear in the provided Excel plant list.",
    full_description: "Needs Manual Verification: Ludwigia glandulosa does not appear in the provided Excel plant list.",
    main_image_url: "/images/manual-verification/ludwigia-glandulosa-cup.jpg",
    origin: "Laboratory Propagated (North America)",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Ludwigia glandulosa | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Ludwigia glandulosa (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000015",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "pogostemon-helferi-downoi-in-vitro",
    name: "Needs Manual Verification - Pogostemon helferi",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: legacy placeholder record without a cup photograph or Excel entry.",
    full_description: "Needs Manual Verification: legacy placeholder record without a cup photograph or Excel entry.",
    main_image_url: "",
    origin: "Thailand",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Pogostemon helferi | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Pogostemon helferi (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000013",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "glossostigma-elatinoides-in-vitro",
    name: "Small mud mat",
    scientific_name: "Glossostigma elatinoides",
    short_description: "Classic spoon-leaved creeping carpeting plant in sterile pest-free nutrient gel.",
    full_description: "Glossostigma elatinoides forms low creeping runners of bright green spatula-shaped leaves across the aquarium floor when given bright lighting.",
    main_image_url: "/images/tissue-culture/glossostigma-elatinoides-cup.jpg",
    origin: "Laboratory Propagated (Australia / New Zealand)",
    growth_rate: "Fast",
    plant_height: "2 - 4 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "18 - 26 °C",
    placement: "Foreground Carpet",
    care_instructions: "Plant tiny 2-node sprigs slightly deep under bright light so stems creep horizontally.",
    is_featured: false,
    is_published: true,
    seo_title: "Small mud mat | Ceylon Aquatic Plants",
    seo_description: "Small mud mat (Glossostigma elatinoides) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000016",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "hydrocotyle-tripartita-japan-in-vitro",
    name: "water pennywort 'Japan'",
    scientific_name: "Hydrocotyle tripartita",
    short_description: "Cheerful tri-lobed miniature bright green clover carpets growing cleanly in sterile cups.",
    full_description: "Hydrocotyle tripartita forms fast-growing dense mounds and creeping clover mats over aquascaping rockwork and driftwood crevices.",
    main_image_url: "/images/tissue-culture/hydrocotyle-tripartita-japan-cup.jpg",
    origin: "Laboratory Propagated (Southeast Asia)",
    growth_rate: "Fast",
    plant_height: "3 - 8 cm",
    light_demand: "Medium to High",
    co2_requirement: "Optional",
    temperature_range: "18 - 28 °C",
    placement: "Foreground / Epiphyte Crevices",
    care_instructions: "Press runners gently downward during trimming to keep clover cushions compact.",
    is_featured: true,
    is_published: true,
    seo_title: "water pennywort 'Japan' | Ceylon Aquatic Plants",
    seo_description: "water pennywort 'Japan' (Hydrocotyle tripartita) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000014",
    category_id: "c1000000-0000-0000-0000-000000000005",
    slug: "hygrophila-difformis-in-vitro",
    name: "Water wisteria",
    scientific_name: "Hygrophila difformis",
    short_description: "Feathery lobed emerald-green Water wisteria plantlets completely free of algae and snails.",
    full_description: "Hygrophila difformis propagated in-vitro rapidly transitions into intricate lace-like submerged foliage, absorbing excess aquarium nutrients safely.",
    main_image_url: "/images/tissue-culture/hygrophila-difformis-cup.jpg",
    origin: "Laboratory Propagated (South Asia)",
    growth_rate: "Fast",
    plant_height: "20 - 45 cm",
    light_demand: "Low to Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Easy starter tissue culture; rinse agar and plant small clusters into substrate.",
    is_featured: false,
    is_published: true,
    seo_title: "Water wisteria | Ceylon Aquatic Plants",
    seo_description: "Water wisteria (Hygrophila difformis) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000101",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "bacopa-caroliniana-production",
    name: "Blue Water Hyssop",
    scientific_name: "Bacopa caroliniana",
    short_description: "Cultivated in sunlit Sri Lankan open-air nursery fields showing natural flowering growth.",
    full_description: "Bacopa caroliniana cultivated in dedicated nursery beds under pure tropical sunlight, yielding vigorous disease-free stock for bunch and potted export.",
    main_image_url: "/images/plant-production/bacopa-caroliniana-field.jpg",
    origin: "Sri Lanka Field Cultivation (Native: North America)",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium to High",
    co2_requirement: "Optional",
    temperature_range: "18 - 28 °C",
    placement: "Nursery Field / Midground to Background",
    care_instructions: "Grown in shallow mineral-rich irrigated nursery terraces under natural Ceylon sunshine.",
    is_featured: false,
    is_published: true,
    seo_title: "Blue Water Hyssop | Ceylon Aquatic Plants",
    seo_description: "Blue Water Hyssop (Bacopa caroliniana) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000102",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "hygrophila-cordata-red-production",
    name: "Gangster red plant",
    scientific_name: "Hygrophila cordata 'Red'",
    short_description: "Sun-grown bronze-red emergent stands of Hygrophila cordata in irrigated field terraces.",
    full_description: "Hygrophila cordata 'Red' propagated outdoors in controlled water tables develops sturdy stems and warm bronze-crimson pigmentation.",
    main_image_url: "/images/plant-production/hygrophila-cordata-red-field.jpg",
    origin: "Sri Lanka Field Cultivation (Southeast Asia)",
    growth_rate: "Medium to Fast",
    plant_height: "20 - 45 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Nursery Field / Background",
    care_instructions: "Flood-bed cultivation ensures hardy stem girth and clean transition into aquaria.",
    is_featured: false,
    is_published: true,
    seo_title: "Gangster red plant | Ceylon Aquatic Plants",
    seo_description: "Gangster red plant (Hygrophila cordata 'Red') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000103",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "ludwigia-inclinata-production",
    name: "primrose inclinata",
    scientific_name: "Ludwegia inclinata",
    short_description: "Vibrant submersed reddish-amber canopy cultivated under pure nursery water clarity.",
    full_description: "Ludwegia inclinata propagated completely submersed under tropical sunlight develops rich amber-crimson crowns and clean submerged foliage.",
    main_image_url: "/images/plant-production/ludwigia-inclinata-submersed.jpg",
    origin: "Sri Lanka Submersed Tank Production (Americas)",
    growth_rate: "Medium to Fast",
    plant_height: "25 - 45 cm",
    light_demand: "High",
    co2_requirement: "Recommended",
    temperature_range: "22 - 28 °C",
    placement: "Submersed Production / Background",
    care_instructions: "Cultivated submersed for immediate tank acclimatization without emersed melt.",
    is_featured: true,
    is_published: true,
    seo_title: "primrose inclinata | Ceylon Aquatic Plants",
    seo_description: "primrose inclinata (Ludwegia inclinata) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000104",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "myriophyllum-aquaticum-production",
    name: "Parrot feather",
    scientific_name: "Myriophyllum aquaticum",
    short_description: "Thick feathery emerald-green whorls rising across fertile Sri Lankan water beds.",
    full_description: "Myriophyllum aquaticum grown in outdoor sunlit water channels produces dense feathery whorls suited for ponds, fountains, and large aquaria.",
    main_image_url: "/images/plant-production/myriophyllum-aquaticum-field.jpg",
    origin: "Sri Lanka Field Cultivation (South America)",
    growth_rate: "Fast",
    plant_height: "25 - 50 cm",
    light_demand: "Medium to High",
    co2_requirement: "Optional",
    temperature_range: "18 - 28 °C",
    placement: "Nursery Field / Pond & Background",
    care_instructions: "Sunlit shallow water propagation maintains compact, pest-free feathery foliage.",
    is_featured: false,
    is_published: true,
    seo_title: "Parrot feather | Ceylon Aquatic Plants",
    seo_description: "Parrot feather (Myriophyllum aquaticum) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000108",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "mayaca-fluviatilis-production-review",
    name: "Needs Manual Verification - Mayaca fluviatilis in Field",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: Mayaca fluviatilis does not appear in the Excel list (Excel lists WP167 Mayaca sellowiniana and WP168 Mayaca vandelii).",
    full_description: "Needs Manual Verification: Mayaca fluviatilis does not appear in the Excel list (Excel lists WP167 Mayaca sellowiniana and WP168 Mayaca vandelii).",
    main_image_url: "/images/manual-verification/prod-mayaca-fluviatilis-field.jpg",
    origin: "South America",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Mayaca fluviatilis in Field | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Mayaca fluviatilis in Field (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000109",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "rotala-varieties-field-review",
    name: "Needs Manual Verification - Rotala Varieties Field",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: multi-species nursery field overview containing multiple unnamed Rotala varieties.",
    full_description: "Needs Manual Verification: multi-species nursery field overview containing multiple unnamed Rotala varieties.",
    main_image_url: "/images/manual-verification/prod-rotala-varieties-field.jpg",
    origin: "Sri Lanka",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Rotala Varieties Field | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Rotala Varieties Field (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000110",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "rotala-varieties-in-production-field-review",
    name: "Needs Manual Verification - Rotala Varieties in Production Field",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: terraced cultivation overview showing multiple mixed Rotala species.",
    full_description: "Needs Manual Verification: terraced cultivation overview showing multiple mixed Rotala species.",
    main_image_url: "/images/manual-verification/prod-rotala-varieties-production-field.jpg",
    origin: "Sri Lanka",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Rotala Varieties in Production Field | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Rotala Varieties in Production Field (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000111",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "submerse-plants-in-tanks-review",
    name: "Needs Manual Verification - Submerse Plants in Tanks",
    scientific_name: "Needs Manual Verification",
    short_description: "Needs Manual Verification: multi-species submersed outdoor nursery tank overview.",
    full_description: "Needs Manual Verification: multi-species submersed outdoor nursery tank overview.",
    main_image_url: "/images/manual-verification/prod-submerse-plants-in-tanks.jpg",
    origin: "Sri Lanka",
    growth_rate: "Medium",
    plant_height: "15 - 35 cm",
    light_demand: "Medium",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Midground to Background",
    care_instructions: "Provide clean water circulation, balanced liquid macro/micronutrients, and regular trimming to encourage bushy growth.",
    is_featured: false,
    is_published: false,
    seo_title: "Needs Manual Verification - Submerse Plants in Tanks | Ceylon Aquatic Plants",
    seo_description: "Needs Manual Verification - Submerse Plants in Tanks (Needs Manual Verification) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000105",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "rotala-nanjenshan-production",
    name: "Nanjenshan Rotala",
    scientific_name: "Rotala 'nanjenshan'",
    short_description: "Dense bright chartreuse-green pine-like nursery lawns in irrigated cultivation fields.",
    full_description: "Rotala 'nanjenshan' grown in open-air moist nursery terraces forms lush dense mats of soft needle-whorled shoots ready for export harvesting.",
    main_image_url: "/images/plant-production/rotala-nanjenshan-field.jpg",
    origin: "Sri Lanka Field Cultivation (Taiwan / East Asia)",
    growth_rate: "Fast",
    plant_height: "15 - 35 cm",
    light_demand: "Medium to High",
    co2_requirement: "Recommended",
    temperature_range: "20 - 28 °C",
    placement: "Nursery Field / Midground to Background",
    care_instructions: "High-density horizontal propagation yields uniform tender stems.",
    is_featured: false,
    is_published: true,
    seo_title: "Nanjenshan Rotala | Ceylon Aquatic Plants",
    seo_description: "Nanjenshan Rotala (Rotala 'nanjenshan') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000106",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "rotala-macrandra-production",
    name: "Giant Red Rotala",
    scientific_name: "Rotala macrandra",
    short_description: "Deep scarlet broad-leaved Rotala macrandra thriving under intense tropical nursery sunshine.",
    full_description: "Rotala macrandra cultivated across sunlit Ceylon production basins develops vivid crimson foliage and sturdy rooting systems.",
    main_image_url: "/images/plant-production/rotala-macrandra-in-field.jpg",
    origin: "Sri Lanka Field Cultivation (India)",
    growth_rate: "Medium",
    plant_height: "20 - 40 cm",
    light_demand: "High",
    co2_requirement: "Required",
    temperature_range: "22 - 28 °C",
    placement: "Nursery Field / Midground to Background",
    care_instructions: "Grown in mineral-balanced flooded beds under full Ceylon sunlight.",
    is_featured: true,
    is_published: true,
    seo_title: "Giant Red Rotala | Ceylon Aquatic Plants",
    seo_description: "Giant Red Rotala (Rotala macrandra) organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  },
  {
    id: "p1000000-0000-0000-0000-000000000107",
    category_id: "c1000000-0000-0000-0000-000000000007",
    slug: "rotala-rotundifolia-red-production",
    name: "Dwarf rotala 'Red'",
    scientific_name: "Rotala rotundifolia 'Red'",
    short_description: "Dense creeping round-leaved Rotala mats propagated across irrigated field plots.",
    full_description: "Rotala rotundifolia 'Red' propagated outdoors establishes vigorous densely branched colonies ready to transition into radiant submersed red stems.",
    main_image_url: "/images/plant-production/rotala-rotundifolia-red-field.jpg",
    origin: "Sri Lanka Field Cultivation (Southeast Asia)",
    growth_rate: "Fast",
    plant_height: "20 - 45 cm",
    light_demand: "Medium to High",
    co2_requirement: "Optional",
    temperature_range: "20 - 28 °C",
    placement: "Nursery Field / Background",
    care_instructions: "Harvested regularly for thick uniform bunch and potted export stock.",
    is_featured: false,
    is_published: true,
    seo_title: "Dwarf rotala 'Red' | Ceylon Aquatic Plants",
    seo_description: "Dwarf rotala 'Red' (Rotala rotundifolia 'Red') organically cultivated and exported by Ceylon Aquatic Plants (Pvt) Ltd, Sri Lanka.",
    created_at: new Date().toISOString(),
  }
];

const initialAlbums: GalleryAlbum[] = [
  {
    id: "a1000000-0000-0000-0000-000000000001",
    slug: "aquascapes",
    title: "Nature Aquascapes",
    description: "Masterfully planted aquatic layouts and biotope displays featuring our plant collections.",
    display_order: 1,
    is_active: true,
  },
  {
    id: "a1000000-0000-0000-0000-000000000002",
    slug: "nursery-facilities",
    title: "Nursery & Propagation",
    description: "Our sustainable cultivation greenhouse pools, shade houses, and laboratory facilities in Sri Lanka.",
    display_order: 2,
    is_active: true,
  },
  {
    id: "a1000000-0000-0000-0000-000000000003",
    slug: "botanical-varieties",
    title: "Botanical Varieties",
    description: "Macro close-ups and specimen profiles of submersed foliage and flowers.",
    display_order: 3,
    is_active: true,
  },
];

const initialGalleryImages: GalleryImage[] = [
  {
    id: "g1000000-0000-0000-0000-000000000001",
    album_id: "a1000000-0000-0000-0000-000000000001",
    title: "High-Tech Iwagumi Layout",
    description: "Lush Monte Carlo carpet framed by selected Seiryu stone and stem accents.",
    image_url: "https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?auto=format&fit=crop&w=1200&q=85",
    display_order: 1,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000002",
    album_id: "a1000000-0000-0000-0000-000000000001",
    title: "Alternanthera 'Lila' — Plants Bunch",
    description: "Freshly harvested Alternanthera lilacina bunch stems grown under tropical sunlight.",
    image_url: "/images/plants-bunch/alternanthera-lilacina-bunch.jpg",
    display_order: 2,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000003",
    album_id: "a1000000-0000-0000-0000-000000000002",
    title: "Aeschynomeme fluitans (Mimosa) — Pond Surface",
    description: "Sunlit pond basins cultivating touch-sensitive Aeschynomeme fluitans floating foliage.",
    image_url: "/images/garden-pond-plants/aeschynomeme-fluitans.jpg",
    display_order: 3,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000004",
    album_id: "a1000000-0000-0000-0000-000000000002",
    title: "Baby tears 'Cuba' — Sterile Tissue Culture Cup",
    description: "Certified laboratory propagation of clean Micranthemum calithroides 'Cuba' in nutrient agar.",
    image_url: "/images/tissue-culture/micranthemum-callitrichoides-cuba-cup.jpg",
    display_order: 4,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000005",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "Sword 'Tropica' — Potted Specimen",
    description: "Compact dark-veined Echinodorus par. 'Tropica' rooted cleanly in mineral wool pot.",
    image_url: "/images/potted-plants/echinodorus-parviflorus-tropica.jpg",
    display_order: 5,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000006",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "Natural Paludarium Canopy",
    description: "Lush terrarium mosses and micro-ferns grown in humid tropical conditions.",
    image_url: "/images/terrarium-plants/aglaonema-silver-queen-terrarium.jpg",
    display_order: 6,
    is_published: false,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000007",
    album_id: "a1000000-0000-0000-0000-000000000001",
    title: "Lush Underwater Aquatic Plant Environment",
    description: "Thriving underwater ecosystem with dense green vegetation and crystal clear water.",
    image_url: "/images/underwater-flora-natural.jpg",
    display_order: 7,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000008",
    album_id: "a1000000-0000-0000-0000-000000000001",
    title: "Greenhouse Aquascape with Aquatic Moss & Foliage",
    description: "Curved natural aquascape with vibrant green moss and healthy aquatic stems.",
    image_url: "/images/underwater-aquascape-lush.jpg",
    display_order: 8,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000009",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "Bacopa sp. Araguaia — Plants Bunch",
    description: "Rich plum-purple stems and rounded leaves of Bacopa salzmannii 'Purple'.",
    image_url: "/images/plants-bunch/bacopa-salzmannii-purple-bunch.jpg",
    display_order: 9,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000010",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "Rotala mexicana — Plants Bunch",
    description: "Delicate linear whorled leaves blushing rose-pink at growing tips.",
    image_url: "/images/plants-bunch/rotala-mexicana-bunch.jpg",
    display_order: 10,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000011",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "Red Ammania — Potted Plants",
    description: "Warm terracotta-red stems of Ammania gracilis established in rockwool pot.",
    image_url: "/images/potted-plants/ammannia-gracilis.jpg",
    display_order: 11,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000012",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "Sword subalatus — Potted Plants",
    description: "Tall upright lance-shaped emerald foliage of Echinodorus subalatus.",
    image_url: "/images/potted-plants/echinodorus-subalatus.jpg",
    display_order: 12,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000013",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "Yellow Cabomba — Potted Plants",
    description: "Finely dissected bright green fan foliage of Cabomba aquatica.",
    image_url: "/images/potted-plants/cabomba-aquatica.jpg",
    display_order: 13,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000014",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "Eel weed — Potted Plants",
    description: "Graceful background ribbon foliage of Vallisneria spiralis.",
    image_url: "/images/potted-plants/vallisneria-spiralis.jpg",
    display_order: 14,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000015",
    album_id: "a1000000-0000-0000-0000-000000000002",
    title: "Ludwigia sedioides — Garden-Pond Specimen",
    description: "Ludwigia sedioides geometric floating rosette with golden surface flowers.",
    image_url: "/images/garden-pond-plants/ludwigia-sedioides.jpg",
    display_order: 15,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000016",
    album_id: "a1000000-0000-0000-0000-000000000002",
    title: "Ceratophyllum demersum — Oxygenating Pond Flora",
    description: "Ceratophyllum demersum dense submerged whorls cultivated for natural pond clarity.",
    image_url: "/images/garden-pond-plants/ceratophyllum-demersum.jpg",
    display_order: 16,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000017",
    album_id: "a1000000-0000-0000-0000-000000000002",
    title: "Rotala macrandra — Field Plant Production",
    description: "Scarlet Rotala macrandra nursery beds thriving in natural Ceylon sunlight.",
    image_url: "/images/plant-production/rotala-macrandra-in-field.jpg",
    display_order: 17,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000018",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "Alternanthera reineckii minor — Tissue Culture Cup",
    description: "Compact ruby foliage of Alternanthera reineckii 'Mini' in sealed sterile cup.",
    image_url: "/images/tissue-culture/alternanthera-reineckii-mini-cup.jpg",
    display_order: 18,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000019",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "Dwarf Cardinal flower — Tissue Culture Cup",
    description: "Compact rosettes of Lobelia cardinalis 'Small leaf' grown cleanly in vitro.",
    image_url: "/images/tissue-culture/lobelia-cardinalis-small-leaf-cup.jpg",
    display_order: 19,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "g1000000-0000-0000-0000-000000000020",
    album_id: "a1000000-0000-0000-0000-000000000003",
    title: "water pennywort 'Japan' — Tissue Culture Cup",
    description: "Tri-lobed bright green clover foliage of Hydrocotyle tripartita in sterile cup.",
    image_url: "/images/tissue-culture/hydrocotyle-tripartita-japan-cup.jpg",
    display_order: 20,
    is_published: true,
    created_at: new Date().toISOString(),
  },
];

const initialVideos: Video[] = [
  {
    id: "v1000000-0000-0000-0000-000000000001",
    title: "Ceylon Aquatic Plants — Nursery & Production Showcase",
    description: "Explore our tropical aquatic plant nursery in Sri Lanka, demonstrating our sustainable cultivation practices, healthy aquatic flora, and dedicated export quality operations.",
    video_url: "/videos/aqua-plant-video.mp4",
    thumbnail_url: "/images/plants-bunch/alternanthera-lilacina-bunch.jpg",
    is_featured: true,
    is_published: true,
    display_order: 1,
    created_at: new Date().toISOString(),
  },
];

const initialDocuments: DocumentItem[] = [
  {
    id: "d1000000-0000-0000-0000-000000000001",
    title: "Ceylon Aquatic Plants — Official Product Catalogue 2026",
    description: "Complete botanical inventory overview, category classifications, and export specifications for international partners.",
    file_url: "/documents/ceylon-aquatic-plants-catalog-2026.pdf",
    file_size: "4.8 MB",
    file_type: "pdf",
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "d1000000-0000-0000-0000-000000000002",
    title: "Aquatic Plant Care & Acclimatization Guidelines",
    description: "Comprehensive handling, water parameter matching, and planting guidelines for bunched and potted aquatic species.",
    file_url: "/documents/aquatic-plant-care-guide.pdf",
    file_size: "1.2 MB",
    file_type: "pdf",
    is_published: true,
    created_at: new Date().toISOString(),
  },
];

const initialSettings: WebsiteSettings = {
  company_name: "Ceylon Aquatic Plants (Pvt) Ltd",
  tagline: "Pure Tropical Aquatic Plants from the Heart of Ceylon",
  phone: "+94 77 704 2100",
  whatsapp: "+94 77 704 2100",
  email: "Ceylonaquaplants@yahoo.com",
  address: "No: 36/24, Sampath Pedesa, Lionel Jayasinghe Mawatha, Godagama, Homagama, Colombo , Srilanka",
  map_embed_url: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.2721869871183!2d80.0368176!3d6.859114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2524cefa2cf93%3A0x1cecfffdbf82a3f9!2sCeylon%20Aqua%20Plants%20(%20Aquarium%20Plants%20Export%20Company%20)!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk",
  facebook_url: "https://www.facebook.com/share/193MN65SYH/",
  instagram_url: "https://www.instagram.com/ceylonaquaplants?dmpr=MXN4amhxZXgycWRwbA==",
  youtube_url: "https://youtube.com/@ceylonaquaticplants",
  linkedin_url: "https://linkedin.com/company/ceylonaquaticplants",
  hero_title: "Pure Tropical Aquatic Plants from the Heart of Ceylon",
  hero_subtitle: "Sustainably cultivated live aquarium plants, tissue-culture in-vitro varieties, and hardy pond flora curated for passionate aquascapers and international partners.",
  about_summary: "Ceylon Aquatic Plants (Pvt) Ltd is a dedicated grower and showcase provider of premium tropical aquatic plants based in Sri Lanka. Leveraging year-round tropical sunshine, crystal-clear water sources, and biological cultivation methods, we bring the vibrancy of natural aquatic ecosystems to hobbyists and professional aquascapers worldwide.",
  vision: "To be the globally recognized benchmark for sustainable tropical aquatic plant cultivation, biosecurity, and botanical excellence.",
  mission: "To cultivate, preserve, and showcase premium-grade aquatic and terrarium flora through sustainable horticultural practices, biosecure propagation, and authentic customer partnership.",
  core_values: [
    { title: "Botanical Vitality", description: "Every plant is cultivated under optimal conditions to ensure maximum vigor, clean root systems, and radiant coloration." },
    { title: "Sustainable Stewardship", description: "Eco-friendly greenhouse management, water recirculation, and responsible propagation respecting natural aquatic ecosystems." },
    { title: "Biosecure Purity", description: "Rigorous quality inspections and sterile tissue-culture standards guaranteeing clean specimens free from pests and harmful contaminants." },
    { title: "Passionate Expertise", description: "Deep horticultural knowledge and dedication to supporting aquascapers, pond enthusiasts, and botanical institutions worldwide." }
  ]
};

// Global in-memory cache
let categoriesStore = [...initialCategories];
let plantsStore = [...initialPlants];
let albumsStore = [...initialAlbums];
let galleryStore = [...initialGalleryImages];
let videosStore = [...initialVideos];
let documentsStore = [...initialDocuments];
let settingsStore = { ...initialSettings };
let inquiriesStore: ContactInquiry[] = [];

// =========================================================================
// DATA ACCESS & MUTATION FUNCTIONS
// =========================================================================

export async function getCategories(options?: { activeOnly?: boolean }): Promise<PlantCategory[]> {
  const activeOnly = options?.activeOnly ?? true;

  if (isSupabaseConfigured && supabase) {
    let query = supabase.from("plant_categories").select("*").order("display_order", { ascending: true });
    if (activeOnly) {
      query = query.eq("is_active", true);
    }
    const { data, error } = await query;
    if (!error && data && data.length > 0) {
      return data;
    }
  }

  // Fallback
  return categoriesStore
    .filter(c => !activeOnly || c.is_active)
    .sort((a, b) => a.display_order - b.display_order);
}

export async function getCategoryBySlug(slug: string): Promise<PlantCategory | null> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("plant_categories")
      .select("*")
      .eq("slug", slug)
      .single();
    if (!error && data) return data;
  }

  return categoriesStore.find(c => c.slug === slug) || null;
}

export async function saveCategory(category: Partial<PlantCategory>): Promise<PlantCategory> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured && supabase) {
    if (category.id) {
      const { data } = await supabase
        .from("plant_categories")
        .update({ ...category, updated_at: now })
        .eq("id", category.id)
        .select()
        .single();
      if (data) return data;
    } else {
      const { data } = await supabase
        .from("plant_categories")
        .insert([{ ...category, created_at: now, updated_at: now }])
        .select()
        .single();
      if (data) return data;
    }
  }

  // Fallback
  if (category.id) {
    const idx = categoriesStore.findIndex(c => c.id === category.id);
    if (idx !== -1) {
      categoriesStore[idx] = { ...categoriesStore[idx], ...category, updated_at: now };
      return categoriesStore[idx];
    }
  }
  const newCat: PlantCategory = {
    id: category.id || `c-${Date.now()}`,
    slug: category.slug || "new-category",
    name: category.name || "Untitled Category",
    short_description: category.short_description || "",
    full_description: category.full_description || "",
    image_url: category.image_url || "https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?auto=format&fit=crop&w=1000&q=80",
    display_order: category.display_order || categoriesStore.length + 1,
    is_active: category.is_active ?? true,
    seo_title: category.seo_title,
    seo_description: category.seo_description,
    created_at: now,
    updated_at: now,
  };
  categoriesStore.push(newCat);
  return newCat;
}

export async function deleteCategory(id: string): Promise<{ success: boolean; error?: string }> {
  // Check if any plants belong to this category
  const plantsInCategory = plantsStore.filter(p => p.category_id === id);
  if (plantsInCategory.length > 0) {
    return {
      success: false,
      error: `Cannot delete category: ${plantsInCategory.length} plant(s) are assigned to it. Please reassign or delete these plants first.`,
    };
  }

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("plant_categories").delete().eq("id", id);
    if (error) return { success: false, error: error.message };
  }

  categoriesStore = categoriesStore.filter(c => c.id !== id);
  return { success: true };
}

export async function getPlants(options?: {
  category_slug?: string;
  featuredOnly?: boolean;
  publishedOnly?: boolean;
}): Promise<Plant[]> {
  const publishedOnly = options?.publishedOnly ?? true;

  if (isSupabaseConfigured && supabase) {
    let query = supabase.from("plants").select("*, category:plant_categories(*)");
    if (publishedOnly) query = query.eq("is_published", true);
    if (options?.featuredOnly) query = query.eq("is_featured", true);
    if (options?.category_slug) {
      const cat = await getCategoryBySlug(options.category_slug);
      if (cat) query = query.eq("category_id", cat.id);
    }
    const { data, error } = await query.order("name", { ascending: true });
    if (!error && data && data.length > 0) {
      return [...data]
        .filter((p) => !publishedOnly || p.category?.is_active !== false)
        .sort((a, b) => {
          if (!options?.category_slug) {
            const orderA = a.category?.display_order ?? 99;
            const orderB = b.category?.display_order ?? 99;
            if (orderA !== orderB) return orderA - orderB;
          }
          const slugA = a.category?.slug || options?.category_slug;
          const slugB = b.category?.slug || options?.category_slug;
          const keyA =
            slugA === "garden-pond-plants" || slugA === "plant-production"
              ? a.scientific_name || a.name
              : a.name;
          const keyB =
            slugB === "garden-pond-plants" || slugB === "plant-production"
              ? b.scientific_name || b.name
              : b.name;
          return keyA.localeCompare(keyB, "en", { sensitivity: "base" });
        });
    }
  }

  let list = [...plantsStore];
  if (publishedOnly) {
    const activeCatIds = new Set(categoriesStore.filter(c => c.is_active).map(c => c.id));
    list = list.filter(p => p.is_published && activeCatIds.has(p.category_id));
  }
  if (options?.featuredOnly) list = list.filter(p => p.is_featured);
  if (options?.category_slug) {
    const cat = categoriesStore.find(c => c.slug === options.category_slug);
    if (cat) list = list.filter(p => p.category_id === cat.id);
  }
  return list
    .map(p => ({
      ...p,
      category: categoriesStore.find(c => c.id === p.category_id),
    }))
    .sort((a, b) => {
      if (!options?.category_slug) {
        const orderA = a.category?.display_order ?? 99;
        const orderB = b.category?.display_order ?? 99;
        if (orderA !== orderB) return orderA - orderB;
      }
      const slugA = a.category?.slug || options?.category_slug;
      const slugB = b.category?.slug || options?.category_slug;
      const keyA =
        slugA === "garden-pond-plants" || slugA === "plant-production"
          ? a.scientific_name || a.name
          : a.name;
      const keyB =
        slugB === "garden-pond-plants" || slugB === "plant-production"
          ? b.scientific_name || b.name
          : b.name;
      return keyA.localeCompare(keyB, "en", { sensitivity: "base" });
    });
}

export async function getPlantBySlug(slug: string): Promise<Plant | null> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("plants")
      .select("*, category:plant_categories(*), images:plant_images(*)")
      .eq("slug", slug)
      .single();
    if (!error && data) return data;
  }

  const p = plantsStore.find(x => x.slug === slug);
  if (!p) return null;
  return {
    ...p,
    category: categoriesStore.find(c => c.id === p.category_id),
    images: [],
  };
}

export async function savePlant(plant: Partial<Plant>): Promise<Plant> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured && supabase) {
    if (plant.id) {
      const { data } = await supabase
        .from("plants")
        .update({ ...plant, updated_at: now })
        .eq("id", plant.id)
        .select()
        .single();
      if (data) return data;
    } else {
      const { data } = await supabase
        .from("plants")
        .insert([{ ...plant, created_at: now, updated_at: now }])
        .select()
        .single();
      if (data) return data;
    }
  }

  if (plant.id) {
    const idx = plantsStore.findIndex(p => p.id === plant.id);
    if (idx !== -1) {
      plantsStore[idx] = { ...plantsStore[idx], ...plant, updated_at: now };
      return plantsStore[idx];
    }
  }

  const newPlant: Plant = {
    id: plant.id || `p-${Date.now()}`,
    category_id: plant.category_id || categoriesStore[0]?.id || "",
    slug: plant.slug || "new-plant",
    name: plant.name || "Untitled Plant",
    scientific_name: plant.scientific_name,
    short_description: plant.short_description || "",
    full_description: plant.full_description || "",
    main_image_url: plant.main_image_url || "https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?auto=format&fit=crop&w=1000&q=80",
    origin: plant.origin || "Tropical",
    growth_rate: plant.growth_rate || "Medium",
    plant_height: plant.plant_height || "15 - 30 cm",
    light_demand: plant.light_demand || "Medium",
    co2_requirement: plant.co2_requirement || "Optional",
    temperature_range: plant.temperature_range || "22 - 28 °C",
    placement: plant.placement || "Midground",
    care_instructions: plant.care_instructions || "",
    is_featured: plant.is_featured ?? false,
    is_published: plant.is_published ?? true,
    seo_title: plant.seo_title,
    seo_description: plant.seo_description,
    created_at: now,
    updated_at: now,
  };
  plantsStore.unshift(newPlant);
  return newPlant;
}

export async function deletePlant(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("plants").delete().eq("id", id);
    if (!error) return true;
  }
  plantsStore = plantsStore.filter(p => p.id !== id);
  return true;
}

export async function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.from("gallery_albums").select("*").eq("is_active", true).order("display_order");
    if (data) return data;
  }
  return albumsStore.filter(a => a.is_active);
}

export async function getGalleryImages(options?: { album_id?: string; publishedOnly?: boolean }): Promise<GalleryImage[]> {
  const publishedOnly = options?.publishedOnly ?? true;
  if (isSupabaseConfigured && supabase) {
    let query = supabase.from("gallery_images").select("*, album:gallery_albums(*)");
    if (publishedOnly) query = query.eq("is_published", true);
    if (options?.album_id) query = query.eq("album_id", options.album_id);
    const { data } = await query.order("display_order", { ascending: true });
    if (data) return data;
  }

  let list = [...galleryStore];
  if (publishedOnly) list = list.filter(g => g.is_published);
  if (options?.album_id) list = list.filter(g => g.album_id === options.album_id);
  return list.map(g => ({
    ...g,
    album: albumsStore.find(a => a.id === g.album_id),
  }));
}

export async function saveGalleryImage(img: Partial<GalleryImage>): Promise<GalleryImage> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured && supabase) {
    if (img.id) {
      const { data } = await supabase.from("gallery_images").update(img).eq("id", img.id).select().single();
      if (data) return data;
    } else {
      const { data } = await supabase.from("gallery_images").insert([img]).select().single();
      if (data) return data;
    }
  }

  if (img.id) {
    const idx = galleryStore.findIndex(g => g.id === img.id);
    if (idx !== -1) {
      galleryStore[idx] = { ...galleryStore[idx], ...img };
      return galleryStore[idx];
    }
  }
  const newImg: GalleryImage = {
    id: img.id || `g-${Date.now()}`,
    album_id: img.album_id || albumsStore[0]?.id,
    title: img.title || "Gallery Photograph",
    description: img.description || "",
    image_url: img.image_url || "https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?auto=format&fit=crop&w=1200&q=85",
    display_order: img.display_order || galleryStore.length + 1,
    is_published: img.is_published ?? true,
    created_at: now,
  };
  galleryStore.push(newImg);
  return newImg;
}

export async function deleteGalleryImage(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from("gallery_images").delete().eq("id", id);
  }
  galleryStore = galleryStore.filter(g => g.id !== id);
  return true;
}

export async function getVideos(options?: { publishedOnly?: boolean }): Promise<Video[]> {
  const publishedOnly = options?.publishedOnly ?? true;
  if (isSupabaseConfigured && supabase) {
    let query = supabase.from("videos").select("*");
    if (publishedOnly) query = query.eq("is_published", true);
    const { data } = await query.order("display_order", { ascending: true });
    if (data) return data;
  }

  let list = [...videosStore];
  if (publishedOnly) list = list.filter(v => v.is_published);
  return list.sort((a, b) => a.display_order - b.display_order);
}

export async function saveVideo(video: Partial<Video>): Promise<Video> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured && supabase) {
    if (video.id) {
      const { data } = await supabase.from("videos").update(video).eq("id", video.id).select().single();
      if (data) return data;
    } else {
      const { data } = await supabase.from("videos").insert([video]).select().single();
      if (data) return data;
    }
  }

  if (video.id) {
    const idx = videosStore.findIndex(v => v.id === video.id);
    if (idx !== -1) {
      videosStore[idx] = { ...videosStore[idx], ...video };
      return videosStore[idx];
    }
  }
  const newVid: Video = {
    id: video.id || `v-${Date.now()}`,
    title: video.title || "Showcase Video",
    description: video.description || "",
    video_url: video.video_url || "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumbnail_url: video.thumbnail_url || "https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?auto=format&fit=crop&w=800&q=80",
    is_featured: video.is_featured ?? false,
    is_published: video.is_published ?? true,
    display_order: video.display_order || videosStore.length + 1,
    created_at: now,
  };
  videosStore.push(newVid);
  return newVid;
}

export async function deleteVideo(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from("videos").delete().eq("id", id);
  }
  videosStore = videosStore.filter(v => v.id !== id);
  return true;
}

export async function getDocuments(options?: { publishedOnly?: boolean }): Promise<DocumentItem[]> {
  const publishedOnly = options?.publishedOnly ?? true;
  if (isSupabaseConfigured && supabase) {
    let query = supabase.from("documents").select("*");
    if (publishedOnly) query = query.eq("is_published", true);
    const { data } = await query.order("created_at", { ascending: false });
    if (data) return data;
  }

  let list = [...documentsStore];
  if (publishedOnly) list = list.filter(d => d.is_published);
  return list;
}

export async function saveDocument(doc: Partial<DocumentItem>): Promise<DocumentItem> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured && supabase) {
    if (doc.id) {
      const { data } = await supabase.from("documents").update(doc).eq("id", doc.id).select().single();
      if (data) return data;
    } else {
      const { data } = await supabase.from("documents").insert([doc]).select().single();
      if (data) return data;
    }
  }

  if (doc.id) {
    const idx = documentsStore.findIndex(d => d.id === doc.id);
    if (idx !== -1) {
      documentsStore[idx] = { ...documentsStore[idx], ...doc };
      return documentsStore[idx];
    }
  }
  const newDoc: DocumentItem = {
    id: doc.id || `doc-${Date.now()}`,
    title: doc.title || "PDF Information Sheet",
    description: doc.description || "",
    file_url: doc.file_url || "/documents/sample.pdf",
    file_size: doc.file_size || "1.5 MB",
    file_type: doc.file_type || "pdf",
    is_published: doc.is_published ?? true,
    created_at: now,
  };
  documentsStore.push(newDoc);
  return newDoc;
}

export async function deleteDocument(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from("documents").delete().eq("id", id);
  }
  documentsStore = documentsStore.filter(d => d.id !== id);
  return true;
}

export async function getWebsiteSettings(): Promise<WebsiteSettings> {
  let result = settingsStore;
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.from("website_settings").select("value").eq("key", "site_config").single();
    if (data?.value) result = data.value as WebsiteSettings;
  }
  // Ensure tagline and hero_title are clean, properly spaced, and without '#'
  if (result.hero_title) {
    result.hero_title = result.hero_title.replace(/#/g, "").trim();
    if (result.hero_title.toLowerCase().replace(/[^a-z]/g, "") === "puretropicalaquaticplantsfromtheheartofceylon") {
      result.hero_title = "Pure Tropical Aquatic Plants from the Heart of Ceylon";
    }
  }
  if (result.tagline) {
    result.tagline = result.tagline.replace(/#/g, "").trim();
    if (result.tagline.toLowerCase().replace(/[^a-z]/g, "") === "puretropicalaquaticplantsfromtheheartofceylon") {
      result.tagline = "Pure Tropical Aquatic Plants from the Heart of Ceylon";
    }
  }
  if (!result.facebook_url || result.facebook_url.includes("ceylonaquaticplants")) {
    result.facebook_url = "https://www.facebook.com/share/193MN65SYH/";
  }
  if (!result.instagram_url || result.instagram_url.includes("ceylonaquaticplants")) {
    result.instagram_url = "https://www.instagram.com/ceylonaquaplants?dmpr=MXN4amhxZXgycWRwbA==";
  }
  return result;
}

export async function saveWebsiteSettings(settings: Partial<WebsiteSettings>): Promise<WebsiteSettings> {
  settingsStore = { ...settingsStore, ...settings };
  if (isSupabaseConfigured && supabase) {
    await supabase.from("website_settings").upsert({
      key: "site_config",
      value: settingsStore,
      updated_at: new Date().toISOString(),
    });
  }
  return settingsStore;
}

export async function getContactInquiries(): Promise<ContactInquiry[]> {
  const client = isSupabaseAdminConfigured && supabaseAdmin ? supabaseAdmin : supabase;
  if (isSupabaseConfigured && client) {
    const { data } = await client.from("contact_inquiries").select("*").order("created_at", { ascending: false });
    if (data) return data;
  }
  return inquiriesStore;
}

export async function findContactInquiryBySubmissionId(
  clientSubmissionId: string
): Promise<ContactInquiry | null> {
  if (!clientSubmissionId) return null;

  if (isSupabaseConfigured && isSupabaseAdminConfigured && supabaseAdmin) {
    const { data, error } = await supabaseAdmin
      .from("contact_inquiries")
      .select("*")
      .eq("client_submission_id", clientSubmissionId)
      .maybeSingle();
    if (!error && data) return data;
  }

  return inquiriesStore.find((i) => i.client_submission_id === clientSubmissionId) || null;
}

export async function createContactInquiry(
  inquiry: Omit<ContactInquiry, "id" | "created_at" | "is_read">
): Promise<ContactInquiry & { persisted_to_supabase?: boolean }> {
  // Prevent duplicate records when a customer retries a failed email submission
  if (inquiry.client_submission_id) {
    const existing = await findContactInquiryBySubmissionId(inquiry.client_submission_id);
    if (existing) {
      return existing;
    }
  }

  const now = new Date().toISOString();
  const basePayload = {
    full_name: inquiry.full_name,
    email: inquiry.email,
    phone: inquiry.phone || null,
    subject: inquiry.subject,
    message: inquiry.message,
    plant_reference: inquiry.plant_reference || null,
    is_read: false,
    created_at: now,
  };

  const extendedPayload = {
    ...basePayload,
    email_status: inquiry.email_status || ("pending" as ContactEmailStatus),
    email_error: inquiry.email_error || null,
    client_submission_id: inquiry.client_submission_id || null,
  };

  if (isSupabaseConfigured && isSupabaseAdminConfigured && supabaseAdmin) {
    const { data, error } = await supabaseAdmin
      .from("contact_inquiries")
      .insert([extendedPayload])
      .select()
      .single();

    if (!error && data) {
      return { ...data, persisted_to_supabase: true };
    }

    // Fallback if database schema hasn't run the optional email_status column migration yet
    if (error?.code === "42703" || error?.message?.includes("column")) {
      const { data: legacyData, error: legacyErr } = await supabaseAdmin
        .from("contact_inquiries")
        .insert([basePayload])
        .select()
        .single();
      if (!legacyErr && legacyData) {
        return {
          ...legacyData,
          email_status: extendedPayload.email_status,
          client_submission_id: extendedPayload.client_submission_id,
          persisted_to_supabase: true,
        };
      }
    }
  } else if (isSupabaseConfigured && supabase) {
    // RLS allows public INSERT WITH CHECK (true) without public SELECT
    const { error } = await supabase.from("contact_inquiries").insert([extendedPayload]);
    if (!error) {
      const stored: ContactInquiry & { persisted_to_supabase?: boolean } = {
        ...inquiry,
        id: `inq-${Date.now()}`,
        is_read: false,
        email_status: extendedPayload.email_status,
        created_at: now,
        persisted_to_supabase: true,
      };
      inquiriesStore.unshift(stored);
      return stored;
    }
    const { error: legacyErr } = await supabase.from("contact_inquiries").insert([basePayload]);
    if (!legacyErr) {
      const stored: ContactInquiry & { persisted_to_supabase?: boolean } = {
        ...inquiry,
        id: `inq-${Date.now()}`,
        is_read: false,
        email_status: extendedPayload.email_status,
        created_at: now,
        persisted_to_supabase: true,
      };
      inquiriesStore.unshift(stored);
      return stored;
    }
  }

  const newInq: ContactInquiry & { persisted_to_supabase?: boolean } = {
    ...inquiry,
    id: `inq-${Date.now()}`,
    email_status: extendedPayload.email_status,
    email_error: extendedPayload.email_error,
    client_submission_id: extendedPayload.client_submission_id,
    is_read: false,
    created_at: now,
    persisted_to_supabase: false,
  };
  inquiriesStore.unshift(newInq);
  return newInq;
}

export async function updateContactInquiryEmailStatus(
  id: string,
  emailStatus: ContactEmailStatus,
  emailError: string | null = null
): Promise<void> {
  if (isSupabaseConfigured && isSupabaseAdminConfigured && supabaseAdmin) {
    const { error } = await supabaseAdmin
      .from("contact_inquiries")
      .update({ email_status: emailStatus, email_error: emailError })
      .eq("id", id);
    if (error && error.code !== "42703") {
      console.error("Failed updating inquiry email_status in Supabase:", error.message);
    }
  }

  const inq = inquiriesStore.find((i) => i.id === id);
  if (inq) {
    inq.email_status = emailStatus;
    inq.email_error = emailError;
  }
}

export async function markInquiryRead(id: string): Promise<boolean> {
  const client = isSupabaseAdminConfigured && supabaseAdmin ? supabaseAdmin : supabase;
  if (isSupabaseConfigured && client) {
    await client.from("contact_inquiries").update({ is_read: true }).eq("id", id);
  }
  const inq = inquiriesStore.find(i => i.id === id);
  if (inq) inq.is_read = true;
  return true;
}

export async function getDashboardStats() {
  const totalPlants = plantsStore.length;
  const publishedPlants = plantsStore.filter(p => p.is_published).length;
  const draftPlants = totalPlants - publishedPlants;
  const totalCategories = categoriesStore.length;
  const totalGallery = galleryStore.length;
  const totalVideos = videosStore.filter(v => v.is_published).length;
  const totalInquiries = inquiriesStore.length;
  const unreadInquiries = inquiriesStore.filter(i => !i.is_read).length;

  return {
    totalPlants,
    publishedPlants,
    draftPlants,
    totalCategories,
    totalGallery,
    totalVideos,
    totalInquiries,
    unreadInquiries,
  };
}

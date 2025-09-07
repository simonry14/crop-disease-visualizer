import type { Crop } from './types';

export const CROPS: Crop[] = [
  {
    id: 'maize',
    name: 'Maize',
    icon: '🌽',
    healthyImages: [
        '/assets/images/maize/1.jpeg',
        '/assets/images/maize/2.jpeg',
        '/assets/images/maize/3.jpeg',
        '/assets/images/maize/4.jpeg',
    ],
    diseases: [
      { id: 'rust', name: 'Common Rust', description: 'Identified by small, cinnamon-brown, powdery pustules that erupt on both upper and lower leaf surfaces. These oval or elongated pustules can be numerous, giving the leaves a rusty appearance and feeling rough to the touch. Severe infections can hinder photosynthesis, leading to reduced vigor and yield.', prevention: 'Planting resistant or tolerant hybrids is the most effective strategy. Fungicides can be effective if applied early, based on scouting. Good field sanitation, including managing volunteer corn and crop rotation, helps reduce the initial inoculum.' },
      { id: 'blight', name: 'Northern Leaf Blight', description: 'Characterized by long, elliptical, grayish-green or tan lesions on the leaves, typically 1 to 6 inches long. These lesions can merge, blighting large areas of the leaf and significantly reducing photosynthetic capacity, which directly impacts grain fill and yield. The disease favors high humidity and moderate temperatures.', prevention: 'Use resistant hybrids, which provide the best defense. Practice crop rotation with non-host crops like soybeans or alfalfa. Tillage to bury infected crop residue helps decompose the fungal source. Apply fungicides based on disease forecasting and scouting reports.' },
      { id: 'gray_leaf_spot', name: 'Gray Leaf Spot', description: 'Symptoms appear as small, rectangular, pale brown or gray lesions that are restricted by the leaf veins. As they mature, they become long and narrow with blunt ends. Under humid conditions, these lesions can coalesce and kill entire leaves, primarily starting from the lower canopy and moving up. This disease significantly reduces the plant\'s ability to produce energy for grain development.', prevention: 'Planting resistant hybrids is key. Crop rotation is crucial as the fungus overwinters in corn residue. Tillage helps bury and decompose the residue. Avoid excessive nitrogen application, which can create a dense canopy favorable for the disease. Fungicides are an option for susceptible hybrids in high-risk environments.' },
      { id: 'dwarf_mosaic', name: 'Maize Dwarf Mosaic Virus', description: 'This viral disease causes a light and dark green mosaic or mottled pattern on the youngest leaves. Infected plants are often stunted, with shortened internodes, leading to a "dwarf" appearance. It can also cause poor ear development and reduced grain yield. The virus is primarily transmitted by aphids.', prevention: 'The most effective control is planting resistant corn hybrids. Controlling aphid populations with insecticides can reduce transmission, but it can be difficult. Eradicating perennial weed hosts like johnsongrass near fields is also important as they can serve as a reservoir for the virus.' },
    ],
  },
  {
    id: 'cassava',
    name: 'Cassava',
    icon: '🍠',
    healthyImages: [
        '/assets/images/cassava/1.jpeg',
        '/assets/images/cassava/2.jpeg',
        '/assets/images/cassava/3.jpeg',
    ],
    diseases: [
      { id: 'mosaic', name: 'Cassava Mosaic Disease', description: 'A viral disease causing a characteristic mosaic pattern of yellow and green on the leaves. Leaves may be distorted, twisted, and reduced in size. The overall plant growth is stunted, leading to significant reductions in the yield of tuberous roots. The disease is spread by the whitefly vector and through infected cuttings.', prevention: 'The most critical control measure is using certified disease-free planting materials. Rogueing (removing and destroying) infected plants early can limit spread. Controlling whitefly populations with appropriate insecticides or biological methods helps reduce transmission. Planting resistant varieties is a long-term solution.' },
      { id: 'brown_streak', name: 'Cassava Brown Streak', description: 'Another viral disease, but its most damaging symptoms are in the roots, which develop a dry, corky, brown-black necrotic rot, making them inedible even if the plant looks relatively healthy. Leaf symptoms include a feathery yellowing (chlorosis) along the veins. It is also spread by whiteflies and infected cuttings.', prevention: 'Use certified clean planting material from a reliable source. Strict quarantine measures to prevent movement of infected material are essential. Plant tolerant or resistant varieties where available. Like mosaic disease, controlling the whitefly vector is important.' },
      { id: 'bacterial_blight', name: 'Bacterial Blight', description: 'This bacterial disease causes angular, water-soaked spots on leaves. These spots enlarge, turn brown or black, and can cause significant leaf blight and defoliation. It can also cause stem cankers and a sticky gum-like exudate on young stems, leading to dieback. It spreads rapidly in rainy, windy conditions.', prevention: 'Planting healthy, disease-free cuttings is fundamental. Practice good farm sanitation by disinfecting tools between plants. Avoid working in fields when foliage is wet to prevent spreading the bacteria. Crop rotation and leaving fields fallow can help reduce bacterial populations in the soil.' },
      { id: 'anthracnose', name: 'Anthracnose', description: 'A fungal disease that causes cankers (sunken lesions) on the stems and leaf spots. Leaf spots are typically circular with dark borders. Stem cankers can girdle and kill the stems, leading to dieback from the tip downwards. It thrives in warm, wet conditions and can severely impact the quality of planting material.', prevention: 'Prune and destroy infected stems and leaves to reduce fungal inoculum. Ensure proper plant spacing to promote good air circulation and faster drying of foliage. Use disease-free cuttings for planting. Fungicide applications can be used in severe cases, especially in nurseries.' },
    ],
  },
  {
    id: 'tomato',
    name: 'Tomato',
    icon: '🍅',
    healthyImages: [
        '/assets/images/tomato/1.jpeg',
        '/assets/images/tomato/2.jpeg',
        '/assets/images/tomato/3.jpeg',
    ],
    diseases: [
        { id: 'early_blight', name: 'Early Blight', description: 'A fungal disease that first appears on lower, older leaves as small, dark lesions. These spots enlarge and develop concentric rings, resembling a target or "bull\'s-eye". A yellow halo often surrounds the spot. The disease can also affect stems and fruit, causing rot at the stem end.', prevention: 'Maintain good air circulation by staking or trellising plants and pruning lower leaves. Avoid overhead watering; use drip irrigation. Mulch around the base of plants to prevent fungal spores from splashing from the soil onto leaves. Rotate crops, avoiding planting tomatoes or potatoes in the same spot for at least two years. Apply fungicides as a preventative measure.' },
        { id: 'late_blight', name: 'Late Blight', description: 'A highly destructive fungal-like disease that causes large, dark, water-soaked spots on leaves and stems. A fuzzy white mold may appear on the underside of the leaves in humid conditions. It can spread extremely rapidly, destroying entire plants and fields in a matter of days. It also causes a firm, dark rot on the fruit.', prevention: 'Plant resistant varieties if available. Ensure good spacing for air movement. Apply copper-based or other preventative fungicides regularly, especially during cool, moist weather. Remove and destroy infected plants immediately to prevent spread. Eliminate volunteer tomato and potato plants.' },
        { id: 'septoria_leaf_spot', name: 'Septoria Leaf Spot', description: 'Caused by a fungus, this disease creates numerous small, circular spots on the leaves with dark brown borders and tan or gray centers. Tiny black dots (fruiting bodies of the fungus) can often be seen in the center of the spots. The disease typically starts on the lower leaves and progresses up the plant, causing leaves to yellow, dry up, and fall off.', prevention: 'Improve air circulation through proper spacing and pruning. Mulch heavily to create a barrier from the soil. Use drip irrigation to keep foliage dry. Remove infected leaves as soon as they appear. Rotate crops diligently. Fungicides can be effective for control.' },
        { id: 'bacterial_wilt', name: 'Bacterial Wilt', description: 'A soil-borne bacterial disease that causes rapid wilting of the entire plant, often without any initial yellowing of the leaves. The bacteria enter through roots and clog the plant\'s vascular tissues, preventing water uptake. A key diagnostic sign is a milky white stream of bacteria that oozes from a cut stem placed in a glass of water.', prevention: 'There is no chemical cure. The best approach is prevention. Plant resistant varieties (grafted tomatoes are often resistant). Avoid planting in infected soil for several years. Improve soil drainage and avoid over-watering. Raise soil pH to 6.5-7.0, as the bacterium prefers acidic conditions.' },
    ],
  },
  {
    id: 'banana',
    name: 'Banana',
    icon: '🍌',
    healthyImages: [
        '/assets/images/banana/1.jpeg',
        '/assets/images/banana/2.jpeg',
    ],
    diseases: [
        { id: 'panama', name: 'Panama Disease (Fusarium Wilt)', description: 'A devastating soil-borne fungal disease. Symptoms include a characteristic yellowing of the margins of older leaves, which progresses to the midrib. The leaves eventually wilt, collapse, and form a "skirt" around the pseudostem. A cross-section of the pseudostem reveals reddish-brown discoloration of the vascular tissue. It ultimately kills the plant.', prevention: 'There is no cure for infected plants. The only effective long-term solution is planting resistant cultivars (like those from the Cavendish group for TR1, though new strains like TR4 are a major threat). Extremely strict farm biosecurity is crucial: clean planting material, sanitizing tools and footwear, and managing soil health to suppress the fungus are vital.' },
        { id: 'black_sigatoka', name: 'Black Sigatoka', description: 'A fungal leaf spot disease that significantly reduces photosynthetic capacity, leading to smaller fruit and lower yields. It starts as tiny, reddish-brown streaks on the underside of leaves, which develop into dark brown or black elliptical spots. These spots merge, killing large areas of the leaf.', prevention: 'Regular field sanitation, including the removal of heavily infected leaves (de-leafing), is important to reduce fungal load. Proper spacing and drainage improve air circulation. Fungicide application, often a mixture of systemic and contact types, is a primary control method in commercial production and requires careful management to prevent resistance.' },
        { id: 'bbtv', name: 'Banana Bunchy Top Virus', description: 'Considered the most serious viral disease of bananas. It causes severe stunting of the plant. New leaves are narrow, "bunched" together at the top, and are often yellow and brittle. Dark green, J-shaped streaks or "hooks" can be seen on the petioles and leaf midribs. Infected plants rarely produce fruit.', prevention: 'There is no cure. Infected plants, including the entire mat (corm and suckers), must be completely eradicated immediately upon detection (often by herbicide injection) to prevent spread. The virus is transmitted by the banana aphid, so controlling aphid populations is essential. Always use certified, virus-free planting material.' },
    ],
  },
  {
    id: 'potato',
    name: 'Potato',
    icon: '🥔',
    healthyImages: [
        '/assets/images/potato/1.jpeg',
        '/assets/images/potato/2.jpeg',
        '/assets/images/potato/3.jpeg',
    ],
    diseases: [
      { id: 'potato_late_blight', name: 'Late Blight', description: 'The same pathogen that affects tomatoes, causing dark, water-soaked spots on leaves and stems, often with a ring of white, fuzzy mold on the underside in humid conditions. It can rapidly defoliate plants and infect tubers, causing a reddish-brown, dry, granular rot that spreads from the surface inwards.', prevention: 'Use certified disease-free seed potatoes. Plant resistant varieties. Practice hilling to cover tubers with soil, protecting them from spores washing down from the leaves. Apply fungicides preventatively, especially during cool, wet weather. Destroy cull piles, as they are a major source of inoculum.' },
      { id: 'common_scab', name: 'Common Scab', description: 'A bacterial disease that affects the skin of potato tubers, causing raised, rough, corky, or pitted lesions. While it primarily affects the appearance and marketability, severe cases can allow secondary rot pathogens to enter. The disease is favored by high soil pH and dry conditions during tuber formation.', prevention: 'Maintain a soil pH below 5.2 where possible. Ensure consistent and adequate watering, especially during the 2-6 weeks after flowering when tubers are developing. Plant resistant varieties. Avoid using manure from animals that have eaten scab-infected potatoes.' },
      { id: 'blackleg', name: 'Blackleg', description: 'A bacterial disease causing a dark, slimy, inky-black rot at the base of the stem, which can progress upwards. Infected plants appear stunted, with yellowing, rolled leaves, and often wilt and die. Tubers can develop a soft, foul-smelling rot starting from the stem end.', prevention: 'Plant certified, disease-free seed in well-drained soil. Avoid over-irrigation and wounding tubers during planting and harvesting. Promote good air circulation around the base of the plants. Sanitize seed cutting and handling equipment thoroughly.' },
      { id: 'potato_virus_y', name: 'Potato Virus Y (PVY)', description: 'A viral disease with a wide range of symptoms, including mosaic patterns (light/dark green patches), crinkling of leaves, yellowing, and stunting. Some strains can cause necrotic (dead tissue) spots on leaves and rings on tubers. It significantly reduces tuber size and overall yield. It is primarily spread by aphids.', prevention: 'The most important control is using certified virus-free seed potatoes. Controlling aphid populations early in the season can reduce spread. Removing infected plants (roguing) helps limit the virus source within the field. Managing weeds that can host aphids is also beneficial.' },
    ],
  },
  {
    id: 'rice',
    name: 'Rice',
    icon: '🌾',
    healthyImages: [
        '/assets/images/rice/1.jpeg',
        '/assets/images/rice/2.jpeg',
    ],
    diseases: [
      { id: 'rice_blast', name: 'Rice Blast', description: 'A destructive fungal disease affecting all above-ground parts of the rice plant. On leaves, it causes diamond-shaped lesions with gray or white centers and brown or reddish borders. Infection of the node at the base of the panicle, known as "neck blast," is most damaging as it can cause the entire panicle to break off or fail to fill with grain.', prevention: 'Planting resistant varieties is the most effective and economical control method. Manage nitrogen fertilizer carefully, as excessive nitrogen makes the plant more susceptible. Maintain a consistent flood to suppress the fungus. Apply fungicides at critical growth stages if necessary.' },
      { id: 'sheath_blight', name: 'Sheath Blight', description: 'A fungal disease that typically starts on the leaf sheaths near the water line. It produces large, irregular, gray-green lesions with a dark brown border. The lesions expand and can merge, eventually moving up the plant to the leaves, causing them to die. It is favored by high temperatures, humidity, and dense canopies.', prevention: 'Optimize plant spacing and avoid excessive nitrogen to prevent a dense, humid canopy. Burn or plow under infected stubble after harvest to reduce the fungus. Maintaining proper field drainage can help. Fungicide applications targeted at the base of the plant can be effective.' },
      { id: 'bacterial_leaf_blight', name: 'Bacterial Leaf Blight', description: 'A bacterial disease that causes water-soaked to yellowish stripes on the edges of leaves, which may spread and turn gray-white and die. In severe cases on seedlings, a systemic infection called "kresek" causes the entire plant to wilt and die. It is favored by warm weather, high humidity, and rain.', prevention: 'Planting resistant varieties is the primary control strategy. Ensure good field drainage and avoid excessive nitrogen. Maintain optimal spacing between plants for better air circulation. Avoid damaging seedlings during transplanting. Use disease-free seeds.' },
      { id: 'tungro', name: 'Tungro Virus', description: 'A viral disease complex transmitted by green leafhoppers. Infected plants are stunted and show a characteristic yellow-orange discoloration of the leaves, starting from the tip. Tillering is reduced, and panicles are often small and may not emerge properly, leading to significant yield loss.', prevention: 'Planting resistant varieties offers the best protection. Control the green leafhopper vector using insecticides. Practice synchronous planting within a large area to create a "rice-free" period that breaks the leafhopper life cycle. Rogueing and destroying infected plants can reduce the source of the virus.' },
    ],
  },
  {
    id: 'wheat',
    name: 'Wheat',
    icon: '🍞',
    healthyImages: [
        '/assets/images/wheat/1.jpeg',
        '/assets/images/wheat/2.jpeg',
    ],
    diseases: [
      { id: 'stripe_rust', name: 'Stripe Rust (Yellow Rust)', description: 'A fungal disease characterized by small, yellow-to-orange, blister-like pustules that form distinct, narrow stripes on the leaves. It can also infect leaf sheaths and heads. The disease thrives in cool, moist conditions and can spread rapidly, significantly impacting photosynthesis and leading to major yield losses.', prevention: 'Planting resistant cultivars is the most effective management tool. Scout fields frequently, especially in the spring. Timely application of foliar fungicides is crucial once the disease is detected, especially to protect the flag leaf, which contributes most to grain fill.' },
      { id: 'leaf_rust', name: 'Leaf Rust (Brown Rust)', description: 'Distinguished from stripe rust by its small, round to oval, reddish-brown pustules that are scattered randomly across the upper surface of the leaves, rather than in stripes. It is favored by warmer temperatures than stripe rust. Severe infections cause leaves to yellow and die prematurely, reducing grain size and yield.', prevention: 'The use of resistant wheat varieties is the primary control method. Diverse planting of varieties with different resistance genes can slow epidemics. Foliar fungicides are effective when applied based on scouting and disease forecasting.' },
      { id: 'powdery_mildew', name: 'Powdery Mildew', description: 'Appears as white to light gray, powdery patches of fungal growth, typically on the upper surfaces of lower leaves and stems. As the disease progresses, these patches can enlarge, merge, and turn a dull gray-brown, often with tiny black specks (fruiting bodies) embedded in them. It drains nutrients from the plant, reducing vigor and yield.', prevention: 'Plant resistant varieties. Manage nitrogen fertilizer to avoid creating an overly dense and lush canopy, which favors the disease. Crop rotation can help reduce initial inoculum. Foliar fungicides are available but are usually only warranted in cases of high disease pressure on susceptible varieties.' },
      { id: 'fusarium_head_blight', name: 'Fusarium Head Blight (Scab)', description: 'A devastating fungal disease that infects the wheat head during flowering. Symptoms include the premature bleaching of one or more spikelets on the head, while the rest of the head remains green. In humid conditions, pink or salmon-colored fungal growth may be visible. The disease shrivels kernels and produces mycotoxins (like DON) that are harmful to humans and livestock.', prevention: 'Management is challenging and requires an integrated approach. Plant moderately resistant varieties. Crop rotation away from corn and other small grains helps reduce residue that hosts the fungus. Timely application of specific fungicides at early flowering (anthesis) can suppress the disease but does not provide complete control.' },
    ],
  },
  {
    id: 'soybean',
    name: 'Soybean',
    icon: '🌱',
    healthyImages: [
        '/assets/images/soybean/1.jpeg',
        '/assets/images/soybean/2.jpeg',
    ],
    diseases: [
      { id: 'soybean_rust', name: 'Soybean Rust', description: 'An aggressive fungal disease that causes small, reddish-brown to tan lesions, often on the underside of leaves. These lesions contain small, raised pustules that look like tiny volcanoes, which release spores. It can cause rapid yellowing and premature defoliation, which stops photosynthesis and pod fill, leading to severe yield loss.', prevention: 'Scouting and early detection are critical. Fungicide applications are the primary method of control and must be applied preventatively or at the very first sign of disease. Planting early can sometimes help the crop mature before the disease becomes severe. No commercial varieties have complete resistance.' },
      { id: 'frogeye_leaf_spot', name: 'Frogeye Leaf Spot', description: 'A fungal disease that creates circular to angular spots on leaves, typically with a gray or tan center and a distinct, dark reddish-brown or purple border, resembling a frog\'s eye. The spots can merge to form large blighted areas. It can also infect stems and pods, affecting seed quality.', prevention: 'Planting high-quality, resistant soybean varieties is the most effective control. Practice crop rotation with non-host crops like corn or wheat. Tillage to bury infected residue helps reduce the fungal inoculum for the next season. Foliar fungicides can be effective if applied during reproductive stages.' },
      { id: 'downy_mildew', name: 'Downy Mildew', description: 'Symptoms first appear as pale green to light yellow spots on the upper surface of the leaves. In moist conditions, a fuzzy, gray to purplish tuft of fungal growth will develop on the corresponding underside of the leaf. Severely infected leaves can turn brown, shrivel, and drop prematurely. It is favored by cool, humid weather.', prevention: 'Generally considered a minor disease and control is often not necessary. However, rotating crops and tilling to bury infected residue can reduce its incidence. Some seed treatments can provide early-season control. Most commercial soybean varieties have adequate tolerance.' },
      { id: 'sudden_death_syndrome', name: 'Sudden Death Syndrome (SDS)', description: 'A soil-borne fungal disease with distinctive foliar symptoms that appear during reproductive stages. It causes interveinal chlorosis (yellowing) and necrosis (browning) of the leaves, while the leaf veins remain green. Infected leaves drop off, but their petioles (leaf stalks) remain attached to the stem. The disease also causes a severe root and stem rot.', prevention: 'Planting SDS-resistant varieties is the most important management practice. Improve soil drainage and reduce compaction to minimize plant stress. Manage soybean cyst nematode (SCN) populations, as SCN infection increases the risk and severity of SDS. Certain seed treatments can also provide early-season suppression.' },
    ],
  },
];

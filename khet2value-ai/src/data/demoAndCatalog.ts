import { LanguageCode, WastePassport, ValuePathway } from '../types';

export const HERO_IMAGE_URL = '/src/assets/images/hero_rural_india_1795764857062.jpg';
export const SAMPLE_RICE_STRAW_IMAGE = '/src/assets/images/rice_straw_sample_1795764857061.jpg';
export const PATHWAY_COMPOST_IMAGE = '/src/assets/images/pathway_compost_mulch_1795764857941.jpg';
export const PATHWAY_BRIQUETTE_IMAGE = '/src/assets/images/pathway_biomass_briquettes_1795764859049.jpg';
export const PATHWAY_MUSHROOM_IMAGE = '/src/assets/images/pathway_mushroom_substrate_1795764858940.jpg';

const SAMPLE_PATHWAYS_BY_LANG: Record<LanguageCode, ValuePathway[]> = {
  en: [
    {
      id: 'pathway-mushroom-substrate',
      title: 'Oyster Mushroom Cultivation Substrate',
      category: 'High-Value Bio-Food',
      imageUrl: PATHWAY_MUSHROOM_IMAGE,
      suitabilityScore: 86,
      suitabilityReason:
        'Dry, clean paddy straw (< 15% moisture) has high cellulose content ideal for Pleurotus (oyster) mushroom spawn once chopped and pasteurized.',
      whyItSuits:
        'Dry golden straw avoids pre-existing mould spoilage and absorbs water evenly during hot-water or chemical pasteurization.',
      requiredEquipment: 'Chaff cutter, pasteurization drum (200L), polypropylene bags, shaded bamboo shed',
      requiredSkills: 'Basic hygiene, spawn inoculation, humidity misting (2–3 days KVK training)',
      complexity: 'Medium',
      setupCostInr: 12000,
      processingNotes:
        '500 kg dry straw yields roughly 900–1,000 kg wet substrate, producing ~350–450 kg fresh oyster mushrooms across 2–3 flushes under controlled humidity.',
      expectedYieldRatio: 0.75,
      illustrativePricePerKgInr: 95,
      illustrativeCollectionCostInr: 800,
      illustrativeProcessingCostInr: 6500,
      illustrativePackagingCostInr: 2200,
      safetyAndEnvironment:
        'Discard any dark or mould-contaminated straw before soaking. Spent mushroom substrate can afterward be composted directly on the farm.',
      localFacilityNote:
        'Check nearest Krishi Vigyan Kendra (KVK) for spawn availability before scaling batch size.',
    },
    {
      id: 'pathway-biomass-briquettes',
      title: 'Biomass Fuel Briquettes',
      category: 'Clean Thermal Energy',
      imageUrl: PATHWAY_BRIQUETTE_IMAGE,
      suitabilityScore: 78,
      suitabilityReason:
        'Low moisture (< 15%) reduces drying energy needed prior to shredding and high-pressure mechanical densification.',
      whyItSuits:
        'Dry rice straw compresses cleanly when blended with 15–25% dry sawdust or groundnut shell to lower silica abrasion on press dies.',
      requiredEquipment: 'Access to cooperative shredder and piston/screw briquetting press',
      requiredSkills: 'Moisture checking, blending dry agro-residues, machine safety',
      complexity: 'High',
      setupCostInr: 2500,
      processingNotes:
        '500 kg dry straw loses minimal weight during densification (~460 kg briquettes). Best suited via a shared FPO/cooperative press rather than buying machinery for a single farm.',
      expectedYieldRatio: 0.92,
      illustrativePricePerKgInr: 11,
      illustrativeCollectionCostInr: 900,
      illustrativeProcessingCostInr: 1600,
      illustrativePackagingCostInr: 450,
      safetyAndEnvironment:
        'Replaces open stubble burning and coal in rural brick kilns or boilers. Rice straw has higher silica and ash (~15–18%) than wood, so inform boiler buyers upfront.',
      localFacilityNote:
        'Viable only when a shared briquetting unit operates within ~25 km to keep transport economical.',
    },
    {
      id: 'pathway-compost-mulch',
      title: 'Enriched Compost & Orchard Mulch',
      category: 'Soil Health Amendment',
      imageUrl: PATHWAY_COMPOST_IMAGE,
      suitabilityScore: 91,
      suitabilityReason:
        'Lowest capital barrier; matches basic farm hand tools and provides reliable value even if local buyer markets are not yet established.',
      whyItSuits:
        'Chopped paddy straw mixed with cow dung slurry and decomposer microbes breaks down in 45–60 days into humus-rich compost, or works immediately as moisture-retaining mulch.',
      requiredEquipment: 'Sickle or chaff cutter, tarpaulin or shade pit, watering can',
      requiredSkills: 'Layering carbon-nitrogen ratio (~3:1 straw to green/dung), weekly turning',
      complexity: 'Low',
      setupCostInr: 1800,
      processingNotes:
        '500 kg dry straw plus green biomass/dung yields roughly 325 kg finished sieved compost (or ~480 kg chopped horticultural mulch).',
      expectedYieldRatio: 0.65,
      illustrativePricePerKgInr: 14,
      illustrativeCollectionCostInr: 500,
      illustrativeProcessingCostInr: 1200,
      illustrativePackagingCostInr: 600,
      safetyAndEnvironment:
        'Keep piles aerated to avoid anaerobic methane odour. Never incorporate weed seeds that survived without thermophilic heat (55–65°C).',
      localFacilityNote:
        'Can be produced entirely on-farm and sold in 25 kg bags to nearby nurseries or retained to cut synthetic fertilizer spend.',
    },
  ],
  kn: [
    {
      id: 'pathway-mushroom-substrate',
      title: 'ಆಯ್‌ಸ್ಟರ್ ಅಣಬೆ (Oyster Mushroom) ಬೇಸಾಯ ಮಾಧ್ಯಮ',
      category: 'ಹೆಚ್ಚು ಮೌಲ್ಯದ ಜೈವಿಕ ಆಹಾರ',
      imageUrl: PATHWAY_MUSHROOM_IMAGE,
      suitabilityScore: 86,
      suitabilityReason:
        'ಒಣ, ಸ್ವಚ್ಛ ಭತ್ತದ ಹುಲ್ಲು (< 15% ತೇವಾಂಶ) ಹೆಚ್ಚಿನ ಸೆಲ್ಯುಲೋಸ್ ಹೊಂದಿದ್ದು, ಕತ್ತರಿಸಿ ಪಾಶ್ಚರೀಕರಿಸಿದ ನಂತರ ಆಯ್‌ಸ್ಟರ್ ಅಣಬೆ ಬೀಜಕ್ಕೆ (Spawn) ಅತ್ಯುತ್ತಮವಾಗಿದೆ.',
      whyItSuits:
        'ಒಣ ಹೊನ್ನಿನ ಬಣ್ಣದ ಹುಲ್ಲಿನಲ್ಲಿ ಬೂಷ್ಟು ಕಡಿಮೆ ಇರುತ್ತದೆ ಮತ್ತು ಬಿಸಿ ನೀರಿನ ಪಾಶ್ಚರೀಕರಣದ ಸಮಯದಲ್ಲಿ ನೀರನ್ನು ಸಮವಾಗಿ ಹೀರಿಕೊಳ್ಳುತ್ತದೆ.',
      requiredEquipment: 'ಮೇವು ಕತ್ತರಿಸುವ ಯಂತ್ರ, ಪಾಶ್ಚರೀಕರಣ ಡ್ರಮ್ (200L), ಪಾಲಿಪ್ರೊಪಿಲೀನ್ ಚೀಲಗಳು, ನೆರಳಿನ ಬಿದಿರು ಶೆಡ್',
      requiredSkills: 'ಮೂಲ ಸ್ವಚ್ಛತೆ, ಬೀಜ ಬೆರೆಸುವುದು, ತೇವಾಂಶ ಸಿಂಪಡಣೆ (KVK ಯಲ್ಲಿ 2–3 ದಿನಗಳ ತರಬೇತಿ)',
      complexity: 'Medium',
      setupCostInr: 12000,
      processingNotes:
        '500 ಕೆಜಿ ಒಣ ಹುಲ್ಲಿನಿಂದ ಸುಮಾರು 900–1,000 ಕೆಜಿ ಒದ್ದೆ ಮಾಧ್ಯಮ ತಯಾರಾಗುತ್ತದೆ; ನಿಯಂತ್ರಿತ ತೇವಾಂಶದಲ್ಲಿ 2–3 ಕೊಯ್ಲುಗಳಲ್ಲಿ ~350–450 ಕೆಜಿ ತಾಜಾ ಅಣಬೆ ಸಿಗಬಹುದು.',
      expectedYieldRatio: 0.75,
      illustrativePricePerKgInr: 95,
      illustrativeCollectionCostInr: 800,
      illustrativeProcessingCostInr: 6500,
      illustrativePackagingCostInr: 2200,
      safetyAndEnvironment:
        'ನೆನೆಸುವ ಮುನ್ನ ಕಪ್ಪಾದ ಅಥವಾ ಬೂಷ್ಟು ಹಿಡಿದ ಹುಲ್ಲನ್ನು ಬೇರ್ಪಡಿಸಿ. ಅಣಬೆ ಕೊಯ್ಲಿನ ನಂತರ ಉಳಿಯುವ ಮಾಧ್ಯಮವನ್ನು ನೇರವಾಗಿ ಜಮೀನಿಗೆ ಗೊಬ್ಬರವಾಗಿ ಬಳಸಬಹುದು.',
      localFacilityNote:
        'ಬ್ಯಾಚ್ ಪ್ರಮಾಣ ಹೆಚ್ಚಿಸುವ ಮುನ್ನ ಗುಣಮಟ್ಟದ ಬೀಜದ (Spawn) ಲಭ್ಯತೆಗಾಗಿ ಹತ್ತಿರದ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರವನ್ನು (KVK) ಸಂಪರ್ಕಿಸಿ.',
    },
    {
      id: 'pathway-biomass-briquettes',
      title: 'ಬಯೋಮಾಸ್ ಇಂಧನ ಬ್ರಿಕೆಟ್‌ಗಳು',
      category: 'ಸ್ವಚ್ಛ ಉಷ್ಣ ಶಕ್ತಿ',
      imageUrl: PATHWAY_BRIQUETTE_IMAGE,
      suitabilityScore: 78,
      suitabilityReason:
        'ಕಡಿಮೆ ತೇವಾಂಶ (< 15%) ಇರುವುದರಿಂದ ಪುಡಿ ಮಾಡುವ ಮತ್ತು ಯಂತ್ರದಲ್ಲಿ ಒತ್ತುವ ಮುನ್ನ ಒಣಗಿಸುವ ವೆಚ್ಚ ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
      whyItSuits:
        'ಒಣ ಭತ್ತದ ಹುಲ್ಲನ್ನು 15–25% ಒಣ ಮರದ ಪುಡಿ ಅಥವಾ ಶೇಂಗಾ ಸಿಪ್ಪೆಯೊಂದಿಗೆ ಬೆರೆಸಿದರೆ ಯಂತ್ರದ ಡೈ ಮೇಲಿನ ಸಿಲಿಕಾ ಸವೆತ ಕಡಿಮೆಯಾಗಿ ಗಟ್ಟಿ ಬ್ರಿಕೆಟ್‌ಗಳು ಬರುತ್ತವೆ.',
      requiredEquipment: 'ಸಹಕಾರಿ ಸಂಘದ ಶ್ರೆಡ್ಡರ್ ಮತ್ತು ಪಿಸ್ಟನ್/ಸ್ಕ್ರೂ ಬ್ರಿಕೆಟಿಂಗ್ ಯಂತ್ರದ ಲಭ್ಯತೆ',
      requiredSkills: 'ತೇವಾಂಶ ಪರೀಕ್ಷೆ, ಒಣ ಕೃಷಿ ಅವಶೇಷಗಳ ಮಿಶ್ರಣ, ಯಂತ್ರ ಸುರಕ್ಷತೆ',
      complexity: 'High',
      setupCostInr: 2500,
      processingNotes:
        '500 ಕೆಜಿ ಒಣ ಹುಲ್ಲು ಒತ್ತಿದಾಗ ತೂಕ ನಷ್ಟ ಕಡಿಮೆ (~460 ಕೆಜಿ ಬ್ರಿಕೆಟ್‌ಗಳು). ಒಬ್ಬ ರೈತರು ಯಂತ್ರ ಖರೀದಿಸುವ ಬದಲು ಹಂಚಿಕೊಂಡ FPO/ಸಹಕಾರಿ ಘಟಕದ ಮೂಲಕ ಮಾಡುವುದು ಉತ್ತಮ.',
      expectedYieldRatio: 0.92,
      illustrativePricePerKgInr: 11,
      illustrativeCollectionCostInr: 900,
      illustrativeProcessingCostInr: 1600,
      illustrativePackagingCostInr: 450,
      safetyAndEnvironment:
        'ಇದು ಹೊಲದಲ್ಲಿ ಹುಲ್ಲು ಸುಡುವುದನ್ನು ಮತ್ತು ಗ್ರಾಮೀಣ ಇಟ್ಟಿಗೆ ಭಟ್ಟಿ/ಬಾಯ್ಲರ್‌ಗಳಲ್ಲಿ ಕಲ್ಲಿದ್ದಲು ಬಳಕೆಯನ್ನು ತಪ್ಪಿಸುತ್ತದೆ. ಭತ್ತದ ಹುಲ್ಲಿನಲ್ಲಿ ಸಿಲಿಕಾ ಮತ್ತು ಬೂದಿ (~15–18%) ಹೆಚ್ಚಿರುವುದರಿಂದ ಬಾಯ್ಲರ್ ಖರೀದಿದಾರರಿಗೆ ಮೊದಲೇ ತಿಳಿಸಿ.',
      localFacilityNote:
        'ಸಾಗಣೆ ವೆಚ್ಚ ಉಳಿಸಲು ~25 ಕಿಮೀ ವ್ಯಾಪ್ತಿಯೊಳಗೆ ಹಂಚಿಕೊಂಡ ಬ್ರಿಕೆಟಿಂಗ್ ಘಟಕ ಇದ್ದರೆ ಮಾತ್ರ ಆರ್ಥಿಕವಾಗಿ ಲಾಭದಾಯಕ.',
    },
    {
      id: 'pathway-compost-mulch',
      title: 'ಸಮೃದ್ಧ ಕಾಂಪೋಸ್ಟ್ ಮತ್ತು ತೋಟದ ಮಲ್ಚ್',
      category: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ವರ್ಧಕ',
      imageUrl: PATHWAY_COMPOST_IMAGE,
      suitabilityScore: 91,
      suitabilityReason:
        'ಅತಿ ಕಡಿಮೆ ಬಂಡವಾಳ ಬೇಕಾಗುತ್ತದೆ; ಸಾಮಾನ್ಯ ಕೃಷಿ ಉಪಕರಣಗಳಿಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತದೆ ಮತ್ತು ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆ ಇನ್ನೂ ಸಿದ್ಧವಾಗದಿದ್ದರೂ ಸ್ವಂತ ಜಮೀನಿಗೆ ಖಚಿತ ಮೌಲ್ಯ ನೀಡುತ್ತದೆ.',
      whyItSuits:
        'ಕತ್ತರಿಸಿದ ಭತ್ತದ ಹುಲ್ಲನ್ನು ಸಗಣಿ ನೀರು ಮತ್ತು ಕೊಳೆಯಿಸುವ ಸೂಕ್ಷ್ಮಜೀವಿಗಳೊಂದಿಗೆ ಬೆರೆಸಿದರೆ 45–60 ದಿನಗಳಲ್ಲಿ ಹ್ಯೂಮಸ್-ಯುಕ್ತ ಗೊಬ್ಬರವಾಗುತ್ತದೆ, ಅಥವಾ ತೇವಾಂಶ ಉಳಿಸುವ ಮಲ್ಚ್ ಆಗಿ ತಕ್ಷಣ ಬಳಸಬಹುದು.',
      requiredEquipment: 'ಕುಡುಗೋಲು ಅಥವಾ ಮೇವು ಕತ್ತರಿಸುವ ಯಂತ್ರ, ಟಾರ್ಪಾಲಿನ್ ಅಥವಾ ನೆರಳಿನ ಗುಂಡಿ, ನೀರು ಚಿಮುಕಿಸುವ ಡಬ್ಬಿ',
      requiredSkills: 'ಇಂಗಾಲ-ಸಾರಜನಕ ಅನುಪಾತ (~3:1 ಹುಲ್ಲು ಮತ್ತು ಹಸಿರು/ಸಗಣಿ) ಪದರ ಹಾಕುವುದು, ವಾರಕ್ಕೊಮ್ಮೆ ತಿರುವುವುದು',
      complexity: 'Low',
      setupCostInr: 1800,
      processingNotes:
        '500 ಕೆಜಿ ಒಣ ಹುಲ್ಲು ಹಾಗೂ ಹಸಿರು ತ್ಯಾಜ್ಯ/ಸಗಣಿಯಿಂದ ಸುಮಾರು 325 ಕೆಜಿ ಜರಡಿ ಹಿಡಿದ ಸಾವಯವ ಗೊಬ್ಬರ (ಅಥವಾ ~480 ಕೆಜಿ ಕತ್ತರಿಸಿದ ತೋಟದ ಮಲ್ಚ್) ಸಿಗುತ್ತದೆ.',
      expectedYieldRatio: 0.65,
      illustrativePricePerKgInr: 14,
      illustrativeCollectionCostInr: 500,
      illustrativeProcessingCostInr: 1200,
      illustrativePackagingCostInr: 600,
      safetyAndEnvironment:
        'ಗಾಳಿಯಾಡುವಂತೆ ರಾಶಿಯನ್ನು ತಿರುವಿರಿ; ಇಲ್ಲದಿದ್ದರೆ ಕೆಟ್ಟ ವಾಸನೆ ಬರುತ್ತದೆ. ಕಳೆ ಬೀಜಗಳು ನಾಶವಾಗಲು ರಾಶಿಯಲ್ಲಿ 55–65°C ಉಷ್ಣತೆ ತಲುಪುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
      localFacilityNote:
        'ಸಂಪೂರ್ಣವಾಗಿ ಜಮೀನಿನಲ್ಲೇ ತಯಾರಿಸಿ 25 ಕೆಜಿ ಚೀಲಗಳಲ್ಲಿ ಹತ್ತಿರದ ನರ್ಸರಿಗಳಿಗೆ ಮಾರಬಹುದು ಅಥವಾ ರಾಸಾಯನಿಕ ಗೊಬ್ಬರದ ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಲು ಬಳಸಬಹುದು.',
    },
  ],
  hi: [
    {
      id: 'pathway-mushroom-substrate',
      title: 'ऑयस्टर मशरूम खेती सब्सट्रेट',
      category: 'उच्च-मूल्य जैव-खाद्य',
      imageUrl: PATHWAY_MUSHROOM_IMAGE,
      suitabilityScore: 86,
      suitabilityReason:
        'सूखी, साफ धान की पराली (< 15% नमी) में सेल्यूलोज़ की मात्रा अधिक होती है, जो काटने और पाश्चुरीकरण के बाद ऑयस्टर मशरूम के बीज (स्पॉन) के लिए अत्यंत उपयुक्त है।',
      whyItSuits:
        'सूखी सुनहरी पराली में पहले से फफूंद खराब होने की समस्या नहीं होती और गर्म पानी के उपचार में यह पानी को समान रूप से सोखती है।',
      requiredEquipment: 'चारा काटने की मशीन, पाश्चुरीकरण ड्रम (200L), पॉलीप्रोपीलीन बैग, छायादार बांस शेड',
      requiredSkills: 'बुनियादी स्वच्छता, स्पॉन मिलाना, नमी छिड़काव (KVK में 2–3 दिन का प्रशिक्षण)',
      complexity: 'Medium',
      setupCostInr: 12000,
      processingNotes:
        '500 किग्रा सूखी पराली से लगभग 900–1,000 किग्रा गीला सब्सट्रेट बनता है, जिससे नियंत्रित नमी में 2–3 तुड़ाई में ~350–450 किग्रा ताज़ा ऑयस्टर मशरूम मिल सकता है।',
      expectedYieldRatio: 0.75,
      illustrativePricePerKgInr: 95,
      illustrativeCollectionCostInr: 800,
      illustrativeProcessingCostInr: 6500,
      illustrativePackagingCostInr: 2200,
      safetyAndEnvironment:
        'भिगोने से पहले किसी भी काली या फफूंद लगी पराली को अलग कर दें। मशरूम तुड़ाई के बाद बचा हुआ सब्सट्रेट सीधे खेत में खाद के रूप में उपयोग किया जा सकता है।',
      localFacilityNote:
        'बैच बढ़ाने से पहले प्रमाणित स्पॉन की उपलब्धता के लिए नजदीकी कृषि विज्ञान केंद्र (KVK) से संपर्क करें।',
    },
    {
      id: 'pathway-biomass-briquettes',
      title: 'बायोमास ईंधन ब्रिकेट',
      category: 'स्वच्छ तापीय ऊर्जा',
      imageUrl: PATHWAY_BRIQUETTE_IMAGE,
      suitabilityScore: 78,
      suitabilityReason:
        'कम नमी (< 15%) होने से टुकड़े करने और उच्च दबाव से ब्रिकेट बनाने से पहले सुखाने की ऊर्जा और खर्च कम हो जाता है।',
      whyItSuits:
        'सूखी पराली को 15–25% सूखे बुरादे या मूंगफली के छिलके के साथ मिलाने पर मशीन डाई पर सिलिका का घिसाव कम होता है और मजबूत ब्रिकेट बनते हैं।',
      requiredEquipment: 'सहकारी श्रेडर और पिस्टन/स्क्रू ब्रिकेटिंग प्रेस तक पहुंच',
      requiredSkills: 'नमी की जांच, सूखे कृषि अवशेषों का मिश्रण, मशीन सुरक्षा',
      complexity: 'High',
      setupCostInr: 2500,
      processingNotes:
        '500 किग्रा सूखी पराली के संपीड़न में वजन का नुकसान बहुत कम होता है (~460 किग्रा ब्रिकेट)। अकेले मशीन खरीदने के बजाय साझा FPO/सहकारी प्रेस से कराना बेहतर है।',
      expectedYieldRatio: 0.92,
      illustrativePricePerKgInr: 11,
      illustrativeCollectionCostInr: 900,
      illustrativeProcessingCostInr: 1600,
      illustrativePackagingCostInr: 450,
      safetyAndEnvironment:
        'यह खेत में पराली जलाने और ग्रामीण ईंट भट्ठों/बॉयलर में कोयले का विकल्प बनता है। धान की पराली में लकड़ी से अधिक सिलिका और राख (~15–18%) होती है, इसलिए बॉयलर खरीदारों को पहले बताएं।',
      localFacilityNote:
        'यह तभी किफायती है जब परिवहन खर्च कम रखने के लिए ~25 किमी के भीतर साझा ब्रिकेटिंग इकाई उपलब्ध हो।',
    },
    {
      id: 'pathway-compost-mulch',
      title: 'समृद्ध कम्पोस्ट और बाग़ मल्च',
      category: 'मृदा स्वास्थ्य सुधारक',
      imageUrl: PATHWAY_COMPOST_IMAGE,
      suitabilityScore: 91,
      suitabilityReason:
        'सबसे कम पूंजी की जरूरत; सामान्य खेती के औज़ारों से बन जाता है और स्थानीय खरीदार न होने पर भी अपने खेत को पक्का लाभ देता है।',
      whyItSuits:
        'कटी हुई पराली को गोबर के घोल और डीकंपोज़र जीवाणुओं के साथ मिलाने पर 45–60 दिनों में ह्यूमस से भरपूर खाद बनती है, या नमी बचाने वाले मल्च के रूप में तुरंत काम आती है।',
      requiredEquipment: 'दरांती या चारा कटर, तिरपाल या छायादार गड्ढा, पानी का फव्वारा',
      requiredSkills: 'कार्बन-नाइट्रोजन अनुपात (~3:1 पराली व हरा कचरा/गोबर) की परत लगाना, साप्ताहिक पलटाई',
      complexity: 'Low',
      setupCostInr: 1800,
      processingNotes:
        '500 किग्रा सूखी पराली और गोबर/हरे कचरे से लगभग 325 किग्रा छनी हुई कम्पोस्ट (या ~480 किग्रा कटा हुआ बागवानी मल्च) प्राप्त होता है।',
      expectedYieldRatio: 0.65,
      illustrativePricePerKgInr: 14,
      illustrativeCollectionCostInr: 500,
      illustrativeProcessingCostInr: 1200,
      illustrativePackagingCostInr: 600,
      safetyAndEnvironment:
        'ढेर में हवा बनाए रखने के लिए समय-समय पर पलटाई करें ताकि बदबू न आए। खरपतवार के बीज नष्ट करने के लिए ढेर का तापमान 55–65°C तक पहुंचना ज़रूरी है।',
      localFacilityNote:
        'पूरी तरह खेत पर ही तैयार कर 25 किग्रा बोरियों में नजदीकी नर्सरी को बेचा जा सकता है या रासायनिक खाद का खर्च घटाने में उपयोग किया जा सकता है।',
    },
  ],
};

export function getSampleRiceStrawPathways(lang: LanguageCode): ValuePathway[] {
  return SAMPLE_PATHWAYS_BY_LANG[lang] ?? SAMPLE_PATHWAYS_BY_LANG.en;
}

export function getSampleRiceStrawPassport(lang: LanguageCode): WastePassport {
  const pathways = getSampleRiceStrawPathways(lang);

  if (lang === 'kn') {
    return {
      id: 'sample-500rs',
      batchCode: 'K2V-DEMO-500RS',
      createdAt: '2026-11-26T09:00:00.000Z',
      isSample: true,
      materialName: 'ಒಣ ಭತ್ತದ ಹುಲ್ಲು',
      quantityKg: 500,
      moistureCondition: 'ಒಣ (< 15% ಅಂದಾಜು)',
      location: 'ಮಂಡ್ಯ ತಾಲ್ಲೂಕು, ಮಂಡ್ಯ, ಕರ್ನಾಟಕ',
      district: 'ಮಂಡ್ಯ',
      state: 'ಕರ್ನಾಟಕ',
      availableEquipment: 'ಕೈ ಕುಡುಗೋಲು, ಹಂಚಿಕೊಂಡ ಗ್ರಾಮ ಮೇವು ಕತ್ತರಿಸುವ ಯಂತ್ರ',
      budgetInr: 15000,
      preferredScale: 'ಸೂಕ್ಷ್ಮ ಉದ್ಯಮ / ಸ್ವ-ಸಹಾಯ ಸಂಘ',
      imageUrl: SAMPLE_RICE_STRAW_IMAGE,
      aiPowered: false,
      visualHypothesis:
        'ಮಾದರಿ ಕಟ್ಟಿನ ದೃಶ್ಯ ಪರಿಶೀಲನೆಯಲ್ಲಿ ಅಖಂಡ, ಹೊನ್ನಿನ ಹಳದಿ ಬಣ್ಣದ ಕಾಂಡಗಳು ಕಂಡುಬಂದಿದ್ದು, ಕಪ್ಪು ಬೂಷ್ಟಿನ ಕಲೆಗಳು ಅತ್ಯಲ್ಪವಾಗಿವೆ—ಇದು ಒಣಗಿದ ಭತ್ತದ ಹುಲ್ಲಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.',
      characteristicsHypothesis:
        'ಸಂಭಾವ್ಯ ಲಿಗ್ನೋಸೆಲ್ಯುಲೋಸಿಕ್ ನಾರು (~35–40% ಸೆಲ್ಯುಲೋಸ್, ~15% ಸಿಲಿಕಾ ಬೂದಿ). ನಿಖರ ತೇವಾಂಶ ಮತ್ತು ಪೋಷಕಾಂಶ ತಿಳಿಯಲು ಭೌತಿಕ ತೂಕ/ಮೀಟರ್ ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ.',
      uncertaintyNote:
        'ಫೋಟೋ ನೋಡಿ ಕೀಟನಾಶಕ ಅಂಶವಿಲ್ಲ, ಒಳಗೆ ಬೂಷ್ಟು ಇಲ್ಲ ಅಥವಾ ನಿಖರ ಸಿಲಿಕಾ ಪ್ರಮಾಣವನ್ನು ಖಚಿತಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಸಂಸ್ಕರಣೆಗೆ ಮುನ್ನ ಒಳಗಿನ ಕಟ್ಟುಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ.',
      storageAndHandling: [
        'ನೆಲದ ತೇವಾಂಶ ತಾಗದಂತೆ ಹುಲ್ಲಿನ ಕಟ್ಟುಗಳನ್ನು ಎತ್ತರದ ಮರದ ಅಥವಾ ಬಿದಿರಿನ ಪ್ಯಾಲೆಟ್ ಮೇಲೆ ಜೋಡಿಸಿ.',
        'ಅಕಾಲಿಕ ಮಳೆಯಿಂದ ರಕ್ಷಿಸಲು ಗಾಳಿಯಾಡುವ ಟಾರ್ಪಾಲಿನ್ ಹೊದಿಸಿ; ಬೆಂಕಿ ಕಿಡಿಯಿಂದ ದೂರವಿಡಿ.',
        'ಅಣಬೆ ಮಾಧ್ಯಮಕ್ಕಾಗಿ ಕತ್ತರಿಸುವಾಗ ಸೂಕ್ಷ್ಮ ಸಿಲಿಕಾ ಧೂಳು ಉಸಿರಾಡದಂತೆ ಸರಳ ಮಾಸ್ಕ್ ಧರಿಸಿ.',
      ],
      recommendedNextSteps: [
        'ಹಣ ಹೂಡುವ ಮುನ್ನ ಸ್ಥಳೀಯ ಬೇಡಿಕೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ: ಹತ್ತಿರದ 2 ನರ್ಸರಿಗಳು (ಕಾಂಪೋಸ್ಟ್/ಮಲ್ಚ್) ಅಥವಾ KVK/ತರಕಾರಿ ವ್ಯಾಪಾರಿಗಳನ್ನು (ಆಯ್‌ಸ್ಟರ್ ಅಣಬೆ) ವಿಚಾರಿಸಿ.',
        'ಪೂರ್ಣ 500 ಕೆಜಿ ಬಳಸುವ ಮುನ್ನ ಇಳುವರಿ ಮತ್ತು ಬೆಲೆ ಪರೀಕ್ಷಿಸಲು 50 ಕೆಜಿ ಪ್ರಾಯೋಗಿಕ ಬ್ಯಾಚ್‌ನೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ.',
        'ನಿಮ್ಮ ಊರಿನ ನಿಜವಾದ ಕೂಲಿ ಮತ್ತು ಸಾಗಣೆ ದರವನ್ನು ಬಳಸಿ ಲಾಭ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಲೆಕ್ಕಾಚಾರ ಪರೀಕ್ಷಿಸಿ.',
      ],
      localOpportunityNote:
        'ಮಂಡ್ಯ ಜಿಲ್ಲೆಯಲ್ಲಿ ಹೈನುಗಾರಿಕೆ, ತೋಟಗಾರಿಕೆ ಮತ್ತು KVK ತರಬೇತಿ ಜಾಲಗಳು ಸಕ್ರಿಯವಾಗಿವೆ—ಉದಾಹರಣೆ ಬೇಡಿಕೆಗಾಗಿ ಗ್ರಾಮ ಮಾರುಕಟ್ಟೆ ವಿಭಾಗವನ್ನು ನೋಡಿ.',
      pathways,
    };
  }

  if (lang === 'hi') {
    return {
      id: 'sample-500rs',
      batchCode: 'K2V-DEMO-500RS',
      createdAt: '2026-11-26T09:00:00.000Z',
      isSample: true,
      materialName: 'सूखी धान की पराली',
      quantityKg: 500,
      moistureCondition: 'सूखा (< 15% अनुमानित)',
      location: 'मांड्या तालुका, मांड्या, कर्नाटक',
      district: 'मांड्या',
      state: 'कर्नाटक',
      availableEquipment: 'हाथ की दरांती, साझा ग्राम चारा काटने की मशीन',
      budgetInr: 15000,
      preferredScale: 'सूक्ष्म उद्यम / स्वयं सहायता समूह (SHG)',
      imageUrl: SAMPLE_RICE_STRAW_IMAGE,
      aiPowered: false,
      visualHypothesis:
        'सैंपल गट्ठे के दृश्य अवलोकन में साफ, सुनहरे-पीले तने दिखते हैं जिनमें काली फफूंद न के बराबर है—यह कटाई के बाद की सूखी धान की पराली के अनुरूप है।',
      characteristicsHypothesis:
        'संभावित लिग्नोसेल्युलोज़िक रेशा (~35–40% सेल्यूलोज़, ~15% सिलिका राख)। सटीक नमी और पोषक तत्वों के लिए भौतिक जांच या नमी मीटर आवश्यक है।',
      uncertaintyNote:
        'केवल फ़ोटो से कीटनाशक अवशेष की अनुपस्थिति, अंदरूनी फफूंद या सटीक सिलिका प्रतिशत की पुष्टि नहीं की जा सकती। उपयोग से पहले अंदर के गट्ठों की नमी अवश्य जांचें।',
      storageAndHandling: [
        'ज़मीन की नमी से बचाने के लिए गट्ठों को ऊंचे लकड़ी या बांस के मचान पर रखें।',
        'बेमौसम बारिश से बचाने के लिए हवादार तिरपाल से ढकें और आग की चिंगारी से दूर रखें।',
        'मशरूम सब्सट्रेट के लिए काटते समय बारीक सिलिका धूल से बचने के लिए साधारण मास्क पहनें।',
      ],
      recommendedNextSteps: [
        'नकद खर्च करने से पहले स्थानीय मांग जांचें: नजदीकी 2 नर्सरी (कम्पोस्ट/मल्च) या KVK/सब्ज़ी विक्रेताओं (ऑयस्टर मशरूम) से बात करें।',
        'पूरे 500 किग्रा पर काम करने से पहले उपज और स्थानीय भाव परखने के लिए 50 किग्रा का छोटा पायलट बैच चलाएं।',
        'अपने गाँव की वास्तविक मजदूरी और भाड़े के साथ लाभ प्रयोगशाला में लागत-लाभ का परीक्षण करें।',
      ],
      localOpportunityNote:
        'मांड्या जिले में डेयरी, बागवानी और KVK प्रशिक्षण नेटवर्क सक्रिय हैं—उदाहरण मांग के लिए ग्राम बाजार अनुभाग देखें।',
      pathways,
    };
  }

  return {
    id: 'sample-500rs',
    batchCode: 'K2V-DEMO-500RS',
    createdAt: '2026-11-26T09:00:00.000Z',
    isSample: true,
    materialName: 'Dry Paddy Rice Straw',
    quantityKg: 500,
    moistureCondition: 'Dry (< 15% estimated)',
    location: 'Mandya Taluk, Mandya, Karnataka',
    district: 'Mandya',
    state: 'Karnataka',
    availableEquipment: 'Manual sickle, shared village chaff cutter',
    budgetInr: 15000,
    preferredScale: 'Micro Enterprise / SHG',
    imageUrl: SAMPLE_RICE_STRAW_IMAGE,
    aiPowered: false,
    visualHypothesis:
      'Visual assessment of the sample bundle shows intact, golden-yellow stalks with minimal visible dark fungal spotting—consistent with dry post-harvest paddy straw.',
    characteristicsHypothesis:
      'Likely lignocellulosic fiber (~35–40% cellulose, ~15% silica ash). Exact moisture content and nutrient profile require physical weighing/oven or meter verification.',
    uncertaintyNote:
      'A photograph cannot confirm absence of pesticide residues, internal mould spores, or exact silica percentage. Always inspect inner bales for dampness before processing.',
    storageAndHandling: [
      'Store stacked bales on raised wooden/bamboo pallets off bare soil to prevent capillary dampness.',
      'Cover stacks with breathable tarpaulin before unseasonal rain; keep away from open sparks.',
      'If chopping for mushroom substrate, wear a simple dust mask to avoid inhaling fine silica dust.',
    ],
    recommendedNextSteps: [
      'Confirm local demand: ask 2 nearby nurseries (for compost/mulch) or KVK/vegetable vendors (for oyster mushrooms) before spending cash.',
      'Start with a 50 kg pilot batch to validate yield and local buyer price before committing the full 500 kg.',
      'Test numbers in Profit Lab using your real local labour wage and transport rate.',
    ],
    localOpportunityNote:
      'Mandya district has active dairy, horticulture, and KVK training networks—check the Village Value Exchange demo listings for illustrative demand formats.',
    pathways,
  };
}

export const SAMPLE_RICE_STRAW_PASSPORT = getSampleRiceStrawPassport('en');
export const SAMPLE_RICE_STRAW_PATHWAYS = getSampleRiceStrawPathways('en');

export function getDemoMitraReply(question: string, lang: LanguageCode): string {
  const q = question.toLowerCase();

  if (lang === 'kn') {
    if (q.includes('ಹೆಚ್ಚು') || q.includes('ಆದಾಯ') || q.includes('earn') || q.includes('more')) {
      return '500 ಕೆಜಿ ಒಣ ಭತ್ತದ ಹುಲ್ಲಿಗೆ, ಹತ್ತಿರದಲ್ಲಿ ತಾಜಾ ತರಕಾರಿ ಮಾರುಕಟ್ಟೆ ಇದ್ದರೆ ಅಣಬೆ (Oyster Mushroom) ಬೇಸಾಯದಿಂದ ಹೆಚ್ಚಿನ ಆದಾಯದ ಸಾಧ್ಯತೆ ಇದೆ. ಆದರೆ ಆರಂಭದಲ್ಲಿ ಕಡಿಮೆ ವೆಚ್ಚ ಬೇಕಾದರೆ ಸಾವಯವ ಗೊಬ್ಬರ (Compost) ಹೆಚ್ಚು ಸುರಕ್ಷಿತ. ನಿಖರ ಅಂದಾಜಿಗೆ ಲಾಭ ಪ್ರಯೋಗಾಲಯ ತೆರೆದು ನೋಡಿ.';
    }
    if (q.includes('ವೆಚ್ಚ') || q.includes('cost') || q.includes('ಖರ್ಚು')) {
      return 'ಉದಾಹರಣೆ ಅಂದಾಜಿನಂತೆ, ಕಾಂಪೋಸ್ಟ್ ತಯಾರಿಕೆಗೆ ಸುಮಾರು ₹1,800 ರಿಂದ ₹3,500 ಆರಂಭಿಕ ವೆಚ್ಚವಾಗಬಹುದು, ಮತ್ತು ಅಣಬೆ ಕೃಷಿಗೆ ಶೆಡ್ ಹಾಗೂ ಬೀಜ ಸೇರಿ ಸುಮಾರು ₹12,000 ವೆಚ್ಚವಾಗಬಹುದು. ನಿಮ್ಮ ಊರಿನ ಕೂಲಿ ಮತ್ತು ಸಾಗಣೆ ದರವನ್ನು ಲಾಭ ಪ್ರಯೋಗಾಲಯದಲ್ಲಿ ಬದಲಾಯಿಸಿ ಲೆಕ್ಕ ನೋಡಿ.';
    }
    if (q.includes('ಖರೀದಿಸುವ') || q.includes('buyer') || q.includes('ಮಾರಾಟ')) {
      return 'ಸ್ಥಳೀಯ ನರ್ಸರಿಗಳು, ಹೈನುಗಾರಿಕೆ ಘಟಕಗಳು, ಇಟ್ಟಿಗೆ ಭಟ್ಟಿಗಳು ಅಥವಾ ಸಹಕಾರಿ ಬಯೋಮಾಸ್ ಕೇಂದ್ರಗಳು ಸಂಭಾವ್ಯ ಖರೀದಿದಾರರಾಗಬಹುದು. ಗ್ರಾಮ ಮಾರುಕಟ್ಟೆ ವಿಭಾಗದಲ್ಲಿ ಮಾದರಿ ಪಟ್ಟಿಗಳನ್ನು ನೋಡಿ ನಿಮ್ಮ ವಸ್ತುವನ್ನು ಸೇರಿಸಿ.';
    }
    if (q.includes('ಕುತೂಹಲಕಾರಿ') || q.includes('fact') || q.includes('ವಿಷಯ')) {
      return 'ಒಂದು ಆಸಕ್ತಿದಾಯಕ ಮಾಹಿತಿ: ಭಾರತದಲ್ಲಿ ಪ್ರತಿ ಟನ್ ಭತ್ತದ ಹುಲ್ಲನ್ನು ಸುಡುವುದರಿಂದ ಸುಮಾರು 5.5 ಕೆಜಿ ಸಾರಜನಕ ಮತ್ತು 2.3 ಕೆಜಿ ರಂಜಕದಂತಹ ಮಣ್ಣಿನ ಪೋಷಕಾಂಶಗಳು ನಷ್ಟವಾಗುತ್ತವೆ ಎಂದು ICAR ಅಧ್ಯಯನಗಳು ತಿಳಿಸುತ್ತವೆ. ಅದೇ ಹುಲ್ಲನ್ನು ಗೊಬ್ಬರ ಅಥವಾ ಮಲ್ಚ್ ಆಗಿ ಬಳಸಿದರೆ ಮಣ್ಣಿನ ತೇವಾಂಶ ಉಳಿಯುತ್ತದೆ.';
    }
    return 'ನಮಸ್ಕಾರ! ನಿಮ್ಮ 500 ಕೆಜಿ ಒಣ ಭತ್ತದ ಹುಲ್ಲಿಗೆ ಮೂರು ಪ್ರಮುಖ ದಾರಿಗಳಿವೆ: (1) ಅಣಬೆ ಬೇಸಾಯದ ಮಾಧ್ಯಮ, (2) ಬಯೋಮಾಸ್ ಬ್ರಿಕೆಟ್‌ಗಳು, ಮತ್ತು (3) ಸಾವಯವ ಕಾಂಪೋಸ್ಟ್ ಅಥವಾ ಮಲ್ಚ್. ಇವುಗಳ ವೆಚ್ಚ ಮತ್ತು ಲಾಭವನ್ನು ಹೋಲಿಸಲು ತ್ಯಾಜ್ಯ ಪಾಸ್‌ಪೋರ್ಟ್ ಅಥವಾ ಲಾಭ ಪ್ರಯೋಗಾಲಯ ವಿಭಾಗವನ್ನು ನೋಡಿ.';
  }

  if (lang === 'hi') {
    if (q.includes('ज़्यादा') || q.includes('कमाई') || q.includes('earn') || q.includes('more')) {
      return '500 किग्रा सूखी धान की पराली के लिए, यदि पास में ताज़ी सब्ज़ी मंडी है तो ऑयस्टर मशरूम की खेती से ज़्यादा कमाई की संभावना रहती है। लेकिन कम लागत और कम जोखिम के लिए जैविक खाद (कम्पोस्ट) सबसे आसान शुरुआत है। सटीक हिसाब के लिए लाभ प्रयोगशाला देखें।';
    }
    if (q.includes('खर्च') || q.includes('cost') || q.includes('लागत')) {
      return 'उदाहरण के तौर पर, कम्पोस्ट या मल्च के लिए लगभग ₹1,800 से ₹4,000 की शुरुआती लागत आ सकती है, जबकि मशरूम उत्पादन में शेड और स्पॉन मिलाकर लगभग ₹12,000 का खर्च हो सकता है। आप लाभ प्रयोगशाला में अपने गाँव की मजदूरी और भाड़ा डालकर असली अनुमान देख सकते हैं।';
    }
    if (q.includes('खरीदार') || q.includes('buyer')) {
      return 'आस-पास की पौधशालाएं (नर्सरी), डेयरी फार्म, ईंट भट्ठे या सहकारी बायोमास केंद्र संभावित खरीदार हो सकते हैं। ग्राम बाजार में जाकर आप डेमो लिस्टिंग देख सकते हैं और अपनी सामग्री जोड़ सकते हैं।';
    }
    if (q.includes('रोचक') || q.includes('तथ्य') || q.includes('fact')) {
      return 'क्या आप जानते हैं? ICAR के अनुसार एक टन धान की पराली जलाने से मिट्टी से लगभग 5.5 किग्रा नाइट्रोजन और अन्य महत्वपूर्ण पोषक तत्व नष्ट हो जाते हैं। उसी पराली को मल्च या कम्पोस्ट बनाने से खेत की नमी और उर्वरता बढ़ती है।';
    }
    return 'नमस्ते! आपकी 500 किग्रा सूखी धान की पराली के लिए तीन व्यावहारिक विकल्प हैं: (1) ऑयस्टर मशरूम सब्सट्रेट, (2) बायोमास ईंधन ब्रिकेट, और (3) जैविक खाद या मल्च। इनकी लागत और लाभ की तुलना करने के लिए वेस्ट पासपोर्ट या लाभ प्रयोगशाला खोलें।';
  }

  if (q.includes('earn') || q.includes('more')) {
    return 'For 500 kg of dry rice straw, Oyster Mushroom cultivation typically offers the highest illustrative gross revenue per kg if a fresh produce market exists nearby, while Enriched Compost offers the lowest startup risk. Open Profit Lab to test both with your local prices.';
  }
  if (q.includes('cost') || q.includes('processing')) {
    return 'Illustrative setup costs range from ~₹1,800 for farm-scale composting/mulching up to ~₹12,000 for a shaded mushroom unit. Shared briquetting depends on local cooperative toll charges (~₹2,500 transport & grinding). Adjust every cost input inside Profit Lab.';
  }
  if (q.includes('kannada') || q.includes('ಕನ್ನಡ')) {
    return 'ಸರಳ ಕನ್ನಡದಲ್ಲಿ: ಒಣ ಭತ್ತದ ಹುಲ್ಲನ್ನು ಸುಡದೆ, ಅಣಬೆ ಬೇಸಾಯ, ಬಯೋಮಾಸ್ ಬ್ರಿಕೆಟ್ ಅಥವಾ ಸಾವಯವ ಗೊಬ್ಬರವಾಗಿ ಬಳಸಿ ಮೌಲ್ಯ ಹೆಚ್ಚಿಸಬಹುದು. ಮೊದಲು 50 ಕೆಜಿ ಸಣ್ಣ ಪ್ರಮಾಣದಲ್ಲಿ ಪ್ರಯತ್ನಿಸಿ.';
  }
  if (q.includes('buyer') || q.includes('sell')) {
    return 'Potential local buyers include plant nurseries (compost/mulch), town vegetable markets (oyster mushrooms), and industrial boilers or kilns (biomass briquettes). Visit Village Value Exchange to inspect sample demand listings or post your batch.';
  }
  if (q.includes('fact') || q.includes('interesting')) {
    return 'Verified agricultural insight (ICAR): Burning 1 tonne of paddy straw destroys roughly 5.5 kg of nitrogen, 2.3 kg of phosphorus, and 25 kg of potassium along with vital soil organic carbon—nutrients that composting or mulching helps keep on the farm.';
  }
  return 'Hello! With 500 kg of dry paddy rice straw, three realistic pathways are Oyster Mushroom Substrate, Biomass Fuel Briquettes (via a local press), and Enriched Compost/Mulch. Review your Waste Passport or test numbers in Profit Lab.';
}

export function generateLocalFallbackPassport(
  input: {
    material: string;
    quantityKg: number;
    moisture: string;
    location: string;
    equipment: string;
    budgetInr: number;
    scale: string;
    imageUrl?: string;
  },
  lang: LanguageCode = 'en'
): WastePassport {
  const matLower = input.material.toLowerCase();
  const isWet =
    matLower.includes('wet') ||
    input.moisture.toLowerCase().includes('wet') ||
    input.moisture.toLowerCase().includes('fresh') ||
    input.moisture.includes('ಹಸಿ') ||
    input.moisture.includes('ತಾಜಾ') ||
    input.moisture.includes('गीला') ||
    input.moisture.includes('ताज़ा');
  const isWoody =
    matLower.includes('coconut') ||
    matLower.includes('shell') ||
    matLower.includes('stalk') ||
    matLower.includes('cotton') ||
    matLower.includes('wood') ||
    matLower.includes('ತೆಂಗು') ||
    matLower.includes('ನಾರಿಯಲ್') ||
    matLower.includes('नारियल');
  const isFruitVeg =
    matLower.includes('vegetable') ||
    matLower.includes('fruit') ||
    matLower.includes('banana') ||
    matLower.includes('cow') ||
    matLower.includes('dung') ||
    matLower.includes('ತರಕಾರಿ') ||
    matLower.includes('ಬಾಳೆ') ||
    matLower.includes('सब्जी') ||
    matLower.includes('केला');

  const pathways: ValuePathway[] = [];

  if (isFruitVeg || isWet) {
    pathways.push({
      id: `pw-vermicompost-${Date.now()}`,
      title:
        lang === 'kn'
          ? 'ಏರೋಬಿಕ್ ಎರೆಹುಳು ಗೊಬ್ಬರ ಮತ್ತು ಜೈವಿಕ ಸ್ಲರಿ'
          : lang === 'hi'
          ? 'एरोबिक वर्मीकम्पोस्ट और बायो-स्लरी'
          : 'Aerobic Vermicompost & Bio-Slurry',
      category:
        lang === 'kn'
          ? 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ವರ್ಧಕ'
          : lang === 'hi'
          ? 'मृदा स्वास्थ्य सुधारक'
          : 'Soil Health Amendment',
      imageUrl: PATHWAY_COMPOST_IMAGE,
      suitabilityScore: 90,
      suitabilityReason:
        lang === 'kn'
          ? 'ಹೆಚ್ಚು ತೇವಾಂಶವಿರುವ ಅಥವಾ ಮೃದುವಾದ ಸಾವಯವ ತ್ಯಾಜ್ಯವನ್ನು ದುಬಾರಿ ಒಣಗಿಸುವ ಯಂತ್ರವಿಲ್ಲದೆ ವೇಗವಾಗಿ ಕೊಳೆಯಿಸಬಹುದು.'
          : lang === 'hi'
          ? 'अधिक नमी वाले या नरम जैविक अवशेष महंगे ड्रायर के बिना भी तेज़ी से खाद में बदल जाते हैं।'
          : 'High-moisture or soft organic residues decompose rapidly without needing expensive mechanical drying.',
      whyItSuits:
        lang === 'kn'
          ? 'ಗಾಳಿಯಾಡುವಂತೆ ಒಣ ಎಲೆ ಅಥವಾ ಹುಲ್ಲಿನೊಂದಿಗೆ ಬೆರೆಸಿದಾಗ ತೇವಾಂಶವು ಸೂಕ್ಷ್ಮಜೀವಿಗಳ ಕೊಳೆಯುವಿಕೆಗೆ ನೆರವಾಗುತ್ತದೆ.'
          : lang === 'hi'
          ? 'सूखी पत्तियों या पराली के साथ मिलाने पर नमी से सूक्ष्मजीवों द्वारा अपघटन तेज़ होता है।'
          : 'Moisture aids microbial breakdown when balanced with dry leaves or straw to maintain airflow.',
      requiredEquipment:
        lang === 'kn'
          ? 'ನೆರಳಿನ ಎರೆಹುಳು ತೊಟ್ಟಿ ಅಥವಾ ಇಟ್ಟಿಗೆ ಗುಂಡಿ, ನೀರಿನ ಡಬ್ಬಿ, ಜರಡಿ'
          : lang === 'hi'
          ? 'छायादार वर्मी-बेड या ईंट का गड्ढा, फव्वारा, जाली छलनी'
          : 'Shaded vermi-bed or brick pit, watering can, mesh sieve',
      requiredSkills:
        lang === 'kn'
          ? 'ತೇವಾಂಶ ಸಮತೋಲನ ಮತ್ತು ತಾಪಮಾನ ಗಮನಿಸುವುದು'
          : lang === 'hi'
          ? 'नमी संतुलन और तापमान की निगरानी'
          : 'Moisture balance (squeeze test), temperature monitoring',
      complexity: 'Low',
      setupCostInr: Math.min(input.budgetInr || 4000, 4500),
      processingNotes:
        lang === 'kn'
          ? `45–60 ದಿನಗಳಲ್ಲಿ ಅಂದಾಜು ~45% ಒಣ ಗೊಬ್ಬರ (~${Math.round(input.quantityKg * 0.45)} ಕೆಜಿ) ಲಭ್ಯವಾಗುತ್ತದೆ.`
          : lang === 'hi'
          ? `45–60 दिनों के बाद अनुमानित ~45% सूखी खाद (~${Math.round(input.quantityKg * 0.45)} किग्रा) प्राप्त होती है।`
          : `Estimated ~40–50% dry compost yield (~${Math.round(input.quantityKg * 0.45)} kg) after 45–60 days.`,
      expectedYieldRatio: 0.45,
      illustrativePricePerKgInr: 12,
      illustrativeCollectionCostInr: Math.round(input.quantityKg * 1.0),
      illustrativeProcessingCostInr: Math.round(input.quantityKg * 2.2),
      illustrativePackagingCostInr: Math.round(input.quantityKg * 0.8),
      safetyAndEnvironment:
        lang === 'kn'
          ? 'ತೊಟ್ಟಿಯ ಕೊಳಚೆ ನೀರು ಕುಡಿಯುವ ನೀರಿನ ಬಾವಿಗಳಿಗೆ ಸೇರದಂತೆ ನೋಡಿಕೊಳ್ಳಿ; ಮಳೆಯಲ್ಲಿ ತೊಟ್ಟಿಯನ್ನು ಮುಚ್ಚಿ.'
          : lang === 'hi'
          ? 'ध्यान रखें कि रिसाव का पानी पीने के पानी के स्रोत में न मिले; भारी बारिश में बेड को ढक दें।'
          : 'Ensure anaerobic leachate does not seep into drinking water wells; cover beds during heavy rain.',
      localFacilityNote:
        lang === 'kn'
          ? 'ಸ್ಥಳೀಯ ಕೈತೋಟಗಳು, ತೋಟಗಳು ಅಥವಾ FPO ಮಳಿಗೆಗಳಿಗೆ ನೇರವಾಗಿ ಮಾರಾಟ ಮಾಡಿ.'
          : lang === 'hi'
          ? 'स्थानीय बागानों, किचन गार्डन या FPO केंद्रों पर सीधे बेचें।'
          : 'Sell directly to local kitchen gardens, orchards, or FPO input shops.',
    });
  }

  if (isWoody || !isWet) {
    pathways.push({
      id: `pw-briquette-${Date.now()}`,
      title:
        lang === 'kn'
          ? isWoody
            ? 'ಬಯೋಚಾರ್ / ಸಾಂದ್ರೀಕೃತ ಬಯೋಮಾಸ್ ಇಂಧನ'
            : 'ಬಯೋಮಾಸ್ ಇಂಧನ ಬ್ರಿಕೆಟ್‌ಗಳು'
          : lang === 'hi'
          ? isWoody
            ? 'बायोचार / संपीड़ित बायोमास ईंधन'
            : 'बायोमास ईंधन ब्रिकेट'
          : isWoody
          ? 'Biochar / Densified Biomass Fuel'
          : 'Biomass Fuel Briquettes',
      category:
        lang === 'kn'
          ? 'ಸ್ವಚ್ಛ ಉಷ್ಣ ಶಕ್ತಿ'
          : lang === 'hi'
          ? 'स्वच्छ तापीय ऊर्जा'
          : 'Clean Thermal Energy',
      imageUrl: PATHWAY_BRIQUETTE_IMAGE,
      suitabilityScore: isWet ? 48 : 82,
      suitabilityReason: isWet
        ? lang === 'kn'
          ? 'ತೇವವಿರುವ ವಸ್ತುವನ್ನು ಒತ್ತುವ ಮುನ್ನ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಬೇಕಾಗುವುದರಿಂದ ಕಡಿಮೆ ಅಂಕ ನೀಡಲಾಗಿದೆ.'
          : lang === 'hi'
          ? 'गीली सामग्री को ब्रिकेट बनाने से पहले धूप में सुखाना ज़रूरी होने के कारण स्कोर कम है।'
          : 'Lower score because wet feedstock requires sun-drying before densification or pyrolysis.'
        : lang === 'kn'
        ? 'ಒಣ ನಾರು/ಮರದ ಅವಶೇಷಗಳು ಕಡಿಮೆ ಒಣಗಿಸುವ ವೆಚ್ಚದಲ್ಲಿ ಉತ್ತಮ ಉಷ್ಣ ಶಕ್ತಿ ನೀಡುತ್ತವೆ.'
        : lang === 'hi'
        ? 'सूखे रेशेदार या काष्ठीय अवशेष कम सुखाने के खर्च में अच्छा ऊष्मीय मूल्य देते हैं।'
        : 'Dry fibrous/woody biomass offers good calorific potential with minimal pre-drying.',
      whyItSuits:
        lang === 'kn'
          ? 'ಸಾಂದ್ರೀಕೃತ ಅವಶೇಷಗಳು ಗ್ರಾಮೀಣ ಬೇಕರಿ, ಬೆಲ್ಲದ ಆಲೆಮನೆ ಮತ್ತು ಸಣ್ಣ ಬಾಯ್ಲರ್‌ಗಳಲ್ಲಿ ಸೌದೆ ಹಾಗೂ ಕಲ್ಲಿದ್ದಲಿಗೆ ಪರ್ಯಾಯವಾಗುತ್ತವೆ.'
          : lang === 'hi'
          ? 'संपीड़ित अवशेष ग्रामीण बेकरी, गुड़ इकाइयों और छोटे बॉयलरों में लकड़ी और कोयले का स्थान ले सकते हैं।'
          : 'Densified residues replace firewood and coal for rural bakeries, jaggery units, and small boilers.',
      requiredEquipment:
        lang === 'kn'
          ? 'ಹಂಚಿಕೊಂಡ ಸಹಕಾರಿ ಬ್ರಿಕೆಟಿಂಗ್ ಯಂತ್ರ ಅಥವಾ ಡ್ರಮ್ ಬಯೋಚಾರ್ ಕುಲುಮೆ'
          : lang === 'hi'
          ? 'साझा सहकारी ब्रिकेटिंग प्रेस या ड्रम बायोचार भट्ठी'
          : 'Shared cooperative briquetting press or drum biochar kiln',
      requiredSkills:
        lang === 'kn'
          ? 'ಒಣಗಿರುವಿಕೆ ಪರಿಶೀಲನೆ ಮತ್ತು ಸುರಕ್ಷಿತ ಯಂತ್ರ ನಿರ್ವಹಣೆ'
          : lang === 'hi'
          ? 'नमी जांच और सुरक्षित मशीन/भट्ठी संचालन'
          : 'Dryness inspection, safe kiln/machine operation',
      complexity: input.budgetInr < 5000 ? 'High' : 'Medium',
      setupCostInr: input.budgetInr < 5000 ? 2500 : 8500,
      processingNotes:
        lang === 'kn'
          ? `ಒಣ ವಸ್ತುವಿನಿಂದ ಸಾಮಾನ್ಯವಾಗಿ ~${Math.round(input.quantityKg * 0.85)} ಕೆಜಿ ಬ್ರಿಕೆಟ್‌ಗಳು ದೊರೆಯುತ್ತವೆ.`
          : lang === 'hi'
          ? `सूखी सामग्री से सामान्यतः ~${Math.round(input.quantityKg * 0.85)} किग्रा ब्रिकेट तैयार होते हैं।`
          : `Dry material typically yields ~${Math.round(input.quantityKg * 0.85)} kg briquettes (or ~25–30% biochar by weight).`,
      expectedYieldRatio: 0.85,
      illustrativePricePerKgInr: 10,
      illustrativeCollectionCostInr: Math.round(input.quantityKg * 1.5),
      illustrativeProcessingCostInr: Math.round(input.quantityKg * 3.0),
      illustrativePackagingCostInr: Math.round(input.quantityKg * 0.9),
      safetyAndEnvironment:
        lang === 'kn'
          ? 'ತೆರೆದ ಹೊಗೆಯನ್ನು ತಪ್ಪಿಸಿ; ನಿಯಂತ್ರಿತ ಕುಲುಮೆ ಅಥವಾ ಯಂತ್ರ ಬಳಸಿ ಮತ್ತು ಸುರಕ್ಷತಾ ಕೈಗವಸು ಧರಿಸಿ.'
          : lang === 'hi'
          ? 'खुले धुएं से बचें; नियंत्रित भट्ठी या मशीन प्रेस का उपयोग करें और सुरक्षा दस्ताने पहनें।'
          : 'Avoid open smoke emissions; use controlled draft kilns or mechanical presses and wear protective gloves.',
      localFacilityNote:
        lang === 'kn'
          ? '25 ಕಿಮೀ ಒಳಗಿನ ಹತ್ತಿರದ FPO ಅಥವಾ ಬಯೋಮಾಸ್ ಸಂಗ್ರಾಹಕರ ಮೂಲಕ ಮಾಡುವುದು ಉತ್ತಮ.'
          : lang === 'hi'
          ? '25 किमी के भीतर नजदीकी FPO या बायोमास एग्रीगेटर के माध्यम से प्रक्रिया करना सबसे उपयुक्त है।'
          : 'Best routed through a nearby FPO or biomass aggregator within 25 km.',
    });
  }

  if (!isWoody && !isFruitVeg) {
    pathways.push({
      id: `pw-mushroom-${Date.now()}`,
      title:
        lang === 'kn'
          ? 'ಅಣಬೆ ಬೇಸಾಯದ ಮಾಧ್ಯಮ (Substrate)'
          : lang === 'hi'
          ? 'मशरूम खेती सब्सट्रेट'
          : 'Mushroom Cultivation Substrate',
      category:
        lang === 'kn'
          ? 'ಹೆಚ್ಚು ಮೌಲ್ಯದ ಜೈವಿಕ ಆಹಾರ'
          : lang === 'hi'
          ? 'उच्च-मूल्य जैव-खाद्य'
          : 'High-Value Bio-Food',
      imageUrl: PATHWAY_MUSHROOM_IMAGE,
      suitabilityScore: isWet ? 55 : 84,
      suitabilityReason: isWet
        ? lang === 'kn'
          ? 'ವಸ್ತು ತಾಜಾ ಆಗಿದ್ದು ಕೊಳೆಯದೆ ಇದ್ದರೆ ಮತ್ತು ಸ್ವಚ್ಛವಾಗಿ ಪಾಶ್ಚರೀಕರಿಸಬಹುದಾದರೆ ಮಾತ್ರ ಮಧ್ಯಮ ಮಟ್ಟದಲ್ಲಿ ಸೂಕ್ತ.'
          : lang === 'hi'
          ? 'यदि सामग्री ताज़ा व बिना सड़े हो और स्वच्छ पाश्चुरीकरण संभव हो, तभी मध्यम रूप से उपयुक्त है।'
          : 'Moderately suitable only if material is fresh, unfermented, and can be pasteurized cleanly.'
        : lang === 'kn'
        ? 'ಒಣ ಸ್ವಚ್ಛ ಬೆಳೆ ಹುಲ್ಲು ಕತ್ತರಿಸಿ ಪಾಶ್ಚರೀಕರಿಸಿದ ನಂತರ ಆಯ್‌ಸ್ಟರ್ ಅಣಬೆ ಬೆಳೆಸಲು ಉತ್ತಮವಾಗಿ ಬೆಂಬಲಿಸುತ್ತದೆ.'
        : lang === 'hi'
        ? 'सूखी साफ फसल की पराली काटने और पाश्चुरीकरण के बाद ऑयस्टर मशरूम उगाने के लिए बहुत उपयुक्त है।'
        : 'Dry clean crop straw supports oyster mushroom mycelium well after chopping and pasteurization.',
      whyItSuits:
        lang === 'kn'
          ? 'ಕಡಿಮೆ ವೆಚ್ಚದ ಕೃಷಿ ನಾರನ್ನು 25–35 ದಿನಗಳಲ್ಲಿ ಪೌಷ್ಟಿಕ ಆಹಾರವಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ.'
          : lang === 'hi'
          ? 'कम लागत वाले कृषि रेशे को 25–35 दिनों में पौष्टिक खाद्य उत्पाद में बदल देता है।'
          : 'Transforms low-cost agricultural fiber into nutritious food within 25–35 days per cycle.',
      requiredEquipment:
        lang === 'kn'
          ? 'ಮೇವು ಕತ್ತರಿಸುವ ಯಂತ್ರ, ಕುದಿಸುವ ಡ್ರಮ್, ಪಾಲಿ ಚೀಲಗಳು, ನೆರಳಿನ ಶೆಡ್'
          : lang === 'hi'
          ? 'चारा कटर, उबालने का ड्रम, पॉली बैग, छायादार शेड'
          : 'Chaff cutter, boiling drum, poly bags, shaded rack shed',
      requiredSkills:
        lang === 'kn'
          ? 'ಸ್ವಚ್ಛತೆ ಪಾಲನೆ, ಬೀಜ ಮಿಶ್ರಣ, ತೇವಾಂಶ ನಿರ್ವಹಣೆ'
          : lang === 'hi'
          ? 'स्वच्छता अनुशासन, स्पॉन मिलाना, नमी की देखभाल'
          : 'Sanitation discipline, spawn mixing, humidity care',
      complexity: 'Medium',
      setupCostInr: 11000,
      processingNotes:
        lang === 'kn'
          ? `ಸ್ವಚ್ಛತೆ ಮತ್ತು ಹವಾಮಾನಕ್ಕೆ ಅನುಗುಣವಾಗಿ ${input.quantityKg} ಕೆಜಿ ಒಣ ಹುಲ್ಲಿನಿಂದ ~${Math.round(input.quantityKg * 0.7)} ಕೆಜಿ ತಾಜಾ ಅಣಬೆ ಬರಬಹುದು.`
          : lang === 'hi'
          ? `स्वच्छता और मौसम के अनुसार ${input.quantityKg} किग्रा सूखी पराली से ~${Math.round(input.quantityKg * 0.7)} किग्रा ताज़ा मशरूम मिल सकता है।`
          : `Depending on hygiene and climate, ${input.quantityKg} kg dry straw can yield ~${Math.round(input.quantityKg * 0.7)} kg fresh mushrooms.`,
      expectedYieldRatio: 0.7,
      illustrativePricePerKgInr: 90,
      illustrativeCollectionCostInr: Math.round(input.quantityKg * 1.4),
      illustrativeProcessingCostInr: Math.round(input.quantityKg * 12.0),
      illustrativePackagingCostInr: Math.round(input.quantityKg * 4.0),
      safetyAndEnvironment:
        lang === 'kn'
          ? 'ಕಟ್ಟುನಿಟ್ಟಾದ ಸ್ವಚ್ಛತೆ ಅಗತ್ಯ; ಹಾಳಾದ ಚೀಲಗಳನ್ನು ಬೇಗನೆ ಬೇರ್ಪಡಿಸಿ ಮತ್ತು ಉಳಿದ ಮಾಧ್ಯಮವನ್ನು ಗೊಬ್ಬರ ಮಾಡಿ.'
          : lang === 'hi'
          ? 'कड़ी स्वच्छता ज़रूरी है; खराब बैग तुरंत अलग करें और बचे सब्सट्रेट से कम्पोस्ट बनाएं।'
          : 'Strict cleanliness required; discard contaminated bags early and compost spent substrate.',
      localFacilityNote:
        lang === 'kn'
          ? 'ಪ್ರಾರಂಭಿಸುವ ಮುನ್ನ ಹತ್ತಿರದ KVK ಯಿಂದ ಬೀಜದ (Spawn) ಲಭ್ಯತೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.'
          : lang === 'hi'
          ? 'शुरू करने से पहले नजदीकी KVK या कृषि विश्वविद्यालय से स्पॉन की उपलब्धता जांचें।'
          : 'Verify spawn supply from nearest KVK or agriculture university before starting.',
    });
  }

  if (pathways.length < 3) {
    pathways.push({
      id: `pw-mulch-${Date.now()}`,
      title:
        lang === 'kn'
          ? 'ಕತ್ತರಿಸಿದ ತೋಟದ ಮಲ್ಚ್ ಮತ್ತು ಮಣ್ಣಿನ ಹೊದಿಕೆ'
          : lang === 'hi'
          ? 'कटा हुआ बाग़ मल्च और मृदा आवरण'
          : 'Shredded Orchard Mulch & Soil Cover',
      category:
        lang === 'kn'
          ? 'ಮಣ್ಣು ಸಂರಕ್ಷಣೆ'
          : lang === 'hi'
          ? 'मृदा संरक्षण'
          : 'Soil Conservation',
      imageUrl: PATHWAY_COMPOST_IMAGE,
      suitabilityScore: 85,
      suitabilityReason:
        lang === 'kn'
          ? 'ಅತಿ ಕಡಿಮೆ ಬಂಡವಾಳ ಮತ್ತು ಜಮೀನಿನಲ್ಲಿ ತಕ್ಷಣ ಬಳಸಬಹುದಾದ ಸರಳ ವಿಧಾನ.'
          : lang === 'hi'
          ? 'सबसे कम जटिलता और न्यूनतम पूंजी वाला विकल्प, जो खेत में तुरंत उपयोगी है।'
          : 'Low-complexity pathway requiring minimal capital and immediate farm applicability.',
      whyItSuits:
        lang === 'kn'
          ? 'ಮಣ್ಣಿನ ಮೇಲಿನ ಮಲ್ಚ್ ಆವಿಯಾಗುವಿಕೆಯನ್ನು 25–35% ಕಡಿಮೆ ಮಾಡುತ್ತದೆ, ಕಳೆ ತಡೆಯುತ್ತದೆ ಮತ್ತು ಕ್ರಮೇಣ ಹ್ಯೂಮಸ್ ಹೆಚ್ಚಿಸುತ್ತದೆ.'
          : lang === 'hi'
          ? 'सतह पर मल्चिंग से मिट्टी की नमी का वाष्पीकरण 25–35% कम होता है, खरपतवार रुकते हैं और ह्यूमस बढ़ता है।'
          : 'Surface mulching reduces soil evaporation by up to 25–35%, suppresses weeds, and gradually builds soil humus.',
      requiredEquipment:
        lang === 'kn'
          ? 'ಮೇವು ಕತ್ತರಿಸುವ ಯಂತ್ರ ಅಥವಾ ಕುಡುಗೋಲು'
          : lang === 'hi'
          ? 'चारा कटर या हाथ की दरांती'
          : 'Chaff cutter or manual sickle',
      requiredSkills:
        lang === 'kn'
          ? 'ಸರಳ ಕತ್ತರಿಸುವಿಕೆ ಮತ್ತು ಹೊಲದಲ್ಲಿ ಸಮವಾಗಿ ಹರಡುವುದು'
          : lang === 'hi'
          ? 'साधारण कटाई और खेत में समान रूप से बिछाना'
          : 'Basic chopping and even field spreading',
      complexity: 'Low',
      setupCostInr: 1500,
      processingNotes:
        lang === 'kn'
          ? `ಸುಮಾರು ~${Math.round(input.quantityKg * 0.92)} ಕೆಜಿ ಉಪಯುಕ್ತ ಕತ್ತರಿಸಿದ ಮಲ್ಚ್ ಉಳಿಯುತ್ತದೆ.`
          : lang === 'hi'
          ? `लगभग ~${Math.round(input.quantityKg * 0.92)} किग्रा उपयोगी कटा हुआ मल्च प्राप्त होता है।`
          : `Retains ~${Math.round(input.quantityKg * 0.92)} kg usable shredded mulch weight.`,
      expectedYieldRatio: 0.92,
      illustrativePricePerKgInr: 6,
      illustrativeCollectionCostInr: Math.round(input.quantityKg * 0.8),
      illustrativeProcessingCostInr: Math.round(input.quantityKg * 1.4),
      illustrativePackagingCostInr: Math.round(input.quantityKg * 0.6),
      safetyAndEnvironment:
        lang === 'kn'
          ? 'ಕಾಂಡ ಕೊಳೆಯದಂತೆ ಎಳೆಯ ಸಸಿಗಳ ಬುಡದಿಂದ 5–8 ಸೆಂ.ಮೀ ದೂರದಲ್ಲಿ ಮಲ್ಚ್ ಹರಡಿ.'
          : lang === 'hi'
          ? 'तना गलन से बचने के लिए मल्च को छोटे पौधों के तने से 5–8 सेमी दूर रखें।'
          : 'Keep mulch 5–8 cm away from young tree trunks to prevent collar rot.',
      localFacilityNote:
        lang === 'kn'
          ? 'ಸ್ವಂತ ಜಮೀನಿನ ಉಳಿತಾಯ ಮತ್ತು ಹತ್ತಿರದ ತೋಟಗಳಿಗೆ ಉಪಯುಕ್ತ.'
          : lang === 'hi'
          ? 'अपने खेत की बचत और नजदीकी बागानों दोनों के लिए उपयोगी।'
          : 'Useful both for own-farm savings and nearby horticulture orchards.',
    });
  }

  if (pathways.length < 3) {
    pathways.push({
      id: `pw-fodder-silage-${Date.now()}`,
      title:
        lang === 'kn'
          ? 'ಸಂಸ್ಕರಿಸಿದ ಒಣ ಮೇವು / ಪೌಷ್ಟಿಕ ಮೇವು ಸಮೃದ್ಧಿ'
          : lang === 'hi'
          ? 'उपचारित चारा / यूरिया-गुड़ पोषण संवर्धन'
          : 'Treated Fodder / Urea-Molasses Enrichment',
      category:
        lang === 'kn'
          ? 'ಪಶು ಆಹಾರ ಪೋಷಣೆ'
          : lang === 'hi'
          ? 'पशु पोषण'
          : 'Livestock Nutrition',
      imageUrl: SAMPLE_RICE_STRAW_IMAGE,
      suitabilityScore: 72,
      suitabilityReason:
        lang === 'kn'
          ? 'ವಸ್ತುವು ಕೀಟನಾಶಕ-ಮುಕ್ತ, ಸ್ವಚ್ಛ ಮತ್ತು ಬೂಷ್ಟು ರಹಿತವಾಗಿದ್ದರೆ ಮಾತ್ರ ಸೂಕ್ತ.'
          : lang === 'hi'
          ? 'यह केवल तभी उपयुक्त है जब सामग्री कीटनाशक-सुरक्षित, साफ और फफूंद-मुक्त हो।'
          : 'Conditional on material being pesticide-safe, clean, and free of fungal spoilage.',
      whyItSuits:
        lang === 'kn'
          ? 'ಬೇಸಿಗೆಯಲ್ಲಿ ಹೈನುಗಾರಿಕೆ ರಾಸುಗಳಿಗೆ ನಾರುಯುಕ್ತ ಒಣ ಮೇವಿನ ರುಚಿ ಮತ್ತು ಜೀರ್ಣಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.'
          : lang === 'hi'
          ? 'गर्मियों में दुधारू पशुओं के लिए रेशेदार सूखे चारे की पाचन क्षमता और स्वाद बढ़ाता है।'
          : 'Increases palatability and digestibility of fibrous crop residues for dairy cattle during dry summer months.',
      requiredEquipment:
        lang === 'kn'
          ? 'ಮೇವು ಕತ್ತರಿಸುವ ಯಂತ್ರ, ಪಾಲಿಥೀನ್ ಗುಂಡಿ ಅಥವಾ ಸೈಲೋ ಚೀಲಗಳು'
          : lang === 'hi'
          ? 'चारा कटर, पॉलीथीन गड्ढा या साइलो बैग'
          : 'Chaff cutter, polythene pit or silo bags',
      requiredSkills:
        lang === 'kn'
          ? 'ಪಶುವೈದ್ಯಕೀಯ / KVK ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ನಿಖರ ಪ್ರಮಾಣ ಪಾಲನೆ'
          : lang === 'hi'
          ? 'पशु चिकित्सक / KVK मार्गदर्शन में सटीक अनुपात बनाना'
          : 'Exact urea/molasses dosing under veterinary/KVK guidance',
      complexity: 'Medium',
      setupCostInr: 3200,
      processingNotes:
        lang === 'kn'
          ? `ಸುಮಾರು ~${Math.round(input.quantityKg * 0.95)} ಕೆಜಿ ಸಮೃದ್ಧ ಬೇಸಿಗೆ ಮೇವು ದೊರೆಯುತ್ತದೆ.`
          : lang === 'hi'
          ? `लगभग ~${Math.round(input.quantityKg * 0.95)} किग्रा समृद्ध सूखा चारा तैयार होता है।`
          : `Produces ~${Math.round(input.quantityKg * 0.95)} kg enriched dry-season fodder.`,
      expectedYieldRatio: 0.95,
      illustrativePricePerKgInr: 8,
      illustrativeCollectionCostInr: Math.round(input.quantityKg * 0.9),
      illustrativeProcessingCostInr: Math.round(input.quantityKg * 2.0),
      illustrativePackagingCostInr: Math.round(input.quantityKg * 0.7),
      safetyAndEnvironment:
        lang === 'kn'
          ? 'ಮುಖ್ಯ ಸೂಚನೆ: ಪಶುವೈದ್ಯಕೀಯ ನಿಖರ ಪ್ರಮಾಣವನ್ನೇ ಅನುಸರಿಸಿ ಮತ್ತು ತಿನ್ನಿಸುವ ಮೊದಲು 21 ದಿನ ಗಾಳಿಯಾಡದಂತೆ ಮುಚ್ಚಿಡಿ.'
          : lang === 'hi'
          ? 'चेतावनी: यूरिया उपचार के लिए पशु चिकित्सक के सटीक अनुपात का पालन करें और खिलाने से पहले 21 दिन हवाबंद रखें।'
          : 'CRITICAL: Follow exact veterinary dilution ratios for urea treatment and cure airtight for 21 days before feeding.',
      localFacilityNote:
        lang === 'kn'
          ? 'ಬೇಸಿಗೆಯಲ್ಲಿ ಒಣ ಮೇವಿನ ಕೊರತೆಯಿರುವ ಸ್ಥಳೀಯ ಹಾಲು ಸಹಕಾರಿ ಸಂಘಗಳಿಗೆ ಉಪಯುಕ್ತ.'
          : lang === 'hi'
          ? 'जहां गर्मियों में सूखे चारे की कमी होती है, उन स्थानीय डेयरी समितियों के लिए उपयोगी।'
          : 'Relevant where local dairy cooperatives experience summer dry-fodder shortages.',
    });
  }

  const locationParts = input.location.split(',').map((s) => s.trim());
  return {
    id: `passport-${Date.now()}`,
    batchCode: `K2V-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
    isSample: false,
    materialName: input.material,
    quantityKg: input.quantityKg,
    moistureCondition: input.moisture,
    location: input.location,
    district: locationParts[0] || (lang === 'kn' ? 'ಸ್ಥಳೀಯ ಜಿಲ್ಲೆ' : lang === 'hi' ? 'स्थानीय जिला' : 'Local District'),
    state: locationParts[1] || (lang === 'kn' ? 'ಭಾರತ' : lang === 'hi' ? 'भारत' : 'India'),
    availableEquipment: input.equipment,
    budgetInr: input.budgetInr,
    preferredScale: input.scale,
    imageUrl: input.imageUrl,
    aiPowered: false,
    visualHypothesis:
      lang === 'kn'
        ? input.imageUrl
          ? `${input.material} ಗಾಗಿ ಫೋಟೋ ಲಗತ್ತಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಮಾಹಿತಿಯ ಆಧಾರದ ಮೇಲೆ ರಚನಾತ್ಮಕ ಆಫ್‌ಲೈನ್ ಅಂದಾಜು ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ (ಲೈವ್ Gemini ದೃಶ್ಯ ಪರೀಕ್ಷೆಗೆ ಸರ್ವರ್ API ಕೀ ಅಗತ್ಯವಿದೆ).`
          : `ನೀವು ನಮೂದಿಸಿದ ತೇವಾಂಶ (${input.moisture}) ಮತ್ತು ಉಪಕರಣಗಳ ಆಧಾರದ ಮೇಲೆ ${input.material} ಗಾಗಿ ರಚನಾತ್ಮಕ ಆಫ್‌ಲೈನ್ ಮೌಲ್ಯಮಾಪನ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.`
        : lang === 'hi'
        ? input.imageUrl
          ? `${input.material} के लिए फ़ोटो संलग्न है। आपकी जानकारी के आधार पर ऑफ़लाइन संरचित अनुमान तैयार किया गया है (लाइव Gemini दृश्य जांच के लिए सर्वर API कुंजी आवश्यक है)।`
          : `आपकी बताई गई नमी (${input.moisture}) और उपकरणों के आधार पर ${input.material} के लिए ऑफ़लाइन संरचित आकलन तैयार किया गया है।`
        : input.imageUrl
        ? `Uploaded photo attached for ${input.material}. Structured offline hypothesis generated based on your inputs (live Gemini visual inspection requires server API key).`
        : `Structured offline assessment generated for ${input.material} based on reported moisture (${input.moisture}) and equipment.`,
    characteristicsHypothesis:
      lang === 'kn'
        ? 'ಬಳಕೆದಾರರು ನಮೂದಿಸಿದ ಬೆಳೆ ಅವಶೇಷದ ವಿಧ ಮತ್ತು ತೇವಾಂಶದ ಆಧಾರದ ಮೇಲೆ ಪ್ರಾಥಮಿಕ ವರ್ಗೀಕರಣ. ಒಣಗಿರುವಿಕೆ, ವಾಸನೆ ಮತ್ತು ಕಲ್ಮಶಗಳ ಭೌತಿಕ ಪರಿಶೀಲನೆ ಅಗತ್ಯ.'
        : lang === 'hi'
        ? 'उपयोगकर्ता द्वारा दर्ज फसल अवशेष और नमी के आधार पर प्रारंभिक वर्गीकरण। सूखेपन, गंध और मिलावट की भौतिक जांच आवश्यक है।'
        : 'Preliminary classification based on user-entered crop residue type and moisture condition. Physical inspection of dryness, odour, and contaminants is recommended.',
    uncertaintyNote:
      lang === 'kn'
        ? 'ಪ್ರಯೋಗಾಲಯದ ತೇವಾಂಶ ಅಥವಾ ಬೂದಿ ಪರೀಕ್ಷೆಯಿಲ್ಲದೆ, ಇಳುವರಿ ಅನುಪಾತ ಮತ್ತು ಗುಣಮಟ್ಟದ ಸೂಕ್ತತೆಗಳು ಉದಾಹರಣೆ ಅಂದಾಜುಗಳಾಗಿರುತ್ತವೆ.'
        : lang === 'hi'
        ? 'प्रयोगशाला में नमी या राख की जांच के बिना, उपज अनुपात और गुणवत्ता उपयुक्तता केवल उदाहरण अनुमान हैं।'
        : 'Without laboratory moisture or ash testing, yield ratios and quality suitability remain illustrative estimates.',
    storageAndHandling:
      lang === 'kn'
        ? [
            'ಕತ್ತರಿಸುವ ಮುನ್ನ ಪ್ಲಾಸ್ಟಿಕ್, ಕಲ್ಲು ಮತ್ತು ಲೋಹದ ತಂತಿಗಳಿಂದ ವಸ್ತುವನ್ನು ಬೇರ್ಪಡಿಸಿ.',
            'ಬೂಷ್ಟು ಹಿಡಿಯದಂತೆ ತೇವವಾದ ನೆಲದಿಂದ ದೂರವಿಟ್ಟು ಗಾಳಿಯಾಡುವ ಹೊದಿಕೆಯಡಿ ಸಂಗ್ರಹಿಸಿ.',
          ]
        : lang === 'hi'
        ? [
            'काटने से पहले प्लास्टिक, पत्थर और धातु के तार आदि सामग्री से अलग कर लें।',
            'फफूंद से बचाने के लिए गीली ज़मीन से ऊपर हवादार आवरण के नीचे भंडारण करें।',
          ]
        : [
            'Keep material sorted free of plastics, stones, and metal wires before chopping.',
            'Store off damp soil under breathable cover to avoid fungal spoilage.',
          ],
    recommendedNextSteps:
      lang === 'kn'
        ? [
            'ಪ್ರಮಾಣ ಹೆಚ್ಚಿಸುವ ಮುನ್ನ 25–50 ಕೆಜಿ ಸಣ್ಣ ಪ್ರಾಯೋಗಿಕ ಬ್ಯಾಚ್ ನಡೆಸಿ.',
            'ಕೆಳಗಿನ 3 ಮಾರ್ಗಗಳನ್ನು ಹೋಲಿಸಿ ಸ್ಥಳೀಯ ವೆಚ್ಚ ಪರೀಕ್ಷಿಸಲು "ಲಾಭ ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ" ಒತ್ತಿರಿ.',
          ]
        : lang === 'hi'
        ? [
            'बड़े पैमाने पर काम करने से पहले 25–50 किग्रा का छोटा परीक्षण बैच चलाएं।',
            'नीचे दिए गए 3 विकल्पों की तुलना करें और स्थानीय लागत जांचने के लिए "लाभ का अनुमान लगाएं" पर क्लिक करें।',
          ]
        : [
            'Run a small 25–50 kg test batch before scaling.',
            'Compare the 3 pathways below and click "Simulate in Profit Lab" to verify local costs.',
          ],
    localOpportunityNote:
      lang === 'kn'
        ? 'ಮಾದರಿ ಬೇಡಿಕೆ ಪಟ್ಟಿಗಳನ್ನು ನೋಡಲು ಅಥವಾ ನಿಮ್ಮ ಬ್ಯಾಚ್ ಪೋಸ್ಟ್ ಮಾಡಲು ಗ್ರಾಮ ಮಾರುಕಟ್ಟೆ ವಿಭಾಗವನ್ನು ಪರಿಶೀಲಿಸಿ.'
        : lang === 'hi'
        ? 'डेमो मांग लिस्टिंग देखने या अपना बैच प्रकाशित करने के लिए ग्राम बाजार अनुभाग देखें।'
        : 'Check Village Value Exchange to see demonstration demand listings or publish your batch.',
    pathways: pathways.slice(0, 3),
  };
}

import { LanguageCode, RuralFact } from '../types';

export interface LocalizedFact extends RuralFact {
  categoryLabel: string;
}

const INSPIRATION_BY_LANG: Record<LanguageCode, LocalizedFact> = {
  en: {
    id: 'inspiration-daily',
    category: 'Rural entrepreneurship',
    categoryLabel: 'Rural entrepreneurship',
    headline: 'Inspiration of the Day: Value begins with a second look',
    factText:
      'Every harvest leaves behind fibres, husks, shells, and organic matter that already carry solar energy and soil nutrients. Viewing agricultural residue as a secondary crop—not a disposal burden—is often the first step toward a local village enterprise.',
    whyItMatters:
      'Small pilot experiments—such as testing one compost bed or 20 mushroom bags—help rural households learn local demand safely before investing scarce capital.',
    practicalAction:
      'Original Motivational Reflection (not a statistical claim): Walk around your farm or shed today and identify one unused organic material that could be tested in a small 20 kg pilot.',
    source: 'Original Inspiration — Khet2Value AI Editorial',
    isInspirationOnly: true,
  },
  kn: {
    id: 'inspiration-daily',
    category: 'Rural entrepreneurship',
    categoryLabel: 'ಗ್ರಾಮೀಣ ಉದ್ಯಮಶೀಲತೆ',
    headline: 'ದಿನದ ಪ್ರೇರಣೆ: ಮೌಲ್ಯವು ಮರುಪರಿಶೀಲನೆಯಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ',
    factText:
      'ಪ್ರತಿ ಕೊಯ್ಲಿನ ನಂತರವೂ ಸೌರಶಕ್ತಿ ಮತ್ತು ಮಣ್ಣಿನ ಪೋಷಕಾಂಶಗಳನ್ನು ಹೊತ್ತ ನಾರು, ಸಿಪ್ಪೆ ಮತ್ತು ಸಾವಯವ ಪದಾರ್ಥಗಳು ಉಳಿಯುತ್ತವೆ. ಕೃಷಿ ಅವಶೇಷವನ್ನು ಕೇವಲ ವಿಲೇವಾರಿ ಹೊರೆಯಾಗಿ ನೋಡದೆ ದ್ವಿತೀಯ ಬೆಳೆಯಾಗಿ ನೋಡುವುದೇ ಗ್ರಾಮೀಣ ಉದ್ಯಮದ ಮೊದಲ ಹೆಜ್ಜೆ.',
    whyItMatters:
      'ಒಂದು ಕಾಂಪೋಸ್ಟ್ ತೊಟ್ಟಿ ಅಥವಾ 20 ಅಣಬೆ ಚೀಲಗಳಂತಹ ಸಣ್ಣ ಪ್ರಯೋಗಗಳು ಕಡಿಮೆ ಬಂಡವಾಳದೊಂದಿಗೆ ಸ್ಥಳೀಯ ಬೇಡಿಕೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನೆರವಾಗುತ್ತವೆ.',
    practicalAction:
      'ಮೂಲ ಪ್ರೇರಣಾತ್ಮಕ ಚಿಂತನೆ (ಅಂಕಿಅಂಶದ ಹಕ್ಕಲ್ಲ): ಇಂದು ನಿಮ್ಮ ಜಮೀನು ಅಥವಾ ಶೆಡ್ ಸುತ್ತಲೂ ನಡೆದು 20 ಕೆಜಿ ಸಣ್ಣ ಪ್ರಯೋಗದಲ್ಲಿ ಪರೀಕ್ಷಿಸಬಹುದಾದ ಒಂದು ಬಳಕೆಯಾಗದ ಸಾವಯವ ವಸ್ತುವನ್ನು ಗುರುತಿಸಿ.',
    source: 'ಮೂಲ ಪ್ರೇರಣೆ — Khet2Value AI ಸಂಪಾದಕೀಯ',
    isInspirationOnly: true,
  },
  hi: {
    id: 'inspiration-daily',
    category: 'Rural entrepreneurship',
    categoryLabel: 'ग्रामीण उद्यमिता',
    headline: 'आज की प्रेरणा: मूल्य की शुरुआत एक नई नज़र से होती है',
    factText:
      'हर फसल के बाद ऐसे रेशे, छिलके और जैविक अवशेष बचते हैं जिनमें सूर्य की ऊर्जा और मिट्टी के पोषक तत्व मौजूद होते हैं। कृषि अवशेष को बोझ नहीं बल्कि दूसरी फसल के रूप में देखना ही स्थानीय ग्रामीण उद्यम की पहली सीढ़ी है।',
    whyItMatters:
      'एक कम्पोस्ट बेड या 20 मशरूम बैग जैसे छोटे पायलट प्रयोग कम पूंजी में सुरक्षित रूप से स्थानीय मांग को समझने में मदद करते हैं।',
    practicalAction:
      'मौलिक प्रेरक विचार (कोई सांख्यिकीय दावा नहीं): आज अपने खेत या शेड के आसपास देखें और एक ऐसी अनुपयोगी जैविक सामग्री पहचानें जिसे 20 किग्रा के छोटे पायलट में परखा जा सके।',
    source: 'मौलिक प्रेरणा — Khet2Value AI संपादकीय',
    isInspirationOnly: true,
  },
};

const FACTS_BY_LANG: Record<LanguageCode, LocalizedFact[]> = {
  en: [
    {
      id: 'fact-icar-straw-nutrients',
      category: 'Soil health & composting',
      categoryLabel: 'Soil health & composting',
      headline: 'Burning 1 tonne of paddy straw loses key soil nutrients',
      factText:
        'According to Indian Council of Agricultural Research (ICAR) studies, burning one tonne of rice straw removes roughly 5.5 kg of nitrogen, 2.3 kg of phosphorus, 25 kg of potassium, and 1.2 kg of sulphur, while destroying beneficial topsoil microbes.',
      whyItMatters:
        'Retaining or composting straw back into soil reduces long-term dependence on purchased chemical fertilizers and helps preserve moisture during dry spells.',
      practicalAction:
        'Chop straw and mix with cow-dung slurry or a microbial decomposer like Pusa Decomposer instead of burning.',
      source: 'Indian Council of Agricultural Research (ICAR) / IARI Crop Residue Advisories',
    },
    {
      id: 'fact-mnre-biomass',
      category: 'Circular economy',
      categoryLabel: 'Circular economy',
      headline: 'India generates over 500 million tonnes of crop residue annually',
      factText:
        'Assessments compiled by India’s Ministry of New and Renewable Energy (MNRE) and agricultural institutes estimate that India produces roughly 500+ million tonnes of agricultural residues each year, with a substantial surplus available beyond cattle fodder and household use.',
      whyItMatters:
        'Decentralized rural collection and pre-processing—like shredding, baling, or briquetting—can keep more of that value inside village cooperatives.',
      practicalAction:
        'Explore whether nearby Farmer Producer Organizations (FPOs) aggregate residues for bio-energy or composting.',
      source: 'Ministry of New and Renewable Energy (MNRE), Government of India',
    },
    {
      id: 'fact-oyster-mushroom',
      category: 'Rural entrepreneurship',
      categoryLabel: 'Rural entrepreneurship',
      headline: 'Oyster mushrooms convert lignocellulosic straw quickly',
      factText:
        'Agricultural extension guides from ICAR-Directorate of Mushroom Research show that Pleurotus (oyster) mushrooms can fruit within 20–30 days on pasteurized paddy or wheat straw without requiring expensive climate-controlled rooms in mild seasons.',
      whyItMatters:
        'Short crop cycles mean rural self-help groups can recover working capital faster than many seasonal field crops, while spent substrate becomes nutrient-rich compost.',
      practicalAction:
        'Contact your district Krishi Vigyan Kendra (KVK) for certified spawn and a 2-day hygiene demonstration.',
      source: 'ICAR-Directorate of Mushroom Research (DMR), Solan',
    },
    {
      id: 'fact-women-shg-livelihoods',
      category: 'Women-led & community-led enterprises',
      categoryLabel: 'Women-led & community-led enterprises',
      headline: 'Self-Help Groups scale rural bio-enterprises through collective aggregation',
      factText:
        'Programs under the National Rural Livelihoods Mission (NRLM) and NABARD show that women-led Self-Help Groups and FPOs significantly lower transport and equipment costs when pooling residues and sharing shredders or vermi-beds.',
      whyItMatters:
        'Individual smallholder farms often have too little residue to justify machinery alone; collective village hubs turn small lots into commercial batches.',
      practicalAction:
        'Form a 5-member group to share a single chaff cutter or vermicompost unit and split local nursery orders.',
      source: 'NABARD & Deendayal Antyodaya Yojana – NRLM Documentation',
    },
    {
      id: 'fact-banana-pseudostem',
      category: 'Indian village innovations',
      categoryLabel: 'Indian village innovations',
      headline: 'Banana pseudostem trunks yield natural textile fibre and liquid fertilizer',
      factText:
        'ICAR-Central Institute for Research on Cotton Technology (CIRCOT) and Navsari Agricultural University demonstrated processes turning discarded banana trunks—traditionally cut and dumped after harvest—into scutching fibre for handicrafts and potassium-rich sap.',
      whyItMatters:
        'In banana belts across Karnataka, Tamil Nadu, Gujarat, and Maharashtra, clearing trunks used to be a paid labour expense rather than an income opportunity.',
      practicalAction:
        'Check if district horticulture departments offer subsidized fibre-extraction workshops.',
      source: 'ICAR-CIRCOT & Navsari Agricultural University',
    },
    {
      id: 'fact-biochar-soil',
      category: 'Agricultural innovation',
      categoryLabel: 'Agricultural innovation',
      headline: 'Turning woody stalks into biochar locks carbon and holds water',
      factText:
        'Research published by FAO and CGIAR indicates that slow-pyrolysis biochar made from woody agricultural stalks (like cotton or pigeon-pea stalks) resists breakdown for decades and increases water-holding capacity in sandy or degraded soils.',
      whyItMatters:
        'Woody stalks are often too tough for quick composting; low-smoke drum kilns turn them into a stable soil conditioner.',
      practicalAction:
        'Blend crushed biochar with compost or farmyard manure before applying so it charges with nutrients.',
      source: 'FAO & CGIAR Climate-Smart Agriculture Sourcebook',
    },
    {
      id: 'fact-vermicompost-moisture',
      category: 'Waste reduction & environmental impact',
      categoryLabel: 'Waste reduction & environmental impact',
      headline: 'Organic mulching reduces soil evaporation in dryland farms',
      factText:
        'Field trials documented by FAO Conservation Agriculture guidelines show that maintaining crop residue mulch on soil surfaces reduces moisture evaporation, moderates extreme topsoil heat, and curbs wind and water erosion.',
      whyItMatters:
        'For rainfed villages facing erratic monsoons, keeping residue as surface mulch acts like a low-cost protective blanket.',
      practicalAction:
        'Spread chopped straw 4–5 cm deep around orchard basins or vegetable rows before peak summer.',
      source: 'Food and Agriculture Organization (FAO) — Conservation Agriculture',
    },
    {
      id: 'fact-coconut-coir-pith',
      category: 'Crop & residue facts',
      categoryLabel: 'Crop & residue facts',
      headline: 'Coconut husk pith becomes lightweight nursery cocopeat',
      factText:
        'The Coir Board of India documents how composted coir pith—once an environmental dump problem near coir mills—is washed, buffered, and compressed into cocopeat blocks widely used by horticulture nurseries and greenhouse growers.',
      whyItMatters:
        'Raw coir pith contains tannins and salts that harm plants unless properly aged or washed; simple processing unlocks consistent nursery demand.',
      practicalAction:
        'Never use fresh unwashed coir dust directly on seedlings—compost it with urea or microbial culture first.',
      source: 'Coir Board, Ministry of MSME, Government of India',
    },
  ],
  kn: [
    {
      id: 'fact-icar-straw-nutrients',
      category: 'Soil health & composting',
      categoryLabel: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಮತ್ತು ಕಾಂಪೋಸ್ಟ್',
      headline: '1 ಟನ್ ಭತ್ತದ ಹುಲ್ಲು ಸುಡುವುದರಿಂದ ಅಮೂಲ್ಯ ಮಣ್ಣಿನ ಪೋಷಕಾಂಶಗಳು ನಷ್ಟವಾಗುತ್ತವೆ',
      factText:
        'ಭಾರತೀಯ ಕೃಷಿ ಸಂಶೋಧನಾ ಮಂಡಳಿ (ICAR) ಅಧ್ಯಯನಗಳ ಪ್ರಕಾರ, ಒಂದು ಟನ್ ಭತ್ತದ ಹುಲ್ಲನ್ನು ಸುಡುವುದರಿಂದ ಸುಮಾರು 5.5 ಕೆಜಿ ಸಾರಜನಕ, 2.3 ಕೆಜಿ ರಂಜಕ, 25 ಕೆಜಿ ಪೊಟ್ಯಾಸಿಯಮ್ ಮತ್ತು 1.2 ಕೆಜಿ ಗಂಧಕ ನಷ್ಟವಾಗುತ್ತದೆ ಹಾಗೂ ಮೇಲ್ಮಣ್ಣಿನ ಉಪಯುಕ್ತ ಸೂಕ್ಷ್ಮಜೀವಿಗಳು ನಾಶವಾಗುತ್ತವೆ.',
      whyItMatters:
        'ಹುಲ್ಲನ್ನು ಸುಡದೆ ಗೊಬ್ಬರ ಅಥವಾ ಮಲ್ಚ್ ಆಗಿ ಮಣ್ಣಿಗೆ ಸೇರಿಸುವುದರಿಂದ ರಾಸಾಯನಿಕ ಗೊಬ್ಬರದ ಮೇಲಿನ ಅವಲಂಬನೆ ಕಡಿಮೆಯಾಗಿ ಒಣ ಹವಾಮಾನದಲ್ಲಿ ತೇವಾಂಶ ಉಳಿಯುತ್ತದೆ.',
      practicalAction:
        'ಹುಲ್ಲನ್ನು ಸುಡುವ ಬದಲು ಕತ್ತರಿಸಿ ಸಗಣಿ ನೀರು ಅಥವಾ ಪೂಸಾ ಡಿಕಂಪೋಸರ್‌ನಂತಹ ಸೂಕ್ಷ್ಮಜೀವಿ ದ್ರಾವಣದೊಂದಿಗೆ ಬೆರೆಸಿ.',
      source: 'ಭಾರತೀಯ ಕೃಷಿ ಸಂಶೋಧನಾ ಮಂಡಳಿ (ICAR) / IARI ಬೆಳೆ ಅವಶೇಷ ಮಾರ್ಗಸೂಚಿ',
    },
    {
      id: 'fact-mnre-biomass',
      category: 'Circular economy',
      categoryLabel: 'ವೃತ್ತಾಕಾರದ ಆರ್ಥಿಕತೆ',
      headline: 'ಭಾರತವು ವಾರ್ಷಿಕವಾಗಿ 500 ಮಿಲಿಯನ್ ಟನ್‌ಗೂ ಹೆಚ್ಚು ಬೆಳೆ ಅವಶೇಷವನ್ನು ಉತ್ಪಾದಿಸುತ್ತದೆ',
      factText:
        'ಭಾರತದ ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ ಸಚಿವಾಲಯ (MNRE) ಮತ್ತು ಕೃಷಿ ಸಂಸ್ಥೆಗಳ ಅಂದಾಜಿನಂತೆ, ದೇಶದಲ್ಲಿ ಪ್ರತಿ ವರ್ಷ ಸುಮಾರು 500+ ಮಿಲಿಯನ್ ಟನ್ ಕೃಷಿ ಅವಶೇಷಗಳು ಉತ್ಪತ್ತಿಯಾಗುತ್ತವೆ; ಪಶು ಆಹಾರ ಮತ್ತು ಮನೆ ಬಳಕೆಯ ನಂತರವೂ ದೊಡ್ಡ ಪ್ರಮಾಣದ ಹೆಚ್ಚುವರಿ ಉಳಿಯುತ್ತದೆ.',
      whyItMatters:
        'ಕತ್ತರಿಸುವುದು, ಬೇಳಿಂಗ್ ಅಥವಾ ಬ್ರಿಕೆಟಿಂಗ್‌ನಂತಹ ವಿಕೇಂದ್ರೀಕೃತ ಗ್ರಾಮೀಣ ಸಂಸ್ಕರಣೆಯು ಈ ಮೌಲ್ಯವನ್ನು ಗ್ರಾಮ ಸಹಕಾರಿ ಸಂಘಗಳಲ್ಲೇ ಉಳಿಸಬಲ್ಲದು.',
      practicalAction:
        'ಹತ್ತಿರದ ರೈತ ಉತ್ಪಾದಕ ಸಂಘಗಳು (FPO) ಜೈವಿಕ ಇಂಧನ ಅಥವಾ ಕಾಂಪೋಸ್ಟ್‌ಗಾಗಿ ಅವಶೇಷಗಳನ್ನು ಸಂಗ್ರಹಿಸುತ್ತಿವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
      source: 'ಹೊಸ ಮತ್ತು ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ ಸಚಿವಾಲಯ (MNRE), ಭಾರತ ಸರ್ಕಾರ',
    },
    {
      id: 'fact-oyster-mushroom',
      category: 'Rural entrepreneurship',
      categoryLabel: 'ಗ್ರಾಮೀಣ ಉದ್ಯಮಶೀಲತೆ',
      headline: 'ಆಯ್‌ಸ್ಟರ್ ಅಣಬೆಗಳು ಭತ್ತದ ಹುಲ್ಲಿನಲ್ಲಿ ತ್ವರಿತವಾಗಿ ಬೆಳೆಯುತ್ತವೆ',
      factText:
        'ICAR-ಅಣಬೆ ಸಂಶೋಧನಾ ನಿರ್ದೇಶನಾಲಯದ ಮಾರ್ಗದರ್ಶಿಗಳ ಪ್ರಕಾರ, ಪಾಶ್ಚರೀಕರಿಸಿದ ಭತ್ತ ಅಥವಾ ಗೋಧಿ ಹುಲ್ಲಿನಲ್ಲಿ ಆಯ್‌ಸ್ಟರ್ (Pleurotus) ಅಣಬೆಗಳು 20–30 ದಿನಗಳಲ್ಲಿ ಫಲ ನೀಡುತ್ತವೆ; ಹಿತಕರ ಋತುವಿನಲ್ಲಿ ದುಬಾರಿ ಎಸಿ ಕೊಠಡಿಗಳ ಅಗತ್ಯವಿಲ್ಲ.',
      whyItMatters:
        'ಕಡಿಮೆ ಅವಧಿಯ ಬೆಳೆಯಾದ್ದರಿಂದ ಗ್ರಾಮೀಣ ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳು ಬಂಡವಾಳವನ್ನು ಬೇಗನೆ ಹಿಂಪಡೆಯಬಹುದು ಮತ್ತು ಉಳಿದ ಮಾಧ್ಯಮ ಉತ್ತಮ ಗೊಬ್ಬರವಾಗುತ್ತದೆ.',
      practicalAction:
        'ದೃಢೀಕೃತ ಬೀಜ (Spawn) ಮತ್ತು 2 ದಿನಗಳ ಸ್ವಚ್ಛತಾ ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಾಗಿ ನಿಮ್ಮ ಜಿಲ್ಲಾ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರವನ್ನು (KVK) ಸಂಪರ್ಕಿಸಿ.',
      source: 'ICAR-ಅಣಬೆ ಸಂಶೋಧನಾ ನಿರ್ದೇಶನಾಲಯ (DMR), ಸೋಲನ್',
    },
    {
      id: 'fact-women-shg-livelihoods',
      category: 'Women-led & community-led enterprises',
      categoryLabel: 'ಮಹಿಳಾ ಮತ್ತು ಸಮುದಾಯ ಉದ್ಯಮಗಳು',
      headline: 'ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳು ಸಾಮೂಹಿಕ ಸಂಗ್ರಹಣೆಯಿಂದ ವೆಚ್ಚವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ',
      factText:
        'ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಮೀಣ ಜೀವನೋಪಾಯ ಅಭಿಯಾನ (NRLM) ಮತ್ತು NABARD ಕಾರ್ಯಕ್ರಮಗಳು ಮಹಿಳಾ ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳು ಮತ್ತು FPO ಗಳು ಶ್ರೆಡ್ಡರ್ ಅಥವಾ ಎರೆಹುಳು ತೊಟ್ಟಿಗಳನ್ನು ಹಂಚಿಕೊಂಡಾಗ ಸಾಗಣೆ ಮತ್ತು ಯಂತ್ರ ವೆಚ್ಚ ಗಮನಾರ್ಹವಾಗಿ ಇಳಿಯುತ್ತದೆ ಎಂದು ತೋರಿಸಿವೆ.',
      whyItMatters:
        'ಒಬ್ಬ ಸಣ್ಣ ರೈತನ ಬಳಿ ಯಂತ್ರ ಖರೀದಿಸುವಷ್ಟು ತ್ಯಾಜ್ಯವಿರುವುದಿಲ್ಲ; ಹಳ್ಳಿಯ ಸಾಮೂಹಿಕ ಕೇಂದ್ರವು ಸಣ್ಣ ಪ್ರಮಾಣವನ್ನು ವಾಣಿಜ್ಯ ಬ್ಯಾಚ್ ಆಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ.',
      practicalAction:
        'ಒಂದು ಮೇವು ಕತ್ತರಿಸುವ ಯಂತ್ರ ಅಥವಾ ಎರೆಹುಳು ಗೊಬ್ಬರ ಘಟಕವನ್ನು ಹಂಚಿಕೊಳ್ಳಲು 5 ಸದಸ್ಯರ ಗುಂಪು ರಚಿಸಿ.',
      source: 'NABARD ಮತ್ತು ದೀನದಯಾಳ್ ಅಂತ್ಯೋದಯ ಯೋಜನೆ – NRLM ದಾಖಲೆಗಳು',
    },
    {
      id: 'fact-banana-pseudostem',
      category: 'Indian village innovations',
      categoryLabel: 'ಭಾರತೀಯ ಗ್ರಾಮೀಣ ಆವಿಷ್ಕಾರಗಳು',
      headline: 'ಬಾಳೆ ದಿಂಡಿನಿಂದ ನೈಸರ್ಗಿಕ ನಾರು ಮತ್ತು ದ್ರವ ಗೊಬ್ಬರ ದೊರೆಯುತ್ತದೆ',
      factText:
        'ICAR-CIRCOT ಮತ್ತು ನವಸಾರಿ ಕೃಷಿ ವಿಶ್ವವಿದ್ಯಾಲಯವು ಕೊಯ್ಲಿನ ನಂತರ ಎಸೆಯಲ್ಪಡುವ ಬಾಳೆ ದಿಂಡುಗಳಿಂದ ಕರಕುಶಲ ನಾರು ಮತ್ತು ಪೊಟ್ಯಾಸಿಯಮ್-ಯುಕ್ತ ದ್ರವ ಗೊಬ್ಬರ ತಯಾರಿಸುವ ವಿಧಾನಗಳನ್ನು ಪ್ರದರ್ಶಿಸಿವೆ.',
      whyItMatters:
        'ಕರ್ನಾಟಕ, ತಮಿಳುನಾಡು, ಗುಜರಾತ್ ಮತ್ತು ಮಹಾರಾಷ್ಟ್ರದ ಬಾಳೆ ಬೆಳೆಯುವ ಪ್ರದೇಶಗಳಲ್ಲಿ ದಿಂಡು ತೆರವುಗೊಳಿಸುವುದು ಖರ್ಚಿನ ಕೆಲಸವಾಗಿದ್ದುದು ಈಗ ಆದಾಯದ ಅವಕಾಶವಾಗುತ್ತಿದೆ.',
      practicalAction:
        'ಜಿಲ್ಲಾ ತೋಟಗಾರಿಕೆ ಇಲಾಖೆಯು ಸಬ್ಸಿಡಿ ಆಧಾರಿತ ನಾರು ತೆಗೆಯುವ ತರಬೇತಿ ನೀಡುತ್ತಿದೆಯೇ ಎಂದು ವಿಚಾರಿಸಿ.',
      source: 'ICAR-CIRCOT ಮತ್ತು ನವಸಾರಿ ಕೃಷಿ ವಿಶ್ವವಿದ್ಯಾಲಯ',
    },
    {
      id: 'fact-biochar-soil',
      category: 'Agricultural innovation',
      categoryLabel: 'ಕೃಷಿ ಆವಿಷ್ಕಾರ',
      headline: 'ಗಟ್ಟಿ ಕಡ್ಡಿಗಳನ್ನು ಬಯೋಚಾರ್ ಮಾಡುವುದರಿಂದ ಮಣ್ಣಿನಲ್ಲಿ ನೀರು ನಿಲ್ಲುತ್ತದೆ',
      factText:
        'FAO ಮತ್ತು CGIAR ಪ್ರಕಟಿಸಿದ ಸಂಶೋಧನೆಯಂತೆ, ಹತ್ತಿ ಅಥವಾ ತೊಗರಿ ಕಡ್ಡಿಗಳಂತಹ ಗಟ್ಟಿ ಕೃಷಿ ದಂಟುಗಳಿಂದ ನಿಧಾನ ಪೈರೋಲಿಸಿಸ್ ಮೂಲಕ ತಯಾರಿಸುವ ಬಯೋಚಾರ್ ದಶಕಗಳವರೆಗೆ ಮಣ್ಣಿನಲ್ಲಿ ಉಳಿದು ಮರಳು ಅಥವಾ ಬರಡು ಮಣ್ಣಿನ ನೀರು ಹಿಡಿದಿಡುವ ಶಕ್ತಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
      whyItMatters:
        'ಗಟ್ಟಿ ಕಡ್ಡಿಗಳು ಬೇಗ ಕೊಳೆಯುವುದಿಲ್ಲ; ಕಡಿಮೆ ಹೊಗೆಯ ಡ್ರಮ್ ಕುಲುಮೆಗಳು ಅವುಗಳನ್ನು ಸ್ಥಿರ ಮಣ್ಣು ಸುಧಾರಕವನ್ನಾಗಿ ಮಾಡುತ್ತವೆ.',
      practicalAction:
        'ಪುಡಿ ಮಾಡಿದ ಬಯೋಚಾರ್ ಅನ್ನು ನೇರವಾಗಿ ಹಾಕದೆ ಕಾಂಪೋಸ್ಟ್ ಅಥವಾ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರದೊಂದಿಗೆ ಬೆರೆಸಿ ಬಳಸಿ.',
      source: 'FAO ಮತ್ತು CGIAR ಹವಾಮಾನ-ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಕೈಪಿಡಿ',
    },
    {
      id: 'fact-vermicompost-moisture',
      category: 'Waste reduction & environmental impact',
      categoryLabel: 'ತ್ಯಾಜ್ಯ ಕಡಿತ ಮತ್ತು ಪರಿಸರ ಪ್ರಭಾವ',
      headline: 'ಸಾವಯವ ಮಲ್ಚಿಂಗ್ ಒಣಭೂಮಿ ಜಮೀನಿನಲ್ಲಿ ತೇವಾಂಶ ಆವಿಯಾಗುವುದನ್ನು ತಡೆಯುತ್ತದೆ',
      factText:
        'FAO ಸಂರಕ್ಷಣಾ ಕೃಷಿ ಮಾರ್ಗಸೂಚಿಗಳ ಕ್ಷೇತ್ರ ಪ್ರಯೋಗಗಳ ಪ್ರಕಾರ, ಮಣ್ಣಿನ ಮೇಲ್ಮೈಯಲ್ಲಿ ಬೆಳೆ ಅವಶೇಷದ ಮಲ್ಚ್ ಹರಡುವುದರಿಂದ ತೇವಾಂಶ ಆವಿಯಾಗುವುದು ಕಡಿಮೆಯಾಗುತ್ತದೆ, ಬಿಸಿಲು ತಗ್ಗುತ್ತದೆ ಮತ್ತು ಮಣ್ಣಿನ ಸವೆತ ತಡೆಯುತ್ತದೆ.',
      whyItMatters:
        'ಅನಿಶ್ಚಿತ ಮಳೆಯನ್ನೇ ನಂಬಿರುವ ಗ್ರಾಮಗಳಲ್ಲಿ ಮೇಲ್ಮೈ ಮಲ್ಚ್ ಕಡಿಮೆ ವೆಚ್ಚದ ರಕ್ಷಣಾ ಹೊದಿಕೆಯಂತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
      practicalAction:
        'ಬೇಸಿಗೆ ಆರಂಭವಾಗುವ ಮುನ್ನ ತೋಟದ ಗಿಡಗಳ ಬುಡ ಅಥವಾ ತರಕಾರಿ ಸಾಲುಗಳ ಸುತ್ತ 4–5 ಸೆಂ.ಮೀ ದಪ್ಪ ಕತ್ತರಿಸಿದ ಹುಲ್ಲನ್ನು ಹರಡಿ.',
      source: 'ಆಹಾರ ಮತ್ತು ಕೃಷಿ ಸಂಸ್ಥೆ (FAO) — ಸಂರಕ್ಷಣಾ ಕೃಷಿ',
    },
    {
      id: 'fact-coconut-coir-pith',
      category: 'Crop & residue facts',
      categoryLabel: 'ಬೆಳೆ ಮತ್ತು ಅವಶೇಷಗಳ ಸಂಗತಿಗಳು',
      headline: 'ತೆಂಗಿನ ಸಿಪ್ಪೆಯ ಪುಡಿ ನರ್ಸರಿಗಳಿಗೆ ಉಪಯುಕ್ತ ಕೋಕೋಪೀಟ್ ಆಗುತ್ತದೆ',
      factText:
        'ಭಾರತೀಯ ಕಾಯಿರ್ ಮಂಡಳಿಯು ತೆಂಗು ಮಿಲ್‌ಗಳ ಬಳಿ ತ್ಯಾಜ್ಯವಾಗಿ ಬೀಳುತ್ತಿದ್ದ ತೆಂಗಿನ ಪುಡಿಯನ್ನು (Coir Pith) ತೊಳೆದು, ಕಾಂಪೋಸ್ಟ್ ಮಾಡಿ ನರ್ಸರಿಗಳು ಬಳಸುವ ಕೋಕೋಪೀಟ್ ಬ್ಲಾಕ್‌ಗಳಾಗಿ ಪರಿವರ್ತಿಸುವ ವಿಧಾನವನ್ನು ದಾಖಲಿಸಿದೆ.',
      whyItMatters:
        'ಹಸಿ ತೆಂಗಿನ ಪುಡಿಯಲ್ಲಿ ಟ್ಯಾನಿನ್ ಮತ್ತು ಉಪ್ಪು ಇರುವುದರಿಂದ ಸಸಿಗಳಿಗೆ ಹಾನಿಯಾಗಬಹುದು; ಸರಳ ಸಂಸ್ಕರಣೆಯು ನಿರಂತರ ನರ್ಸರಿ ಬೇಡಿಕೆಯನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ.',
      practicalAction:
        'ತೊಳೆಯದ ಹಸಿ ತೆಂಗಿನ ಪುಡಿಯನ್ನು ನೇರವಾಗಿ ಸಸಿಗಳಿಗೆ ಬಳಸಬೇಡಿ—ಮೊದಲು ಸೂಕ್ಷ್ಮಜೀವಿ ಕಲ್ಚರ್ ಅಥವಾ ಯೂರಿಯಾದೊಂದಿಗೆ ಕೊಳೆಯಿಸಿ.',
      source: 'ಕಾಯಿರ್ ಬೋರ್ಡ್, MSME ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
    },
  ],
  hi: [
    {
      id: 'fact-icar-straw-nutrients',
      category: 'Soil health & composting',
      categoryLabel: 'मृदा स्वास्थ्य और कम्पोस्टिंग',
      headline: '1 टन धान की पराली जलाने से मिट्टी के ज़रूरी पोषक तत्व नष्ट होते हैं',
      factText:
        'भारतीय कृषि अनुसंधान परिषद (ICAR) के अध्ययनों के अनुसार, एक टन धान की पराली जलाने से लगभग 5.5 किग्रा नाइट्रोजन, 2.3 किग्रा फॉस्फोरस, 25 किग्रा पोटाश और 1.2 किग्रा सल्फर नष्ट हो जाता है, साथ ही ऊपरी मिट्टी के लाभकारी सूक्ष्मजीव भी मर जाते हैं।',
      whyItMatters:
        'पराली को जलाने के बजाय खेत में मिलाने या कम्पोस्ट बनाने से रासायनिक खाद पर खर्च घटता है और सूखे के समय नमी बनी रहती है।',
      practicalAction:
        'पराली को जलाने के बजाय काटकर गोबर के घोल या पूसा डीकंपोज़र जैसे सूक्ष्मजीव घोल के साथ मिलाएं।',
      source: 'भारतीय कृषि अनुसंधान परिषद (ICAR) / IARI फसल अवशेष सलाह',
    },
    {
      id: 'fact-mnre-biomass',
      category: 'Circular economy',
      categoryLabel: 'सर्कुलर इकोनॉमी',
      headline: 'भारत में हर साल 50 करोड़ टन से अधिक फसल अवशेष उत्पन्न होते हैं',
      factText:
        'भारत के नवीन और नवीकरणीय ऊर्जा मंत्रालय (MNRE) तथा कृषि संस्थानों के आकलन के अनुसार देश में सालाना लगभग 50 करोड़+ टन कृषि अवशेष निकलते हैं, जिसमें पशु चारे और घरेलू उपयोग के बाद भी बड़ा हिस्सा बचता है।',
      whyItMatters:
        'कटाई, बेलिंग और ब्रिकेटिंग जैसी विकेंद्रीकृत ग्रामीण प्रोसेसिंग से इस मूल्य का बड़ा हिस्सा गाँव की सहकारी समितियों में रह सकता है।',
      practicalAction:
        'पता करें कि क्या पास के किसान उत्पादक संगठन (FPO) बायो-ऊर्जा या कम्पोस्ट के लिए अवशेष एकत्र करते हैं।',
      source: 'नवीन और नवीकरणीय ऊर्जा मंत्रालय (MNRE), भारत सरकार',
    },
    {
      id: 'fact-oyster-mushroom',
      category: 'Rural entrepreneurship',
      categoryLabel: 'ग्रामीण उद्यमिता',
      headline: 'ऑयस्टर मशरूम पराली पर तेज़ी से उगता है',
      factText:
        'ICAR-मशरूम अनुसंधान निदेशालय के दिशानिर्देशों के अनुसार, पाश्चुरीकृत धान या गेहूं की पराली पर ऑयस्टर (Pleurotus) मशरूम 20–30 दिनों में तैयार हो जाता है और सामान्य मौसम में महंगे एसी कमरों की जरूरत नहीं होती।',
      whyItMatters:
        'कम समय का चक्र होने से ग्रामीण स्वयं सहायता समूहों की पूंजी जल्दी लौटती है और बचा हुआ सब्सट्रेट उत्तम खाद बन जाता है।',
      practicalAction:
        'प्रमाणित स्पॉन (बीज) और 2-दिवसीय स्वच्छता प्रशिक्षण के लिए अपने जिले के कृषि विज्ञान केंद्र (KVK) से संपर्क करें।',
      source: 'ICAR-मशरूम अनुसंधान निदेशालय (DMR), सोलन',
    },
    {
      id: 'fact-women-shg-livelihoods',
      category: 'Women-led & community-led enterprises',
      categoryLabel: 'महिला व समुदाय आधारित उद्यम',
      headline: 'स्वयं सहायता समूह सामूहिक एकत्रीकरण से लागत घटाते हैं',
      factText:
        'राष्ट्रीय ग्रामीण आजीविका मिशन (NRLM) और NABARD के कार्यक्रम दिखाते हैं कि जब महिला SHG और FPO मिलकर अवशेष जमा करते हैं और श्रेडर या वर्मी-बेड साझा करते हैं, तो परिवहन और मशीन खर्च काफी कम हो जाता है।',
      whyItMatters:
        'अकेले छोटे किसान के पास मशीन खरीदने लायक कचरा नहीं होता; सामूहिक ग्राम केंद्र छोटे ढेरों को व्यावसायिक बैच में बदल देता है।',
      practicalAction:
        'एक चारा कटर या वर्मीकम्पोस्ट इकाई साझा करने और स्थानीय नर्सरी ऑर्डर बांटने के लिए 5 सदस्यों का समूह बनाएं।',
      source: 'NABARD एवं दीनदयाल अंत्योदय योजना – NRLM दस्तावेज़',
    },
    {
      id: 'fact-banana-pseudostem',
      category: 'Indian village innovations',
      categoryLabel: 'भारतीय ग्रामीण नवाचार',
      headline: 'केले के तने से प्राकृतिक रेशा और तरल खाद बनती है',
      factText:
        'ICAR-CIRCOT और नवसारी कृषि विश्वविद्यालय ने ऐसी तकनीकें प्रदर्शित की हैं जिनसे कटाई के बाद फेंके जाने वाले केले के तनों से हस्तशिल्प के लिए रेशा और पोटाश-युक्त तरल खाद तैयार की जाती है।',
      whyItMatters:
        'कर्नाटक, तमिलनाडु, गुजरात और महाराष्ट्र के केला क्षेत्रों में पहले तना हटाने पर मजदूरी खर्च होती थी, अब उससे कमाई के अवसर बन रहे हैं।',
      practicalAction:
        'जांचें कि क्या जिला बागवानी विभाग रेशा निकालने की मशीन या कार्यशाला पर सब्सिडी देता है।',
      source: 'ICAR-CIRCOT एवं नवसारी कृषि विश्वविद्यालय',
    },
    {
      id: 'fact-biochar-soil',
      category: 'Agricultural innovation',
      categoryLabel: 'कृषि नवाचार',
      headline: 'सख्त डंठलों से बना बायोचार मिट्टी में पानी रोकता है',
      factText:
        'FAO और CGIAR के शोध से पता चलता है कि कपास या अरहर जैसे सख्त डंठलों से धीमे पायरोलिसिस द्वारा बना बायोचार दशकों तक मिट्टी में टिकता है और रेतीली या कमजोर मिट्टी की जल-धारण क्षमता बढ़ाता है।',
      whyItMatters:
        'सख्त डंठल जल्दी सड़ते नहीं हैं; कम धुएं वाली ड्रम भट्ठियाँ इन्हें टिकाऊ मृदा सुधारक में बदल देती हैं।',
      practicalAction:
        'पिसे हुए बायोचार को सीधे खेत में डालने के बजाय कम्पोस्ट या गोबर की खाद में मिलाकर उपयोग करें।',
      source: 'FAO एवं CGIAR जलवायु-स्मार्ट कृषि स्रोतपुस्तिका',
    },
    {
      id: 'fact-vermicompost-moisture',
      category: 'Waste reduction & environmental impact',
      categoryLabel: 'अपशिष्ट कमी व पर्यावरण प्रभाव',
      headline: 'जैविक मल्चिंग सूखी खेती में मिट्टी की नमी बचाती है',
      factText:
        'FAO संरक्षण कृषि दिशानिर्देशों के खेत परीक्षण दर्शाते हैं कि मिट्टी की सतह पर फसल अवशेष का मल्च रखने से नमी का वाष्पीकरण घटता है, अत्यधिक गर्मी कम होती है और मिट्टी का कटाव रुकता है।',
      whyItMatters:
        'अनियमित मानसून वाले वर्षा-आधारित गाँवों में सतह का मल्च कम लागत वाले सुरक्षा कवच की तरह काम करता है।',
      practicalAction:
        'तेज़ गर्मी से पहले बाग़ के पेड़ों के थालों या सब्ज़ी की क्यारियों के आसपास 4–5 सेमी मोटी कटी पराली बिछाएं।',
      source: 'खाद्य एवं कृषि संगठन (FAO) — संरक्षण कृषि',
    },
    {
      id: 'fact-coconut-coir-pith',
      category: 'Crop & residue facts',
      categoryLabel: 'फसल व अवशेष तथ्य',
      headline: 'नारियल की भूसी का चूरा नर्सरी के लिए कोकोपीट बनता है',
      factText:
        'भारतीय कॉयर बोर्ड के अनुसार, कभी कॉयर मिलों के पास ढेर बनने वाली नारियल भूसी (Coir Pith) को धोकर, बफ़र करके और दबाकर कोकोपीट ब्लॉक बनाए जाते हैं, जिनका नर्सरी और पॉलीहाउस में खूब उपयोग होता है।',
      whyItMatters:
        'कच्चे कॉयर चूरे में टैनिन और लवण होते हैं जो पौधों को नुकसान पहुंचा सकते हैं; सरल प्रोसेसिंग से नियमित नर्सरी मांग मिलती है।',
      practicalAction:
        'बिना धुला कच्चा कॉयर चूरा सीधे पौधों पर न डालें—पहले इसे सूक्ष्मजीव कल्चर या यूरिया के साथ सड़ाकर कम्पोस्ट बनाएं।',
      source: 'कॉयर बोर्ड, MSME मंत्रालय, भारत सरकार',
    },
  ],
};

export function getInspirationOfTheDay(lang: LanguageCode): LocalizedFact {
  return INSPIRATION_BY_LANG[lang] ?? INSPIRATION_BY_LANG.en;
}

export function getRuralFacts(lang: LanguageCode): LocalizedFact[] {
  return FACTS_BY_LANG[lang] ?? FACTS_BY_LANG.en;
}

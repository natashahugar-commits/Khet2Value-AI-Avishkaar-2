export type LanguageCode = 'en' | 'kn' | 'hi';

export type NavSection =
  | 'overview'
  | 'passport'
  | 'profit-lab'
  | 'exchange'
  | 'facts'
  | 'impact'
  | 'business-model';

export interface LanguageConfig {
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
  bcp47: string;
  direction: 'ltr';
}

export type PathwayComplexity = 'Low' | 'Medium' | 'High';

export interface ValuePathway {
  id: string;
  title: string;
  category: string;
  imageUrl?: string;
  suitabilityScore: number; // Conditional score based on material properties & constraints
  suitabilityReason: string;
  whyItSuits: string;
  requiredEquipment: string;
  requiredSkills: string;
  complexity: PathwayComplexity;
  setupCostInr: number;
  processingNotes: string;
  expectedYieldRatio: number; // e.g. 0.45 means 45% usable output weight of input waste
  illustrativePricePerKgInr: number;
  illustrativeCollectionCostInr: number;
  illustrativeProcessingCostInr: number;
  illustrativePackagingCostInr: number;
  safetyAndEnvironment: string;
  localFacilityNote: string;
}

export interface WastePassport {
  id: string;
  batchCode: string;
  createdAt: string;
  isSample: boolean;
  materialName: string;
  quantityKg: number;
  moistureCondition: string;
  location: string;
  district: string;
  state: string;
  availableEquipment: string;
  budgetInr: number;
  preferredScale: string;
  imageUrl?: string;
  aiPowered: boolean;
  visualHypothesis: string;
  characteristicsHypothesis: string;
  uncertaintyNote: string;
  storageAndHandling: string[];
  recommendedNextSteps: string[];
  localOpportunityNote: string;
  pathways: ValuePathway[];
}

export interface ProfitInputs {
  pathwayId?: string;
  pathwayTitle: string;
  materialName: string;
  wasteQuantityKg: number;
  collectionAndTransportInr: number;
  processingAndLabourInr: number;
  equipmentSetupInr: number;
  expectedOutputKg: number;
  sellingPricePerKgInr: number;
  packagingAndOtherInr: number;
}

export interface ProfitScenario {
  label: string;
  assumptionNote: string;
  grossRevenue: number;
  totalCost: number;
  netProfit: number;
  marginPercent: number | null;
}

export interface MarketplaceListing {
  id: string;
  isDemo: boolean;
  listingType: 'Supply' | 'Demand';
  category:
    | 'Agricultural residues'
    | 'Organic waste'
    | 'Compost & soil products'
    | 'Biomass products'
    | 'Other recovered materials';
  material: string;
  quantityKg: number;
  district: string;
  state: string;
  condition: string;
  availability: string;
  indicativePriceInrPerKg: number | null;
  intendedUse: string;
  participantType: string;
  enquiryStatus: 'Open (Demo)' | 'Enquiry Sent' | 'Awaiting Response';
}

export interface MarketplaceEnquiry {
  id: string;
  listingId: string;
  listingTitle: string;
  senderName: string;
  contactInfo: string;
  requestedKg: number;
  message: string;
  createdAt: string;
}

export interface RuralFact {
  id: string;
  category:
    | 'Agricultural innovation'
    | 'Soil health & composting'
    | 'Rural entrepreneurship'
    | 'Circular economy'
    | 'Indian village innovations'
    | 'Waste reduction & environmental impact'
    | 'Women-led & community-led enterprises'
    | 'Crop & residue facts';
  headline: string;
  factText: string;
  whyItMatters: string;
  practicalAction: string;
  source: string;
  sourceUrl?: string;
  isInspirationOnly?: boolean;
}

export interface ChatTranscriptEntry {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  language: LanguageCode;
  timestamp: string;
  modeTag?: 'Live Gemini' | 'Offline Demo Guidance';
}

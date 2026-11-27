import { LanguageCode, LanguageConfig } from '../types';
import { UIStrings } from './types';
import { EN_STRINGS } from './en';
import { KN_STRINGS } from './kn';
import { HI_STRINGS } from './hi';

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  {
    code: 'en',
    nativeLabel: 'English',
    englishLabel: 'English',
    bcp47: 'en-IN',
    direction: 'ltr',
  },
  {
    code: 'kn',
    nativeLabel: 'ಕನ್ನಡ',
    englishLabel: 'Kannada',
    bcp47: 'kn-IN',
    direction: 'ltr',
  },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी',
    englishLabel: 'Hindi',
    bcp47: 'hi-IN',
    direction: 'ltr',
  },
];

export const TRANSLATIONS: Record<LanguageCode, UIStrings> = {
  en: EN_STRINGS,
  kn: KN_STRINGS,
  hi: HI_STRINGS,
};

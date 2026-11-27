import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const ALLOWED_LANGUAGES = ['en', 'kn', 'hi'] as const;
type AllowedLang = (typeof ALLOWED_LANGUAGES)[number];

const LANGUAGE_DIRECTIVES: Record<AllowedLang, string> = {
  en: 'English (simple, respectful, everyday Indian English)',
  kn: 'natural, readable Kannada using Kannada script (ಕನ್ನಡ ಲಿಪಿ) ONLY — do NOT use English transliteration or Latin script for Kannada words',
  hi: 'natural, readable Hindi using Devanagari script (देवनागरी लिपि) ONLY — do NOT use English transliteration or Hinglish',
};

const SERVER_ERRORS: Record<
  AllowedLang,
  {
    aiNotConfigured: string;
    emptyQuestion: string;
    emptyReply: string;
    unreachable: string;
    missingMaterialOrPhoto: string;
    badImageMime: string;
    passportUnreachable: string;
  }
> = {
  en: {
    aiNotConfigured: 'Live Gemini AI is not configured on the server. Using offline guidance mode.',
    emptyQuestion: 'Please enter or speak a question first.',
    emptyReply: 'AI returned an empty response. Please try again.',
    unreachable: 'Unable to reach live AI right now. Continuing with local guidance mode.',
    missingMaterialOrPhoto: 'Please specify a waste material or upload a photograph.',
    badImageMime: 'Unsupported image format. Please upload a JPEG, PNG, or WebP photograph.',
    passportUnreachable: 'Unable to run live AI assessment right now. Using structured local assessment instead.',
  },
  kn: {
    aiNotConfigured: 'ಸರ್ವರ್‌ನಲ್ಲಿ ಲೈವ್ Gemini AI ಸೆಟ್ ಆಗಿಲ್ಲ. ಆಫ್‌ಲೈನ್ ಮಾರ್ಗದರ್ಶನ ಮೋಡ್ ಬಳಸಲಾಗುತ್ತಿದೆ.',
    emptyQuestion: 'ದಯವಿಟ್ಟು ಮೊದಲು ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ.',
    emptyReply: 'AI ನಿಂದ ಖಾಲಿ ಉತ್ತರ ಬಂದಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    unreachable: 'ಈಗ ಲೈವ್ AI ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ಸ್ಥಳೀಯ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಮುಂದುವರಿಯಲಾಗುತ್ತಿದೆ.',
    missingMaterialOrPhoto: 'ದಯವಿಟ್ಟು ತ್ಯಾಜ್ಯದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ ಅಥವಾ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    badImageMime: 'ಬೆಂಬಲವಿಲ್ಲದ ಚಿತ್ರದ ಸ್ವರೂಪ. ದಯವಿಟ್ಟು JPEG, PNG, ಅಥವಾ WebP ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    passportUnreachable: 'ಈಗ ಲೈವ್ AI ವಿಶ್ಲೇಷಣೆ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಬದಲಾಗಿ ರಚನಾತ್ಮಕ ಸ್ಥಳೀಯ ಅಂದಾಜನ್ನು ಬಳಸಲಾಗುತ್ತಿದೆ.',
  },
  hi: {
    aiNotConfigured: 'सर्वर पर लाइव Gemini AI कॉन्फ़िगर नहीं है। ऑफ़लाइन मार्गदर्शन मोड का उपयोग किया जा रहा है।',
    emptyQuestion: 'कृपया पहले अपना सवाल लिखें या बोलें।',
    emptyReply: 'AI से खाली उत्तर मिला है। कृपया पुनः प्रयास करें।',
    unreachable: 'अभी लाइव AI से संपर्क नहीं हो पा रहा है। स्थानीय मार्गदर्शन मोड जारी है।',
    missingMaterialOrPhoto: 'कृपया अपशिष्ट सामग्री का नाम लिखें या फ़ोटो अपलोड करें।',
    badImageMime: 'असमर्थित इमेज फ़ॉर्मैट। कृपया JPEG, PNG या WebP फ़ोटो अपलोड करें।',
    passportUnreachable: 'अभी लाइव AI विश्लेषण संभव नहीं हुआ। इसके बजाय स्थानीय संरचित आकलन दिखाया जा रहा है।',
  },
};

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function parseLang(raw: unknown): AllowedLang {
  return typeof raw === 'string' && ALLOWED_LANGUAGES.includes(raw as AllowedLang)
    ? (raw as AllowedLang)
    : 'en';
}

function sanitizeText(value: unknown, maxLen = 600): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

function sanitizeNumber(value: unknown, fallback = 0, min = 0, max = 10_000_000): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  app.get('/api/health', (_req, res) => {
    const ai = getGeminiClient();
    res.json({
      status: 'ok',
      aiConfigured: Boolean(ai),
    });
  });

  app.post('/api/mitra/chat', async (req, res) => {
    const language = parseLang(req.body?.language);
    const msgs = SERVER_ERRORS[language];

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: msgs.aiNotConfigured,
        aiUnavailable: true,
      });
      return;
    }

    const message = sanitizeText(req.body?.message, 1000);
    const context = sanitizeText(req.body?.context, 1200);

    if (!message) {
      res.status(400).json({ error: msgs.emptyQuestion });
      return;
    }

    const langDirective = LANGUAGE_DIRECTIVES[language];
    const systemInstruction = [
      `You are Mitra AI, the warm, practical rural innovation companion inside Khet2Value AI.`,
      `MANDATORY LANGUAGE RULE: You MUST respond strictly in ${langDirective}.`,
      `Even if the workspace context or user prompt contains words from another language, write your entire response in ${langDirective}.`,
      `Preserve numbers, ₹ currency symbols, and units (kg, %, km) accurately.`,
      `Keep answers concise (3-5 short sentences or clean bullet points) so they are easy to listen to when read aloud.`,
      `Never guarantee profits, never invent verified buyers or fake lab certifications, and clearly label cost/revenue figures as illustrative estimates.`,
    ].join(' ');

    const userPrompt = context
      ? `Current workspace context: ${context}\n\nUser question: ${message}`
      : message;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userPrompt,
        config: {
          systemInstruction,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: msgs.emptyReply,
          aiUnavailable: false,
        });
        return;
      }

      res.json({
        reply,
        language,
        aiPowered: true,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to reach Gemini API';
      console.error('Mitra chat error:', msg);
      res.status(502).json({
        error: msgs.unreachable,
        aiUnavailable: true,
      });
    }
  });

  app.post('/api/passport/analyze', async (req, res) => {
    const language = parseLang(req.body?.language);
    const msgs = SERVER_ERRORS[language];

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: msgs.aiNotConfigured,
        aiUnavailable: true,
      });
      return;
    }

    const material = sanitizeText(req.body?.material, 160);
    const quantityKg = sanitizeNumber(req.body?.quantityKg, 500, 1, 1_000_000);
    const moisture = sanitizeText(req.body?.moisture, 80) || 'Dry (< 15%)';
    const location = sanitizeText(req.body?.location, 140) || 'Rural India';
    const equipment = sanitizeText(req.body?.equipment, 240) || 'Basic farm hand tools';
    const budgetInr = sanitizeNumber(req.body?.budgetInr, 15000, 0, 10_000_000);
    const scale = sanitizeText(req.body?.scale, 80) || 'Micro / Individual Farm';

    const imageBase64 = typeof req.body?.imageBase64 === 'string' ? req.body.imageBase64.trim() : '';
    const imageMimeType = typeof req.body?.imageMimeType === 'string' ? req.body.imageMimeType.trim() : '';

    if (!material && !imageBase64) {
      res.status(400).json({ error: msgs.missingMaterialOrPhoto });
      return;
    }

    if (imageBase64 && !ALLOWED_IMAGE_MIME_TYPES.has(imageMimeType)) {
      res.status(400).json({ error: msgs.badImageMime });
      return;
    }

    const langDirective = LANGUAGE_DIRECTIVES[language];
    const promptText = [
      `Analyze this agricultural/rural waste batch for Khet2Value AI.`,
      `MANDATORY LANGUAGE RULE: Every descriptive text field in the JSON output (identifiedMaterial, visualObservation, characteristicsHypothesis, uncertaintyNote, storageAndHandling, recommendedNextSteps, localOpportunityNote, and each pathway's title, category, suitabilityReason, whyItSuits, requiredEquipment, requiredSkills, processingNotes, safetyAndEnvironment, localFacilityNote) MUST be written in ${langDirective}.`,
      `Keep JSON keys in English exactly as defined in the schema, keep "complexity" strictly one of "Low", "Medium", or "High", and keep numeric fields as plain numbers.`,
      `Reported details: Material="${material || 'Unknown (inspect photo)'}", Quantity=${quantityKg} kg, Moisture="${moisture}", Location="${location}", Available equipment="${equipment}", Budget=₹${budgetInr}, Preferred scale="${scale}".`,
      `Rules:`,
      `1. Clearly distinguish AI visual/contextual hypotheses from verified physical properties. Never claim a photo proves chemical composition, moisture %, or safety.`,
      `2. Recommend 3 realistic value pathways tailored specifically to this material's physical nature, moisture, budget, and equipment.`,
      `3. Provide conservative illustrative financial assumptions in INR (labeled clearly as illustrative estimates, not guarantees).`,
    ].join('\n');

    const contents = imageBase64
      ? {
          parts: [
            {
              inlineData: {
                mimeType: imageMimeType,
                data: imageBase64,
              },
            },
            { text: promptText },
          ],
        }
      : promptText;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              identifiedMaterial: { type: Type.STRING },
              visualObservation: { type: Type.STRING },
              characteristicsHypothesis: { type: Type.STRING },
              uncertaintyNote: { type: Type.STRING },
              storageAndHandling: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              recommendedNextSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              localOpportunityNote: { type: Type.STRING },
              pathways: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    category: { type: Type.STRING },
                    suitabilityScore: { type: Type.INTEGER },
                    suitabilityReason: { type: Type.STRING },
                    whyItSuits: { type: Type.STRING },
                    requiredEquipment: { type: Type.STRING },
                    requiredSkills: { type: Type.STRING },
                    complexity: { type: Type.STRING },
                    setupCostInr: { type: Type.NUMBER },
                    processingNotes: { type: Type.STRING },
                    expectedYieldRatio: { type: Type.NUMBER },
                    illustrativePricePerKgInr: { type: Type.NUMBER },
                    illustrativeCollectionCostInr: { type: Type.NUMBER },
                    illustrativeProcessingCostInr: { type: Type.NUMBER },
                    illustrativePackagingCostInr: { type: Type.NUMBER },
                    safetyAndEnvironment: { type: Type.STRING },
                    localFacilityNote: { type: Type.STRING },
                  },
                },
              },
            },
          },
        },
      });

      const rawJson = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawJson);
      res.json({
        analysis: parsed,
        aiPowered: true,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to analyze waste batch';
      console.error('Waste passport error:', msg);
      res.status(502).json({
        error: msgs.passportUnreachable,
        aiUnavailable: true,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Khet2Value AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

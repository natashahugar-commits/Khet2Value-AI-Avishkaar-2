import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Square,
  Pause,
  Play,
  RotateCcw,
  Send,
  X,
  AlertCircle,
} from 'lucide-react';
import { ChatTranscriptEntry, LanguageCode, NavSection } from '../types';
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from '../i18n/translations';
import { getDemoMitraReply } from '../data/demoAndCatalog';
import {
  getBcp47ForLang,
  getSpeechRecognitionCtor,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  pauseSpeaking,
  resumeSpeaking,
  speakText,
  stopSpeaking,
  SpeechRecognitionInstanceLike,
} from '../utils/speech';

interface MitraDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  aiConfigured: boolean | null;
  activeContextSummary: string;
  transcript: ChatTranscriptEntry[];
  onAddMessage: (entry: ChatTranscriptEntry) => void;
  pendingSpeakText?: string | null;
  onClearPendingSpeak?: () => void;
  onNavigate?: (section: NavSection) => void;
}

type VoiceStatus = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';

export const MitraDrawer: React.FC<MitraDrawerProps> = ({
  isOpen,
  onClose,
  language,
  onLanguageChange,
  aiConfigured,
  activeContextSummary,
  transcript,
  onAddMessage,
  pendingSpeakText,
  onClearPendingSpeak,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];
  const [inputText, setInputText] = useState('');
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);
  const speechSupported = isSpeechRecognitionSupported();
  const ttsSupported = isSpeechSynthesisSupported();

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcript, isOpen]);

  useEffect(() => {
    if (isOpen && pendingSpeakText) {
      handleSpeak(pendingSpeakText, 'external-read');
      onClearPendingSpeak?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, pendingSpeakText]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  const handleSpeak = (text: string, msgId: string) => {
    if (!ttsSupported) {
      setErrorMessage(t.mitra.ttsUnsupported);
      return;
    }
    setIsPaused(false);
    setSpeakingMessageId(msgId);
    speakText(text, language, {
      onStart: () => setVoiceStatus('speaking'),
      onEnd: () => {
        setVoiceStatus('idle');
        setSpeakingMessageId(null);
        setIsPaused(false);
      },
      onError: () => {
        setVoiceStatus('idle');
        setSpeakingMessageId(null);
        setIsPaused(false);
      },
    });
  };

  const handleStopSpeaking = () => {
    stopSpeaking();
    setVoiceStatus('idle');
    setSpeakingMessageId(null);
    setIsPaused(false);
  };

  const handleTogglePause = () => {
    if (!ttsSupported) return;
    if (isPaused) {
      resumeSpeaking();
      setIsPaused(false);
    } else {
      pauseSpeaking();
      setIsPaused(true);
    }
  };

  const sendQuestion = async (rawQuestion: string) => {
    const cleaned = rawQuestion.trim();
    if (!cleaned) return;

    setErrorMessage(null);
    setInputText('');

    const userEntry: ChatTranscriptEntry = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: cleaned,
      language,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    onAddMessage(userEntry);
    setVoiceStatus('processing');

    try {
      const res = await fetch('/api/mitra/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: cleaned,
          language,
          context: activeContextSummary,
        }),
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        const replyId = `assistant-${Date.now()}`;
        const assistantEntry: ChatTranscriptEntry = {
          id: replyId,
          role: 'assistant',
          text: data.reply,
          language,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          modeTag: 'Live Gemini',
        };
        onAddMessage(assistantEntry);
        setVoiceStatus('idle');
        if (ttsSupported) {
          handleSpeak(data.reply, replyId);
        }
        return;
      }

      const fallbackText = getDemoMitraReply(cleaned, language);
      const replyId = `assistant-${Date.now()}`;
      onAddMessage({
        id: replyId,
        role: 'assistant',
        text: fallbackText,
        language,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modeTag: 'Offline Demo Guidance',
      });
      if (data.error) {
        setErrorMessage(data.error);
      }
      setVoiceStatus('idle');
      if (ttsSupported) {
        handleSpeak(fallbackText, replyId);
      }
    } catch {
      const fallbackText = getDemoMitraReply(cleaned, language);
      const replyId = `assistant-${Date.now()}`;
      onAddMessage({
        id: replyId,
        role: 'assistant',
        text: fallbackText,
        language,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modeTag: 'Offline Demo Guidance',
      });
      setErrorMessage(t.mitra.networkErrorFallback);
      setVoiceStatus('idle');
    }
  };

  const handleToggleListening = () => {
    if (voiceStatus === 'listening') {
      recognitionRef.current?.stop();
      setVoiceStatus('idle');
      return;
    }

    const RecognitionCtor = getSpeechRecognitionCtor();
    if (!RecognitionCtor) {
      setVoiceStatus('error');
      setErrorMessage(t.mitra.unsupportedSpeech);
      return;
    }

    stopSpeaking();
    setErrorMessage(null);

    try {
      const recognition = new RecognitionCtor();
      recognition.lang = getBcp47ForLang(language);
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      let heardTranscript = false;

      recognition.onresult = (event) => {
        const spoken = event.results?.[0]?.[0]?.transcript?.trim();
        if (spoken) {
          heardTranscript = true;
          setVoiceStatus('idle');
          sendQuestion(spoken);
        }
      };

      recognition.onerror = (event) => {
        setVoiceStatus('error');
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setErrorMessage(t.mitra.micDeniedError);
        } else if (event.error === 'no-speech') {
          setErrorMessage(t.mitra.noSpeechError);
        } else {
          setErrorMessage(`${t.mitra.speechFailedPrefix} (${event.error}).`);
        }
      };

      recognition.onend = () => {
        if (!heardTranscript) {
          setVoiceStatus((prev) => (prev === 'listening' ? 'idle' : prev));
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
      setVoiceStatus('listening');
    } catch {
      setVoiceStatus('error');
      setErrorMessage(t.mitra.unsupportedSpeech);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.mitra.title}
    >
      <div className="w-full max-w-xl h-full bg-[#F8F6F1] dark:bg-[#0F1A14] text-[#17231B] dark:text-[#ECF2EC] border-l border-[#17231B]/12 dark:border-white/12 flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#17231B]/10 dark:border-white/10 flex items-center justify-between gap-4 bg-white dark:bg-[#142119]">
          <div className="min-w-0">
            <h2 className="font-display text-lg font-bold truncate">{t.mitra.title}</h2>
            <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2] truncate">{t.mitra.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.mitra.closeAria}
            className="p-2 min-h-[40px] min-w-[40px] rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language & Status Bar */}
        <div className="px-5 py-3 border-b border-[#17231B]/8 dark:border-white/8 bg-[#F2EFE7] dark:bg-[#121E17] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center p-0.5 rounded-md bg-white dark:bg-[#1B2C22] border border-[#17231B]/10 dark:border-white/10">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => onLanguageChange(lang.code)}
                className={`px-3 py-1.5 min-h-[34px] rounded text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  language === lang.code
                    ? 'bg-[#1B4D3E] text-white dark:bg-[#2A6F59]'
                    : 'text-[#4A5A4F] dark:text-[#9CB0A2] hover:text-[#17231B] dark:hover:text-white'
                }`}
              >
                {lang.nativeLabel}
              </button>
            ))}
          </div>

          <span className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2]">
            {aiConfigured === true
              ? t.mitra.aiStatusConnected
              : aiConfigured === false
              ? t.mitra.aiStatusOffline
              : t.mitra.aiStatusChecking}
          </span>
        </div>

        {/* Transparent Offline / Fallback or Error Banner */}
        {aiConfigured === false && (
          <div className="px-5 py-2.5 bg-[#D49A2A]/15 border-b border-[#D49A2A]/25 text-xs text-[#7D5005] dark:text-[#F4CB73] flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.mitra.demoFallbackBanner}</span>
          </div>
        )}

        {errorMessage && (
          <div className="px-5 py-2.5 bg-[#B85335]/12 border-b border-[#B85335]/25 text-xs text-[#8F351B] dark:text-[#F09A81] flex items-start justify-between gap-2">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              className="text-xs underline shrink-0 cursor-pointer"
            >
              {t.cta.dismiss}
            </button>
          </div>
        )}

        {/* Voice Control Deck */}
        <div className="px-5 py-4 border-b border-[#17231B]/10 dark:border-white/10 bg-white dark:bg-[#142119] flex flex-col items-center gap-3">
          <div className="flex items-center gap-3 w-full justify-center">
            <button
              type="button"
              onClick={handleToggleListening}
              disabled={voiceStatus === 'processing'}
              className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[48px] rounded-xl font-semibold text-sm transition-transform active:scale-[0.98] cursor-pointer ${
                voiceStatus === 'listening'
                  ? 'bg-[#B85335] text-white'
                  : 'bg-[#1B4D3E] hover:bg-[#153D31] dark:bg-[#2A6F59] dark:hover:bg-[#33856B] text-white'
              } disabled:opacity-60`}
            >
              {voiceStatus === 'listening' ? (
                <>
                  <MicOff className="w-5 h-5" aria-hidden="true" />
                  <span>{t.mitra.micListening}</span>
                </>
              ) : voiceStatus === 'processing' ? (
                <span>{t.mitra.micProcessing}</span>
              ) : (
                <>
                  <Mic className="w-5 h-5" aria-hidden="true" />
                  <span>{t.mitra.micStart}</span>
                </>
              )}
            </button>

            {voiceStatus === 'speaking' && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleTogglePause}
                  aria-label={isPaused ? t.mitra.resumeReadingAria : t.mitra.pauseReadingAria}
                  className="p-3 min-h-[44px] min-w-[44px] rounded-lg border border-[#17231B]/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                >
                  {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={handleStopSpeaking}
                  aria-label={t.cta.stopSpeaking}
                  className="p-3 min-h-[44px] min-w-[44px] rounded-lg border border-[#B85335]/35 text-[#B85335] hover:bg-[#B85335]/10 cursor-pointer"
                >
                  <Square className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {voiceStatus === 'listening' && (
            <div className="flex items-center justify-center gap-1 h-7" aria-hidden="true">
              {[0.35, 0.7, 1, 0.55, 0.9, 0.45, 0.85, 0.6, 0.95, 0.4].map((scale, idx) => (
                <span
                  key={idx}
                  className="w-1 rounded-full bg-[#1B4D3E] dark:bg-[#A3D9B1] animate-pulse"
                  style={{
                    height: `${Math.round(scale * 24)}px`,
                    animationDelay: `${idx * 80}ms`,
                  }}
                />
              ))}
            </div>
          )}

          {!speechSupported && (
            <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2] text-center">
              {t.mitra.unsupportedSpeech}
            </p>
          )}
        </div>

        {/* Transcript History */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {transcript.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2] max-w-sm mx-auto">
                {t.mitra.emptyTranscript}
              </p>
            </div>
          ) : (
            transcript.map((entry) => {
              const isAssistant = entry.role === 'assistant';
              const isCurrentlySpeaking = speakingMessageId === entry.id && voiceStatus === 'speaking';
              const localizedModeTag =
                entry.modeTag === 'Live Gemini'
                  ? t.mitra.modeLive
                  : entry.modeTag === 'Offline Demo Guidance'
                  ? t.mitra.modeOffline
                  : undefined;

              return (
                <div
                  key={entry.id}
                  className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-xl px-4 py-3 text-sm leading-relaxed border ${
                      isAssistant
                        ? 'bg-white dark:bg-[#17261D] border-[#17231B]/10 dark:border-white/10 text-[#17231B] dark:text-[#ECF2EC]'
                        : 'bg-[#1B4D3E] dark:bg-[#2A6F59] border-transparent text-white'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{entry.text}</p>
                  </div>

                  <div className="mt-1.5 flex items-center gap-2 text-xs text-[#6B7A70] dark:text-[#9CB0A2]">
                    <span>{isAssistant ? t.mitra.speakerAssistant : t.mitra.speakerUser}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{entry.timestamp}</span>
                    {localizedModeTag && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{localizedModeTag}</span>
                      </>
                    )}
                    {isAssistant && ttsSupported && (
                      <>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() =>
                            isCurrentlySpeaking
                              ? handleStopSpeaking()
                              : handleSpeak(entry.text, entry.id)
                          }
                          className="inline-flex items-center gap-1 text-[#1B4D3E] dark:text-[#A3D9B1] font-medium hover:underline cursor-pointer"
                        >
                          {isCurrentlySpeaking ? (
                            <>
                              <Square className="w-3 h-3" />
                              <span>{t.cta.stopSpeaking}</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>{t.cta.readAloud}</span>
                            </>
                          )}
                        </button>
                        {!isCurrentlySpeaking && (
                          <button
                            type="button"
                            onClick={() => handleSpeak(entry.text, entry.id)}
                            aria-label={t.mitra.repeatAnswerAria}
                            title={t.mitra.repeatAnswerAria}
                            className="inline-flex items-center gap-1 text-[#6B7A70] dark:text-[#9CB0A2] hover:text-[#17231B] dark:hover:text-white cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })
          )}
          <div ref={transcriptEndRef} />
        </div>

        {/* Quick Voice Suggestions + Quick Navigation */}
        <div className="px-5 py-3 border-t border-[#17231B]/8 dark:border-white/8 bg-[#F2EFE7]/75 dark:bg-[#121E17]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[#4A5A4F] dark:text-[#9CB0A2]">
              {t.mitra.quickPromptsLabel}
            </span>
            {onNavigate && (
              <button
                type="button"
                onClick={() => {
                  onNavigate('profit-lab');
                  onClose();
                }}
                className="text-xs font-semibold text-[#1B4D3E] dark:text-[#A3D9B1] hover:underline cursor-pointer"
              >
                {t.mitra.openProfitLab}
              </button>
            )}
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {t.mitra.quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendQuestion(prompt)}
                className="px-3 py-1.5 min-h-[34px] rounded-lg bg-white dark:bg-[#1A2B21] border border-[#17231B]/12 dark:border-white/12 text-xs text-[#17231B] dark:text-[#ECF2EC] hover:border-[#1B4D3E] dark:hover:border-[#A3D9B1] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Text Input Alternative */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(inputText);
          }}
          className="px-5 py-3.5 border-t border-[#17231B]/10 dark:border-white/10 bg-white dark:bg-[#142119] flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t.mitra.inputPlaceholder}
            aria-label={t.mitra.inputPlaceholder}
            className="flex-1 min-w-0 px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm focus:outline-2 focus:outline-[#1B4D3E]"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || voiceStatus === 'processing'}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#1B4D3E] hover:bg-[#153D31] dark:bg-[#2A6F59] text-white text-sm font-medium whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer transition-colors"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{t.mitra.send}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

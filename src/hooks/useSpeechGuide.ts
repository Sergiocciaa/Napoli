import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GuideItem, PlaybackSpeed } from '../types/guide';

export interface SpeechGuideState {
  activeItem: GuideItem | null;
  isPlaying: boolean;
  isPaused: boolean;
  speed: PlaybackSpeed;
  activeSentenceIndex: number;
  sentences: string[];
  speechSupported: boolean;
  selectedVoiceName: string | null;
  activeQueueId: string | null;
  queuePosition: number;
  queueLength: number;
  playItem: (item: GuideItem) => void;
  playQueue: (items: GuideItem[], queueId: string) => void;
  togglePlayPause: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  changeSpeed: (newSpeed: PlaybackSpeed) => void;
}

const PREFERRED_ITALIAN_VOICES = [
  'google italiano',
  'alice',
  'federica',
  'paola',
  'luca',
  'silvia',
  'elsa',
  'cosimo',
  'siri',
  'natural',
];

function splitSentences(text: string): string[] {
  const parts = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text];
}

function pickBestItalianVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const italianVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith('it')
  );
  if (italianVoices.length === 0) return null;

  // Prefer exact it-IT and high-quality local/natural voices
  const scored = italianVoices.map((voice) => {
    const nameLower = voice.name.toLowerCase();
    let score = 0;
    if (voice.lang.toLowerCase() === 'it-it') score += 20;
    if (!voice.localService) score += 8; // cloud/Google neural voices often sound smoother
    PREFERRED_ITALIAN_VOICES.forEach((kw, idx) => {
      if (nameLower.includes(kw)) {
        score += 30 - idx * 2;
      }
    });
    if (nameLower.includes('enhanced') || nameLower.includes('premium') || nameLower.includes('online')) {
      score += 15;
    }
    return { voice, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.voice ?? italianVoices[0];
}

export function useSpeechGuide(): SpeechGuideState {
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const [activeItem, setActiveItem] = useState<GuideItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1);
  const [activeSentenceIndex, setActiveSentenceIndex] = useState(0);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string | null>(null);
  const [activeQueueId, setActiveQueueId] = useState<string | null>(null);
  const [queuePosition, setQueuePosition] = useState(0);
  const [queueLength, setQueueLength] = useState(0);

  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const playTokenRef = useRef<number>(0);
  const keepAliveTimerRef = useRef<number | null>(null);
  const activeItemRef = useRef<GuideItem | null>(null);
  const speedRef = useRef<PlaybackSpeed>(1);
  const queueItemsRef = useRef<GuideItem[]>([]);
  const queueIndexRef = useRef<number>(0);
  const queueIdRef = useRef<string | null>(null);

  activeItemRef.current = activeItem;
  speedRef.current = speed;

  const sentences = useMemo(() => {
    if (!activeItem) return [];
    return splitSentences(activeItem.audioScript);
  }, [activeItem]);

  const clearKeepAlive = useCallback(() => {
    if (keepAliveTimerRef.current !== null) {
      window.clearInterval(keepAliveTimerRef.current);
      keepAliveTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!speechSupported) return;

    const synth = window.speechSynthesis;
    const loadVoices = () => {
      try {
        const list = synth.getVoices();
        voicesRef.current = list;
        const best = pickBestItalianVoice(list);
        if (best) {
          setSelectedVoiceName(best.name);
        }
      } catch {
        // Ignore restricted WebView speechSynthesis errors
      }
    };

    loadVoices();
    try {
      synth.addEventListener?.('voiceschanged', loadVoices);
    } catch {
      // Ignore if addEventListener is unavailable
    }

    return () => {
      clearKeepAlive();
      try {
        synth.cancel();
        synth.removeEventListener?.('voiceschanged', loadVoices);
      } catch {
        // Ignore cleanup errors
      }
    };
  }, [speechSupported, clearKeepAlive]);

  const speakSentenceAt = useCallback(
    (item: GuideItem, sentenceList: string[], index: number, rate: PlaybackSpeed, token: number) => {
      if (!speechSupported) return;
      if (token !== playTokenRef.current) return;

      if (index >= sentenceList.length) {
        const queued = queueItemsRef.current;
        const nextIdx = queueIndexRef.current + 1;
        if (queued.length > 0 && nextIdx < queued.length) {
          const nextItem = queued[nextIdx];
          queueIndexRef.current = nextIdx;
          setQueuePosition(nextIdx + 1);
          const nextSentences = splitSentences(nextItem.audioScript);
          setActiveItem(nextItem);
          setIsPlaying(true);
          setIsPaused(false);
          setActiveSentenceIndex(0);
          window.setTimeout(() => {
            if (token !== playTokenRef.current) return;
            speakSentenceAt(nextItem, nextSentences, 0, speedRef.current, token);
          }, 500);
          return;
        }

        clearKeepAlive();
        queueItemsRef.current = [];
        queueIndexRef.current = 0;
        queueIdRef.current = null;
        setActiveQueueId(null);
        setQueuePosition(0);
        setQueueLength(0);
        setIsPlaying(false);
        setIsPaused(false);
        setActiveSentenceIndex(0);
        return;
      }

      setActiveSentenceIndex(index);

      const utterance = new SpeechSynthesisUtterance(sentenceList[index]);
      utterance.lang = 'it-IT';
      utterance.rate = rate;
      utterance.pitch = 1;

      const bestVoice = pickBestItalianVoice(
        voicesRef.current.length > 0
          ? voicesRef.current
          : window.speechSynthesis.getVoices()
      );
      if (bestVoice) {
        utterance.voice = bestVoice;
        setSelectedVoiceName(bestVoice.name);
      }

      utterance.onend = () => {
        if (token !== playTokenRef.current) return;
        speakSentenceAt(item, sentenceList, index + 1, speedRef.current, token);
      };

      utterance.onerror = (event) => {
        if (token !== playTokenRef.current) return;
        if (event.error === 'interrupted' || event.error === 'canceled') {
          return;
        }
        clearKeepAlive();
        setIsPlaying(false);
        setIsPaused(false);
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [speechSupported, clearKeepAlive]
  );

  const startSpeaking = useCallback(
    (item: GuideItem, startIdx: number, rate: PlaybackSpeed) => {
      const token = ++playTokenRef.current;
      const list = splitSentences(item.audioScript);

      setActiveItem(item);
      setIsPlaying(true);
      setIsPaused(false);
      setActiveSentenceIndex(startIdx);

      if (!speechSupported) {
        return;
      }

      clearKeepAlive();
      window.speechSynthesis.cancel();

      // Chrome/WebKit keepalive guard for long TTS sessions
      keepAliveTimerRef.current = window.setInterval(() => {
        if (
          window.speechSynthesis.speaking &&
          !window.speechSynthesis.paused
        ) {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        }
      }, 10000);

      // Small delay ensures previous utterance cancellation settles cleanly
      window.setTimeout(() => {
        if (token !== playTokenRef.current) return;
        speakSentenceAt(item, list, startIdx, rate, token);
      }, 60);
    },
    [speechSupported, clearKeepAlive, speakSentenceAt]
  );

  const clearQueueState = useCallback(() => {
    queueItemsRef.current = [];
    queueIndexRef.current = 0;
    queueIdRef.current = null;
    setActiveQueueId(null);
    setQueuePosition(0);
    setQueueLength(0);
  }, []);

  const playItem = useCallback(
    (item: GuideItem) => {
      // If clicking the currently playing item's card photo, toggle pause/resume smoothly
      if (activeItemRef.current?.id === item.id && (isPlaying || isPaused)) {
        if (isPaused) {
          if (speechSupported) {
            window.speechSynthesis.resume();
          }
          setIsPaused(false);
          setIsPlaying(true);
        } else {
          if (speechSupported) {
            window.speechSynthesis.pause();
          }
          setIsPaused(true);
          setIsPlaying(false);
        }
        return;
      }

      clearQueueState();
      startSpeaking(item, 0, speedRef.current);
    },
    [isPlaying, isPaused, speechSupported, startSpeaking, clearQueueState]
  );

  const playQueue = useCallback(
    (items: GuideItem[], queueId: string) => {
      if (items.length === 0) return;

      if (queueIdRef.current === queueId && (isPlaying || isPaused)) {
        if (isPaused) {
          if (speechSupported) {
            window.speechSynthesis.resume();
          }
          setIsPaused(false);
          setIsPlaying(true);
        } else {
          if (speechSupported) {
            window.speechSynthesis.pause();
          }
          setIsPaused(true);
          setIsPlaying(false);
        }
        return;
      }

      queueItemsRef.current = items;
      queueIndexRef.current = 0;
      queueIdRef.current = queueId;
      setActiveQueueId(queueId);
      setQueuePosition(1);
      setQueueLength(items.length);
      startSpeaking(items[0], 0, speedRef.current);
    },
    [isPlaying, isPaused, speechSupported, startSpeaking]
  );

  const pause = useCallback(() => {
    if (!activeItemRef.current) return;
    if (speechSupported && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
    }
    setIsPaused(true);
    setIsPlaying(false);
  }, [speechSupported]);

  const resume = useCallback(() => {
    if (!activeItemRef.current) return;
    if (speechSupported) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
        setIsPlaying(true);
      } else {
        // Fallback if browser dropped paused queue
        startSpeaking(activeItemRef.current, activeSentenceIndex, speedRef.current);
      }
    } else {
      setIsPaused(false);
      setIsPlaying(true);
    }
  }, [speechSupported, activeSentenceIndex, startSpeaking]);

  const togglePlayPause = useCallback(() => {
    if (!activeItemRef.current) return;
    if (isPlaying && !isPaused) {
      pause();
    } else {
      resume();
    }
  }, [isPlaying, isPaused, pause, resume]);

  const stop = useCallback(() => {
    playTokenRef.current += 1;
    clearKeepAlive();
    clearQueueState();
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setActiveItem(null);
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSentenceIndex(0);
  }, [speechSupported, clearKeepAlive, clearQueueState]);

  const changeSpeed = useCallback(
    (newSpeed: PlaybackSpeed) => {
      setSpeed(newSpeed);
      speedRef.current = newSpeed;
      if (activeItemRef.current && (isPlaying || isPaused)) {
        const currentIdx = activeSentenceIndex;
        const currentItem = activeItemRef.current;
        if (isPlaying) {
          startSpeaking(currentItem, currentIdx, newSpeed);
        }
      }
    },
    [isPlaying, isPaused, activeSentenceIndex, startSpeaking]
  );

  return {
    activeItem,
    isPlaying,
    isPaused,
    speed,
    activeSentenceIndex,
    sentences,
    speechSupported,
    selectedVoiceName,
    activeQueueId,
    queuePosition,
    queueLength,
    playItem,
    playQueue,
    togglePlayPause,
    pause,
    resume,
    stop,
    changeSpeed,
  };
}

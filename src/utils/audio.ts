import { AUDIO_MANIFEST } from '../data/audioManifest';

type Listener = (activeId: string | null) => void;

let currentAudio: HTMLAudioElement | null = null;
let currentActiveId: string | null = null;
const listeners = new Set<Listener>();

function notify() {
  for (const listener of listeners) {
    listener(currentActiveId);
  }
}

export function subscribeAudioState(listener: Listener): () => void {
  listeners.add(listener);
  listener(currentActiveId);
  return () => {
    listeners.delete(listener);
  };
}

export function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (currentActiveId !== null) {
    currentActiveId = null;
    notify();
  }
}

function speakFallback(arabicFallbackText?: string) {
  if (!arabicFallbackText || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    currentActiveId = null;
    notify();
    return;
  }
  try {
    const utterance = new SpeechSynthesisUtterance(arabicFallbackText);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.85;
    utterance.onend = () => {
      currentActiveId = null;
      notify();
    };
    utterance.onerror = () => {
      currentActiveId = null;
      notify();
    };
    window.speechSynthesis.speak(utterance);
  } catch {
    currentActiveId = null;
    notify();
  }
}

export async function playAudio(audioId: string, arabicFallbackText?: string): Promise<void> {
  if (!audioId) return;

  // Jika tombol yang sama ditekan saat sedang diputar, hentikan
  if (currentActiveId === audioId) {
    stopAudio();
    return;
  }

  stopAudio();

  const src = AUDIO_MANIFEST[audioId] || `./audio/${audioId}.mp3`;
  currentActiveId = audioId;
  notify();

  try {
    const audio = new Audio(src);
    audio.preload = 'auto';
    currentAudio = audio;

    audio.addEventListener('ended', () => {
      if (currentAudio === audio) {
        currentAudio = null;
        currentActiveId = null;
        notify();
      }
    });

    audio.addEventListener('error', () => {
      if (currentAudio === audio) {
        currentAudio = null;
        speakFallback(arabicFallbackText);
      }
    });

    await audio.play();
  } catch {
    currentAudio = null;
    speakFallback(arabicFallbackText);
  }
}

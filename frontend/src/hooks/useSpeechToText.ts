import { useEffect, useRef, useState, useCallback } from "react";

// Types for Web Speech API (not in standard DOM lib)
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognition;

function getSpeechRecognition(): SpeechRecognitionConstructor | null {
  const w = window as unknown as Record<string, unknown>;
  const SR = (w.SpeechRecognition ?? w.webkitSpeechRecognition) as SpeechRecognitionConstructor | null;
  
  const speechKeys = Object.keys(w).filter(k => k.includes("Speech") || k.includes("speech"));
  console.log("🎤 Speech Recognition Debug:", {
    hasSpeechRecognition: !!w.SpeechRecognition,
    hasWebkitSpeechRecognition: !!w.webkitSpeechRecognition,
    found: !!SR,
    windowKeys: speechKeys,
    allWindowKeys: Object.keys(w).slice(0, 50), // Premier 50 pour voir
    userAgent: navigator.userAgent,
  });
  
  return SR;
}

interface UseSpeechToTextOptions {
  lang?: string;
  onResult: (transcript: string, isFinal: boolean) => void;
}

export function useSpeechToText({ lang = "fr-FR", onResult }: UseSpeechToTextOptions) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported] = useState(() => getSpeechRecognition() !== null);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
    setError(null);
  }, []);

  const start = useCallback(() => {
    const SR = getSpeechRecognition();
    if (!SR) {
      setError("La reconnaissance vocale n'est pas supportée par votre navigateur");
      return;
    }

    // Stop any existing instance
    recognitionRef.current?.abort();

    const recognition = new SR();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = lang;

    recognition.onstart = () => {
      setError(null);
      setIsListening(true);
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        onResultRef.current(result[0].transcript, result.isFinal);
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      const errorCode = event.error;
      let errorMessage = "Erreur de reconnaissance vocale";
      
      switch (errorCode) {
        case "no-speech":
          errorMessage = "Aucun son détecté. Veuillez réessayer.";
          break;
        case "network":
          errorMessage = "Erreur réseau. Vérifiez votre connexion Internet.";
          break;
        case "not-allowed":
          errorMessage = "L'accès au microphone a été refusé. Vérifiez les permissions du navigateur.";
          break;
        case "permission-denied":
          errorMessage = "Permission du microphone refusée.";
          break;
        default:
          errorMessage = `Erreur: ${errorCode}`;
      }
      
      console.error("Speech recognition error:", errorCode);
      setError(errorMessage);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      setError("Impossible de démarrer la reconnaissance vocale");
      console.error("Error starting speech recognition:", err);
      setIsListening(false);
    }
  }, [lang]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  return { isListening, isSupported, start, stop, error };
}

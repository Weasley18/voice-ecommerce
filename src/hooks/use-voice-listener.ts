import { useCallback, useEffect, useRef } from 'react';
import { useVoiceStore } from '@/store';
import { VoiceCommandProcessor } from '@/lib/voice-processor';
import { VoiceCommand } from '@/types';

interface VoiceListenerProps {
  onCommand: (command: VoiceCommand) => void;
  currentPage: string;
  context?: Record<string, unknown>;
}

export const useVoiceListener = ({ onCommand, currentPage, context }: VoiceListenerProps) => {
  const {
    voiceState,
    setListening,
    setProcessing,
    setError,
    setLastCommand,
    updateVoiceState
  } = useVoiceStore();

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const processorRef = useRef<VoiceCommandProcessor>(new VoiceCommandProcessor());

  const startListening = useCallback(() => {
    if (!voiceState.isSupported) {
      setError('Speech recognition is not supported in this browser');
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setListening(true);
      setError(null);
    };

    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      setLastCommand(transcript);
      setListening(false);
      setProcessing(true);

      try {
        const command = await processorRef.current.processCommand(transcript, currentPage, context);
        onCommand(command);
      } catch (error) {
        console.error('Error processing voice command:', error);
        setError('Failed to process command');
      } finally {
        setProcessing(false);
      }
    };

    recognition.onerror = (event) => {
      setListening(false);
      setProcessing(false);
      setError(`Speech recognition error: ${event.error}`);
    };

    recognition.onend = () => {
      setListening(false);
      if (voiceState.isProcessing) {
        setProcessing(false);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [voiceState.isSupported, voiceState.isProcessing, onCommand, currentPage, context, setListening, setProcessing, setError, setLastCommand]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
    setListening(false);
    setProcessing(false);
  }, [setListening, setProcessing]);

  const toggleListening = useCallback(() => {
    if (voiceState.isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [voiceState.isListening, startListening, stopListening]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  // Initialize voice support detection
  useEffect(() => {
    const isSupported = typeof window !== 'undefined' && 
      ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
    
    updateVoiceState({ isSupported });
  }, [updateVoiceState]);

  return {
    startListening,
    stopListening,
    toggleListening,
    voiceState
  };
};
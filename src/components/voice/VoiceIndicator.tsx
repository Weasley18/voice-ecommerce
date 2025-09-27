'use client';

import { useEffect } from 'react';
import { Mic, MicOff, Loader2, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useVoiceStore } from '@/store';
import { cn } from '@/lib/utils';

interface VoiceIndicatorProps {
  onToggleListening: () => void;
  className?: string;
}

export function VoiceIndicator({ onToggleListening, className }: VoiceIndicatorProps) {
  const { voiceState, updateVoiceState } = useVoiceStore();

  // Detect voice support on client side after hydration
  useEffect(() => {
    const isSupported = typeof window !== 'undefined' && 'webkitSpeechRecognition' in window;
    updateVoiceState({ isSupported });
  }, [updateVoiceState]);

  if (!voiceState.isSupported) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Button variant="outline" disabled>
          <MicOff className="h-4 w-4" />
          Voice Not Supported
        </Button>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button
        variant={voiceState.isListening ? "destructive" : "default"}
        onClick={onToggleListening}
        disabled={voiceState.isProcessing}
        className={cn(
          "relative",
          voiceState.isListening && "animate-pulse"
        )}
      >
        {voiceState.isProcessing ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : voiceState.isListening ? (
          <Volume2 className="h-4 w-4" />
        ) : (
          <Mic className="h-4 w-4" />
        )}
        
        {voiceState.isListening ? "Listening..." : "Voice Command"}
        
        {voiceState.isListening && (
          <div className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full animate-ping" />
        )}
      </Button>

      {voiceState.isProcessing && (
        <Badge variant="secondary" className="animate-pulse">
          Processing...
        </Badge>
      )}

      {voiceState.lastCommand && !voiceState.isListening && !voiceState.isProcessing && (
        <Badge variant="outline" className="max-w-xs truncate">
          &ldquo;{voiceState.lastCommand}&rdquo;
        </Badge>
      )}

      {voiceState.error && (
        <Badge variant="destructive" className="max-w-xs truncate">
          {voiceState.error}
        </Badge>
      )}
    </div>
  );
}
import { useState, useCallback, useRef, useEffect } from 'react';
import { getElevenLabsApiKey } from '../services/apiKeyService';

const ELEVENLABS_VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Rachel

export const useTTS = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const speak = useCallback(async (text: string) => {
    if (isSpeaking && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsSpeaking(false);
      return;
    }
    
    const apiKey = getElevenLabsApiKey();
    if (!apiKey) {
        alert('ElevenLabs API Key not set. Please add it in the settings menu (cog icon in the header).');
        return;
    }

    setIsSpeaking(true);

    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': apiKey,
          'Accept': 'audio/mpeg',
        },
        body: JSON.stringify({ text, model_id: 'eleven_monolingual_v1' }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`ElevenLabs API Error: ${response.status} - ${errorText}`);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      
      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.play();
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred during TTS.";
      console.error(errorMessage);
      alert(`Could not play audio. ${errorMessage}`);
      setIsSpeaking(false);
    }
  }, [isSpeaking]);

  const cancel = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsSpeaking(false);
    }
  }, []);

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const handleEnd = () => setIsSpeaking(false);
    const handleError = () => {
        console.error("Failed to play audio.");
        setIsSpeaking(false);
    };

    audio.addEventListener('ended', handleEnd);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('ended', handleEnd);
      audio.removeEventListener('error', handleError);
      if (audio.src && audio.src.startsWith('blob:')) {
        URL.revokeObjectURL(audio.src);
      }
    };
  }, []);

  return { speak, cancel, isSpeaking };
};
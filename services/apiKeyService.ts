const ELEVENLABS_KEY = 'elevenlabs_api_key';

export const saveElevenLabsApiKey = (apiKey: string): void => {
  try {
    localStorage.setItem(ELEVENLABS_KEY, apiKey);
  } catch (error) {
    console.error("Could not save ElevenLabs API key:", error);
  }
};

export const getElevenLabsApiKey = (): string | null => {
  try {
    return localStorage.getItem(ELEVENLABS_KEY);
  } catch (error) {
    console.error("Could not retrieve ElevenLabs API key:", error);
    return null;
  }
};

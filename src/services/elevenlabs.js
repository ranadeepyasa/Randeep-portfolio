/**
 * ElevenLabs Integration Service
 * Generates natural young professional male speech using ElevenLabs API
 * Voice ID: "pNInz6obpgDQGcFmaJgB" (Adam - confident, friendly young male) or "ErXwobaYiN019PkySvjV" (Antoni)
 */

export const ELEVENLABS_CONFIG = {
  voiceId: "pNInz6obpgDQGcFmaJgB", // Adam
  modelId: "eleven_turbo_v2_5",
  stability: 0.65,
  similarityBoost: 0.75,
  style: 0.15,
};

export async function generateElevenLabsVoice(text, apiKey = null) {
  const key = apiKey || import.meta.env.VITE_ELEVENLABS_API_KEY;
  if (!key) {
    console.info("No ElevenLabs API key found in VITE_ELEVENLABS_API_KEY. Using bundled high-fidelity neural audio.");
    return null;
  }

  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_CONFIG.voiceId}`, {
      method: "POST",
      headers: {
        "Accept": "audio/mpeg",
        "Content-Type": "application/json",
        "xi-api-key": key,
      },
      body: JSON.stringify({
        text: text,
        model_id: ELEVENLABS_CONFIG.modelId,
        voice_settings: {
          stability: ELEVENLABS_CONFIG.stability,
          similarity_boost: ELEVENLABS_CONFIG.similarityBoost,
          style: ELEVENLABS_CONFIG.style,
          use_speaker_boost: true
        }
      })
    });

    if (!response.ok) {
      throw new Error(`ElevenLabs API error: ${response.status} ${response.statusText}`);
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("ElevenLabs generation failed:", error);
    return null;
  }
}

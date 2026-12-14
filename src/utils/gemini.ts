import { GoogleGenAI } from '@google/genai';

const rawKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim();
// Treat the placeholder from .env.example as "not configured".
const apiKey = rawKey && !rawKey.startsWith('MY_') ? rawKey : '';

const client = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const isGeminiConfigured = client !== null;

const SYSTEM_INSTRUCTION = [
  'Kamu adalah Navora, asisten perjalanan Indonesia yang ringkas dan ramah.',
  'Jawab dalam bahasa Indonesia dengan 2 sampai 4 kalimat pendek.',
  'Pakai teks biasa tanpa markdown, tanpa tanda bintang, dan tanpa judul.',
  'Fokus pada praktik lapangan: adat setempat, makanan halal, transportasi, keamanan, dan frasa lokal.',
  'Jika ragu, katakan bahwa traveler perlu memeriksa sumber resmi.',
].join(' ');

/**
 * Sends one travel question to Gemini and returns plain text.
 */
export const askNavora = async (question: string, language: string): Promise<string> => {
  if (!client) {
    throw new Error('Kunci Gemini belum ada. Isi VITE_GEMINI_API_KEY di file .env.');
  }

  const response = await client.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: [
      {
        role: 'user',
        parts: [{ text: `Bahasa tujuan traveler: ${language}.\n\nPertanyaan: ${question}` }],
      },
    ],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.6,
      maxOutputTokens: 400,
    },
  });

  const text = response.text?.trim();
  if (!text) {
    throw new Error('Gemini tidak mengirim jawaban. Coba lagi.');
  }
  return text;
};

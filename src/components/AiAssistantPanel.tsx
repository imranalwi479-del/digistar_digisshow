import React, { useState } from 'react';
import { AlertCircle, Loader2, Send, Sparkles } from 'lucide-react';
import { askNavora, isGeminiConfigured } from '../utils/gemini';

const SUGGESTIONS = [
  'Apa aturan tip di negara ini?',
  'Di mana mencari makanan halal?',
  'Frasa sopan untuk menawar harga?',
];

interface AiAssistantPanelProps {
  targetLanguage: string;
}

export const AiAssistantPanel: React.FC<AiAssistantPanelProps> = ({ targetLanguage }) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ask = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError(null);
    setAnswer(null);

    try {
      const reply = await askNavora(trimmed, targetLanguage);
      setAnswer(reply);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghubungi Gemini. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-labelledby="ai-assistant-heading"
      className="rounded-2xl border border-[#D7DDCE] bg-[#263F35] p-5 text-[#F3EFE5] sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#B49A67]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Navora AI · Gemini
          </p>
          <h2 id="ai-assistant-heading" className="mt-1.5 font-editorial text-xl font-semibold">
            Tanya seputar perjalanan
          </h2>
        </div>
        <span className="rounded-md border border-[#B49A67]/50 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-[#D7DDCE]">
          {targetLanguage}
        </span>
      </div>

      {!isGeminiConfigured && (
        <p className="mt-4 flex items-start gap-2 rounded-lg border border-[#B49A67]/50 bg-[#1B2E26] px-3 py-2.5 text-xs leading-relaxed text-[#D7DDCE]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B49A67]" aria-hidden="true" />
          <span>
            Kunci Gemini belum diisi. Tambahkan <code className="font-mono">VITE_GEMINI_API_KEY</code> di
            file <code className="font-mono">.env</code>, lalu jalankan ulang dev server.
          </span>
        </p>
      )}

      <form
        className="mt-4 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          void ask(question);
        }}
      >
        <label htmlFor="ai-question" className="sr-only">
          Pertanyaan untuk Navora AI
        </label>
        <input
          id="ai-question"
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Contoh: bagaimana cara naik kereta dari bandara?"
          className="w-full rounded-xl border border-[#D7DDCE]/40 bg-[#1B2E26] px-4 py-2.5 text-sm text-[#F3EFE5] placeholder:text-[#D7DDCE]/60 focus:border-[#B49A67] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#B49A67] bg-[#B49A67] px-4 py-2.5 text-xs font-semibold text-[#1B2E26] transition-colors hover:bg-[#D7DDCE] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {loading ? 'Mencari' : 'Tanya'}
        </button>
      </form>

      <div className="mt-3 flex flex-wrap gap-2">
        {SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            disabled={loading}
            onClick={() => {
              setQuestion(suggestion);
              void ask(suggestion);
            }}
            className="rounded-lg border border-[#D7DDCE]/30 px-2.5 py-1.5 text-[11px] text-[#D7DDCE] transition-colors hover:border-[#B49A67] hover:text-[#F3EFE5] disabled:opacity-50"
          >
            {suggestion}
          </button>
        ))}
      </div>

      {error && (
        <p className="mt-4 rounded-lg border border-[#B49A67]/60 bg-[#1B2E26] px-3 py-2.5 text-xs leading-relaxed text-[#F3EFE5]">
          {error}
        </p>
      )}

      {answer && (
        <div
          className="mt-4 rounded-xl border border-[#B49A67]/40 bg-[#1B2E26] px-3.5 py-3 text-sm leading-relaxed text-[#F3EFE5]"
          aria-live="polite"
        >
          {answer}
        </div>
      )}
    </section>
  );
};
